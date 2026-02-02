import React, { useState } from "react";
import WorkoutForm from "./workoutform";
import BurnSummary from "./burnSummary";
import "./App.css";

function App() {
  const [exercise, setExercise] = useState("");
  const [duration, setDuration] = useState("");
  const [caloriesPerMin, setCaloriesPerMin] = useState("");

  const totalBurn =
    duration && caloriesPerMin ? duration * caloriesPerMin : 0;

  const clearLog = () => {
    setExercise("");
    setDuration("");
    setCaloriesPerMin("");
  };

  return (
    <div className="container">
      <h1>Workout Tracker</h1>
      <p>Enter workout details to calculate calories burned</p>

      <div className="card-container">
        <WorkoutForm
          exercise={exercise}
          setExercise={setExercise}
          duration={duration}
          setDuration={setDuration}
          caloriesPerMin={caloriesPerMin}
          setCaloriesPerMin={setCaloriesPerMin}
          clearLog={clearLog}
        />

        <BurnSummary
          exercise={exercise}
          duration={duration}
          caloriesPerMin={caloriesPerMin}
          totalBurn={totalBurn}
        />
      </div>
    </div>
  );
}

export default App;
