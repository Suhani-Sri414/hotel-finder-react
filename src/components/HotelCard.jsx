import { useNavigate } from "react-router-dom";
import { useState } from "react";

function HotelCard({ hotel }) {
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300">

      <div className="relative">

        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="w-full h-56 object-cover"
        />

        <button
          onClick={() => setFavorite(!favorite)}
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg text-xl"
        >
          {favorite ? "❤️" : "🤍"}
        </button>

      </div>

      <div className="p-5">

        <div className="flex justify-between">

          <h2 className="text-xl font-bold truncate">
            {hotel.name}
          </h2>

          <span className="bg-yellow-100 px-2 rounded-lg">
            ⭐ {hotel.rating}
          </span>

        </div>

        <p className="text-gray-500 mt-2">
          📍 {hotel.location}
        </p>

        <p className="text-blue-600 text-2xl font-bold mt-3">
          ₹ {hotel.price}
        </p>

        <button
          onClick={() =>
            navigate(`/hotel/${hotel.id}`, {
              state: { hotel },
            })
          }
          className="mt-5 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
        >
          View Details
        </button>

      </div>
    </div>
  );
}

export default HotelCard;