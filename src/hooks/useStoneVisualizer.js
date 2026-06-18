import { useEffect, useState }
from "react";

import {
  getStoneData,
} from "../utils/imageLoader";

export default function useStoneVisualizer() {
  const [
    stoneData,
    setStoneData,
  ] = useState({});

  const [
    categories,
    setCategories,
  ] = useState([]);

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState("");

  const [
    stones,
    setStones,
  ] = useState([]);

  const [
    selectedStone,
    setSelectedStone,
  ] = useState(null);

  const [
    selectedRoom,
    setSelectedRoom,
  ] = useState("Bathroom");

  useEffect(() => {
    const data =
      getStoneData();

    setStoneData(data);

    const categoryNames =
      Object.keys(data);

    setCategories(
      categoryNames
    );

    if (
      categoryNames.length
    ) {
      const first =
        categoryNames[0];

      setSelectedCategory(
        first
      );

      setStones(
        data[first]
      );

      setSelectedStone(
        data[first][0]
      );
    }
  }, []);

  useEffect(() => {
    if (
      stoneData[
        selectedCategory
      ]
    ) {
      setStones(
        stoneData[
          selectedCategory
        ]
      );

      setSelectedStone(
        stoneData[
          selectedCategory
        ][0]
      );
    }
  }, [
    selectedCategory,
    stoneData,
  ]);

  return {
    categories,
    stones,

    selectedCategory,
    selectedStone,
    selectedRoom,

    setSelectedCategory,
    setSelectedStone,
    setSelectedRoom,
  };
}