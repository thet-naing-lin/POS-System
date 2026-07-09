import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["test"],
    queryFn: async () => {
      const res = await axios.get("/api/v1/test");
      return res.data;
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Cold Drink Shop POS
        </h1>
        <p className="text-gray-500 mb-6">Piece 1 — Project Setup</p>

        {isLoading && (
          <div className="text-blue-600">Connecting to backend...</div>
        )}

        {error && (
          <div className="text-red-600 bg-red-50 p-4 rounded">
            Backend not reachable. Make sure <code>php artisan serve</code> is
            running.
          </div>
        )}

        {data && (
          <div className="text-green-600 bg-green-50 p-4 rounded">
            <p className="font-semibold">{data.message}</p>
            <p className="text-sm text-green-500 mt-1">{data.db}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
