function StatisticsCards({ employees }) {
  const totalEmployees = employees.length;

  const presentEmployees = employees.filter(
    (emp) => emp.status === "Present"
  ).length;

  const absentEmployees = employees.filter(
    (emp) => emp.status === "Absent"
  ).length;

  const departments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  return (
    <section className="stats-section">

      <div className="stat-card">
        <h3>Total Employees</h3>
        <h2>{totalEmployees}</h2>
      </div>

      <div className="stat-card">
        <h3>Present</h3>
        <h2>{presentEmployees}</h2>
      </div>

      <div className="stat-card">
        <h3>Absent</h3>
        <h2>{absentEmployees}</h2>
      </div>

      <div className="stat-card">
        <h3>Departments</h3>
        <h2>{departments}</h2>
      </div>

    </section>
  );
}

export default StatisticsCards;