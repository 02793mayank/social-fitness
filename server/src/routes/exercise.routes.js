const express = require("express");
const router = express.Router();

const { getExercises, getExerciseById } = require("../controllers/exercise.controller");

router.get("/", getExercises);
router.get("/:id", getExerciseById);

module.exports = router;