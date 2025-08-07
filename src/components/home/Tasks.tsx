import { NavLink } from "react-router-dom";
interface TaskProps {
  onCheckTask: (id: string) => void;
  tasks: Array<{
    id: string;
    title: string;
    description: string;
    isComplete: boolean;
  }>;
  onDeleteTask: (id: string) => void;
}
const Task: React.FC<TaskProps> = ({ onCheckTask, tasks, onDeleteTask }) => {
  const queryParams = new URLSearchParams();
  return (
    <ul className="space-y-4">
      {tasks.map((task) => {
        queryParams.set("title", task.title);
        queryParams.set("description", task.description);

        return (
          <li key={task.id}>
            <NavLink
              to={`/detail?${queryParams.toString()}`}
              className={`${task.isComplete ? "line-through" : ""}`}
            >
              {task.title}
            </NavLink>
            <button onClick={() => onCheckTask(task.id)}>
              <i className="fi fi-tr-progress-complete"></i>
            </button>
            <button onClick={() => onDeleteTask(task.id)}>
              <i className="fi fi-tr-trash-can-list"></i>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default Task;
