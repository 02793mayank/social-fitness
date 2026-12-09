const mongoose = require("mongoose");
const friendshipSchema = new mongoose.Schema(
    {
        userA: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        userB: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        requestedBy: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            required: true
        },
        status: {
            type: String,
            enum: ["pending", "accepted", "rejected"],
            default: "pending"
        }
    },
    { timestamps: true }
);
// prevent duplicate friendship records
friendshipSchema.index(
    { userA: 1, userB: 1 },
    { unique: true }
);
module.exports = mongoose.model("Friendship", friendshipSchema);