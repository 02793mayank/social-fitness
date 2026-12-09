const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

const Exercise = require("../models/Exercise");

const JSON_DIR = path.join(
    __dirname,
    "../../data/exercises/json"
);

const VIDEO_DIR = path.join(
    __dirname,
    "../../data/exercises/videos"
);

const importExercises = async () => {
    try {
        const files = fs.readdirSync(JSON_DIR)
            .filter(file => file.endsWith(".json"));

        const operations = [];
        let missingVideos = 0;
        let invalidFiles = 0;

        for (const file of files) {
            try {
                const filePath = path.join(JSON_DIR, file);
                const exercise = JSON.parse(
                    fs.readFileSync(filePath, "utf8")
                );

                const sourceId = path.parse(file).name;
                const videoFile = `${sourceId}.mp4`;

                const videoExists = fs.existsSync(
                    path.join(VIDEO_DIR, videoFile)
                );

                if (!videoExists) missingVideos++;

                operations.push({
                    updateOne: {
                        filter: { sourceId },
                        update: {
                            $set: {
                                sourceId,
                                name: exercise.name,
                                bodyPart: exercise.bodyPart,
                                equipment: exercise.equipment,
                                target: exercise.target,
                                secondaryMuscles: exercise.secondaryMuscles || [],
                                category: exercise.category,
                                description: exercise.description || "",
                                instructions: exercise.instructions || [],
                                femaleVariant: exercise.femaleVariant || "",
                                textSource: exercise.textSource || "",
                                videoUrl: videoExists
                                    ? `/exercise-videos/${videoFile}`
                                    : ""
                            }
                        },
                        upsert: true
                    }
                });

            } catch (error) {
                invalidFiles++;
                console.error(`Invalid file: ${file}`, error.message);
            }
        }

        if (operations.length > 0) {
            const result = await Exercise.bulkWrite(
                operations,
                { ordered: false }
            );

            console.log("Import completed!");
            console.log("Files processed:", operations.length);
            console.log("Inserted:", result.upsertedCount);
            console.log("Updated:", result.modifiedCount);
            console.log("Missing videos:", missingVideos);
            console.log("Invalid JSON files:", invalidFiles);
        }

    } catch (error) {
        console.error("Import failed:", error);
        throw error;
    }
};

module.exports = importExercises;