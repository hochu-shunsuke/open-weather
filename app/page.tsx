"use client";
import { useState } from "react";

export default function Home() {
  const [lat, setLat] = useState(35.6895);
  const [lon, setLon] = useState(139.692);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
      if (!res.ok) throw new Error("天気情報の取得に失敗しました");
      const data = await res.json();
      setWeather(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <main className="flex w-full max-w-2xl flex-col items-center p-4">
        <input
          type="number"
          value={lat}
          onChange={e => setLat(Number(e.target.value))}
          placeholder="緯度 latitude (例: 35.6895)"
          className="mt-4 p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          value={lon}
          onChange={e => setLon(Number(e.target.value))}
          placeholder="経度 longitude (例: 139.692)"
          className="mt-4 p-2 border border-gray-300 rounded"
        />
        <button
          className="mt-4 px-4 py-2 bg-white text-black rounded"
          onClick={fetchWeather}
          disabled={loading}
        >
          {loading ? "取得中..." : "今の天気は"}
        </button>
        {error && <p className="mt-4 text-red-500">{error}</p>}
        {weather && !weather.error && (
          <div className="mt-6 text-center">
            <h2 className="text-xl font-bold mb-2">{weather.name}の天気</h2>
            <p>気温: {weather.main.temp}°C</p>
            <p>天気: {weather.weather[0].description}</p>
            <p>湿度: {weather.main.humidity}%</p>
          </div>
        )}
      </main>
    </div>
  );
}
