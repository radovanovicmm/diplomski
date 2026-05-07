import "../../App2.css";

import {
  Activity,
  AlertTriangle,
  BarChart3,
  Info,
  Play,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDispatch, useSelector } from "react-redux";
import { useMemo, useState } from "react";

import { runSimulation } from "../../store/simulationSlice";

const initialParams = {
  days: 30,
  simulations: 10000,
  meanIntensity: 6,
  stdIntensity: 1,
  meanRecovery: 8,
  stdRecovery: 1,
  meanStress: 2,
  stdStress: 0.5,
  meanTolerance: 14,
  stdTolerance: 3,
  meanPredisposition: 1,
  stdPredisposition: 0.3,
  alpha: 0.5,
  beta: 0.4,
  gamma: 0.3,
  lambda: 0.6,
};

export default function SimulationDiagrams() {
  const dispatch = useDispatch();
  const [form, setForm] = useState(initialParams);

  const { result, loading, error } = useSelector((state) => state.simulation);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: Number(value),
    }));
  };

  const probabilityChartData =
    result?.cumulativeInjuryProbabilityByDay?.map((value, index) => ({
      day: index + 1,
      probability: Number((value * 100).toFixed(2)),
    })) || [];

  const fatigueChartData =
    result?.sampleFatiguePath?.map((value, index) => ({
      day: index + 1,
      fatigue: Number(value.toFixed(2)),
    })) || [];

  const scenarioChartData =
    result?.intensityScenarioResults?.map((item) => ({
      intensity: item.meanIntensity,
      probability: Number((item.injuryProbability * 100).toFixed(2)),
      fatigue: Number(item.averageFinalFatigue.toFixed(2)),
    })) || [];

  const risk = getRisk(result?.injuryProbability || 0);

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(runSimulation(form));
  };

  return (
    <div className="page">
      <header className="header">
        <div className="logo">
          <Activity size={34} />
        </div>

        <div>
          <h1>Monte Carlo simulacija rizika od povrede sportiste</h1>
          <p>
            Model za procenu akumulacije zamora i verovatnoće povrede kroz
            vreme.
          </p>
        </div>

        <div className="model-card">
          <div className="model-title">
            <strong>O modelu</strong>
            <Info size={18} />
          </div>
          <p>
            Model simulira dnevni zamor sportiste na osnovu intenziteta,
            oporavka, stresa i predispozicije.
          </p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="layout">
        <aside className="sidebar card">
          <h2>
            <Zap size={22} />
            Parametri simulacije
          </h2>

          <div className="form-grid">
            <Input
              label="Broj dana"
              name="days"
              value={form.days}
              onChange={handleChange}
            />
            <Input
              label="Broj simulacija"
              name="simulations"
              value={form.simulations}
              onChange={handleChange}
            />
            <Input
              label="μ intenzitet"
              name="meanIntensity"
              value={form.meanIntensity}
              onChange={handleChange}
            />
            <Input
              label="σ intenzitet"
              name="stdIntensity"
              value={form.stdIntensity}
              onChange={handleChange}
            />
            <Input
              label="μ oporavak"
              name="meanRecovery"
              value={form.meanRecovery}
              onChange={handleChange}
            />
            <Input
              label="σ oporavak"
              name="stdRecovery"
              value={form.stdRecovery}
              onChange={handleChange}
            />
            <Input
              label="μ stres"
              name="meanStress"
              value={form.meanStress}
              onChange={handleChange}
            />
            <Input
              label="σ stres"
              name="stdStress"
              value={form.stdStress}
              onChange={handleChange}
            />
            <Input
              label="μ tolerancija"
              name="meanTolerance"
              value={form.meanTolerance}
              onChange={handleChange}
            />
            <Input
              label="σ tolerancija"
              name="stdTolerance"
              value={form.stdTolerance}
              onChange={handleChange}
            />
            <Input
              label="μ predispozicija"
              name="meanPredisposition"
              value={form.meanPredisposition}
              onChange={handleChange}
            />
            <Input
              label="σ predispozicija"
              name="stdPredisposition"
              value={form.stdPredisposition}
              onChange={handleChange}
            />
            <Input
              label="α"
              name="alpha"
              value={form.alpha}
              onChange={handleChange}
            />
            <Input
              label="β"
              name="beta"
              value={form.beta}
              onChange={handleChange}
            />
            <Input
              label="γ"
              name="gamma"
              value={form.gamma}
              onChange={handleChange}
            />
            <Input
              label="λ"
              name="lambda"
              value={form.lambda}
              onChange={handleChange}
            />
          </div>

          <button className="primary-btn" type="submit">
            <Play size={18} />
            {"Pokreni simulaciju"}
          </button>

          <div className="parameter-note">
            <h3>Opis parametara</h3>
            <p>
              α, β, γ i λ određuju uticaj intenziteta, oporavka, stresa i
              predispozicije na akumulaciju zamora.
            </p>
          </div>
        </aside>

        <section className="content">
          {!result ? (
            <div className="empty card">
              Pokreni simulaciju da bi se prikazali rezultati.
            </div>
          ) : (
            <>
              <section className="card">
                <h2>
                  <BarChart3 size={22} />
                  Rezultati simulacije
                </h2>

                <div className="stats-grid">
                  <StatCard
                    title="Verovatnoća povrede"
                    value={`${(result.injuryProbability * 100).toFixed(2)}%`}
                    className="blue"
                  />
                  <StatCard
                    title="Rizik od povrede"
                    value={risk.label}
                    className={risk.className}
                  />
                  <StatCard
                    title="Prosečan finalni zamor"
                    value={result.averageFinalFatigue.toFixed(2)}
                    className="green"
                  />
                  <StatCard
                    title="Std. devijacija zamora"
                    value={result.stdDevFinalFatigue.toFixed(2)}
                    className="purple"
                  />
                </div>

                <div className="info-strip">
                  <Info size={17} />
                  {(result.injuryProbability * 100).toFixed(2)}% simulacija je
                  dovelo do povrede u okviru {form.days} dana.
                </div>
              </section>

              <section className="charts-grid">
                <ChartCard title="Kumulativna verovatnoća povrede kroz vreme">
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={probabilityChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="day"
                        label={{
                          value: "Dan",
                          position: "insideBottom",
                          offset: -5,
                        }}
                      />
                      <YAxis
                        label={{
                          value: "Verovatnoća povrede",
                          angle: -90,
                          position: "center",
                          dx: -20,
                        }}
                      />
                      <Tooltip
                        labelFormatter={(label) => `Dan: ${label}`}
                        formatter={(value) => [
                          `${value.toFixed(2)}%`,
                          "Verovatnoća povrede",
                        ]}
                      />
                      <Line
                        type="monotone"
                        dataKey="probability"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Primer jedne simulacije: zamor kroz dane">
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={fatigueChartData}>
                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis
                        dataKey="day"
                        label={{
                          value: "Dan",
                          position: "insideBottom",
                          offset: -5,
                        }}
                      />
                      <YAxis
                        label={{
                          value: "Zamor",
                          angle: -90,
                          position: "center",
                          dx: -20,
                        }}
                      />
                      <Tooltip
                        labelFormatter={(label) => `Dan: ${label}`}
                        formatter={(value) => [`${value.toFixed(2)}%`, "Zamor"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="fatigue"
                        stroke="#7c3aed"
                        strokeWidth={3}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Uticaj prosečnog intenziteta na verovatnoću povrede">
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={scenarioChartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="intensity"
                        label={{
                          value: "Intezitet",
                          position: "insideBottom",
                          offset: -5,
                        }}
                      />
                      <YAxis
                        label={{
                          value: "Verovatnoća povrede",
                          angle: -90,
                          position: "center",
                          dx: -20,
                        }}
                      />

                      <Tooltip
                        labelFormatter={(value) =>
                          `Intenzitet: ${value.toFixed(2)}`
                        }
                        formatter={(value) => [
                          `${value.toFixed(2)}%`,
                          "Verovatnoća povrede",
                        ]}
                      />
                      <Bar dataKey="probability" fill="#2563eb" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartCard>

                <ConclusionCard result={result} params={form} risk={risk} />
              </section>

              <section className="card">
                <h2>Tabela scenarija</h2>

                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Scenario</th>
                        <th>μ intenzitet</th>
                        <th>μ oporavak</th>
                        <th>μ stres</th>
                        <th>Dani</th>
                        <th>Verovatnoća</th>
                        <th>Prosečan zamor</th>
                        <th>Std. dev.</th>
                        <th>Rizik</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.intensityScenarioResults.map((item, index) => {
                        const itemRisk = getRisk(item.injuryProbability);

                        return (
                          <tr key={index}>
                            <td>{item.scenarioName}</td>
                            <td>{item.meanIntensity.toFixed(2)}</td>
                            <td>{item.meanRecovery}</td>
                            <td>{item.meanStress}</td>
                            <td>{item.days}</td>
                            <td>
                              {(item.injuryProbability * 100).toFixed(2)}%
                            </td>
                            <td>{item.averageFinalFatigue.toFixed(2)}</td>
                            <td>{item.stdDevFinalFatigue.toFixed(2)}</td>
                            <td>
                              <span
                                className={`risk-pill ${itemRisk.className}`}
                              >
                                {itemRisk.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}
        </section>
      </form>
    </div>
  );
}

function Input({ label, name, value, onChange }) {
  return (
    <label className="input-group">
      <span>{label}</span>
      <input
        type="number"
        step="0.01"
        name={name}
        value={value}
        onChange={onChange}
      />
    </label>
  );
}

function StatCard({ title, value, className }) {
  return (
    <div className={`stat-card ${className}`}>
      <p>{title}</p>
      <strong>{value}</strong>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="chart-card card">
      <h3>
        <TrendingUp size={18} />
        {title}
      </h3>
      {children}
    </div>
  );
}

function ConclusionCard({ result, params, risk }) {
  return (
    <div className="conclusion-card card">
      <h3>
        <AlertTriangle size={18} />
        Zaključak simulacije
      </h3>

      <p>
        Na osnovu sprovedene Monte Carlo simulacije, procenjena verovatnoća
        povrede iznosi{" "}
        <strong>{(result.injuryProbability * 100).toFixed(2)}%</strong>, što
        ukazuje na <strong>{risk.label.toLowerCase()}</strong>.
      </p>

      <p>
        Prosečan finalni zamor iznosi{" "}
        <strong>{result.averageFinalFatigue.toFixed(2)}</strong>, dok standardna
        devijacija iznosi{" "}
        <strong>{result.stdDevFinalFatigue.toFixed(2)}</strong>.
      </p>

      <h4>Preporuke</h4>
      <ul>
        <li>Smanjiti prosečni intenzitet treninga.</li>
        <li>Poboljšati oporavak između treninga.</li>
        <li>Pratiti akumulaciju zamora u prvim danima ciklusa.</li>
      </ul>
    </div>
  );
}

function getRisk(probabilityRaw) {
  const probability = probabilityRaw * 100;
  if (probability < 30) {
    return { label: "NIZAK RIZIK", className: "low-risk" };
  }

  if (probability < 70) {
    return { label: "UMEREN RIZIK", className: "medium-risk" };
  }

  return { label: "VISOK RIZIK", className: "high-risk" };
}
