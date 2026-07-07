import { useState } from "react";
import "./App.css";

import NavigationLayout from "./components/NavigationLayout";
import StatisticsCards from "./components/StatisticsCards";
import ResponsiveWidgets from "./components/ResponsiveWidgets";
import TeamDashboard from "./components/TeamDashboard";

function App() {
  const [employees] = useState([
    {
      name: "Praveen",
      department: "Frontend Developer",
      status: "Present",
    },
    {
      name: "Girish",
      department: "UI/UX Designer",
      status: "Absent",
    },
    {
      name: "Swetha",
      department: "HR",
      status: "Present",
    },
    {
      name: "Vinay",
      department: "Backend Developer",
      status: "Present",
    },
  ]);

  return (
    <div>

      <NavigationLayout />

      <StatisticsCards employees={employees} />

      <ResponsiveWidgets employees={employees} />

      <TeamDashboard employees={employees} />

    </div>
  );
}

export default App;