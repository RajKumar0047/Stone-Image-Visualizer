import Header from "./components/Header";
import PreviewPanel from "./components/PreviewPanel";
import RoomSelector from "./components/RoomSelector";
import StoneGallery from "./components/StoneGallery";
import StoneCategoryDropdown from "./components/StoneCategoryDropdown";
import pageBg from "./assets/backgrounds/Main-bg.png";
// import sidebarBg from "./assets/backgrounds/Render-Right-side-Stone-type-Bg.png";

import useStoneVisualizer from "./hooks/useStoneVisualizer";

import { findPreviewImage } from "./utils/previewMatcher";

function App() {
  const {
    categories,
    stones,

    selectedCategory,
    selectedStone,
    selectedRoom,

    setSelectedCategory,
    setSelectedStone,
    setSelectedRoom,
  } = useStoneVisualizer();

  const rooms = [
    "Bathroom",
    "Kitchen",
    "LivingRoom",
  ];

  const previewImage =
    selectedStone
      ? findPreviewImage(
        selectedRoom,
        selectedStone.name
      )
      : null;

  return (
    <div
      className="
      h-screen
      bg-cover
      bg-center
      pt-0
      p-3
      sm:p-4
      overflow-hidden
      flex
      flex-col
      "
      style={{
        backgroundImage: `url(${pageBg})`
      }}
    >
      <Header />

      <div
        className="
        max-w-[1700px]
        w-full
        flex-1
        min-h-0
        mx-auto
        grid
        grid-rows-[minmax(0,1fr)_minmax(0,1fr)]
        lg:grid-rows-none
        lg:grid-cols-[1.6fr_1fr]
        gap-4
        xl:gap-8
        p-4
        xl:p-6
        rounded-3xl
        backdrop-blur-xl
        bg-white/10
        shadow-2xl
        "
      >
        {/* LEFT SIDE */}

        <div className="min-h-0 flex flex-col">
          <PreviewPanel
            imagePath={previewImage}
            room={selectedRoom}
          />

          <RoomSelector
            rooms={rooms}
            selectedRoom={
              selectedRoom
            }
            setSelectedRoom={
              setSelectedRoom
            }
          />
        </div>

        {/* RIGHT SIDE */}

        <div
          className="
          p-4
          xl:p-6
          min-h-0
          flex
          flex-col
          rounded-3xl
          border-2
          border-white
          overflow-hidden
          "
          style={{
            backgroundImage: "url(${sidebarBg})",
            backgroundSize:
              "cover",
          }}
        >
          <StoneCategoryDropdown
            categories={categories}
            selectedCategory={
              selectedCategory
            }
            setSelectedCategory={
              setSelectedCategory
            }
          />

          <StoneGallery
            stones={stones}
            selectedStone={
              selectedStone
            }
            setSelectedStone={
              setSelectedStone
            }
          />
        </div>
      </div>
    </div>
  );
}

export default App;
