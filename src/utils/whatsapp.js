export function reservationLink(number, d) {
  const message = [
    "Hello, I would like to request a table reservation.",
    "",
    `Customer Name: ${d.name}`,
    `Customer Phone: ${d.phone}`,
    `Restaurant: ${d.brand}`,
    `Branch: ${d.branch}`,
    `Date: ${d.date}`,
    `Time: ${d.time}`,
    `Number of Guests: ${d.guests}`,
    `Occasion: ${d.occasion || "Not specified"}`,
    "",
    "Please confirm the availability of a table. Thank you.",
  ].join("\n");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}