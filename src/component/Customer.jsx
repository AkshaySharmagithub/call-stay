const happyCustomers = [
  {
    review:
      "Amazing experience! Rooms were clean, comfortable and the service was excellent.",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
  },
  {
    review:
      "Loved the ambience and hospitality. Definitely recommended for family stays.",
    img: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
  },
  {
    review:
      "Great location, luxury rooms and friendly staff. Will visit again!",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  },
];

const sadCustomers = [
  {
    review:
      "Room service was slow and the experience could be improved.",
    
    img: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
  },
  {
    review:
      "The stay was average and cleanliness needs more attention.",
    
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
];

const Customer = () => {
  return (
    <section className="p-6 md:p-12 bg-gray-100">
    
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Happy Customers
      </h2>

      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-24">
        {happyCustomers.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
          
            <div className="overflow-hidden">
              <img
                src={item.img}
                alt="Happy customer experience"
                className="
                  w-full
                  aspect-[4/3]
                  object-cover
                  hover:scale-105
                  transition
                  duration-500
                "
              />
            </div>

            <div className="p-8 text-center">
              <p className="text-gray-600 text-sm italic leading-relaxed">
                “{item.review}”
              </p>
            </div>
          </div>
        ))}
      </div>

    
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-600">
        Sad Customers
      </h2>

      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2">
        {sadCustomers.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
          
            <div className="overflow-hidden">
              <img
                src={item.img}
                alt="Sad customer experience"
                className="
                  w-full
                  aspect-[4/3]
                  object-cover
                  grayscale
                  hover:scale-105
                  transition
                  duration-500
                "
              />
            </div>

            <div className="p-8 text-center">
              <p className="text-gray-600 text-sm italic leading-relaxed">
                “{item.review}”
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Customer;
