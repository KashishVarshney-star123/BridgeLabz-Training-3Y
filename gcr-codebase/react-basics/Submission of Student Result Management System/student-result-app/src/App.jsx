import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");

  function goToList() {
    setSelectedStudent(null);
    setMode("list");
  }

  async function handleLoadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert("Could not load students. Is JSON Server running on port 3001?");
    }
  }

  function handleAddClick() {
    setSelectedStudent(null);
    setMode("form");
  }

  function handleEditClick(student) {
    setSelectedStudent(student);
    setMode("form");
  }

  function handleViewClick(student) {
    setSelectedStudent(student);
    setMode("details");
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}?`)) {
      return;
    }

    try {
      await deleteStudent(student.id);
      alert("Student deleted. Click 'Load Students' to see the updated list.");
    } catch (error) {
      alert("Could not delete the student.");
    }
  }

  async function handleSubmit(studentData) {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert("Student updated. Click 'Load Students' to see the changes.");
      } else {
        await addStudent(studentData);
        alert("Student added. Click 'Load Students' to see the changes.");
      }
      goToList();
    } catch (error) {
      alert("Could not save the student.");
    }
  }

  return (
    <div className="app">
      <h1>Student Result Management System</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={handleLoadStudents}
          onAdd={handleAddClick}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          onView={handleViewClick}
        />
      )}

      {mode === "form" && (
        <StudentForm
          key={selectedStudent ? selectedStudent.id : "new"}
          student={selectedStudent}
          onSubmit={handleSubmit}
          onCancel={goToList}
        />
      )}

      {mode === "details" && (
        <StudentDetails student={selectedStudent} onBack={goToList} />
      )}
    </div>
  );
}

export default App;