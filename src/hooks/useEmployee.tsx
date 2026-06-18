import { useMemo, useState } from "react"

function useEmployee() {
  const [searchTerm, setSearchTerm] = useState("");
  const employees = [
    {
      id: 1,
      name: "Alex",
      role: "Frontend Developer"
    },
    {
      id: 2,
      name: "John",
      role: "Backend Developer"
    }
  ];

  const [count, setCount] = useState(0);


  const filteredEmployees = useMemo(() => {
      console.log("Filtering employees...")

    return employees.filter(employee => employee.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
      )
    }, [searchTerm] )

   return(
    {
        filteredEmployees,
        searchTerm,
        setSearchTerm
    }
   )
}

export default useEmployee