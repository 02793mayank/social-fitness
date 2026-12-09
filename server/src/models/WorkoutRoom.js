const mongoose = require("mongoose");

const workoutRoomSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        creatorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        members: [
            {
                userId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true
                },

                joinedAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ],

        maxParticipants: {
            type: Number,
            default: 5,
            min: 1,
            max: 5
        },

        activeSessionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "WorkoutSession",
            default: null
        },

        status: {
            type: String,
            enum: ["open", "closed"],
            default: "open"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("WorkoutRoom", workoutRoomSchema);