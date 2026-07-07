function ResponsiveWidgets({ employees }) {
  const active = employees.filter(
    (emp) => emp.status === "Present"
  ).length;

  const inactive = employees.filter(
    (emp) => emp.status === "Absent"
  ).length;

  return (
    <section className="widget-container">

      <div className="widget">
        <h3>Active Today</h3>
        <p>{active}</p>
      </div>

      <div className="widget">
        <h3>Inactive Today</h3>
        <p>{inactive}</p>
      </div>

      <div className="widget">
        <h3>Team Size</h3>
        <p>{employees.length}</p>
      </div>

    </section>
  );
}

export default ResponsiveWidgets;