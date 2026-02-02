import React from "react";

function BurnSummary({ exercise, duration, caloriesPerMin, totalBurn }) {
  return (
    <div className="card summary">
      <h3>Workout Summary</h3>

      {exercise && <p><strong>{exercise}</strong></p>}

      {duration && caloriesPerMin && (
        <p>
          {duration} × {caloriesPerMin}
        </p>
      )}

      <h2>Total Burn:</h2>
      <h1>{totalBurn.toFixed(2)} cal</h1>
    </div>
  );
}

export default BurnSummary;
