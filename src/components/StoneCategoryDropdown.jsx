import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaCheck,
  FaChevronDown,
} from "react-icons/fa";

const optionGradients = [
  "from-cyan-500/18 via-white/12 to-emerald-400/18",
  "from-amber-400/18 via-white/12 to-rose-400/18",
  "from-indigo-500/18 via-white/12 to-sky-400/18",
  "from-lime-400/18 via-white/12 to-teal-400/18",
];

export default function StoneCategoryDropdown({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  const [
    isOpen,
    setIsOpen,
  ] = useState(false);

  const dropdownRef =
    useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setIsOpen(false);
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      closeOnOutsideClick
    );
    document.addEventListener(
      "keydown",
      closeOnEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        closeOnOutsideClick
      );
      document.removeEventListener(
        "keydown",
        closeOnEscape
      );
    };
  }, []);

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className="relative z-20"
    >
      <button
        type="button"
        onClick={() =>
          setIsOpen((current) => !current)
        }
        className="
        group
        flex
        w-full
        items-center
        justify-between
        gap-4
        rounded-2xl
        border
        border-white/45
        bg-gradient-to-br
        from-white/95
        via-sky-100/90
        to-emerald-100/90
        px-5
        py-4
        text-left
        shadow-xl
        shadow-slate-900/15
        outline-none
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:shadow-2xl
        focus-visible:ring-4
        focus-visible:ring-cyan-200/80
        "
      >
        <span>
          <span className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            Stone Type
          </span>
          <motion.span
            key={selectedCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              ease: "easeOut",
            }}
            className="mt-1 block text-xl font-bold text-slate-900"
          >
            {selectedCategory ||
              "Select category"}
          </motion.span>
        </span>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
          <FaChevronDown
            className={`text-sm transition-transform duration-300 ${
              isOpen
                ? "rotate-180"
                : "rotate-0"
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -8,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 10,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -8,
              scale: 0.98,
            }}
            transition={{
              duration: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
            absolute
            left-0
            right-0
            top-full
            overflow-hidden
            rounded-2xl
            border
            border-white/50
            bg-slate-950/85
            p-2
            shadow-2xl
            shadow-slate-950/30
            backdrop-blur-xl
            "
          >
            <div className="max-h-72 overflow-y-auto pr-1">
              {categories.map(
                (category, index) => {
                  const isSelected =
                    category ===
                    selectedCategory;

                  return (
                    <motion.button
                      type="button"
                      key={category}
                      onClick={() =>
                        selectCategory(
                          category
                        )
                      }
                      initial={{
                        opacity: 0,
                        x: -8,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.18,
                        delay: index * 0.025,
                      }}
                      className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      gap-3
                      rounded-xl
                      bg-gradient-to-r
                      ${
                        optionGradients[
                          index %
                            optionGradients.length
                        ]
                      }
                      px-4
                      py-3
                      text-left
                      font-semibold
                      text-white
                      transition-all
                      duration-200
                      hover:translate-x-1
                      hover:bg-white/15
                      ${
                        isSelected
                          ? "ring-2 ring-cyan-300/80"
                          : ""
                      }
                      `}
                    >
                      <span>
                        {category}
                      </span>

                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full transition-all duration-200 ${
                          isSelected
                            ? "bg-cyan-300 text-slate-950"
                            : "bg-white/10 text-transparent"
                        }`}
                      >
                        <FaCheck className="text-xs" />
                      </span>
                    </motion.button>
                  );
                }
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
