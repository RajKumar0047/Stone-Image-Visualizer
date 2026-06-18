const stoneFiles = import.meta.glob(
  "../assets/stones/**/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
  }
);

const locationFiles = import.meta.glob(
  "../assets/locations/**/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
  }
);

export function getStoneData() {
  const categories = {};

  Object.entries(stoneFiles).forEach(
    ([path, url]) => {
      const parts = path.split("/");

      const category =
        parts[3];

      const fileName =
        parts[4];

      const stoneName =
        fileName.replace(
          /\.[^/.]+$/,
          ""
        );

      if (
        !categories[
          category
        ]
      ) {
        categories[
          category
        ] = [];
      }

      categories[
        category
      ].push({
        name: stoneName,
        image: url,
      });
    }
  );

  return categories;
}

export function getLocationData() {
  return locationFiles;
}