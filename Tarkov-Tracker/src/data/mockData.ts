import {HideoutModule} from "../types";

export const hideoutModules: HideoutModule[] = [
  {
    id: "vents_1",
    name: "Vents (Ventilación)",
    level: 1,
    requirements: [
      { type: "item", value: "Bolts", count: 2 },
      { type: "item", value: "Screw Nuts", count: 2 },
      { type: "item", value: "Ruble", count: 25000 }
    ]
  },
  {
    id: "security_1",
    name: "Security",
    level: 1,
    requirements: [
      { type: "item", value: "Construction Measuring Tape", count: 1 },
      { type: "item", value: "Ruble", count: 20000 }
    ]
  }
];