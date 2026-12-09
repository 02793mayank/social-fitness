const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
    {
        sourceId: {
            type: String,
            required: true,
            unique: true,
            index: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        bodyPart: String,
        equipment: String,
        target: String,
        secondaryMuscles: [String],
        category: String,
        description: String,
        instructions: [String],
        femaleVariant: String,
        textSource: String,

        videoUrl: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Exercise", exerciseSchema);