import { useState, useEffect } from "react";
import type { Workout } from "./types";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import WorkoutProgressChart from "./components/WorkoutProgressChart"

function App() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filter, setFilter] = useState("All");

  //Logic to fetch workouts from frontend logic 

  // useEffect(() => {
  //   async function fetchWorkouts() {
  //     const response = await fetch("http://127.0.0.1:8000/workouts");
  //     const data = await response.json();
  //     setWorkouts(data);
  //   }
  //   fetchWorkouts();
  // }, []);

  //Following locgic does real API Calls 
  useEffect(() => {
    fetch("http://127.0.0.1:8000/workouts")
      .then(res => res.json())
      .then(data => {
        console.log("API workouts:", data);
        setWorkouts(data)
      });
  }, []);

  // The empty dependency array [] means: Run once on component mount. 

  async function handleAddWorkout(workout: Omit<Workout, "id">) {
    const response = await fetch("http://127.0.0.1:8000/workouts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(workout),
    });

    const savedWorkout = await response.json();

    setWorkouts(prev => [...prev, savedWorkout]);
  }

  async function handleDeleteWorkout(id: number) {
    await fetch(`http://127.0.0.1:8000/workouts/${id}`, {
      method: "DELETE",
    });

    setWorkouts(prev => prev.filter(w => w.id !== id));
  }
  
  async function handleEditWorkout(id: number, changes: Partial<Workout>) {
    const response = await fetch(`http://127.0.0.1:8000/workouts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      }, 
      body: JSON.stringify(changes)   
    });

    const data = await response.json();

   //This is the key part
   if (!response.ok) {
    throw data;
   }

   console.log("Return from backend:", data);

    setWorkouts(prev => 
      prev.map(w => (w.id === data.id ? data : w))
    );
  }

  const filteredWorkouts =
  filter === "All"
    ? workouts
    : workouts.filter(w => w.category === filter);

  console.log("Filter:", filter);
  console.log("Workouts:", workouts);
  console.log("Filtered:", filteredWorkouts);

  return (
    <div 
      style={{ 
        padding: "35px" ,
        display: "flex",
        flexDirection: "column",
        gap: "40px"
        }}
        >
      <h1>Workout Tracker</h1>

      <WorkoutForm onAddWorkout={handleAddWorkout} />

      <div>
        <label>Filter Workouts:</label>

        <select 
          value={filter} 
          onChange={(e) => {
            console.log("Filter changed to:", e.target.value);
            setFilter(e.target.value);
          }}
          >
          <option value="All">All</option>
          <option value="Strength">Strength</option>
          <option value="Cardio">Cardio</option>
          <option value="Mobility">Mobility</option>
          <option value="Sports">Sports</option>
        </select>
      </div>

      <WorkoutList workouts={filteredWorkouts} onDeleteWorkout={handleDeleteWorkout} onEditWorkout={handleEditWorkout}/>
    
      <WorkoutProgressChart workouts={filteredWorkouts} />

    </div>
  );
}

export default App;

// This file defines the main App component for the Workout Tracker app.
// React architectural. App (parent component) -> WorkoutForm (child component) -> WorkoutList (child component) -> WorkoutItem (child component)
// Data flow: App (state management) -> WorkoutForm (add workout) -> WorkoutList (display workouts) -> WorkoutItem (display individual workout)
// The App component manages the state of the workouts and passes down the necessary props to the child components to allow for adding and displaying workouts. 
// The WorkoutForm component allows users to add new workouts, while the WorkoutList component displays the list of workouts using the WorkoutItem component for each individual workout. 
// This structure allows for a clear separation of concerns and makes it easy to manage the state and functionality of the app.

