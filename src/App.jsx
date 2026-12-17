import { useState, useEffect } from "react";
import "./App.css";
import StudentCard from "./components/StudentCard";
import { getStudents } from "./services/studentServices";

function App() {
  const [student, setStudent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
// delete studnet
  function DelteStudent(id) {
    setStudent((prevStudent) => prevStudent.filter((stu) => stu.id !== id));
  }

  // fetch studnett
  useEffect(() => {
    async function fetchStudents() {
      try{
        setLoading(true);
        setError("")
        const data = await getStudents();
        setStudent(data);

      }catch(error){
        setError(error.message);
      }
      finally{
        setLoading(false);
      }
    }

   fetchStudents();
  }, []);

  // loading meesage
  if (loading === true) {
    return <h2>Loading Student.....</h2>;
  }

  // eeror mesage
  if (error) {
    return <h2>{error}</h2>;
  }

  // input filter student
  const filteredstudent = student.filter((stu) =>
    stu.firstName.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <>
      <label htmlFor="">Name</label>
      <input
        type="text"
        placeholder="name"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div id="student-grid">
        {filteredstudent.length === 0 ? (
          <h2>No students found</h2>
        ) : (
          filteredstudent.map((item) => (
            <StudentCard
              onDelete={DelteStudent}
              key={item.id}
              id={item.id}
              name={item.firstName}
              age={item.age}
              email={item.email}
              image={item.image}
              phone={item.phone}
            />
          ))
        )}
      </div>
    </>
  );
}

export default App;
