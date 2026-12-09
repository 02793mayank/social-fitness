import API from "./axios";

export const registerUser = async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async (credential) => {
    const response = await API.post("/auth/login", credential);
    return response.data;
};
