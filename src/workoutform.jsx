import React from "react";

function WorkoutForm({
  exercise,
  setExercise,
  duration,
  setDuration,
  caloriesPerMin,
  setCaloriesPerMin,
  clearLog,
}) {
  return (
    <div className="card">
      <h3>Workout Details</h3>

      <label>Exercise Name</label>
      <input
        type="text"
        placeholder="e.g. Running, Cycling"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />

      <label>Duration (Minutes)</label>
      <input
        type="number"
        placeholder="Enter duration in minutes"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <label>Calories Per Minute</label>
      <input
        type="number"
        placeholder="Enter calories per minute"
        value={caloriesPerMin}
        onChange={(e) => setCaloriesPerMin(e.target.value)}
      />

      <button onClick={clearLog}>Clear Log</button>
    </div>
  );
}

export default WorkoutForm;
