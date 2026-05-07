import ScenarioTable from "./utils/ScenarioTable";
import SimulationCharts from "./utils/SimulationCharts";
import SummaryCards from "./utils/SummaryCards";
import { useSelector } from "react-redux";

export default function SimulationResults() {
  const { result, loading, error } = useSelector((state) => state.simulation);

  if (loading) {
    return <p className="info">Simulacija se izvršava...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!result) {
    return null;
  }

  return (
    <section className="results">
      <SummaryCards result={result} />
      <SimulationCharts result={result} />
      <ScenarioTable scenarios={result.intensityScenarioResults} />
    </section>
  );
}
