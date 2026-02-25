import { type FC, memo, useEffect } from "react";
import Task from "./Task";
export type Todo = {
  id: number;
  task: string;
};
interface Props {
  todoList: Todo[];
  handleDelete: (id: number) => void;
}
const List: FC<Props> = ({ todoList, handleDelete }) => {
  useEffect(() => {
    // This effect is executed every new render
    //console.log("Rendering <List />");
  });
  //console.log("List component");
  return (
    <ul style={{ listStyle: "none", textAlign: "left" }}>
      {todoList.map((todo: Todo) => (
        <Task
          key={todo.id}
          id={todo.id}
          task={todo.task}
          handleDelete={handleDelete}
        ></Task>
      ))}
    </ul>
  );
};
//Use this memo hook to prevent re-render because parent re-renders.When memo hook is used component will re-render only when it's dependency change.
export default memo(List);
