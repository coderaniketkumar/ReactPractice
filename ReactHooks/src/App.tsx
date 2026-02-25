import "./App.css";

import {
  type FC,
  useState,
  useEffect,
  useMemo,
  useCallback,
  type ChangeEvent,
} from "react";
import List, { type Todo } from "./List";
const initialTodos: Todo[] = [
  { id: 1, task: "Go shopping" },
  { id: 2, task: "Pay the electricity bill" },
];
const App: FC = () => {
  const [todoList, setTodoList] = useState<Todo[]>(initialTodos);
  const [task, setTask] = useState<string>("");
  const [term, setTerm] = useState<string>("");
  useEffect(() => {
    //console.log("Rendering <App />");
  });

  const printTodoList = useCallback(() => {
    console.log("Changing todoList", todoList);
  }, [todoList]);

  useEffect(() => {
    printTodoList();
  }, [todoList, printTodoList]);

  const handleCreate = () => {
    const newTodo = {
      id: Date.now(),
      task,
    };
    // Pushing the new todo to the list
    setTodoList([...todoList, newTodo]);
    // Resetting input value
    setTask("");
  };
  const handleSearch = () => {
    setTerm(task);
  };

  const handleDelete = useCallback(
    (taskId: number) => {
      const newTodoList = todoList.filter((todo: Todo) => todo.id != taskId);
      setTodoList(newTodoList);
    },
    [todoList],
  );
  //console.log("App component");

  //use this useMemo hook only when required to prevent recalculation when re-render happens.
  const filteredTodoList = useMemo(
    () =>
      todoList.filter((todo: Todo) => {
        console.log("Filtering...");
        return todo.task.toLowerCase().includes(term.toLowerCase());
      }),
    [term, todoList],
  );
  return (
    <>
      <input
        type="text"
        value={task}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setTask(e.target.value)}
      />
      <button onClick={handleCreate}>Create</button>
      <button onClick={handleSearch}>Search</button>
      <List
        todoList={filteredTodoList || todoList}
        handleDelete={handleDelete}
      />
    </>
  );
};

export default App;
