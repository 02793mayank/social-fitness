import { useEffect, useState } from "react";
import { getExercises } from "../api/exercise.api";

function Exercises() {
    const [exercises, setExercises] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getExercises({
                    search,
                    page: 1,
                    limit: 30
                });

                setExercises(data.exercises);
            } catch (err) {
                setError("Unable to load exercises.");
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div style={{ padding: "30px" }}>
            <h1>Exercise Library</h1>

            <input
                type="text"
                placeholder="Search exercises..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading exercises...</p>}

            {error && <p>{error}</p>}

            <div>
                {exercises.map((exercise) => (
                    <div
                        key={exercise._id}
                        style={{
                            padding: "15px",
                            margin: "10px 0",
                            border: "1px solid gray",
                            borderRadius: "8px"
                        }}
                    >
                        <h3>{exercise.name}</h3>
                        <p>Body part: {exercise.bodyPart}</p>
                        <p>Equipment: {exercise.equipment}</p>

                        {exercise.videoUrl && (
                            <video
                                controls
                                width="300"
                                preload="metadata"
                                src={`http://localhost:5000${exercise.videoUrl}`}
                            > Your browser does not support videos playback.
                            </video>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Exercises;