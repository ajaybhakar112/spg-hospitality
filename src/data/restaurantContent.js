import { img } from "./images";

const sp = (names) => names.map((name) => img("secret-plate", name));

export const restaurantContent = {
  "the-secret-plate": {
    tagline: "A culinary secret, unveiled.",
    carousel: sp(["d5", "d4", "d2", "d15", "TUC_7242", "TUC_7538", "TUC_7543", "TUC_7579", "TUC_6954", "d3"]),
    signatureDishes: sp(["d5", "d16", "d13", "d17", "d19", "TUC_7429"]).map((image) => ({ name: "", image })),
    ambience: sp(["interior", "int2", "d6", "hotel"]),
    menuPages: sp(["menu1", "menu2", "menu3", "menu4"]),
    liveMusic: {
      branches: ["kharghar"],            // only these branch pages show the section
      title: "Live Singing",
      tagline: "Dinner is better with a song",
      days: ["Wed", "Fri", "Sat", "Sun"],
      time: "",                          // e.g. "8:00 PM onwards". Leave empty to hide
      text: "Join us at our Kharghar branch for live singing, alongside the food and the evening.",
      images: sp(["live1", "live2", "live3"]),
    },
  },
  mantoou: {
    tagline: "A culinary secret, unveiled.",
    carousel: sp(["d5", "d4", "d2", "d15", "TUC_7242", "TUC_7538", "TUC_7543", "TUC_7579", "TUC_6954", "d3"]),
    signatureDishes: sp(["d5", "d16", "d13", "d17", "d19", "TUC_7429"]).map((image) => ({ name: "", image })),
    ambience: sp(["interior", "int2", "d6", "hotel"]),
    menuPages: sp(["menu1", "menu2", "menu3", "menu4"]),
  },
};