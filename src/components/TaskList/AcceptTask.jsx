import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const AcceptTask = ({ data, taskIndex, employeeData }) => {
  const [userData, setUserData] = useContext(AuthContext);

  const handleMarkAsComplete = () => {
    const updatedEmployees = [...userData];

    const employee = updatedEmployees.find((emp) => emp.id === employeeData.id);

    if (employee) {
      employee.tasks[taskIndex].completed = true;
      employee.tasks[taskIndex].active = false;

      employee.taskNumbers.completed += 1;
      employee.taskNumbers.active -= 1;
    }

    setUserData(updatedEmployees);
  };

  const handleMarkAsFailed = () => {
    const updatedEmployees = [...userData];

    const employee = updatedEmployees.find((emp) => emp.id === employeeData.id);

    if (employee) {
      employee.tasks[taskIndex].failed = true;
      employee.tasks[taskIndex].active = false;

      employee.taskNumbers.failed += 1;
      employee.taskNumbers.active -= 1;
    }

    setUserData(updatedEmployees);
  };


  return (
    <div className=" flex-shrink-0 h-full p-5 w-[300px] bg-red-300 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 px-3 py-1 text-sm rounded">
          {data.category}
        </h3>
        <h4 className=" text-sm">{data.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
      <p className="text-sm mt-2">{data.taskDescription}</p>

      <div className="flex justify-between mt-4">
        <button
          className="bg-green-500 py-1 px-2 text-sm mt-5"
          onClick={handleMarkAsComplete}
        >
          Mark as Completed
        </button>
        <button className="bg-red-500 py-1 px-2 text-sm mt-5" onClick={handleMarkAsFailed}>
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
