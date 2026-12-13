import type { ImageMetadata } from "astro";
import kayaking from "../assets/about/kayaking.jpg";
import rafting from "../assets/about/rafting.jpg";
import sax from "../assets/about/sax.jpg";
import climbing from "../assets/about/climbing.jpg";
import caving from "../assets/about/caving.jpg";
import snowboarding from "../assets/about/snowboarding.jpg";

// Content for the About page. Keep it fun: code and work live on the
// homepage and the résumé.
//
// To add a photo, put it in src/assets/about/, import it at the top of this
// file, and set `src` (and a real `alt`) on its entry below. Entries without
// `src` show a dashed placeholder box.

export const intro =
  "When I'm not at my computer, you can usually find me rafting a river, shredding the slopes, climbing a mountain, and playing some jazz tunes on my sax.";

export interface Photo {
  /** Which photo goes here; not shown on the page */
  caption: string;
  /** Describes the photo for screen readers; required once `src` is set */
  alt: string;
  src?: ImageMetadata;
}

// The first photo is the large tile beside the favorites card; the other five
// make up the row underneath.
export const photos: Photo[] = [
  { caption: "Rafting", src: rafting, alt: "" },
  { caption: "Kayaking", src: kayaking, alt: "" },
  { caption: "Climbing", src: climbing, alt: "" },
  { caption: "Saxophone", src: sax, alt: "" },
  { caption: "Caving", src: caving, alt: "" },
  { caption: "Snowboarding", src: snowboarding, alt: "" },
];

// Leave a value empty to show a placeholder; delete a row to hide it.
export const favorites: { label: string; value: string }[] = [
  { label: "River", value: "Cache la Poudre" },
  { label: "Ski spot", value: "Winter Park / Mary Jane" },
  { label: "Climbing area", value: "Banff" },
  { label: "Trail snack", value: "Peanut Butter Trailmix" },
  { label: "Dream trip", value: "New Zealand" },
];
