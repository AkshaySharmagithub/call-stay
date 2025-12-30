const rooms = [
  {
    title: "Deluxe Room",
    desc: "Spacious deluxe room with modern interiors and premium comfort.",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  },
  {
    title: "Luxury Suite",
    desc: "Luxury suite featuring elegant design, living area and great views.",
    img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
  },
  {
    title: "Premium Room",
    desc: "Premium room with cozy ambience, perfect for a relaxing stay.",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  },
];

const Room = () => {
  return (
    <section className="p-6 md:p-12 bg-white min-h-screen">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Rooms
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room, index) => (
          <div
            key={index}
            className="group bg-gray-100 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={room.img}
                alt={room.title}
                className="
                  w-full
                  aspect-[4/3]
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-500
                "
              />
            </div>

            {/* Content */}
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-3">
                {room.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {room.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Room;
