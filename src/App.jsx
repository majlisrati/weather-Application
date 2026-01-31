import { useState } from "react";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // 🔑 WeatherAPI key
  const API_KEY = "7467e3254c5347ae967191406262701";

  const getWeather = async () => {
    if (!city) return;

    try {
      setError("");
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-800">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          🌦 Weather App
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={getWeather}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-center font-medium">{error}</p>
        )}

        {weather && (
          <div className="mt-6 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              {weather.location.name}, {weather.location.country}
            </h2>

            <img
              src={weather.current.condition.icon}
              alt="weather icon"
              className="mx-auto"
            />

            <p className="text-5xl font-bold text-blue-600 mt-2">
              {Math.round(weather.current.temp_c)}°C
            </p>

            <p className="text-gray-600 mt-2">
              {weather.current.condition.text}
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Feels like: {weather.current.feelslike_c}°C | Humidity: {weather.current.humidity}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
