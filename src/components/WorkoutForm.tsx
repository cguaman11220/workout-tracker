import { useState } from "react";
import type { Workout } from "../types";

// This file defines the WorkoutForm component, which is responsible for rendering a form that allows users to add new workouts to the workout tracker app.
// Props define what data and functions a component is allowed to receive from its parent.   
interface Props {
    onAddWorkout: (workout: Omit<Workout, "id">) => void;
}

// This component is responsible for rendering a form that allows users to add new workouts to the workout tracker app.

function WorkoutForm({ onAddWorkout }: Props) {
    const [exercise, setExercise] = useState("");
    const [sets, setSets] = useState<number | null>(null);
    const [reps, setReps] = useState<number | null>(null);
    const [weight, setWeight] = useState<number | null>(null);
    const [category, setCategory] = useState<string>("Strength");

    function handleSubmit() {
        const newWorkout = {
            exercise,
            sets: sets === 0 ? null : sets,
            reps: reps === 0 ? null : reps,
            weight: weight === 0 ? null: weight,
            category
        };

        onAddWorkout(newWorkout);

        setExercise("");
        setSets(0);
        setReps(0);
        setWeight(0);
        setCategory("Strength");

    }

    return (
        <div>
            <input 
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            placeholder="Enter exercise"
            />

            <input 
            type="number"
            value={sets ?? ""}
            onChange={(e) => setSets(e.target.value ? Number(e.target.value) : null)}
            placeholder="Sets"
            />

            <input 
            type="number"
            value={reps ?? ""}
            onChange={(e) => setReps(e.target.value ? Number(e.target.value) : null)}
            placeholder="Reps"
            />

            <input 
            type="number"
            value={weight ?? ""}
            onChange={(e) => setWeight(e.target.value ? Number(e.target.value) : null)}
            placeholder="Weight" 
            />

            <label>Category</label>
            <select value={category}
                onChange={(e) => setCategory(e.target.value)}>
                <option value="Cardio">Cardio</option>
                <option value="Strength">Strength</option>
                <option value="Mobility">Mobility</option>
                <option value="Sports">Sports</option>
            </select>

            <button onClick={handleSubmit}>
                Add Workout
            </button>
        </div>
    );
}

export default WorkoutForm;