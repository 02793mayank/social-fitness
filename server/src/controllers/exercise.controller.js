const Exercise = require("../models/Exercise");

// GET /api/exercises
exports.getExercises = async (req, res) => {
    try {
        const {
            search,
            bodyPart,
            equipment,
            category,
            page = 1,
            limit = 20
        } = req.query;

        const filter = {};

        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }

        if (bodyPart) {
            filter.bodyPart = {
                $regex: bodyPart,
                $options: "i"
            };
        }

        if (equipment) {
            filter.equipment = {
                $regex: equipment,
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        const currentPage = Math.max(1, Number(page) || 1);
        const pageLimit = Math.min(
            100,
            Math.max(1, Number(limit) || 20)
        );

        const [exercises, total] = await Promise.all([
            Exercise.find(filter)
                .sort({ name: 1 })
                .skip((currentPage - 1) * pageLimit)
                .limit(pageLimit)
                .lean(),

            Exercise.countDocuments(filter)
        ]);

        res.status(200).json({
            exercises,
            pagination: {
                total,
                page: currentPage,
                limit: pageLimit,
                totalPages: Math.ceil(total / pageLimit)
            }
        });

    } catch (error) {
        console.error("GET EXERCISES ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch exercises"
        });
    }
};


// GET /api/exercises/:id
exports.getExerciseById = async (req, res) => {
    try {
        const exercise = await Exercise.findById(req.params.id);

        if (!exercise) {
            return res.status(404).json({
                message: "Exercise not found"
            });
        }

        res.status(200).json(exercise);

    } catch (error) {
        console.error("GET EXERCISE ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch exercise"
        });
    }
};