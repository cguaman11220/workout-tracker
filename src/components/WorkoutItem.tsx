import { useState , useEffect } from "react";
import type { Workout } from "../types";

interface Props {
    workout: Workout;
    onDeleteWorkout: (id: number) => void;
    onEditWorkout: (id: number, changes: Partial<Workout>) => Promise<void>;
}

function WorkoutItem({ workout, onDeleteWorkout, onEditWorkout }: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [formState, setFormState] = useState({
        exercise: workout.exercise,
        sets: workout.sets,
        reps: workout.reps,
        weight: workout.weight,
        category: workout.category
    });

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setFormState({
            exercise: workout.exercise,
            sets: workout.sets,
            reps: workout.reps,
            weight: workout.weight,
            category: workout.category
        });

    }, [workout]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({...prev, [name]: name === "exercise" ? value : Number(value)}))
    };

    const handleSave = async() => {
        try {
            setError(null);

            const patchData: Partial<Workout> = {};

            if (formState.exercise !== workout.exercise){
                patchData.exercise = formState.exercise;
            }

            if (formState.sets !== workout.sets){
                patchData.sets = formState.sets
            }

            if (formState.reps !== workout.reps){
                patchData.reps = formState.reps
            }

            if (formState.weight !== workout.weight){
                patchData.weight = formState.weight;
            }

            if (formState.category !== workout.category) {
                patchData.category = formState.category;
            }

            console.log("PATCH payload:", patchData);

            await onEditWorkout(workout.id, patchData);

            setIsEditing(false)


            // await onEditWorkout({
            //     ...workout,
            //     ...formState
            // });

            // setIsEditing(false);
        } catch (err: any) {
            setError("Failed to update workout");
            // if (err?.detail) {
            //     const messages = err.detail 
            //         .map((d: any) => `${d.loc[1]}: ${d.msg}`)
            //         .join(", ")

            //     setError(messages);
            // } else {
            //     setError("Something went wrong. Please try again")
            // }
        }
    };
    
    return (
        <li>
            {isEditing ? (
                <>
                <input name="exercise" value={formState.exercise} onChange={handleChange} />
                <input name="sets" type="number" value={formState.sets ?? ""} onChange={handleChange} />
                <input name="reps" type="number" value={formState.reps ?? ""} onChange={handleChange} />
                <input name="weight" type="number" value={formState.weight ?? ""} onChange={handleChange} />
                <select name="category" value={formState.category} onChange={(e) => setFormState(prev => ({...prev, category: e.target.value}))}>
                    <option value="Strength">Strength</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Mobility">Mobility</option>
                </select>
                <button onClick={handleSave}>Save</button>
                <button onClick={() => setIsEditing(false)}>Cancel</button>

                {error && (
                    <p style={{ color: "red", marginTop: "5px"
                    }}> {error}</p>
                )}
                </>
            ) : (
                <>
                {workout.exercise} - {workout.sets} x {workout.reps} @ {workout.weight} lbs ({workout.category})
                <button onClick={() => setIsEditing(true)}>Edit</button>
                <button onClick={() => onDeleteWorkout(workout.id)} style={{ marginLeft: "10px" }}>Delete</button>
                </>
                
            )}
            
        </li>
    );
}

export default WorkoutItem;

