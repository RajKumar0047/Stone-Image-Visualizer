export default function NoPreview() {
  return (
    <div className="w-full h-[600px] rounded-3xl bg-gray-700 backdrop-blur-md flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">
          No Preview Available
        </h2>

        <p className="text-white/70 mt-2">
          Render image not found for this stone.
        </p>
      </div>
    </div>
  );
}