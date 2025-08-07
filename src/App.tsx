import { useState, useEffect } from "react";
import "./App.css";
import AddTask from "./components/home/AddTasks";
import Task from "./components/home/Tasks";
import { v4 } from "uuid";
import Title from "./components/common/Title";

const App: React.FC = () => {
  type TaskType = {
    id: string;
    title: string;
    description: string;
    isComplete: boolean;
  };

  const [tasks, setTasks] = useState<TaskType[]>(
    () => JSON.parse(localStorage.getItem("tasks") || "[]") as TaskType[]
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  {
    /* useEffect(() => {
      const fetchTasks = async () => {
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=10",
            { method: "GET" }
          );
          const data = await response.json();
          setTasks(data);
        };
        fetchTasks();
      },[]);
      */
  }

  // Atualiza o reminder da task
  function onCheckTask(id: string) {
    setTasks(
      tasks.map((task: TaskType) => {
        if (task.id === id) {
          return { ...task, isComplete: !task.isComplete };
        }
        return task;
      })
    );
  }

  // Filtra tasks
  function onDeleteTask(id: string) {
    setTasks(tasks.filter((task: { id: string }) => task.id != id));
  }

  // Adiciona tasks
  function onAddTask(title: string, description: string) {
    const newTask: TaskType = {
      id: v4(),
      title: title,
      description: description,
      isComplete: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <>
      <div className="w-screen h-screen flex flex-col items-center p-10">
        <Title>
          Lista de Tarefas
        </Title>
        <div className="w-[700px] space-y-8">
          <AddTask onAddTask={onAddTask} />
          <Task
            tasks={tasks}
            onCheckTask={onCheckTask}
            onDeleteTask={onDeleteTask}
          />
        </div>
      </div>
    </>
  );
};

export default App;
