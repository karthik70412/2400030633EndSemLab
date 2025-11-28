import { useState } from "react";
import "./App.css";

function App() {
  const data = [
    { name: "Raju", subject: "Math", marks: 90 },
    { name: "Sita", subject: "Science", marks: 75 },
    { name: "Kiran", subject: "English", marks: 88 },
    { name: "Ajay", subject: "Math", marks: 60 },
    { name: "Ram", subject: "Science", marks: 95 }
  ];

  const [students, setStudents] = useState(data);

  function sortAsc() {
    setStudents([...students].sort((a, b) => a.marks - b.marks));
  }

  function sortDesc() {
    setStudents([...students].sort((a, b) => b.marks - a.marks));
  }

  function filterSubject(e) {
    const val = e.target.value;
    if (val === "") {
      setStudents(data);
    } else {
      setStudents(data.filter((x) => x.subject === val));
    }
  }

  return (
    <div className="box">
      <h2>Student Marks Table</h2>

      <div className="controls">
        <select onChange={filterSubject}>
          <option value="">All Subjects</option>
          <option value="Math">Math</option>
          <option value="Science">Science</option>
          <option value="English">English</option>
        </select>

        <button onClick={sortAsc}>Sort Asc</button>
        <button onClick={sortDesc}>Sort Desc</button>
      </div>

      <table className="tbl">
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
