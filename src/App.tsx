import EmployeeCard from "./components/EmployeeCard";
import useCounter from "./hooks/useCounter";
import useEmployee from "./hooks/useEmployee";

function App() {
  const {filteredEmployees, searchTerm, setSearchTerm} = useEmployee();
  const {count, increament, decreament} = useCounter();

  return(
    <>
      <input 
        type="text" 
        placeholder="Search employee"
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)}>
      </input> 


      {filteredEmployees.map((employee) => (
        <EmployeeCard key={employee.id} name={employee.name} role={employee.role} />
      ))}

      <p>{count}</p>

      <button onClick={increament}>increament</button>
      <button onClick={decreament}>decreament</button>
    </>
  )
}

export default App
