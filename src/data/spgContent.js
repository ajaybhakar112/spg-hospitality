import { img } from "./images";

export const mission =
  "To bring people together over thoughtfully prepared Asian-Indian cuisine and seafood, served with genuine warmth in a refined setting.";

export const vision =
  "To grow SPG Hospitality into a family of distinctive dining brands, each with its own character and a shared commitment to quality and hospitality.";

export const founder = {
  name: "Rajbir Singh",
  role: "Founder, SPG Hospitality",
  bio: `With a distinguished career spanning India and Europe, Rajbir Singh brings years of culinary experience and professional kitchen leadership to the hospitality industry.

His journey has taken him through some of the most diverse culinary environments, from Bengaluru and Mumbai to Berlin, Germany. Throughout his career, he has held positions including Head Chef, Executive Chef, and Consultant Chef, developing his expertise across different restaurant concepts and dining experiences.

His professional journey includes leadership roles at Bombay Cafe in Berlin, The Royal Senate Boutique Hotel in Bengaluru, and Suraapana Brewing Company & Global Kitchen.

Today, his experience and passion for the culinary arts continue to shape his approach to food, hospitality, and creating memorable dining experiences.

At SPG Hospitality, his vision is to bring together exceptional food, thoughtful hospitality, and distinctive restaurant concepts that create lasting impressions on every guest.`,
  experience: [
    { period: "Mar 2021 – Present", role: "Consultant Chef", place: "Spice Laundry & TAFE Tea House, Mumbai" },
    { period: "Dec 2020 – Mar 2021", role: "Consultant Chef", place: "Brew59 Microbrewery & Global Kitchen, Belgaum" },
    { period: "Jan 2020 – Dec 2020", role: "Executive Chef", place: "Suraapana Brewing Company & Global Kitchen, Bengaluru" },
    { period: "Aug 2018 – Oct 2019", role: "Head Chef", place: "Bombay Cafe, Berlin" },
    { period: "Jun 2016 – Aug 2018", role: "Executive Chef", place: "The Royal Senate Boutique Hotel, Bengaluru" },
  ],
  photo: img("spg", "p2"),
  gallery: [img("spg", "p1")],
  video: null, // change to "/founder.mp4" if that file is in public
};

// Videos for the "Our Story in Motion" section on the home page.
// Put each video file in the /public folder, then list it here.
// Optional: add poster: "/cover.jpg" to show a cover image.
export const videos = [
  { title: "The Secret Plate Reel", src: "/reel.mp4" },
  { title: "Behind the Kitchen", src: "/video2.mp4" },
  { title: "An Evening With Us", src: "/video3.mp4" },
];