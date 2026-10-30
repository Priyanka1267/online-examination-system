import api from "./api";

const resultService = {
  getAllResults: async () => {
    const response = await api.get("/results");
    return response.data;
  },

  getResultById: async (id) => {
    const response = await api.get(`/results/${id}`);
    return response.data;
  },

  getStudentResults: async (studentId) => {
    const response = await api.get(`/results/student/${studentId}`);
    return response.data;
  },
};

export default resultService;