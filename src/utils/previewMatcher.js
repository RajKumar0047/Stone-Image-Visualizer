import { getLocationData } from "./imageLoader";

const locationFiles = getLocationData();

export function findPreviewImage(
  room,
  stoneName
) {
  if (!stoneName) return null;

  const normalizedStone = stoneName
    .toLowerCase()
    .replaceAll(" ", "-");

  const roomPrefixes = {
    Bathroom: "bathroom",
    Kitchen: "counter-top",
    LivingRoom: "livingroom",
  };

  const roomPrefix =
    roomPrefixes[room];

  const match = Object.entries(
    locationFiles
  ).find(([path]) => {
    const filename = path
      .split("/")
      .pop()
      .toLowerCase();

    return (
      filename.includes(
        normalizedStone
      ) &&
      filename.includes(roomPrefix)
    );
  });

  return match ? match[1] : null;
}