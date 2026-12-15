import sneaker from "../src/assets/sneakers.png";
import sandal from "../src/assets/sandals.png";
import heel from "../src/assets/heels.png";
import formalShoe from "../src/assets/formal shoe.png";

/* feaatured shoes imports */
import risii from "../src/assets/risii-featured.png";
import decoWomen from "../src/assets/deco-women-featured.png";
import formalShoeFeatured from "../src/assets/formal-shoe-featured.png";
import havanaFeaturedHeel from "../src/assets/heels-havana-featured.png";

export const items = [
  {
    id: crypto.randomUUID(),
    img: sneaker,
    name: "sneakers",
    description: "View Collection",
    alt: "A photo of a sneakers",
  },
  {
    id: crypto.randomUUID(),
    img: sandal,
    name: "sandals",
    description: "View Colection",
    alt: "A sandals photo",
  },
  {
    id: crypto.randomUUID(),
    img: heel,
    name: "heels",
    description: "View Collection",
    alt: "A photo of a heel",
  },
  {
    id: crypto.randomUUID(),
    img: formalShoe,
    name: "formal shoe",
    description: "View Collection",
    alt: "A photo of a formal shoe",
  },
];

/* featured images here */
export const featured_items = [
  {
    id: crypto.randomUUID(),
    img: risii,
    name: "sneakers",
    rating: "⭐⭐⭐⭐⭐",
    alt: "A photo of a rissii sneakers",
  },
  {
    id: crypto.randomUUID(),
    img: decoWomen,
    name: "heels",
    rating: "⭐⭐⭐⭐⭐",
    alt: "A photo of a deco women heels",
  },
  {
    id: crypto.randomUUID(),
    img: formalShoeFeatured,
    name: "formal shoe",
    rating: "⭐⭐⭐⭐⭐",
    alt: "A photo of a formal",
  },
  {
    id: crypto.randomUUID(),
    img: havanaFeaturedHeel,
    name: "heels",
    rating: "⭐⭐⭐⭐⭐",
    alt: "A photo of a heel",
  },
];
