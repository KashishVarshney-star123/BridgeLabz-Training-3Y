function StudentDetails({ student, onBack }) {
  return (
    <section className="details">
      <h2>Result Details</h2>
      <dl>
        <dt>Name</dt>
        <dd>{student.name}</dd>
        <dt>Section</dt>
        <dd>{student.section}</dd>
        <dt>Marks</dt>
        <dd>{student.marks}</dd>
        <dt>Grade</dt>
        <dd>{student.grade}</dd>
      </dl>
      <button className="btn" onClick={onBack}>Back to List</button>
    </section>
  );
}

export default StudentDetails;