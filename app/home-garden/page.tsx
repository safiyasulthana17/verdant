export default function HomeGardenPage() {
  const plants = [
    "Tomato",
    "Chilli",
    "Mint",
    "Spinach",
    "Coriander",
  ];

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Home Garden
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {plants.map((plant) => (
          <div
            key={plant}
            className="bg-green-100 p-6 rounded-xl"
          >
            {plant}
          </div>
        ))}
      </div>
    </div>
  );
}