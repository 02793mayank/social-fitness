import api from "./axios";

// Create a workout template
export const createTemplate = async (templateData) => {
    const response = await api.post("/templates", templateData);
    return response.data;
};

// Get all my workout templates
export const getMyTemplates = async () => {
    const response = await api.get("/templates/my");
    return response.data;
};