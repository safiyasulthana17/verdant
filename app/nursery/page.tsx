export default function NurseryPage() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Nursery Management
      </h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-green-200">
            <th className="border p-3">Plant</th>
            <th className="border p-3">Stock</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border p-3">Mango</td>
            <td className="border p-3">120</td>
          </tr>

          <tr>
            <td className="border p-3">Guava</td>
            <td className="border p-3">80</td>
          </tr>

          <tr>
            <td className="border p-3">Banana</td>
            <td className="border p-3">150</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}