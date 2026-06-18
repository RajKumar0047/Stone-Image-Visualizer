export function createStoneThumbnail(
  category,
  stone
) {
  const extensions = [
    "jpg",
    "jpeg",
    "png",
    "webp",
  ];

  return `/assets/stones/${category}/${stone}.jpg`;
}

export function createRoomPreview(
  room,
  stone
) {
  switch (room) {
    case "Bathroom":
      return `/assets/locations/Bathroom/Bathroom-${stone}.png`;

    case "Kitchen":
      return `/assets/locations/Kitchen/Counter-Top-${stone}.png`;

    case "LivingRoom":
      return `/assets/locations/LivingRoom/Livingroom-${stone}.png`;

    default:
      return "";
  }
}