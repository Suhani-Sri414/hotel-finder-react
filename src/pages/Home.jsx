import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import Navbar from "../components/Navbar";
import HotelCard from "../components/HotelCard";
import Footer from "../components/Footer";
import { getHotels } from "../services/api";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    try {
      const data = await getHotels();
      setHotels(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch = hotel.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCity =
      city === "All" || hotel.location === city;

    return matchesSearch && matchesCity;
  });

  const cities = [
    "All",
    ...new Set(hotels.map((hotel) => hotel.location)),
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-24">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold">
            Find Your Perfect Stay
          </h1>

          <p className="text-xl mt-5 text-blue-100">
            Search from hundreds of hotels across India.
          </p>

          {/* Search + Filter */}
          <div className="mt-10 flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search hotels by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-white text-gray-700 rounded-xl px-5 py-4 shadow-lg border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
            />

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-white text-gray-700 rounded-xl px-5 py-4 shadow-lg border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              {cities.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Hotel Section */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <ClipLoader color="#2563EB" size={60} />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <h2 className="text-3xl font-bold text-gray-600">
                No Hotels Found 
              </h2>

              <p className="text-gray-500 mt-3">
                Try searching with another hotel name or city.
              </p>
            </div>
          )}

        </div>
      )}

      <Footer />
    </>
  );
}

export default Home;