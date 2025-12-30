import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <section
        className="relative min-h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505691938895-1758d7feb511')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
      
        <div className="absolute inset-0 bg-black/50"></div>

        
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Nice & Comfortable Place
          </h1>

          <p className="mt-4 max-w-xl mx-auto">
            Enjoy luxury rooms with modern facilities.
          </p>

          <Link to="/room">
            <button className="mt-6 px-8 py-3 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition">
              Get Started
            </button>
          </Link>
        </div>
      </section>

      
      <section className="p-6 md:p-12 bg-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Explore Our Rooms
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          <div className="overflow-hidden rounded-xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
              alt="Luxury Room"
              className="w-full aspect-[4/3] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c"
              alt="Modern Room"
              className="w-full aspect-[4/3] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
              alt="Premium Room"
              className="w-full aspect-[4/3] object-cover hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </section>
    </>
  );
};

export default Home;
