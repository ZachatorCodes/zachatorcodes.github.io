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
  { caption: "Rafting", src: rafting, alt: "A yellow raft full of paddlers in helmets and life jackets crashing through whitewater past a large boulder" },
  { caption: "Kayaking", src: kayaking, alt: "A paddler in a green inflatable kayak punching through a churning whitewater rapid" },
  { caption: "Climbing", src: climbing, alt: "A smiling climber in a helmet and sunglasses takes a selfie on a rope, high above a turquoise lake and pine forest" },
  { caption: "Saxophone", src: sax, alt: "A jazz trio playing in a living room: an alto saxophonist in front, with an upright bassist and a second saxophonist beside a Jazz Night sign" },
  { caption: "Caving", src: caving, alt: "A caver in a helmet and muddy coveralls pulling along a rope through a dark, narrow cave passage" },
  { caption: "Snowboarding", src: snowboarding, alt: "A snowboarder in a blue jacket catching air off a snowy ridge above a pine forest" },
];

// Leave a value empty to show a placeholder; delete a row to hide it.
export const favorites: { label: string; value: string }[] = [
  { label: "River", value: "Cache la Poudre" },
  { label: "Ski spot", value: "Winter Park / Mary Jane" },
  { label: "Climbing area", value: "Banff" },
  { label: "Trail snack", value: "Peanut Butter Trailmix" },
  { label: "Dream trip", value: "New Zealand" },
];
