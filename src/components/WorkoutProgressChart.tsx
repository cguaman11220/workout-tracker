import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { Workout } from "../types";

interface Props {
    workouts: Workout[];
}

// Register ChartJS components
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

// Assign a color per category
const categoryColors: Record<string, string> = {
    Strength: "blue",
    Cardio: "green",
    Mobility: "orange",
    Sports: "purple",
};

export default function WorkoutProgressChart({ workouts }: Props) {

    // Filter out workouts without a valid weight for chart plotting
    const chartWorkouts = workouts.filter(w => w.weight && w.weight > 0);

    const data = {
        labels: chartWorkouts.map(w => w.exercise),
        datasets: [
            {
                label: "Weight Progress",
                data: chartWorkouts.map(w => w.weight),
                borderColor: chartWorkouts.map(w => categoryColors[w.category] || "gray"),
                backgroundColor: chartWorkouts.map(w => (categoryColors[w.category] || "gray") + "33"), // translucent
                tension: 0.3,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "top" as const,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return (
        <div style={{ width: "600px" }}>
            {chartWorkouts.length > 0 ? (
                <Line data={data} options={options} />
            ) : (
                <p>No weighted workouts to display</p>
            )}
        </div>
    );
}