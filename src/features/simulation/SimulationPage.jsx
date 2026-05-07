import SimulationForm from "./SimulationForm.jsx";
import SimulationResults from "./SimulationResults.jsx";

export default function SimulationPage() {
  return (
    <main className="page">
      <header className="header">
        <h1>Monte Carlo simulacija rizika od povrede sportiste</h1>
        <p>
          Unesite parametre simulacije, pokrenite model i analizirajte dobijene
          rezultate.
        </p>
      </header>

      <SimulationForm />
      <SimulationResults />
    </main>
  );
}
