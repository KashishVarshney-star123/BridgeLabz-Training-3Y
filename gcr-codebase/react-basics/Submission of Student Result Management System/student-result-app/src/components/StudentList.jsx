function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <section>
      <div className="toolbar">
        <button className="btn primary" onClick={onLoad}>Load Students</button>
        <button className="btn success" onClick={onAdd}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students to show. Click "Load Students".</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>{student.grade}</td>
                <td className="actions">
                  <button className="btn small" onClick={() => onView(student)}>View</button>
                  <button className="btn small warn" onClick={() => onEdit(student)}>Edit</button>
                  <button className="btn small danger" onClick={() => onDelete(student)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default StudentList;