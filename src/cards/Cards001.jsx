import { useParams, useNavigate } from "react-router-dom";

export default function Cards001() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white px-8 pt-10">
      <button
        onClick={() => navigate("/gift")}
        className="mb-6 text-green-700 font-semibold hover:underline"
      >
        ← Back to Gift Cards
      </button>
      <h1 className="text-3xl font-bold">Card #{id}</h1>
    </div>
  );
}