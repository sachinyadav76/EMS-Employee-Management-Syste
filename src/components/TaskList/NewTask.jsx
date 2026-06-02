import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthProvider";

const NewTask = ({ data, taskIndex, employeeData }) => {

    const [userData, setUserData] = useContext(AuthContext);

  const handleAcceptTask = () => {
    const updatedEmployees = [...userData];

    const employee = updatedEmployees.find((emp) => emp.id === employeeData.id);

    if (employee) {
      employee.tasks[taskIndex].active = true;
      employee.tasks[taskIndex].newTask = false;

      employee.taskNumbers.active += 1;
      employee.taskNumbers.newTask -= 1;
    }

    setUserData(updatedEmployees);
  };
  console.log(data);
  return (
    <div className="flex-shrink-0 h-full p-5 w-[300px] bg-blue-300 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 px-3 py-1 text-sm rounded">
          {data.category}
        </h3>
        <h4 className=" text-sm">{data.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
      <p className="text-sm mt-2">{data.taskDescription}</p>
      <div className="mt-2">
        <button
          onClick={handleAcceptTask}
          className="w-full bg-yellow-500 mt-5"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
