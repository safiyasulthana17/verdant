"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadDataset } from "../lib/loadDataset";
import { recommendCrop, CropRow } from "../lib/recommendCrop";

export default function Home() {
  const [dataset, setDataset] = useState<CropRow[]>([]);

  const [location, setLocation] = useState("");

  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");

  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [ph, setPh] = useState("");
  const [rainfall, setRainfall] = useState("");

  const [recommendation, setRecommendation] = useState({
    crop: "No recommendation yet",
    confidence: "-",
    yield: "-",
    profit: "-",
    fertilizer: "-",
    irrigation: "-",
    harvest: "-",
  });

  useEffect(() => {
    async function fetchData() {
      const data = await loadDataset();
      setDataset(data);
    }

    fetchData();
  }, []);

  const handleRecommendation = () => {
    if (!dataset.length) {
      alert("Dataset not loaded yet");
      return;
    }

    const result = recommendCrop(
      dataset,
      Number(nitrogen),
      Number(phosphorus),
      Number(potassium),
      Number(temperature),
      Number(humidity),
      Number(ph),
      Number(rainfall)
    );

    if (result) {
      setRecommendation({
        crop: result.label,
        confidence: "95%",
        yield: "Based on dataset",
        profit: "Estimated",
        fertilizer: "NPK Recommended",
        irrigation: "As per crop needs",
        harvest: "90-150 Days",
      });

      const history = JSON.parse(
        localStorage.getItem("history") || "[]"
      );

      history.push({
        crop: result.label,
        location,
        date: new Date().toLocaleString(),
      });

      localStorage.setItem(
        "history",
        JSON.stringify(history)
      );
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-green-900 text-white p-6">
        <h1 className="text-3xl font-bold mb-10">
          🌱 Verdant
        </h1>

        <nav className="space-y-3">
          <Link
            href="/"
            className="block bg-green-700 p-3 rounded-lg"
          >
            Overview
          </Link>

          <Link
            href="/farmer"
            className="block p-3 hover:bg-green-800 rounded-lg"
          >
            Farmer
          </Link>

          <Link
            href="/home-garden"
            className="block p-3 hover:bg-green-800 rounded-lg"
          >
            Home Garden
          </Link>

          <Link
            href="/nursery"
            className="block p-3 hover:bg-green-800 rounded-lg"
          >
            Nursery
          </Link>

          <Link
            href="/assistant"
            className="block p-3 hover:bg-green-800 rounded-lg"
          >
            Assistant
          </Link>

          <Link
            href="/history"
            className="block p-3 hover:bg-green-800 rounded-lg"
          >
            History
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-4xl font-bold mb-8">
          Crop Recommendation System
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-6">
              Farm Information
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
                className="w-full border p-3 rounded-lg"
              />

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="number"
                  placeholder="Nitrogen"
                  value={nitrogen}
                  onChange={(e) =>
                    setNitrogen(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />

                <input
                  type="number"
                  placeholder="Phosphorus"
                  value={phosphorus}
                  onChange={(e) =>
                    setPhosphorus(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />

                <input
                  type="number"
                  placeholder="Potassium"
                  value={potassium}
                  onChange={(e) =>
                    setPotassium(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Temperature °C"
                  value={temperature}
                  onChange={(e) =>
                    setTemperature(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />

                <input
                  type="number"
                  placeholder="Humidity %"
                  value={humidity}
                  onChange={(e) =>
                    setHumidity(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="pH"
                  value={ph}
                  onChange={(e) =>
                    setPh(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />

                <input
                  type="number"
                  placeholder="Rainfall (mm)"
                  value={rainfall}
                  onChange={(e) =>
                    setRainfall(e.target.value)
                  }
                  className="border p-3 rounded-lg"
                />
              </div>

              <button
                onClick={handleRecommendation}
                className="w-full bg-green-700 hover:bg-green-800 text-white p-4 rounded-lg font-semibold"
              >
                Recommend Crop
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-6">
              Recommendation
            </h3>

            <div className="bg-green-100 p-5 rounded-xl space-y-2">
              <h4 className="text-3xl font-bold capitalize">
                {recommendation.crop}
              </h4>

              <p>
                <strong>Confidence:</strong>{" "}
                {recommendation.confidence}
              </p>

              <p>
                <strong>Expected Yield:</strong>{" "}
                {recommendation.yield}
              </p>

              <p>
                <strong>Profit Estimate:</strong>{" "}
                {recommendation.profit}
              </p>

              <p>
                <strong>Fertilizer Plan:</strong>{" "}
                {recommendation.fertilizer}
              </p>

              <p>
                <strong>Irrigation:</strong>{" "}
                {recommendation.irrigation}
              </p>

              <p>
                <strong>Harvest Window:</strong>{" "}
                {recommendation.harvest}
              </p>
            </div>

            <div className="mt-6 bg-blue-50 p-4 rounded-xl">
              <h4 className="font-semibold mb-2">
                Current Inputs
              </h4>

              <p>Location: {location || "-"}</p>
              <p>N: {nitrogen || "-"}</p>
              <p>P: {phosphorus || "-"}</p>
              <p>K: {potassium || "-"}</p>
              <p>Temperature: {temperature || "-"} °C</p>
              <p>Humidity: {humidity || "-"} %</p>
              <p>pH: {ph || "-"}</p>
              <p>Rainfall: {rainfall || "-"} mm</p>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              Dataset Records Loaded: {dataset.length}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}