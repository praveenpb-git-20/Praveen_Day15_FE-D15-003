function TeamDashboard({ employees }) {
  return (
    <section className="team-section">

      <h2>Team Dashboard</h2>

      {employees.length === 0 ? (
        <p>No Employees Added.</p>
      ) : (
        <div className="team-grid">

          {employees.map((employee, index) => (
            <div className="employee-card" key={index}>

              <h3>{employee.name}</h3>

              <p>
                <strong>Department:</strong>{" "}
                {employee.department}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {employee.status}
              </p>

            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default TeamDashboard;