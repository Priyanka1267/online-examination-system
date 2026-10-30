import api from "./api";

const questionService = {
  getAllQuestions: async () => {
    const response = await api.get("/questions");
    return response.data;
  },

  getQuestionById: async (id) => {
    const response = await api.get(`/questions/${id}`);
    return response.data;
  },

  createQuestion: async (question) => {
    const response = await api.post("/questions", question);
    return response.data;
  },

  updateQuestion: async (id, question) => {
    const response = await api.put(`/questions/${id}`, question);
    return response.data;
  },

  deleteQuestion: async (id) => {
    const response = await api.delete(`/questions/${id}`);
    return response.data;
  },
};

export default questionService;