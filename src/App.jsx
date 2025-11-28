import React, { useState } from "react";

function App() {
  const students = [
    { name: "Koushik", roll: "21CSE1234" },
    { name: "Aditya", roll: "21CSE1456" },
    { name: "Rohit", roll: "21CSE1321" },
    { name: "Naveen", roll: "21CSE1523" },
    { name: "Harika", roll: "21CSE1167" }
  ];

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.roll.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        fontFamily: "Arial",
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6a11cb, #2575fc)",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          width: "400px",
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "#333", marginBottom: "20px" }}>
          Live Search Filter
        </h2>

        <input
          type="text"
          placeholder="Search by name or roll..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            border: "2px solid #6a11cb",
            borderRadius: "8px",
            outline: "none",
            marginBottom: "20px",
            transition: "0.3s"
          }}
        />

        <div>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s, index) => (
              <div
                key={index}
                style={{
                  padding: "10px",
                  background: "#f3f0ff",
                  borderRadius: "8px",
                  marginBottom: "10px",
                  fontSize: "17px",
                  color: "#4a148c",
                  fontWeight: "500",
                  border: "1px solid #d3c2ff"
                }}
              >
                {s.name} - {s.roll}
              </div>
            ))
          ) : (
            <p style={{ color: "#999" }}>No matching students found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
