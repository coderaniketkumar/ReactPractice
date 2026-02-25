import { type FC, memo, useEffect } from "react";
interface Props {
  id: number;
  task: string;
  handleDelete: (id: number) => void;
}
const Task: FC<Props> = ({ task, id, handleDelete }) => {
  useEffect(() => {
    //console.log("Rendering <Task />", task);
  });
  //console.log("Task Component");
  return (
    <li>
      {task}
      <button onClick={() => handleDelete(id)}>X</button>
    </li>
  );
};

//Use this memo hook to prevent re-render because parent re-renders.When memo hook is used component will re-render only when it's dependency change.
export default memo(Task);
