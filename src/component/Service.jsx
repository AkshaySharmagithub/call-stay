const services = [
  {
    title: "Free Wi-Fi",
    desc: "Enjoy high-speed internet access in all rooms and common areas.",
    img: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc",
  },
  {
    title: "Food & Dining",
    desc: "Delicious multi-cuisine meals with in-room dining service.",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
  },
  {
    title: "Room Cleaning",
    desc: "Daily housekeeping to ensure a clean and comfortable stay.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
];

const Service = () => {
  return (
    <section className="p-6 md:p-12 bg-gray-100 min-h-screen">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            
            <div className="overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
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

            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;
