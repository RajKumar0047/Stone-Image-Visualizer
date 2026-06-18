import { AnimatePresence, motion } from "framer-motion";

export default function StoneGallery({
  stones,
  selectedStone,
  setSelectedStone,
}) {
  return (
    <div
      className="
      grid
      grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      auto-rows-max
      content-start
      items-start
      gap-4
      m-4
      min-h-0
      flex-1
      overflow-y-auto
      pr-1
      "
    >
      <AnimatePresence>
        {stones.map((stone, index) => {
          const isSelected =
            selectedStone?.name ===
            stone.name;

          return (
            <motion.button
              type="button"
              layout
              key={stone.name}
              onClick={() =>
                setSelectedStone(stone)
              }
              initial={{
                opacity: 0,
                y: 14,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -10,
                scale: 0.95,
              }}
              whileHover={{
                y: -3,
                scale: 1.02,
              }}
              whileTap={{ scale: 0.97 }}
              transition={{
                duration: 0.25,
                delay: index * 0.015,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`
              group
              relative
              w-full
              self-start
              aspect-square
              cursor-pointer
              overflow-hidden
              rounded-xl
              bg-white/15
              p-1
              shadow-lg
              outline-none
              transition-shadow
              duration-300
              focus-visible:ring-4
              focus-visible:ring-cyan-200
              ${
                isSelected
                  ? "shadow-cyan-500/30"
                  : "shadow-slate-950/10"
              }
              `}
            >
              <img
                src={stone.image}
                alt={stone.name}
                className={`
                h-full
                w-full
                rounded-lg
                object-cover
                transition-all
                duration-500
                ease-out
                group-hover:scale-105
                ${
                  isSelected
                    ? "scale-[1.03] brightness-110"
                    : "scale-100 brightness-95"
                }
                `}
              />

              <motion.span
                layout
                className={`
                pointer-events-none
                absolute
                inset-0
                rounded-xl
                border-4
                transition-colors
                duration-300
                ${
                  isSelected
                    ? "border-cyan-300"
                    : "border-white/10"
                }
                `}
              />

              {isSelected && (
                <motion.span
                  layoutId="selected-stone-glow"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-4 ring-cyan-200/45"
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 30,
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </AnimatePresence>

      <motion.div
        layout
        className="
        w-full
        self-start
        aspect-square
        bg-white/80
        rounded-xl
        flex
        items-center
        justify-center
        font-bold
        text-slate-700
        shadow-lg
        "
      >
        Coming Soon
      </motion.div>
    </div>
  );
}
