import { useEffect, useState } from "react";

function App() {
  const [catalog, setCatalog] = useState(null);
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, revRes] = await Promise.all([
          fetch("http://127.0.0.1:8000/catalog/report"),
          fetch("http://127.0.0.1:8000/reviewer/summary"),
        ]);
        const catalogData = await catRes.json();
        const reviewData = await revRes.json();
        setCatalog(catalogData);
        setReview(reviewData);
      } catch (err) {
        console.error("Erro ao buscar dados:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <div className="p-10 text-gray-500 text-center">Carregando dados...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">Q3 Automata Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">📦 Relatório de Catálogo</h2>
          <ul className="space-y-2 text-gray-600">
            <li>Total de itens: {catalog.total_items}</li>
            <li>Ativos: {catalog.active_items}</li>
            <li>Pausados: {catalog.paused_items}</li>
            <li>Mais pausados: {catalog.most_paused.join(", ")}</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">⭐ Relatório de Avaliações</h2>
          <ul className="space-y-2 text-gray-600">
            <li>Total de avaliações: {review.total_reviews}</li>
            <li>Média: {review.avg_rating}</li>
            <li>Mais elogiado: {review.most_common_praise}</li>
            <li>Mais reclamado: {review.most_common_complaint}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
