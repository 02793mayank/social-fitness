const mongoose = require("mongoose");

const workoutTemplateSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        exercises: [
            {
                exerciseId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Exercise",
                    required: true
                },

                order: {
                    type: Number,
                    required: true
                },

                targetSets: {
                    type: Number,
                    required: true,
                    min: 1
                },

                targetReps: {
                    type: Number,
                    required: true,
                    min: 1
                },

                restSeconds: {
                    type: Number,
                    default: 60
                }
            }
        ],

        visibility: {
            type: String,
            enum: ["private", "friends", "public"],
            default: "private"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "WorkoutTemplate",
    workoutTemplateSchema
);