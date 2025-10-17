
import { useState } from "react";
import { Assignments } from "./components/Assignments";
import { Header } from "./components/Header";

interface AssignmentType{
  id: string;
  title: string;
  completed: boolean;
}

function App() {
  const[assignments,setAssignments] =useState<AssignmentType[]>([]);

  const addAssignment = (title:string) => {
    const newAssignment : AssignmentType = {
      id: crypto.randomUUID(),
      title,
      completed: false,

    };
    setAssignments((prev) => [...prev, newAssignment]);

  };

  const toggleCompleted = (id: string) => {
    setAssignments((prev) => 
    prev.map((a) => a.id === id ? {...a, completed : !a.completed} : a ));
    
  };

  const deleteAssignment = (id:string) => {
    setAssignments((prev) => prev.filter((a)=> a.id !==id));
  }

  
  return (
    <>
      <Header addAssignment={addAssignment}/>
      <Assignments 
        assignments={assignments}
        toggleCompleted={toggleCompleted}
        deleteAssignment={deleteAssignment}
      />
    </>
  );
}

export default App;
 