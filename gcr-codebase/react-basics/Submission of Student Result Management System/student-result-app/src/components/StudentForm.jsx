import { useState } from "react";

const emptyForm = { name: "", section: "", marks: "", grade: "" };

function StudentForm({ student, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    student
      ? {
          name: student.name,
          section: student.section,
          marks: String(student.marks),
          grade: student.grade,
        }
      : emptyForm
  );
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const marks = Number(formData.marks);

    if (!formData.name.trim() || !formData.section.trim() || !formData.grade.trim()) {
      setError("Name, section and grade are required");
      return;
    }

    if (formData.marks === "" || Number.isNaN(marks) || marks < 0 || marks > 100) {
      setError("Marks must be a number between 0 and 100");
      return;
    }

    setError("");
    onSubmit({
      name: formData.name.trim(),
      section: formData.section.trim(),
      marks,
      grade: formData.grade.trim(),
    });
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>

      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={formData.name} onChange={handleChange} />

      <label htmlFor="section">Section</label>
      <input id="section" name="section" value={formData.section} onChange={handleChange} />

      <label htmlFor="marks">Marks (0 to 100)</label>
      <input id="marks" name="marks" type="number" value={formData.marks} onChange={handleChange} />

      <label htmlFor="grade">Grade</label>
      <input id="grade" name="grade" value={formData.grade} onChange={handleChange} />

      {error && <p className="error">{error}</p>}

      <div className="toolbar">
        <button type="submit" className="btn success">Save</button>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default StudentForm;