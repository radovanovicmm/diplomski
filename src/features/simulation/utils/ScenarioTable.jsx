export default function ScenarioTable({ scenarios = [] }) {
  return (
    <section className="card">
      <h3>Tabela scenarija</h3>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Scenario</th>
              <th>μ intenzitet</th>
              <th>μ oporavak</th>
              <th>μ stres</th>
              <th>Dani</th>
              <th>Verovatnoća povrede</th>
              <th>Prosečan zamor</th>
              <th>Std. dev.</th>
            </tr>
          </thead>

          <tbody>
            {scenarios.map((scenario) => (
              <tr key={scenario.scenarioName}>
                <td>{scenario.scenarioName}</td>
                <td>{scenario.meanIntensity.toFixed(2)}</td>
                <td>{scenario.meanRecovery}</td>
                <td>{scenario.meanStress}</td>
                <td>{scenario.days}</td>
                <td>{(scenario.injuryProbability * 100).toFixed(2)}%</td>
                <td>{scenario.averageFinalFatigue.toFixed(2)}</td>
                <td>{scenario.stdDevFinalFatigue.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
