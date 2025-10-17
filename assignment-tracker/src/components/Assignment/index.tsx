import styles from "./assignment.module.css";
import { TbTrash } from "react-icons/tb";
import { BsFillCheckCircleFill } from "react-icons/bs";


interface AssignmentProps{
  id: string;
  title: string;
  completed: boolean;
  deleteAssignment: string;
  toggleCompleted: string;
}

export function Assignment({
  id,
  title,
  completed,
  deleteAssignment,
  toggleCompleted
  }:AssignmentProps) {
  return (
    <div className={styles.assignment}>
      <button 
        className={styles.checkContainer}
        onClick={()=> toggleCompleted(id)}
        >
            {completed ? <BsFillCheckCircleFill size={18} /> : <div />}
        
      </button>

      <p className={completed ? styles.textCompleted :""}>{title}</p>

      <button
       className={styles.deleteButton}
       onClick={()=> deleteAssignment(id)}
       >
        <TbTrash size={20} />
      </button>
    </div>
  );
}
