export default function FarmerPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Farmer Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-green-100 p-6 rounded-xl">
          <h2 className="text-xl font-semibold">
            Crop Planning
          </h2>
          <p>
            Plan crops based on soil and climate.
          </p>
        </div>

        <div className="bg-blue-100 p-6 rounded-xl">
          <h2 className="text-xl font-semibold">
            Weather Alerts
          </h2>
          <p>
            View upcoming rainfall and temperature.
          </p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-xl">
          <h2 className="text-xl font-semibold">
            Fertilizer Guide
          </h2>
          <p>
            Get nutrient recommendations.
          </p>
        </div>
      </div>
    </div>
  );
}