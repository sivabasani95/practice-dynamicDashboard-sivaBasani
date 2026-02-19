

import React from "react";

const DynamicDashboard = () => {
  const userName = "Alice";
  const isPremiumUser = true;

  const tasks = [
    { taskName: "Complete React practice", completed: true },
    { taskName: "Read documentation", completed: false },
    { taskName: "Push code to GitHub", completed: true },
  ];

  const completedCount = tasks.filter(task => task.completed).length;
  const incompleteCount = tasks.filter(task => !task.completed).length;

  return (
    <div style={{ padding: "10px", fontFamily: "Arial, sans-serif" }}>
      <p>Today is {new Date().toLocaleDateString()}</p>
      <h1>Hello, {userName}!</h1>
      <p>
        {isPremiumUser
          ? "Thank you for being a premium member!"
          : "Upgrade to premium to enjoy exclusive features!"}
      </p>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} style={{ color: task.completed ? "green" : "red" }}>
            {task.completed ? "✅" : "❌"} {task.taskName}
          </li>
        ))}
      </ul>
      <p>
        Completed: {completedCount} | Incomplete: {incompleteCount}
      </p>
    </div>
  );
};

export default DynamicDashboard;
