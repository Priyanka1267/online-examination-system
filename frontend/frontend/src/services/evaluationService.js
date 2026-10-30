import api from "./api";

const evaluationService = {
  evaluateExam: async (data) => {
    const response = await api.post("/evaluation/evaluate", data);
    return response.data;
  },

  getEvaluation: async (id) => {
    const response = await api.get(`/evaluation/${id}`);
    return response.data;
  },
};

export default evaluationService;