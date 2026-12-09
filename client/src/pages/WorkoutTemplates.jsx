import { useEffect, useState } from "react";
import {
    getMyTemplates,
    createTemplate
} from "../api/template.api";
import { getExercises } from "../api/exercise.api";

function WorkoutTemplates() {
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Template form states
    const [showForm, setShowForm] = useState(false);
    const [templateName, setTemplateName] = useState("");
    const [visibility, setVisibility] = useState("private");
    const [selectedExercises, setSelectedExercises] = useState([]);

    // Exercise search states
    const [searchTerm, setSearchTerm] = useState("");
    const [exerciseResults, setExerciseResults] = useState([]);
    const [searching, setSearching] = useState(false);

    // Save states
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");

    // Fetch existing templates
    const fetchTemplates = async () => {
        try {
            const data = await getMyTemplates();
            setTemplates(data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load templates"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTemplates();
    }, []);

    // Search exercises
    const searchExercises = async (query) => {
        setSearchTerm(query);

        if (!query.trim()) {
            setExerciseResults([]);
            return;
        }

        try {
            setSearching(true);

            const data = await getExercises({
                search: query,
                limit: 20
            });

            setExerciseResults(data.exercises || data);
        } catch (err) {
            console.error("Exercise search failed:", err);
            setExerciseResults([]);
        } finally {
            setSearching(false);
        }
    };

    // Add exercise
    const addExercise = (exercise) => {
        const alreadyAdded = selectedExercises.some(
            (item) => item.exerciseId === exercise._id
        );

        if (alreadyAdded) return;

        setSelectedExercises((prev) => [
            ...prev,
            {
                exerciseId: exercise._id,
                name: exercise.name,
                targetSets: 3,
                targetReps: 12,
                restSeconds: 60
            }
        ]);
    };

    // Remove exercise
    const removeExercise = (exerciseId) => {
        setSelectedExercises((prev) =>
            prev.filter((item) => item.exerciseId !== exerciseId)
        );
    };

    // Update exercise settings
    const updateExercise = (exerciseId, field, value) => {
        setSelectedExercises((prev) =>
            prev.map((item) =>
                item.exerciseId === exerciseId
                    ? { ...item, [field]: Number(value) }
                    : item
            )
        );
    };

    // Create template
    const handleCreateTemplate = async (e) => {
        e.preventDefault();
        setFormError("");

        if (!templateName.trim()) {
            setFormError("Please enter a workout name.");
            return;
        }

        if (selectedExercises.length === 0) {
            setFormError("Please add at least one exercise.");
            return;
        }

        const invalidExercise = selectedExercises.some(
            (item) =>
                item.targetSets < 1 ||
                item.targetReps < 1 ||
                item.restSeconds < 0
        );

        if (invalidExercise) {
            setFormError("Please enter valid exercise settings.");
            return;
        }

        try {
            setSaving(true);

            await createTemplate({
                name: templateName.trim(),
                visibility,
                exercises: selectedExercises.map((item) => ({
                    exerciseId: item.exerciseId,
                    targetSets: item.targetSets,
                    targetReps: item.targetReps,
                    restSeconds: item.restSeconds
                }))
            });

            await fetchTemplates();

            setTemplateName("");
            setVisibility("private");
            setSelectedExercises([]);
            setSearchTerm("");
            setExerciseResults([]);
            setShowForm(false);

        } catch (err) {
            setFormError(
                err.response?.data?.message || "Failed to create template."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Loading templates...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>My Workout Templates</h1>

            <button
                onClick={() => {
                    setShowForm(!showForm);
                    setFormError("");
                }}
            >
                {showForm ? "Cancel" : "+ Create Workout Template"}
            </button>

            {showForm && (
                <form onSubmit={handleCreateTemplate}>
                    <h2>Create New Template</h2>

                    <input
                        type="text"
                        placeholder="Enter workout name"
                        value={templateName}
                        onChange={(e) => setTemplateName(e.target.value)}
                        required
                    />

                    <select
                        value={visibility}
                        onChange={(e) => setVisibility(e.target.value)}
                    >
                        <option value="private">Private</option>
                        <option value="friends">Friends</option>
                        <option value="public">Public</option>
                    </select>

                    <h3>Search Exercises</h3>

                    <input
                        type="text"
                        placeholder="Search exercises..."
                        value={searchTerm}
                        onChange={(e) => searchExercises(e.target.value)}
                    />

                    {searching && <p>Searching exercises...</p>}

                    <div>
                        {exerciseResults.map((exercise) => {
                            const alreadyAdded = selectedExercises.some(
                                (item) => item.exerciseId === exercise._id
                            );

                            return (
                                <div key={exercise._id}>
                                    <span>
                                        {exercise.name} - {exercise.bodyPart || "Other"}
                                    </span>

                                    <button
                                        type="button"
                                        disabled={alreadyAdded}
                                        onClick={() => addExercise(exercise)}
                                    >
                                        {alreadyAdded ? "Added" : "Add"}
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    <h3>
                        Selected Exercises ({selectedExercises.length})
                    </h3>

                    {selectedExercises.map((exercise) => (
                        <div key={exercise.exerciseId}>
                            <h4>{exercise.name}</h4>

                            <label>
                                Sets:
                                <input
                                    type="number"
                                    min="1"
                                    value={exercise.targetSets}
                                    onChange={(e) =>
                                        updateExercise(
                                            exercise.exerciseId,
                                            "targetSets",
                                            e.target.value
                                        )
                                    }
                                />
                            </label>

                            <label>
                                Reps:
                                <input
                                    type="number"
                                    min="1"
                                    value={exercise.targetReps}
                                    onChange={(e) =>
                                        updateExercise(
                                            exercise.exerciseId,
                                            "targetReps",
                                            e.target.value
                                        )
                                    }
                                />
                            </label>

                            <label>
                                Rest (seconds):
                                <input
                                    type="number"
                                    min="0"
                                    value={exercise.restSeconds}
                                    onChange={(e) =>
                                        updateExercise(
                                            exercise.exerciseId,
                                            "restSeconds",
                                            e.target.value
                                        )
                                    }
                                />
                            </label>

                            <button
                                type="button"
                                onClick={() =>
                                    removeExercise(exercise.exerciseId)
                                }
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    {formError && <p>{formError}</p>}

                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Workout Template"}
                    </button>
                </form>
            )}

            <hr />

            <h2>Saved Templates</h2>

            {templates.length === 0 ? (
                <p>No workout templates yet. Create your first one!</p>
            ) : (
                templates.map((template) => (
                    <div key={template._id}>
                        <h3>{template.name}</h3>
                        <p>Visibility: {template.visibility}</p>
                        <p>Exercises: {template.exercises.length}</p>

                        {template.exercises.map((item) => (
                            <p key={item._id}>
                                {item.exerciseId?.name || "Exercise"} -
                                {" "}{item.targetSets} sets × {item.targetReps} reps
                            </p>
                        ))}
                    </div>
                ))
            )}
        </div>
    );
}

export default WorkoutTemplates;