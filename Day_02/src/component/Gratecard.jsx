import { useState } from "react";

const StudentGradeSystem = () => {
  const [studentName, setStudentName] = useState("");
  const [mark, setMark] = useState("");
  const [result, setResult] = useState("");

  const calculateGrade = () => {
    let grade = "";

    if (mark >= 90) {
      grade = "Grade A";
    } else if (mark >= 75) {
      grade = "Grade B";
    } else if (mark >= 50) {
      grade = "Grade C";
    } else {
      grade = "Fail";
    }

    setResult(`${studentName} - ${grade}`);
  };

  return (
    <div>
      <h2>Student Grade System</h2>

      <input
        type="text"
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />
      <br />
      <br />

      <input
        type="number"
        placeholder="Enter Mark"
        value={mark}
        onChange={(e) => setMark(e.target.value)}
      />
      <br />
      <br />

      <button onClick={calculateGrade}>Check Grade</button>

      <h3>{result}</h3>
    </div>
  );
};

export default StudentGradeSystem;