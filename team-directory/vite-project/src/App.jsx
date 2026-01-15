import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:8888/api/Employee.cfc?method=getEmployees&returnformat=json")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching API:", err));
  }, []);

  const filtered = employees.filter((emp) =>
    emp.FIRSTNAME.toLowerCase().includes(search.toLowerCase()) ||
    emp.LASTNAME.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Team Directory</h1>

      <input
        className="search"
        type="text"
        placeholder="Search by first or last name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul className="list">
        {filtered.map((emp) => (
          <li className="card" key={emp.ID}>
            <div className="name">
              {emp.FIRSTNAME} {emp.LASTNAME}
            </div>
            <div className="role">{emp.ROLE}</div>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="empty">No employees found.</p>
      )}
    </div>
  );
}

export default App;
