export const PORTFOLIO_DRAFT_STORAGE_KEY = "jhonas-portfolio-editor-draft-v1";

export type MediaItem = {
  src: string;
  type: "image" | "video";
  alt: string;
  caption?: string;
  driveId?: string;
  format?: "pdf" | "video";
  localAssetId?: string;
};

export type GallerySection = {
  id: string;
  title: string;
  media: MediaItem[];
};

export type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  description: string;
  cover: string;
  coverType?: "image" | "video";
  coverLocalAssetId?: string;
  coverFit?: "cover" | "contain";
  coverScale?: number;
  coverPositionX?: number;
  coverPositionY?: number;
  featured?: boolean;
  color: string;
  role: string[];
  media: MediaItem[];
  gallerySections?: GallerySection[];
};

type Collection = Omit<Project, "media" | "gallerySections"> & { gallerySections: GallerySection[] };

const collections: Collection[] = [
  {
    "id": "tayo-sa-wakas",
    "title": "Tayo sa Wakas",
    "client": "Star Cinema",
    "category": "Entertainment",
    "description": "Character posters, kickoff materials and motion graphics for the Tayo sa Wakas campaign.",
    "cover": "https://lh3.googleusercontent.com/d/1dfIMqUHw0vfan75twXKqokkXTxBV1SMU=w960",
    "year": "2026",
    "role": [
      "Campaign design",
      "Motion graphics"
    ],
    "color": "#D9FF3F",
    "gallerySections": [
      {
        "id": "tayo-sa-wakas-1",
        "title": "Posters",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1nUAMugjmu5VLOIcW6TA1VYpKLJF29Odh=w1800",
            "type": "image",
            "alt": "Solaire · Poster"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1531k7qj-dC79S4zcXix92zPTO04HZmx4=w1800",
            "type": "image",
            "alt": "Belle · Character poster"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1UPy6mQa8XQio8MasM-HwxTksF7NC5-FT=w1800",
            "type": "image",
            "alt": "Donny · Character poster"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1_E7EaTIodxNnVVSKZEsEKQAQc-_hC5Cr=w1800",
            "type": "image",
            "alt": "Belle · Quote card"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1edOuMv0OvkN_ACrEXMBDeigl8Eve6js-=w1800",
            "type": "image",
            "alt": "Donny · Quote card"
          }
        ]
      },
      {
        "id": "tayo-sa-wakas-2",
        "title": "Launch",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1dfIMqUHw0vfan75twXKqokkXTxBV1SMU=w960",
            "type": "image",
            "alt": "Antipolo · LED display",
            "driveId": "1dfIMqUHw0vfan75twXKqokkXTxBV1SMU",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/14eFftiWHbRQKo-CgTRWBIbVCDJblOomB=w1800",
            "type": "image",
            "alt": "Kickoff event · Announcement"
          },
          {
            "src": "/images/work/tayo-sa-wakas-teaser.webp",
            "type": "image",
            "alt": "Kickoff event · Teaser artwork"
          }
        ]
      },
      {
        "id": "tayo-sa-wakas-3",
        "title": "Film edits",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1ak3trIpxVC3pn66Gy2yTgQ0PZKNdQsJt=w960",
            "type": "image",
            "alt": "Tayo sa Wakas · Campaign presentation",
            "driveId": "1ak3trIpxVC3pn66Gy2yTgQ0PZKNdQsJt",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1kTWSvlJH5QxiR0vVlbq6WNbRZg7T0ETN=w960",
            "type": "image",
            "alt": "Tayo sa Wakas · Vertical edit",
            "driveId": "1kTWSvlJH5QxiR0vVlbq6WNbRZg7T0ETN",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "al-qaysar",
    "title": "From the grill to the table",
    "client": "Al Qaysar",
    "category": "Campaign & Content",
    "description": "Food reels, reservation ads and a look inside the Al Qaysar kitchen.",
    "cover": "https://lh3.googleusercontent.com/d/1LpYzuDlzOVX4Pr4nca41PY3lHN8iqI7v=w960",
    "year": "2026",
    "role": [
      "Video editing",
      "Food videography"
    ],
    "color": "#FF8FCB",
    "gallerySections": [
      {
        "id": "al-qaysar-1",
        "title": "Campaigns",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1vmUt2AE10tOG7vE_FsBS53AVyvIgLzWb=w960",
            "type": "image",
            "alt": "WE SERVE  A FEAST",
            "driveId": "1vmUt2AE10tOG7vE_FsBS53AVyvIgLzWb",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1mp0UTK7QwcAjSj9mXzR0qhtTGCx0Fmk0=w960",
            "type": "image",
            "alt": "AQ ADS",
            "driveId": "1mp0UTK7QwcAjSj9mXzR0qhtTGCx0Fmk0",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1yLCmuVXyjCtGTWp7LnzXGlX7Y9HYZagr=w960",
            "type": "image",
            "alt": "msut try dishes",
            "driveId": "1yLCmuVXyjCtGTWp7LnzXGlX7Y9HYZagr",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1CaAP7rM5aWQxtduARS1mx4cYoSkRVRig=w960",
            "type": "image",
            "alt": "reserve your spot now final",
            "driveId": "1CaAP7rM5aWQxtduARS1mx4cYoSkRVRig",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1JQ72CjcTMYiMvBX55lbjbnL_KGNuAgid=w960",
            "type": "image",
            "alt": "reserve your spot now",
            "driveId": "1JQ72CjcTMYiMvBX55lbjbnL_KGNuAgid",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1nHpBo8NDD7NxOXI04QU9MiqYYc-Rbo7f=w960",
            "type": "image",
            "alt": "HEREOS DAY AQ",
            "driveId": "1nHpBo8NDD7NxOXI04QU9MiqYYc-Rbo7f",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1I0b65yRmzo5JnEDzh8pFUPgM7UBELEwc=w960",
            "type": "image",
            "alt": "breakfast",
            "driveId": "1I0b65yRmzo5JnEDzh8pFUPgM7UBELEwc",
            "format": "video"
          }
        ]
      },
      {
        "id": "al-qaysar-2",
        "title": "Menu reels",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1em7ie7ix-GHKBnq7wg92tuaXq4Ea2oh5=w960",
            "type": "image",
            "alt": "BAMIA CHICKEN",
            "driveId": "1em7ie7ix-GHKBnq7wg92tuaXq4Ea2oh5",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1B9iG8fH6THXNldG3714ppvDN2XiqgWfn=w960",
            "type": "image",
            "alt": "arabic shawarma",
            "driveId": "1B9iG8fH6THXNldG3714ppvDN2XiqgWfn",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1qbu1o-IqYlLQRYttzhw9Unbgnp9qlznx=w960",
            "type": "image",
            "alt": "BEEF SHAWARMA",
            "driveId": "1qbu1o-IqYlLQRYttzhw9Unbgnp9qlznx",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1vPdO-I8W8-JrfJt8XeQAVWNODi___oho=w960",
            "type": "image",
            "alt": "Fork-tender baked lamb",
            "driveId": "1vPdO-I8W8-JrfJt8XeQAVWNODi___oho",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1rgkNy9c59teu2ivYseTgSDlgBfrSEGHB=w960",
            "type": "image",
            "alt": "IPING-HOT LAMB SOUP",
            "driveId": "1rgkNy9c59teu2ivYseTgSDlgBfrSEGHB",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1vvSEUt-45PwC1BvKEt4GHE5ciEjQJHf4=w960",
            "type": "image",
            "alt": "KEBAB HENDI",
            "driveId": "1vvSEUt-45PwC1BvKEt4GHE5ciEjQJHf4",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1xPCC78EkWtntZrZ6aw25CWwouZslYmLi=w960",
            "type": "image",
            "alt": "KOFTA TAHINA",
            "driveId": "1xPCC78EkWtntZrZ6aw25CWwouZslYmLi",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1MogNqNWXH_6YSVbqjKPM8ZdV_MEHmQht=w960",
            "type": "image",
            "alt": "kabsa chicken",
            "driveId": "1MogNqNWXH_6YSVbqjKPM8ZdV_MEHmQht",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1XdDw4enizPx7nwYtJizM9CzDJbSwpsHu=w960",
            "type": "image",
            "alt": "CALDERETA LAMB",
            "driveId": "1XdDw4enizPx7nwYtJizM9CzDJbSwpsHu",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1zvQXoyQU-joU614g3MYJvA8TFe7qomHh=w960",
            "type": "image",
            "alt": "GOAT LIVER",
            "driveId": "1zvQXoyQU-joU614g3MYJvA8TFe7qomHh",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/12KfsuIeFZQDnMb0nkWtX84xFfM9RFKyY=w960",
            "type": "image",
            "alt": "GRILLED GOAT LIVER",
            "driveId": "12KfsuIeFZQDnMb0nkWtX84xFfM9RFKyY",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1t8AclAKiYWAG3DOhqQeJ2TZ3KEga95TW=w960",
            "type": "image",
            "alt": "GRILLED PAMPANO",
            "driveId": "1t8AclAKiYWAG3DOhqQeJ2TZ3KEga95TW",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/13gCm7PtZY8vA7qc8F8kuBIHGjT5WsxeY=w960",
            "type": "image",
            "alt": "GRILLED PAMPANO 2",
            "driveId": "13gCm7PtZY8vA7qc8F8kuBIHGjT5WsxeY",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1HEv3S6DurkpgtyLTiOJ5gQ1EaXznAnTU=w960",
            "type": "image",
            "alt": "MUTTON CURRY",
            "driveId": "1HEv3S6DurkpgtyLTiOJ5gQ1EaXznAnTU",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1tcxqdC-LAmQ3iupIuq0AdG4dk5vN3PFD=w960",
            "type": "image",
            "alt": "PANCIT CANTON",
            "driveId": "1tcxqdC-LAmQ3iupIuq0AdG4dk5vN3PFD",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1wSrNe6_dLPdJ6alratzHe5oWGF-7iQFj=w960",
            "type": "image",
            "alt": "pide mix",
            "driveId": "1wSrNe6_dLPdJ6alratzHe5oWGF-7iQFj",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1SBROomIkPhxWRJFWoMw6H1kGfaqjwdNm=w960",
            "type": "image",
            "alt": "sambosa and spring roll chicken",
            "driveId": "1SBROomIkPhxWRJFWoMw6H1kGfaqjwdNm",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1XQeTl_sz2YcNTM72xxUmkHZgVJPLt-xA=w960",
            "type": "image",
            "alt": "spring roll",
            "driveId": "1XQeTl_sz2YcNTM72xxUmkHZgVJPLt-xA",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1IBkQTO68x64LOZXoYaZmNVfLR_KSKgxS=w960",
            "type": "image",
            "alt": "TENDER LAMB",
            "driveId": "1IBkQTO68x64LOZXoYaZmNVfLR_KSKgxS",
            "format": "video"
          }
        ]
      },
      {
        "id": "al-qaysar-3",
        "title": "Drinks",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1L0jOFLCDSDh-8x3nbZDXFuDbSgQzcMz4=w960",
            "type": "image",
            "alt": "COLD AND WARM DRINKS",
            "driveId": "1L0jOFLCDSDh-8x3nbZDXFuDbSgQzcMz4",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1uaqLVzYN3CiHptbExXROF6MOJaisySe5=w960",
            "type": "image",
            "alt": "HOT COFFEE",
            "driveId": "1uaqLVzYN3CiHptbExXROF6MOJaisySe5",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1KxDmEeDz-fMfXESYB4r2w9-CJQpZnmYp=w960",
            "type": "image",
            "alt": "SWEET YOGURT",
            "driveId": "1KxDmEeDz-fMfXESYB4r2w9-CJQpZnmYp",
            "format": "video"
          }
        ]
      },
      {
        "id": "al-qaysar-4",
        "title": "Kitchen shoots",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1LpYzuDlzOVX4Pr4nca41PY3lHN8iqI7v=w960",
            "type": "image",
            "alt": "Meter kebab · Take 2",
            "driveId": "1LpYzuDlzOVX4Pr4nca41PY3lHN8iqI7v",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1b9RlEifzWacPZBFRSCZopr3Db-3QGQNs=w960",
            "type": "image",
            "alt": "Meter kebab · Take 1",
            "driveId": "1b9RlEifzWacPZBFRSCZopr3Db-3QGQNs",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1e8QOod3MI8R00H12mRyDheEHdFdDqNnJ=w960",
            "type": "image",
            "alt": "chicken adobo",
            "driveId": "1e8QOod3MI8R00H12mRyDheEHdFdDqNnJ",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/10P63x0MQPvY1wc0MjvEwhtHQbNkXRYJS=w960",
            "type": "image",
            "alt": "Grilled chicken · Take 3",
            "driveId": "10P63x0MQPvY1wc0MjvEwhtHQbNkXRYJS",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1itOOR1jKs2dT8Qw_3dWbGSIxklEok1G9=w960",
            "type": "image",
            "alt": "Grilled chicken · Take 1",
            "driveId": "1itOOR1jKs2dT8Qw_3dWbGSIxklEok1G9",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1-DIKNa3i1vOFgh1m38nH5qEZXYONQnER=w960",
            "type": "image",
            "alt": "Grilled chicken · Take 2",
            "driveId": "1-DIKNa3i1vOFgh1m38nH5qEZXYONQnER",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1KM57IrsZWOvcGsIllx3JuuPWu-Z2yca5=w960",
            "type": "image",
            "alt": "beef spag",
            "driveId": "1KM57IrsZWOvcGsIllx3JuuPWu-Z2yca5",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1gQ9ziKt5ujLFHzd8W3xFQsBeLxzQ49RO=w960",
            "type": "image",
            "alt": "beef spag1",
            "driveId": "1gQ9ziKt5ujLFHzd8W3xFQsBeLxzQ49RO",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1m8_J7ofvcL7WwvYDmggT8rVOGlkZL336=w960",
            "type": "image",
            "alt": "mugalgal",
            "driveId": "1m8_J7ofvcL7WwvYDmggT8rVOGlkZL336",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1VR7cjf2UBLXy7dY0MIGhKICQw2LinbFq=w960",
            "type": "image",
            "alt": "side dish",
            "driveId": "1VR7cjf2UBLXy7dY0MIGhKICQw2LinbFq",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1oh73ysaEL8z5pcY_EinHI9lj8fkukcZK=w960",
            "type": "image",
            "alt": "turkish mugalgal lamb",
            "driveId": "1oh73ysaEL8z5pcY_EinHI9lj8fkukcZK",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/17tI1lZMImr2llLNelUKtyKxdHSMS_RLz=w960",
            "type": "image",
            "alt": "turkish mugalgal",
            "driveId": "17tI1lZMImr2llLNelUKtyKxdHSMS_RLz",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "lobo",
    "title": "Lobo after dark",
    "client": "Lobo",
    "category": "Brand Campaign",
    "description": "Live photography and Halloween posters for Lobo.",
    "cover": "https://lh3.googleusercontent.com/d/13DKmLqNP3VieMNZpiowe_Hmn7dXsqqTJ=w1800",
    "year": "2026",
    "role": [
      "Event photography",
      "Poster design"
    ],
    "color": "#B9A5FF",
    "gallerySections": [
      {
        "id": "lobo-1",
        "title": "Event photography",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/13DKmLqNP3VieMNZpiowe_Hmn7dXsqqTJ=w1800",
            "type": "image",
            "alt": "IMG 4510"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1-g_YZBZ7C0AcQMrK96OaUx7bBmlRDgFC=w1800",
            "type": "image",
            "alt": "IMG 4511"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1VVgVRiJNTlyrpf5rfpmr6aDC7QUQXKUl=w1800",
            "type": "image",
            "alt": "IMG 4512"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1NLhzjYVmEB_L3jiV7bLZ7ZRxV0T1heuz=w1800",
            "type": "image",
            "alt": "IMG 4513"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1liR7Ot_afEOlr2jI0zsToJeE_VB7sRG1=w1800",
            "type": "image",
            "alt": "IMG 4514"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1uguCys7ioGs4jf7J0bqhz_KyJ1HMPJtH=w1800",
            "type": "image",
            "alt": "IMG 4515"
          }
        ]
      },
      {
        "id": "lobo-2",
        "title": "Halloween",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1WvdzEMT-uojVnAOHIVg8wueniVl2FvJ4=w1800",
            "type": "image",
            "alt": "lobo jw"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/19bh2UgvrcS4UybAQMzPWdHYe0gK-kIGS=w1800",
            "type": "image",
            "alt": "LOBO FINAL"
          }
        ]
      }
    ]
  },
  {
    "id": "love-you-so-bad",
    "title": "Love You So Bad",
    "client": "Star Cinema",
    "category": "Entertainment",
    "description": "Pixel hearts connect the film’s motion graphics, billboard and merchandise.",
    "cover": "https://lh3.googleusercontent.com/d/184EHRh9mCOtkN5N4zGh2yCfqQ1e2bYaW=w960",
    "year": "2026",
    "role": [
      "Motion graphics",
      "Graphic design"
    ],
    "color": "#D9FF3F",
    "gallerySections": [
      {
        "id": "love-you-so-bad-1",
        "title": "Motion",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/184EHRh9mCOtkN5N4zGh2yCfqQ1e2bYaW=w960",
            "type": "image",
            "alt": "LYSB LED",
            "driveId": "184EHRh9mCOtkN5N4zGh2yCfqQ1e2bYaW",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1rrW7KOWQNQJIJx_xpzGq727A0lwFzvZn=w960",
            "type": "image",
            "alt": "LoveYouSoBad POSTER 2 REVISED Dec 29",
            "driveId": "1rrW7KOWQNQJIJx_xpzGq727A0lwFzvZn",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1S1RWSHk1AkUYZRbE1gn_QrR67PsX2Yqv=w960",
            "type": "image",
            "alt": "LYSB TEASER",
            "driveId": "1S1RWSHk1AkUYZRbE1gn_QrR67PsX2Yqv",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1qNTl5nneT-6_etVtOL1ObSjsnCKAzNI7=w960",
            "type": "image",
            "alt": "FISHERMAL artcard",
            "driveId": "1qNTl5nneT-6_etVtOL1ObSjsnCKAzNI7",
            "format": "video"
          }
        ]
      },
      {
        "id": "love-you-so-bad-2",
        "title": "Print and merchandise",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1f9HQ89znGyTwgZw3MtO2NNtxket4f7P9=w1800",
            "type": "image",
            "alt": "FISHERMALL BILLBOARD"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1rMYEyxgHBw-BBxQpWuw83XCqwiyrTwlk=w1800",
            "type": "image",
            "alt": "PAIKOT-IKOT LOGO"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1tMl4PplOsp8Rse31Ja4sfyOICx5OO8Et=w1800",
            "type": "image",
            "alt": "T-shirt design"
          }
        ]
      }
    ]
  },
  {
    "id": "star-creatives",
    "title": "The Secrets of Hotel 88",
    "client": "Star Creatives",
    "category": "Entertainment",
    "description": "Media conference artwork, cast features and vertical scene edits.",
    "cover": "https://lh3.googleusercontent.com/d/10R2BUucj4u2SZ6EWmZMRDxktMRmeJqoH=w1800",
    "year": "2026",
    "role": [
      "Video editing",
      "Graphic design"
    ],
    "color": "#FF8FCB",
    "gallerySections": [
      {
        "id": "star-creatives-1",
        "title": "Media events",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/10R2BUucj4u2SZ6EWmZMRDxktMRmeJqoH=w1800",
            "type": "image",
            "alt": "Midseason media conference"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1Nbs3ai1BYa85pzZyEGcXi7dDzj5dZb-V=w960",
            "type": "image",
            "alt": "Grand media conference",
            "driveId": "1Nbs3ai1BYa85pzZyEGcXi7dDzj5dZb-V",
            "format": "video"
          }
        ]
      },
      {
        "id": "star-creatives-2",
        "title": "Cast features",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1TdLPUV1rVgf3zaCGb0EA0fcV2v7d8iKp=w960",
            "type": "image",
            "alt": "jade and mika",
            "driveId": "1TdLPUV1rVgf3zaCGb0EA0fcV2v7d8iKp",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1E1zOdXbWG8V-wuQ9MsIZMkrYYhZj_chp=w960",
            "type": "image",
            "alt": "monette and raphie",
            "driveId": "1E1zOdXbWG8V-wuQ9MsIZMkrYYhZj_chp",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/16tOtZnSZUlWGLSLjtKjKPw1YpcjpUYUP=w960",
            "type": "image",
            "alt": "xyriel anf kira",
            "driveId": "16tOtZnSZUlWGLSLjtKjKPw1YpcjpUYUP",
            "format": "video"
          }
        ]
      },
      {
        "id": "star-creatives-3",
        "title": "Scene edits",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1MOYTvP1nSRjd7fVBGBm6eJcD9A-m1rcA=w960",
            "type": "image",
            "alt": "Scene edit · 01",
            "driveId": "1MOYTvP1nSRjd7fVBGBm6eJcD9A-m1rcA",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1q_tfARNUkg7QT-AIHBB0dNsQaJcHQOVX=w960",
            "type": "image",
            "alt": "Scene edit · 02",
            "driveId": "1q_tfARNUkg7QT-AIHBB0dNsQaJcHQOVX",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1VvRPizSM4zMJEgN5m78uI0CYsOkJAHgN=w960",
            "type": "image",
            "alt": "Scene edit · 03",
            "driveId": "1VvRPizSM4zMJEgN5m78uI0CYsOkJAHgN",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "progroup",
    "title": "Electric rides",
    "client": "Pro Group",
    "category": "Digital Content",
    "description": "Product cards and social videos featuring Pro Group’s electric bikes.",
    "cover": "https://lh3.googleusercontent.com/d/1POrimZdJYZ8GJJxNrql090uMrcEanFHZ=w1800",
    "year": "2026",
    "role": [
      "Graphic design",
      "Video editing"
    ],
    "color": "#B9A5FF",
    "gallerySections": [
      {
        "id": "progroup-1",
        "title": "Product cards",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1POrimZdJYZ8GJJxNrql090uMrcEanFHZ=w1800",
            "type": "image",
            "alt": "DYNATRONZ T20"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/12u2ayswiTR7TIiUwwIcfCREApPaexWri=w1800",
            "type": "image",
            "alt": "DYNOTRONZ T10"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1xFc28g_8ED4wQoMEX9cnyzhsd0OsFACK=w1800",
            "type": "image",
            "alt": "JI-MOVE"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1TAXu0uR7GGsKXpY5jJdHzaDHkv5SI9Gp=w1800",
            "type": "image",
            "alt": "T-20"
          }
        ]
      },
      {
        "id": "progroup-2",
        "title": "On the road",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/11fa03ZXBaQhQRpiNATH2NohdMepd2Oq7=w960",
            "type": "image",
            "alt": "3 units",
            "driveId": "11fa03ZXBaQhQRpiNATH2NohdMepd2Oq7",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1pB7gtN8jtMR19tHrvRGY5DMIxeLUET9w=w960",
            "type": "image",
            "alt": "HENDERSUN Q3",
            "driveId": "1pB7gtN8jtMR19tHrvRGY5DMIxeLUET9w",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/16KPSKn3jWHjYdIatkWbyIhVsriuIAtPn=w960",
            "type": "image",
            "alt": "hendersun",
            "driveId": "16KPSKn3jWHjYdIatkWbyIhVsriuIAtPn",
            "format": "video"
          }
        ]
      },
      {
        "id": "progroup-3",
        "title": "Social posts",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1O_p98956MXwhOAjHjJPrYh_qEHHvv-b4=w1800",
            "type": "image",
            "alt": "LESS SMOKE. MORE MOTION."
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1ELxPL_2grxweb8zx6Hm0x3JONw3g-wfw=w1800",
            "type": "image",
            "alt": "sept 1 conten copy"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/11o7CDzUKCAVa5JNo96STz5AUmGxI0tg4=w960",
            "type": "image",
            "alt": "PG HEROES DAY",
            "driveId": "11o7CDzUKCAVa5JNo96STz5AUmGxI0tg4",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "product-renders",
    "title": "Objects in 3D",
    "client": "Product studies",
    "category": "3D Design",
    "description": "Three product studies exploring the glass of a perfume bottle, the glossy finish of lip tint and the curved surface of a tumbler.",
    "cover": "https://lh3.googleusercontent.com/d/1cPRJVMvpqenFGAMQ7G9LUexmhc6oomA1=w1800",
    "year": "2025",
    "role": [
      "3D modeling",
      "Lighting",
      "Rendering"
    ],
    "color": "#D9FF3F",
    "gallerySections": [
      {
        "id": "product-renders-1",
        "title": "Product renders",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1cPRJVMvpqenFGAMQ7G9LUexmhc6oomA1=w1800",
            "type": "image",
            "alt": "perfume final"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1lQGxWahV8Dtb-ogRQrvzB-r66JbFFtGm=w1800",
            "type": "image",
            "alt": "3d Liptint Product'"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1oPdhfh4wwc3veeKoI_D5vHF1GCznyqcl=w1800",
            "type": "image",
            "alt": "3d tumbler"
          }
        ]
      }
    ]
  },
  {
    "id": "ap-creative",
    "title": "AP Creative in blue",
    "client": "AP Creative",
    "category": "Creative Studio",
    "description": "Identity artwork, animated social posts and studio videos for AP Creative.",
    "cover": "https://lh3.googleusercontent.com/d/1OixWmP31vlqOFekaz-Ujmf95E1WKw2eS=w1800",
    "year": "2026",
    "role": [
      "Graphic design",
      "Motion graphics"
    ],
    "color": "#FF8FCB",
    "gallerySections": [
      {
        "id": "ap-creative-1",
        "title": "Identity",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1OixWmP31vlqOFekaz-Ujmf95E1WKw2eS=w1800",
            "type": "image",
            "alt": "KEYBOARD"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1xkMpsABOU33HpNLziN8dWMZTGTwTOrvl=w1800",
            "type": "image",
            "alt": "NEW IDENTITY, SAME CREATIVITY"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1SkzmV8ULL0R27xo_D7TY8tyz4rnIEHmo=w1800",
            "type": "image",
            "alt": "APC"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1gHDLy9EYL89O-4ANPcBD3AugSzTuHvD0=w1800",
            "type": "image",
            "alt": "TEASER"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1VVogNQrDB3ksHW13Sm0wI3KPE511Y_lc=w1800",
            "type": "image",
            "alt": "ART CARD 1"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/13dn9RoEwr-tWVReL5bxyUOkJeLH4gCC4=w1800",
            "type": "image",
            "alt": "CAN YOU GUESS WHAT'S COMING?"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1PEiIbogYDnbR9ntegJIyian9KWoRTDHG=w960",
            "type": "image",
            "alt": "CAN YOU GUESS WHAT'S COMING?",
            "driveId": "1PEiIbogYDnbR9ntegJIyian9KWoRTDHG",
            "format": "video"
          }
        ]
      },
      {
        "id": "ap-creative-2",
        "title": "Social posts",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1vrsGdXIAqA0UaI_PJwA2sH6tsqQ-ffxT=w1800",
            "type": "image",
            "alt": "CARLOS YULO"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1mckpX1lcBRwsZVFTVfs25qq_Lf9__xLQ=w1800",
            "type": "image",
            "alt": "HE LONG WEEKEND WE ALL DESERVE"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1OgFgsRl0_muWknQLRZg-NgEADINCDAcf=w1800",
            "type": "image",
            "alt": "IPHONE FOLD"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1GKAjRByI4mhIY5enqGn091z0hcMmKzdf=w960",
            "type": "image",
            "alt": "JOSE MARI CHAN",
            "driveId": "1GKAjRByI4mhIY5enqGn091z0hcMmKzdf",
            "format": "video"
          }
        ]
      },
      {
        "id": "ap-creative-3",
        "title": "Studio reels",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1eShR7SZAK0mzNwVNNSBtpLWG7imRxISJ=w960",
            "type": "image",
            "alt": "AP NOTIFICATION",
            "driveId": "1eShR7SZAK0mzNwVNNSBtpLWG7imRxISJ",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1MkiteM7hNB7JZOGqlfsVrofI4eH8eh6u=w960",
            "type": "image",
            "alt": "AP SEPTEMBER 11",
            "driveId": "1MkiteM7hNB7JZOGqlfsVrofI4eH8eh6u",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1uRwfRJQb1DGIORELZ_BBvEqt95qsDcvB=w960",
            "type": "image",
            "alt": "ap telegram",
            "driveId": "1uRwfRJQb1DGIORELZ_BBvEqt95qsDcvB",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1y5CVOln-pDc1xWL-azrW4AZzTRLuq_6R=w960",
            "type": "image",
            "alt": "NEON CARNIVAL CASE STIDY",
            "driveId": "1y5CVOln-pDc1xWL-azrW4AZzTRLuq_6R",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "neon",
    "title": "The Neon Outbreak",
    "client": "Neon Nights",
    "category": "Brand Identity",
    "description": "Halloween campaign artwork in red, including the Bloodshot Martini poster.",
    "cover": "https://lh3.googleusercontent.com/d/1qII4zrFXMtPBWZ1t-HW3qzoq4y4LRtbs=w1800",
    "year": "2026",
    "role": [
      "Poster design"
    ],
    "color": "#B9A5FF",
    "gallerySections": [
      {
        "id": "neon-1",
        "title": "Halloween campaign",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1qII4zrFXMtPBWZ1t-HW3qzoq4y4LRtbs=w1800",
            "type": "image",
            "alt": "cocktail"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1HUlCfgd2gUQ3c5GaZqjQnvUhrIVjEgm4=w1800",
            "type": "image",
            "alt": "NEON"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1XDYTn-ggByoqtU9IoGcmJzpm-ItNwP4a=w1800",
            "type": "image",
            "alt": "Artboard 1 copy"
          }
        ]
      }
    ]
  },
  {
    "id": "oculto",
    "title": "The lab is open",
    "client": "Oculto",
    "category": "Campaign Design",
    "description": "A laboratory-themed Halloween campaign with event details and cocktail artwork.",
    "cover": "https://lh3.googleusercontent.com/d/1o4MmUe1W4TykO1el34k6eZ6p0tl4RE7k=w1800",
    "year": "2026",
    "role": [
      "Graphic design"
    ],
    "color": "#D9FF3F",
    "gallerySections": [
      {
        "id": "oculto-1",
        "title": "Laboratory series",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1o4MmUe1W4TykO1el34k6eZ6p0tl4RE7k=w1800",
            "type": "image",
            "alt": "LOBO FRONT"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1obMnTSZNtHeYiBi8-1SBh6vo7ulFeJAf=w1800",
            "type": "image",
            "alt": "OCULTO"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1vP9yybOezmCVSkRtK6hL_Vn4y1VG_pls=w1800",
            "type": "image",
            "alt": "HOLLOWEEN 2"
          }
        ]
      }
    ]
  },
  {
    "id": "graphics",
    "title": "Key visuals and social ads",
    "client": "Design studies",
    "category": "Graphic Design",
    "description": "Advertising design studies for food, retail and entertainment.",
    "cover": "https://lh3.googleusercontent.com/d/1uIl93q_JMp_fGed6EmmufD3K4YJmBiys=w1800",
    "year": "2025",
    "role": [
      "Graphic design",
      "Layout"
    ],
    "color": "#FF8FCB",
    "gallerySections": [
      {
        "id": "graphics-1",
        "title": "Key visuals",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1uIl93q_JMp_fGed6EmmufD3K4YJmBiys=w1800",
            "type": "image",
            "alt": "NETFLIX-ONEHITWONDER KV"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1J9eDLv8z-RB9c_sdQpZHzGQt9eWdBQrL=w1800",
            "type": "image",
            "alt": "ALL-NEWJOLLIBEEAPP KV"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1piP-xQjLnq088eXZhfJfHn9x9dThSgkX=w1800",
            "type": "image",
            "alt": "RCCOLALITRO KV"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1IhsWwBOv9T8qyDxg33-mzOPthFDe51Px=w1800",
            "type": "image",
            "alt": "UNION ELECTRIC FAN"
          }
        ]
      },
      {
        "id": "graphics-2",
        "title": "Social and retail",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/14IjztAtyaobdRPzBCI0oQ2C8KJZuSz9D=w960",
            "type": "image",
            "alt": "Grab Valentine’s Day",
            "driveId": "14IjztAtyaobdRPzBCI0oQ2C8KJZuSz9D",
            "format": "pdf"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1GynIk4OVIXzjLvyw2Fw_bPFW_op25Tr6=w1800",
            "type": "image",
            "alt": "E-commerce SP"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1t8nvZEfnXTsUJajfdk23YkhhVeEgHdk5=w1800",
            "type": "image",
            "alt": "Publication Material SP"
          }
        ]
      }
    ]
  },
  {
    "id": "animation",
    "title": "Logos, games and spaces",
    "client": "Motion studies",
    "category": "Animation",
    "description": "2D and 3D motion studies, including an arcade animation, a room interior and logo reveals.",
    "cover": "https://lh3.googleusercontent.com/d/1H9fopmDfHzgsNWI5vb3lO8V1yObMqNCO=w960",
    "year": "2025",
    "role": [
      "2D animation",
      "3D animation"
    ],
    "color": "#B9A5FF",
    "gallerySections": [
      {
        "id": "animation-1",
        "title": "Animation",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1H9fopmDfHzgsNWI5vb3lO8V1yObMqNCO=w960",
            "type": "image",
            "alt": "Animation",
            "driveId": "1H9fopmDfHzgsNWI5vb3lO8V1yObMqNCO",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1EqEHDdaS_eEl44v8tE_uculjQDn0xIVo=w960",
            "type": "image",
            "alt": "3D Animation",
            "driveId": "1EqEHDdaS_eEl44v8tE_uculjQDn0xIVo",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1u7yDhJEIrNF9rGnvfvwmM7OjRcgkqI0V=w960",
            "type": "image",
            "alt": "AVR 1",
            "driveId": "1u7yDhJEIrNF9rGnvfvwmM7OjRcgkqI0V",
            "format": "video"
          }
        ]
      },
      {
        "id": "animation-2",
        "title": "Titles and logos",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1wyNXFKRWmpZmUlQxb6HrNB4FZRz6qyri=w960",
            "type": "image",
            "alt": "GNP",
            "driveId": "1wyNXFKRWmpZmUlQxb6HrNB4FZRz6qyri",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1y5sCXC5vMVs-d3VOfs-vKgut3bio87vl=w960",
            "type": "image",
            "alt": "final logo animation 6",
            "driveId": "1y5sCXC5vMVs-d3VOfs-vKgut3bio87vl",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1KI7shg1DrgPXinf6Zgj3PmoHEFcnLa_K=w960",
            "type": "image",
            "alt": "Logo Animation",
            "driveId": "1KI7shg1DrgPXinf6Zgj3PmoHEFcnLa_K",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "photography",
    "title": "The pink room",
    "client": "Portrait series",
    "category": "Photography",
    "description": "Four portraits in a pink set, from wide compositions to close-ups and an overhead shot.",
    "cover": "https://lh3.googleusercontent.com/d/1s3rkZmBrp3eBorNPvd_4bNm63XFkPLKU=w1800",
    "year": "2025",
    "role": [
      "Photography"
    ],
    "color": "#D9FF3F",
    "gallerySections": [
      {
        "id": "photography-1",
        "title": "Portraits",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1s3rkZmBrp3eBorNPvd_4bNm63XFkPLKU=w1800",
            "type": "image",
            "alt": "1"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1NKAYDFIhQ3CqDN5RFfB-tBbKyeykz7kA=w1800",
            "type": "image",
            "alt": "2"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1sBnE4dQYBKo6P80VezfvEnb1XVTvsZHM=w1800",
            "type": "image",
            "alt": "3"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1z_2zChrtog0V9xxiZxXq1ya_TYINV2JK=w1800",
            "type": "image",
            "alt": "4"
          }
        ]
      }
    ]
  },
  {
    "id": "kapturecast",
    "title": "AksyonLink and studio reels",
    "client": "Kapturecast",
    "category": "Digital Content",
    "description": "Vertical AksyonLink explainers and short workplace videos.",
    "cover": "https://lh3.googleusercontent.com/d/1NK3UebzlmHJ_WjMzbeVaDOX6Dlvi8NGX=w960",
    "year": "2025–2026",
    "role": [
      "Video editing"
    ],
    "color": "#FF8FCB",
    "gallerySections": [
      {
        "id": "kapturecast-1",
        "title": "AksyonLink",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1NK3UebzlmHJ_WjMzbeVaDOX6Dlvi8NGX=w960",
            "type": "image",
            "alt": "093025 - aksyonlink - pros&cons nobahay",
            "driveId": "1NK3UebzlmHJ_WjMzbeVaDOX6Dlvi8NGX",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1ixW3xzniqTDRAuIBl3ZBSh5daQqwqUX9=w960",
            "type": "image",
            "alt": "092525 - aksyonlink - ep 1 final",
            "driveId": "1ixW3xzniqTDRAuIBl3ZBSh5daQqwqUX9",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1_FSKECh0_0F6d3Upe2SB0LYYdiHmzUnC=w960",
            "type": "image",
            "alt": "250917 aksyonlink - bojie dy",
            "driveId": "1_FSKECh0_0F6d3Upe2SB0LYYdiHmzUnC",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1xy8WjYuOx-VzkAiK3PmtFPHlsotccJy6=w960",
            "type": "image",
            "alt": "250922 - aksyonlink - northern luzon",
            "driveId": "1xy8WjYuOx-VzkAiK3PmtFPHlsotccJy6",
            "format": "video"
          }
        ]
      },
      {
        "id": "kapturecast-2",
        "title": "Studio reels",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1oMtQb7AeQnsSu-4aXl7D6SCWpy8SJg0s=w960",
            "type": "image",
            "alt": "HAPPY GRATEFUL",
            "driveId": "1oMtQb7AeQnsSu-4aXl7D6SCWpy8SJg0s",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1bpUWQMMArMmbWuD2rvJxFWEAMDTyslF0=w960",
            "type": "image",
            "alt": "SAFETY REMINDERS CONTENT",
            "driveId": "1bpUWQMMArMmbWuD2rvJxFWEAMDTyslF0",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "news-reels",
    "title": "Ongpin and other stories",
    "client": "News and social video",
    "category": "Journalism",
    "description": "Street reporting in Binondo, sports coverage and stories about flooding in the Philippines.",
    "cover": "https://lh3.googleusercontent.com/d/1kShfaSpwC45xgudTMK_yhwf-DbnyLtcq=w960",
    "year": "2025",
    "role": [
      "News production",
      "Video editing"
    ],
    "color": "#B9A5FF",
    "gallerySections": [
      {
        "id": "news-reels-1",
        "title": "Features",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1kShfaSpwC45xgudTMK_yhwf-DbnyLtcq=w960",
            "type": "image",
            "alt": "Kalye Serye",
            "driveId": "1kShfaSpwC45xgudTMK_yhwf-DbnyLtcq",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/12sGpgETdtmw6PS9IrD0h_buoKqPz4pTu=w960",
            "type": "image",
            "alt": "TV Patrol (Ongpin)",
            "driveId": "12sGpgETdtmw6PS9IrD0h_buoKqPz4pTu",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/13q65qON38uvW0D-eZ_8lcD4RbOWlIEjY=w960",
            "type": "image",
            "alt": "Aspin",
            "driveId": "13q65qON38uvW0D-eZ_8lcD4RbOWlIEjY",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1VB_e4rm_hF7afLcquH27OMrwELxCZYdT=w960",
            "type": "image",
            "alt": "Very Demure, Very Mindful",
            "driveId": "1VB_e4rm_hF7afLcquH27OMrwELxCZYdT",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/16JQ4BKVy2Nqg7V-Pr9hSbzO2QN5jrgv_=w960",
            "type": "image",
            "alt": "Batch Video",
            "driveId": "16JQ4BKVy2Nqg7V-Pr9hSbzO2QN5jrgv_",
            "format": "video"
          }
        ]
      },
      {
        "id": "news-reels-2",
        "title": "Sports",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1ep6KKoDywMC0rLVBENnNdd-f_oDkdZlY=w960",
            "type": "image",
            "alt": "Carlos Yulo",
            "driveId": "1ep6KKoDywMC0rLVBENnNdd-f_oDkdZlY",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1N6wp9UwL3admsQmt42eUGb5xarpehmCu=w960",
            "type": "image",
            "alt": "Homecoming",
            "driveId": "1N6wp9UwL3admsQmt42eUGb5xarpehmCu",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1JvhqzeN7ZW2jxHBWtn9BlYErrZapGpvE=w960",
            "type": "image",
            "alt": "Kaloy's Interview",
            "driveId": "1JvhqzeN7ZW2jxHBWtn9BlYErrZapGpvE",
            "format": "video"
          }
        ]
      },
      {
        "id": "news-reels-3",
        "title": "Environment",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1eY1by3qrmxOx90_v0YmquUf9Feow4ySX=w960",
            "type": "image",
            "alt": "Drowning Island",
            "driveId": "1eY1by3qrmxOx90_v0YmquUf9Feow4ySX",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1o5umSt7wmZDRfGFEWYB2Y8YLoL3Ul-Gl=w960",
            "type": "image",
            "alt": "Baha",
            "driveId": "1o5umSt7wmZDRfGFEWYB2Y8YLoL3Ul-Gl",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1ve3VyP2-mJmWRU6MPbTL_3mPQihaGEOm=w960",
            "type": "image",
            "alt": "Matinding Pagbaha",
            "driveId": "1ve3VyP2-mJmWRU6MPbTL_3mPQihaGEOm",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "documentary",
    "title": "Dreamland and investigative work",
    "client": "Documentary film",
    "category": "Documentary",
    "description": "Two nonfiction films, including Dreamland and an investigative documentary.",
    "cover": "https://lh3.googleusercontent.com/d/1S_gt1Q9ZG7TPS037JdJzR4-7hfbhc8Cr=w960",
    "year": "2025",
    "role": [
      "Writing",
      "Documentary production"
    ],
    "color": "#D9FF3F",
    "gallerySections": [
      {
        "id": "documentary-1",
        "title": "Documentaries",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1eirCeNDbD8fQA3uMM7Ab5HspPXuqlr3f=w960",
            "type": "image",
            "alt": "Dreamland",
            "driveId": "1eirCeNDbD8fQA3uMM7Ab5HspPXuqlr3f",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1S_gt1Q9ZG7TPS037JdJzR4-7hfbhc8Cr=w960",
            "type": "image",
            "alt": "Investigative Documentary",
            "driveId": "1S_gt1Q9ZG7TPS037JdJzR4-7hfbhc8Cr",
            "format": "video"
          }
        ]
      }
    ]
  },
  {
    "id": "writing",
    "title": "Stories on the page",
    "client": "Journalism and scripts",
    "category": "Journalism",
    "description": "Reporting on Ongpin Street, scripts for television and documentary, and news copy for Patrol ng Pilipino.",
    "cover": "https://lh3.googleusercontent.com/d/1di_bMAr5jGF3FOOcs0uezCDzy8K4fNp4=w960",
    "year": "2025",
    "role": [
      "Feature writing",
      "Scriptwriting"
    ],
    "color": "#FF8FCB",
    "gallerySections": [
      {
        "id": "writing-1",
        "title": "Features and news",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1di_bMAr5jGF3FOOcs0uezCDzy8K4fNp4=w960",
            "type": "image",
            "alt": "The man behind the street of Ongpin",
            "driveId": "1di_bMAr5jGF3FOOcs0uezCDzy8K4fNp4",
            "format": "pdf"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1JxL6nf3YRbmJon3hyylSbCR5ePGJkfRj=w960",
            "type": "image",
            "alt": "PATROL NG PILIPINO (NEWSBOX AND CAPTIONS)",
            "driveId": "1JxL6nf3YRbmJon3hyylSbCR5ePGJkfRj",
            "format": "pdf"
          }
        ]
      },
      {
        "id": "writing-2",
        "title": "Scripts",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1CYYjpR4TJK8CbRlBFaYY42mjt2B2AY4O=w960",
            "type": "image",
            "alt": "TARA SA ONGPIN (TVP)",
            "driveId": "1CYYjpR4TJK8CbRlBFaYY42mjt2B2AY4O",
            "format": "pdf"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1ZZT4sJsVwTtJoH095KBUbJK9-vOG99Px=w960",
            "type": "image",
            "alt": "ONGPIN STREET (SCRIPT)",
            "driveId": "1ZZT4sJsVwTtJoH095KBUbJK9-vOG99Px",
            "format": "pdf"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1F6rdLYAgWsCagCzj_bHXhg2oTaGUTSeB=w960",
            "type": "image",
            "alt": "DREAMLAND (DOCUMENTARY SCRIPT)",
            "driveId": "1F6rdLYAgWsCagCzj_bHXhg2oTaGUTSeB",
            "format": "pdf"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1wCGzp7TrVIV6K60g5tGqfCLAA8iMo_x5=w960",
            "type": "image",
            "alt": "JEFFREY DEMURE SCRIPT",
            "driveId": "1wCGzp7TrVIV6K60g5tGqfCLAA8iMo_x5",
            "format": "pdf"
          }
        ]
      }
    ]
  },
  {
    "id": "campus",
    "title": "Campus productions",
    "client": "Student projects",
    "category": "Film & Video",
    "description": "Music videos, promotional films, a Christmas station ID and other student productions.",
    "cover": "https://lh3.googleusercontent.com/d/1daDb_leOho2bWVijGsKERCpHbXckCqEX=w960",
    "year": "2025",
    "role": [
      "Video production",
      "Video editing"
    ],
    "color": "#B9A5FF",
    "gallerySections": [
      {
        "id": "campus-1",
        "title": "Productions",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1daDb_leOho2bWVijGsKERCpHbXckCqEX=w960",
            "type": "image",
            "alt": "Journa Kaagapay Animation",
            "driveId": "1daDb_leOho2bWVijGsKERCpHbXckCqEX",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1NrNxdp-b-3uEvuKnfwzp5opD0-ApeB0X=w960",
            "type": "image",
            "alt": "UNO Music Video",
            "driveId": "1NrNxdp-b-3uEvuKnfwzp5opD0-ApeB0X",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1ae5HMY59xs_kFyMMIAS3B2ogMBQTkUMl=w960",
            "type": "image",
            "alt": "Christmas Station ID",
            "driveId": "1ae5HMY59xs_kFyMMIAS3B2ogMBQTkUMl",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1RXSFyZfiUgkBQTTe4MX3omx3YzJuFwDZ=w960",
            "type": "image",
            "alt": "COMMENTARY SHOW",
            "driveId": "1RXSFyZfiUgkBQTTe4MX3omx3YzJuFwDZ",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1lKd4WRsw2nV9PkEXBa076dA1M1emc1tY=w960",
            "type": "image",
            "alt": "Personal Project",
            "driveId": "1lKd4WRsw2nV9PkEXBa076dA1M1emc1tY",
            "format": "video"
          }
        ]
      },
      {
        "id": "campus-2",
        "title": "Promotional films",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1wCpEzucENFurQF0tgGushjgjRNW945PL=w960",
            "type": "image",
            "alt": "Promotional video · Cut 1",
            "driveId": "1wCpEzucENFurQF0tgGushjgjRNW945PL",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1ljf3gyU2fNHY-q-b9J0X9Y4UkFsMwhNp=w960",
            "type": "image",
            "alt": "Promotional video · Cut 2",
            "driveId": "1ljf3gyU2fNHY-q-b9J0X9Y4UkFsMwhNp",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1cRazxs47gVOF879fx-Kz-5g8z30sao6y=w960",
            "type": "image",
            "alt": "SDE",
            "driveId": "1cRazxs47gVOF879fx-Kz-5g8z30sao6y",
            "format": "video"
          }
        ]
      },
      {
        "id": "campus-3",
        "title": "Short videos",
        "media": [
          {
            "src": "https://lh3.googleusercontent.com/d/1coWkek8oUuhaVA7qJAFwAFTUH82sE3TU=w960",
            "type": "image",
            "alt": "SHORT FORM 1",
            "driveId": "1coWkek8oUuhaVA7qJAFwAFTUH82sE3TU",
            "format": "video"
          },
          {
            "src": "https://lh3.googleusercontent.com/d/1qGiFWj9g_hVsiQqUfrwDXQ0pNtFfzx2W=w960",
            "type": "image",
            "alt": "SHORT FROM 1.1",
            "driveId": "1qGiFWj9g_hVsiQqUfrwDXQ0pNtFfzx2W",
            "format": "video"
          }
        ]
      }
    ]
  }
];

export const projects: Project[] = collections.map(project => ({
  ...project,
  media: project.gallerySections.flatMap(section => section.media)
}));

export const categories = ["All", ...new Set(projects.map(project => project.category))];
