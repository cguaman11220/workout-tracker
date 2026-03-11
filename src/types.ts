export interface Workout {
    id: number;
    exercise: string;
    sets: number | null;
    reps: number | null;
    weight: number | null;
    category: string;
}

// This file is the typescript type definitions for the Workout Tracker app. 
// It defines the structure of a Workout object, which includes an id (number) and an exercise (string). 
// This type is used throughout the app to ensure type safety when working with workout data.
// This is equivalent to defining a class in other programming languages, but in TypeScript, we use interfaces to define the shape of an object. 
// This allows us to easily create and manage workout data throughout the app while ensuring that we are using the correct structure.

