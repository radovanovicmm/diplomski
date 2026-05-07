import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function SimulationCharts({ result }) {
  const injuryByDayData = result.cumulativeInjuryProbabilityByDay.map(
    (value, index) => ({
      day: index + 1,
      probability: Number((value * 100).toFixed(2)),
    }),
  );

  const fatiguePathData = result.sampleFatiguePath.map((value, index) => ({
    day: index + 1,
    fatigue: Number(value.toFixed(2)),
  }));

  const intensityScenarioData = result.intensityScenarioResults.map(
    (scenario) => ({
      intensity: scenario.meanIntensity,
      probability: Number((scenario.injuryProbability * 100).toFixed(2)),
    }),
  );

  return (
    <>
      <ChartCard title="Kumulativna verovatnoća povrede kroz vreme">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart
            data={injuryByDayData}
            margin={{ top: 5, right: 20, left: 20, bottom: 30 }}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="day"
              label={{ value: "Dan", position: "insideBottom", offset: -5 }}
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
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Primer jedne simulacije: zamor kroz dane">
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={fatiguePathData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              label={{ value: "Dan", position: "insideBottom", offset: -5 }}
            />
            <YAxis
              label={{
                value: "Umor",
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
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Uticaj prosečnog intenziteta na verovatnoću povrede">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={intensityScenarioData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="intensity" />
            <YAxis />
            <Tooltip
              labelFormatter={(value) => `Intenzitet: ${value.toFixed(2)}`}
              formatter={(value) => [
                `${value.toFixed(2)}%`,
                "Verovatnoća povrede",
              ]}
            />
            <Bar dataKey="probability" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </>
  );
}

function ChartCard({ title, children }) {
  return (
    <section className="card chart-card">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
