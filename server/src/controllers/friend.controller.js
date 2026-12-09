const User = require("../models/User");
const Friendship = require("../models/Friendship");

// Search users by username
exports.searchUsers = async (req, res) => {
    try {
        const { username } = req.query;

        if (!username || username.trim().length < 2) {
            return res.status(400).json({
                message: "Enter at least 2 characters"
            });
        }

        const users = await User.find({
            username: {
                $regex: username.trim(),
                $options: "i"
            },
            _id: { $ne: req.user.id }
        })
            .select("name username avatar")
            .limit(10);

        res.json(users);

    } catch (error) {
        console.error("error message:", error);
        res.status(500).json({ message: "Search failed" });
    }
};

// Send friend request
exports.sendRequest = async (req, res) => {
    try {
        const senderId = req.user.id;
        const receiverId = req.params.userId;

        if (senderId === receiverId) {
            return res.status(400).json({
                message: "You cannot add yourself"
            });
        }

        const receiver = await User.findById(receiverId);

        if (!receiver) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const userA = senderId < receiverId ? senderId : receiverId;
        const userB = senderId < receiverId ? receiverId : senderId;

        const existing = await Friendship.findOne({
            userA,
            userB
        });

        if (existing) {
            return res.status(409).json({
                message: "Friendship request already exists"
            });
        }

        const friendship = await Friendship.create({
            userA,
            userB,
            requestedBy: senderId,
            status: "pending"
        });

        res.status(201).json({
            message: "Friend request sent",
            friendship
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Friend request already exists"
            });
        }

        res.status(500).json({
            message: "Could not send friend request"
        });
    }
};

// Get incoming requests
exports.getRequests = async (req, res) => {
    try {
        const requests = await Friendship.find({
            $or: [
                { userA: req.user.id },
                { userB: req.user.id }
            ],
            status: "pending",
            requestedBy: { $ne: req.user.id }
        }).populate("requestedBy", "name username avatar");

        res.json(requests);

    } catch (error) {
        res.status(500).json({
            message: "Could not fetch requests"
        });
    }
};

// Accept or reject request
exports.respondRequest = async (req, res) => {
    try {
        const { action } = req.body;

        if (!["accept", "reject"].includes(action)) {
            return res.status(400).json({
                message: "Invalid action"
            });
        }

        const request = await Friendship.findOne({
            _id: req.params.id,
            $or: [
                { userA: req.user.id },
                { userB: req.user.id }
            ],
            status: "pending",
            requestedBy: { $ne: req.user.id }
        });

        if (!request) {
            return res.status(404).json({
                message: "Incoming request not found"
            });
        }

        request.status = action === "accept" ? "accepted" : "rejected";
        await request.save();

        res.json({
            message: `Friend request ${action}ed successfully`
        });

    } catch (error) {
        console.error("respond error message", error);
        res.status(500).json({
            message: "Could not update request"
        });
    }
};

// Get accepted friends
exports.getFriends = async (req, res) => {
    try {
        const friendships = await Friendship.find({
            $or: [
                { userA: req.user.id },
                { userB: req.user.id }
            ],
            status: "accepted"
        }).populate("userA userB", "name username avatar");

        const friends = friendships.map((friendship) =>
            friendship.userA._id.toString() === req.user.id
                ? friendship.userB
                : friendship.userA
        );

        res.json(friends);

    } catch (error) {
        res.status(500).json({
            message: "Could not fetch friends"
        });
    }
};