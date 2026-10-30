import api from "./api";

const examService = {
  getAllExams: async () => {
    const response = await api.get("/exams");
    return response.data;
  },

  getExamById: async (id) => {
    const response = await api.get(`/exams/${id}`);
    return response.data;
  },

  createExam: async (exam) => {
    const response = await api.post("/exams", exam);
    return response.data;
  },

  updateExam: async (id, exam) => {
    const response = await api.put(`/exams/${id}`, exam);
    return response.data;
  },

  deleteExam: async (id) => {
    const response = await api.delete(`/exams/${id}`);
    return response.data;
  },

  getExamQuestions: async (id) => {
    const response = await api.get(`/exams/${id}/questions`);
    return response.data;
  },

  getExamResults: async (id) => {
    const response = await api.get(`/exams/${id}/results`);
    return response.data;
  },
};

export default examService;