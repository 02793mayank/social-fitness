const WorkoutTemplate = require("../models/WorkoutTemplate");
const Exercise = require("../models/Exercise");

// CREATE WORKOUT TEMPLATE
exports.createTemplate = async (req, res) => {
    try {
        const { name, exercises, visibility } = req.body;

        if (!name || !Array.isArray(exercises) || exercises.length === 0) {
            return res.status(400).json({
                message: "Name and exercises are required"
            });
        }

        // Validate exercise IDs
        const exerciseIds = exercises.map(item => item.exerciseId);

        if (new Set(exerciseIds).size !== exerciseIds.length) {
            return res.status(400).json({
                message: "Duplicate exercises are not allowed"
            });
        }

        const validExercises = await Exercise.countDocuments({
            _id: { $in: exerciseIds }
        });

        if (validExercises !== exerciseIds.length) {
            return res.status(400).json({
                message: "One or more exercises do not exist"
            });
        }

        const template = await WorkoutTemplate.create({
            name,
            createdBy: req.user.id,
            visibility: visibility || "private",
            exercises: exercises.map((item, index) => ({
                exerciseId: item.exerciseId,
                order: index + 1,
                targetSets: item.targetSets,
                targetReps: item.targetReps,
                restSeconds: item.restSeconds ?? 60
            }))
        });

        res.status(201).json({
            message: "Workout template created",
            template
        });

    } catch (error) {
        console.error("CREATE TEMPLATE ERROR:", error);

        res.status(500).json({
            message: "Failed to create workout template"
        });
    }
};

// GET MY TEMPLATES
exports.getMyTemplates = async (req, res) => {
    try {
        const templates = await WorkoutTemplate.find({
            createdBy: req.user.id
        })
            .populate("exercises.exerciseId")
            .sort({ createdAt: -1 });

        res.json(templates);

    } catch (error) {
        console.error("GET TEMPLATES ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch templates"
        });
    }
};