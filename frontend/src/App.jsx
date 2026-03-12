import { useEffect, useState } from "react";
import axios from "axios";

const API = "https://hrms-lite-ba3e.onrender.com/api";

function App() {

  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API}/employees/`);
    setEmployees(res.data);
  };

  const fetchAttendance = async () => {
    const res = await axios.get(`${API}/attendance/`);
    setAttendance(res.data);
  };

  const addEmployee = async () => {
    if (!employeeId || !name || !email || !department) {
      alert("All fields required");
      return;
    }

    await axios.post(`${API}/employees/`, {
      employee_id: employeeId,
      name,
      email,
      department,
    });

    setEmployeeId("");
    setName("");
    setEmail("");
    setDepartment("");

    fetchEmployees();
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`${API}/employees/${id}/`);
    fetchEmployees();
  };

  const markAttendance = async () => {
    if (!selectedEmployee || !date) {
      alert("Select employee and date");
      return;
    }

    await axios.post(`${API}/attendance/`, {
      employee: selectedEmployee,
      date,
      status,
    });

    fetchAttendance();
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>HRMS Lite</h1>

      <h2>Add Employee</h2>

      <input placeholder="Employee ID" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} />
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />

      <button onClick={addEmployee}>Add</button>

      <h2>Employees</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.employee_id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>
                <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

      <h2>Mark Attendance</h2>

      <select onChange={(e) => setSelectedEmployee(e.target.value)}>
        <option>Select Employee</option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.name}
          </option>
        ))}
      </select>

      <input type="date" onChange={(e) => setDate(e.target.value)} />

      <select onChange={(e) => setStatus(e.target.value)}>
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button onClick={markAttendance}>Mark</button>

      <h2>Attendance Records</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((a) => (
            <tr key={a.id}>
              <td>{a.employee}</td>
              <td>{a.date}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default App;