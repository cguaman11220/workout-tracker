import type { Workout } from "../types";
import WorkoutItem from "./WorkoutItem";

interface Props {
    workouts: Workout[];
    onDeleteWorkout: (id: number) => void;
    onEditWorkout: (id: number, changes: Partial<Workout>) => Promise<void>;
}

function WorkoutList({ workouts, onDeleteWorkout, onEditWorkout }: Props) {
    return (
        <ul>
            {workouts.map(workout => (
                <WorkoutItem 
                    key={workout.id} 
                    workout={workout} 
                    onDeleteWorkout={onDeleteWorkout}
                    onEditWorkout={onEditWorkout}
                    />
            ))}
        </ul>
    );
}

export default WorkoutList;

