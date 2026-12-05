const files = import.meta.glob(
  "../assets/{logos,images/spg,images/secret-plate,images/mantoou}/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}",
  { eager: true, import: "default" }
);

// img("secret-plate", "d1") finds the file whatever its extension
export function img(folder, name) {
  const match = Object.keys(files).find((path) => {
    const parts = path.split("/");
    const file = parts.at(-1).replace(/\.[^.]+$/, "");
    return parts.at(-2) === folder && file.toLowerCase() === name.toLowerCase();
  });
  return match ? files[match] : null;
}