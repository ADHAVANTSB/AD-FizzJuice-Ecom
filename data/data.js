import { assetPath } from "@/lib/assetPath";

export const flavorTextures = {
  lemonLime: assetPath("/labels/lemon-lime.webp"),
  grape: assetPath("/labels/grape.webp"),
  blackCherry: assetPath("/labels/cherry.webp"),
  strawberryLemonade: assetPath("/labels/strawberry.webp"),
  watermelon: assetPath("/labels/watermelon.webp"),
};

export const flavors = [
  { flavor: "blackCherry", color: "#710523", name: "Black Cherry" },
  { flavor: "grape", color: "#572981", name: "Grape Goodness" },
  { flavor: "lemonLime", color: "#164405", name: "Lemon Lime" },
  {
    flavor: "strawberryLemonade",
    color: "#690B3D",
    name: "Strawberry Lemonade",
  },
  { flavor: "watermelon", color: "#4B7002", name: "Watermelon Crush" },
];
