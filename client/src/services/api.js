import axios from "axios";

// axios instance with base URL

const api = axios.create(
    {
        baseURL: "http://localhost:5000",
    }
);


export const getAllNotes = () => api.get("/notes");
export const getaNote = (id) => api.get(`/notes/${id}`);
export const createNote = (note) => api.post("/notes", note);
export const updateNote = (id, note) => api.put(`/notes/${id}`, note);

export default api; 