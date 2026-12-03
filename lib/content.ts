export type Variant = {
  id: string;
  name: string;
  line: string;
  price: string;
  liquid: string;
  cap: string;
};

export const variants: readonly Variant[] = [
  { id: "ambre", name: "Ambre", line: "Warm resin and dark honey.", price: "$180", liquid: "#d9892b", cap: "#c9a24b" },
  { id: "rosee", name: "Rosée", line: "Damask rose over white musk.", price: "$165", liquid: "#d8647f", cap: "#d9a08c" },
  { id: "vetiver", name: "Vétiver", line: "Green roots and cool smoke.", price: "$195", liquid: "#2f9c86", cap: "#4a4a52" },
];

export const notes = [
  {
    id: "top",
    layer: "Top",
    name: "Bergamot",
    text: "Pressed cold from Calabrian peel. Green, bitter, gone within the hour.",
    color: "#e6cf6e",
  },
  {
    id: "heart",
    layer: "Heart",
    name: "Iris & Rose",
    text: "Three-year-old orris root and Isparta rose. Dry and powdery, never jammy.",
    color: "#e07a96",
  },
  {
    id: "base",
    layer: "Base",
    name: "Amber & Oud",
    text: "Labdanum, smoked oud, a clean musk. Still on your scarf the next morning.",
    color: variants[0].liquid,
  },
] as const;

export const steps = [
  { id: "distill", value: 12, unit: "hours in copper", name: "Distill", text: "Petals and peel go into copper stills for twelve slow hours." },
  { id: "age", value: 90, unit: "days in oak", name: "Age", text: "The concentrate rests in oak for ninety days, away from light." },
  { id: "bottle", value: 400, unit: "flacons a batch", name: "Bottle", text: "Every flask is filled by hand and sealed with a weighted metal cap." },
] as const;
