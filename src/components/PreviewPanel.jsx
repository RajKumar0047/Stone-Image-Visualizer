import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NoPreview from "./NoPreview";

export default function PreviewPanel({
  imagePath,
  room,
}) {
  const [
    hasError,
    setHasError,
  ] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [imagePath]);

  const handleError = (e) => {
    setHasError(true);
  };

  return (
    <div className="relative flex-1 min-h-0 overflow-hidden rounded-3xl bg-slate-950/30 shadow-2xl">
      <AnimatePresence mode="wait">
        {imagePath && !hasError ? (
          <motion.img
            key={imagePath}
            src={imagePath}
            alt={room}
            onError={handleError}
            initial={{
              opacity: 0,
              scale: 1.035,
              filter: "blur(10px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              scale: 0.985,
              filter: "blur(8px)",
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 h-full w-full rounded-3xl object-cover"
          />
        ) : (
          <motion.div
            key="fallback-preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 flex items-center justify-center rounded-3xl bg-white/80"
          >
            <NoPreview />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={room}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute bottom-5 left-5 rounded-full bg-white/90 px-5 py-2 font-semibold text-slate-800 shadow-lg"
      >
        {room}
      </motion.div>
    </div>
  );
}
