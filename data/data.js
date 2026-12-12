import sneaker from "../src/assets/sneakers.png";
import sandal from "../src/assets/sandals.png";
import heel from "../src/assets/heels.png";
import formalShoe from "../src/assets/formal shoe.png";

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
