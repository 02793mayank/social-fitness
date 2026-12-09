import API from "./axios";
// Automatically attach JWT to every request

const authConfig = () => ({
    headers: {

        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

// search users
export const searchUsers = async (username) => {
    const response = await API.get(`/friends/search?username=${encodeURIComponent(username)}`, authConfig());
    return response.data;

};

// send friend request 
export const sendFriendRequest = async (userId) => {
    const response = await API.post(`/friends/request/${userId}`, {}, authConfig());
    return response.data;
};

// get incoming requests

export const getFriendRequests = async () => {
    const response = await API.get("/friends/requests", authConfig());
    return response.data;
};

// accept or reject request
export const respondToRequest = async (id, action) => {
    const response = await API.patch(`/friends/${id}/respond`, { action }, authConfig());
    return response.data;
}

// get friends
export const getFriends = async () => {
    const response = await API.get("/friends", authConfig());
    return response.data;
}