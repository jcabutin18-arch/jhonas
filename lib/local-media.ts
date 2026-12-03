const DATABASE_NAME = "jhonas-portfolio-media";
const DATABASE_VERSION = 1;
const STORE_NAME = "assets";

function openMediaDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available in this browser."));
      return;
    }

    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not open local media storage."));
  });
}

export async function saveLocalMedia(file: Blob): Promise<string> {
  const database = await openMediaDatabase();
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `asset-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(file, id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not save this media file."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Saving this media file was cancelled."));
  });

  database.close();
  return id;
}

export async function getLocalMedia(id: string): Promise<Blob | null> {
  const database = await openMediaDatabase();

  try {
    return await new Promise<Blob | null>((resolve, reject) => {
      const request = database.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(id);
      request.onsuccess = () => resolve((request.result as Blob | undefined) ?? null);
      request.onerror = () => reject(request.error ?? new Error("Could not load this local media file."));
    });
  } finally {
    database.close();
  }
}


export type LocalMediaAsset = {
  id: string;
  blob: Blob;
};

/**
 * Returns every original image/video uploaded through the browser editor.
 * Assets are stored in IndexedDB so they survive page refreshes.
 */
export async function getAllLocalMedia(): Promise<LocalMediaAsset[]> {
  const database = await openMediaDatabase();

  try {
    return await new Promise<LocalMediaAsset[]>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const keysRequest = store.getAllKeys();
      const valuesRequest = store.getAll();

      let keys: IDBValidKey[] | null = null;
      let values: Blob[] | null = null;

      const finish = () => {
        if (!keys || !values) return;
        resolve(keys.map((key, index) => ({
          id: String(key),
          blob: values?.[index] ?? new Blob()
        })));
      };

      keysRequest.onsuccess = () => {
        keys = keysRequest.result;
        finish();
      };
      valuesRequest.onsuccess = () => {
        values = valuesRequest.result as Blob[];
        finish();
      };

      keysRequest.onerror = () => reject(keysRequest.error ?? new Error("Could not read local media keys."));
      valuesRequest.onerror = () => reject(valuesRequest.error ?? new Error("Could not read local media files."));
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not read local media storage."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Reading local media was cancelled."));
    });
  } finally {
    database.close();
  }
}
