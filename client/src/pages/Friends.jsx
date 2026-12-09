import { useEffect, useState } from "react";

import {
    searchUsers,
    sendFriendRequest,
    getFriendRequests,
    respondToRequest,
    getFriends
} from "../api/friend.api";

function Friends() {
    const [username, setUsername] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [requests, setRequests] = useState([]);
    const [friends, setFriends] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const loadData = async () => {
        try {
            const [requestData, friendData] = await Promise.all([
                getFriendRequests(),
                getFriends()
            ]);

            setRequests(requestData);
            setFriends(friendData);
        } catch (error) {
            setMessage("Could not load friends data");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();

        if (username.trim().length < 2) {
            setMessage("Enter at least 2 characters");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const data = await searchUsers(username);
            setSearchResults(data);

            if (data.length === 0) {
                setMessage("No users found");
            }
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Search failed"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSendRequest = async (userId) => {
        try {
            await sendFriendRequest(userId);
            setMessage("Friend request sent successfully!");

            setSearchResults((prev) =>
                prev.filter((user) => user._id !== userId)
            );
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Request failed"
            );
        }
    };

    const handleRespond = async (id, action) => {
        try {
            await respondToRequest(id, action);
            await loadData();

            setMessage(`Friend request ${action}ed`);
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Action failed"
            );
        }
    };

    return (
        <div style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>

            <h1>Friends</h1>
            <p>Connect with people and stay motivated together.</p>

            {message && <p>{message}</p>}

            {/* SEARCH USERS */}
            <section>
                <h2>Find People</h2>

                <form onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Search by username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Searching..." : "Search"}
                    </button>
                </form>

                {searchResults.map((user) => (
                    <div key={user._id}>
                        <span>
                            {user.name} (@{user.username})
                        </span>

                        <button onClick={() => handleSendRequest(user._id)}>
                            Add Friend
                        </button>
                    </div>
                ))}
            </section>

            <hr />

            {/* INCOMING REQUESTS */}
            <section>
                <h2>Friend Requests ({requests.length})</h2>

                {requests.length === 0 && <p>No pending requests</p>}

                {requests.map((request) => (
                    <div key={request._id}>
                        <span>
                            {request.requestedBy?.name} (@
                            {request.requestedBy?.username})
                        </span>

                        <button
                            onClick={() => handleRespond(request._id, "accept")}
                        >
                            Accept
                        </button>

                        <button
                            onClick={() => handleRespond(request._id, "reject")}
                        >
                            Reject
                        </button>
                    </div>
                ))}
            </section>

            <hr />

            {/* FRIENDS LIST */}
            <section>
                <h2>My Friends ({friends.length})</h2>

                {friends.length === 0 && <p>No friends added yet</p>}

                {friends.map((friend) => (
                    <div key={friend._id}>
                        {friend.name} (@{friend.username})
                    </div>
                ))}
            </section>

        </div>
    );
}

export default Friends;