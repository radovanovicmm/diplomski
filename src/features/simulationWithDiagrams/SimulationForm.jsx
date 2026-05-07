import { Play, Zap } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { runSimulation } from "../../store/simulationSlice";
import { useState } from "react";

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

export default function SimulationForm() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.simulation);
  const [form, setForm] = useState(initialParams);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: Number(value),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(runSimulation(form));
  };
  return (
    <form onSubmit={handleSubmit}>
      <aside className="sidebar card">
        <h2>
          <Zap size={22} />
          Parametri simulacije
        </h2>

        <div className="form-grid">
          <NumberInput
            label="Broj dana"
            name="days"
            value={form.days}
            onChange={handleChange}
          />
          <NumberInput
            label="Broj simulacija"
            name="simulations"
            value={form.simulations}
            onChange={handleChange}
          />
          <NumberInput
            label="μ intenzitet"
            name="meanIntensity"
            value={form.meanIntensity}
            onChange={handleChange}
          />
          <NumberInput
            label="σ intenzitet"
            name="stdIntensity"
            value={form.stdIntensity}
            onChange={handleChange}
          />
          <NumberInput
            label="μ oporavak"
            name="meanRecovery"
            value={form.meanRecovery}
            onChange={handleChange}
          />
          <NumberInput
            label="σ oporavak"
            name="stdRecovery"
            value={form.stdRecovery}
            onChange={handleChange}
          />
          <NumberInput
            label="μ stres"
            name="meanStress"
            value={form.meanStress}
            onChange={handleChange}
          />
          <NumberInput
            label="σ stres"
            name="stdStress"
            value={form.stdStress}
            onChange={handleChange}
          />
          <NumberInput
            label="μ tolerancija"
            name="meanTolerance"
            value={form.meanTolerance}
            onChange={handleChange}
          />
          <NumberInput
            label="σ tolerancija"
            name="stdTolerance"
            value={form.stdTolerance}
            onChange={handleChange}
          />
          <NumberInput
            label="μ predispozicija"
            name="meanPredisposition"
            value={form.meanPredisposition}
            onChange={handleChange}
          />
          <NumberInput
            label="σ predispozicija"
            name="stdPredisposition"
            value={form.stdPredisposition}
            onChange={handleChange}
          />
          <NumberInput
            label="α"
            name="alpha"
            value={form.alpha}
            onChange={handleChange}
          />
          <NumberInput
            label="β"
            name="beta"
            value={form.beta}
            onChange={handleChange}
          />
          <NumberInput
            label="γ"
            name="gamma"
            value={form.gamma}
            onChange={handleChange}
          />
          <NumberInput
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
    </form>
  );
}

function NumberInput({ label, name, value, onChange }) {
  return (
    <label className="field">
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
