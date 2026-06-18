export default function RoomSelector({
  rooms,
  selectedRoom,
  setSelectedRoom,
}) {
  return (
    <div className="flex gap-3 mt-5">
      {rooms.map((room) => (
        <button
          key={room}
          onClick={() => setSelectedRoom(room)}
          className={`flex-1 py-3 rounded-xl
          ${
            selectedRoom === room
              ? "bg-sky-300"
              : "bg-blue-600"
          }
          text-white`}
        >
          {room}
        </button>
      ))}
    </div>
  );
}