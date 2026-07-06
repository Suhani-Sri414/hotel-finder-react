import { useLocation, useNavigate } from "react-router-dom";

function HotelDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const hotel = state?.hotel;

  if (!hotel) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">Hotel not found!</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
      >
        ← Back
      </button>

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="w-full h-[450px] object-cover rounded-2xl"
      />

      <div className="mt-8">

        <h1 className="text-4xl font-bold">{hotel.name}</h1>

        <div className="flex gap-6 mt-4 text-lg">
          <p>📍 {hotel.location}</p>
          <p>⭐ {hotel.rating}</p>
          <p className="text-blue-600 font-bold">
            ₹ {hotel.price} / night
          </p>
        </div>

        <p className="mt-6 text-gray-600 leading-8">
          {hotel.description}
          <h2 className="text-2xl font-bold mt-12 mb-5">
  Gallery
</h2>

<div className="grid grid-cols-2 md:grid-cols-4 gap-4">

  {hotel.photos.map((photo, index) => (

    <img
      key={index}
      src={photo}
      alt=""
      className="rounded-xl h-44 w-full object-cover hover:scale-105 transition"
    />

  ))}

</div>
        </p>

        <button className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700">
          Book Now
        </button>

      </div>
    </div>
  );
}

export default HotelDetails;