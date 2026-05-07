import axios from "axios";

export const simulationApi = {
  runSimulation: async (payload) => {
    const response = await axios.post(`/api/simulation/run`, payload);
    return response.data;
  },
};
