import { img } from "./images";

export const brands = [
  {
    id: "the-secret-plate",
    name: "The Secret Plate",
    intro: "An intimate dining experience.",
    logo: img("logos", "secret-plate"),
    image: img("secret-plate", "d5"),
    video: "/opening-logo.mp4",
    branches: [
      { id: "kharghar", name: "Kharghar", location: "Kharghar", live: true, phone: "+91 93200 29216", whatsapp: "919320029216" },
      { id: "belapur", name: "Belapur", location: "Belapur", live: false, phone: null, whatsapp: null },
    ],
  },
  {
    id: "mantoou",
    name: "Mantoou",
    intro: "A distinct dining experience with its own character.",
       logo: img("logos", "mantoou"),
    image: img("mantoou", "mantoou-brand"),
    video: null,
    branches: [
      { id: "belapur", name: "Belapur", location: "Belapur", live: true, phone: "+91 93200 29216", whatsapp: "919320029216" },
      { id: "kharghar", name: "Kharghar", location: "Kharghar", live: false, phone: null, whatsapp: null },
      { id: "vashi", name: "Vashi", location: "Vashi", live: false, phone: null, whatsapp: null },
    ],
  },
];