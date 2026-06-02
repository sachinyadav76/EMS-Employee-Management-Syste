import AcceptTask from "./AcceptTask";
import CompletedTask from "./CompleteTask";
import FailedTask from "./FailedTask";
import NewTask from "./NewTask";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
const TaskList = ({ data }) => {
  const [userData, setUserData] = useContext(AuthContext);
  return (
    <div
      id="taskList"
      className="h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-5 mt-10 rounded-xl"
    >
      {data.tasks.map((elem, idx) => {
        if (elem.newTask) {
          return (
            <NewTask
              key={idx}
              data={elem}
              taskIndex={idx}
              employeeData={data}
            />
          );
        } else if (elem.active) {
          return (
            <AcceptTask
              key={idx}
              data={elem}
              taskIndex={idx}
              employeeData={data}
            />
          );
        } else if (elem.completed) {
          return (
            <CompletedTask
              key={idx}
              data={elem}
              taskIndex={idx}
              employeeData={data}
            />
          );
        } else {
          return (
            <FailedTask
              key={idx}
              data={elem}
              taskIndex={idx}
              employeeData={data}
            />
          );
        }
      })}
    </div>
  );
};

export default TaskList;
