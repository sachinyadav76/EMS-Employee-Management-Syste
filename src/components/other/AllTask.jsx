import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import AuthProvider from "../context/AuthProvider";

const AllTask = () => {
  const [userData,setUserData] = useContext(AuthContext);

  return (
    <div
      id="AllTask"
      className="bg-[#1c1c1c] p-5 mt-5 rounded h-60 overflow-auto"
    >
      <div className="bg-red-400 mb-2 flex justify-between rounded py-2 px-4">
        <h2 className="w-1/5 text-lg font-medium">Employee Name</h2>
        <h3 className="w-1/5 text-lg font-medium">New Task</h3>
        <h5 className="w-1/5 text-lg font-medium">Active Task</h5>
        <h5 className="w-1/5 text-lg font-medium">Completed</h5>
        <h5 className="w-1/5 text-lg font-medium">Failed</h5>
      </div>
      <div className="">
        {userData.map((elem,idx) => {
          return (
            <div key={idx} className="bg-[#1c1c1c] border-2 mb-2 flex justify-between rounded py-2 px-4">
              <h2 className="w-1/5 text-lg font-medium">{elem.firstName}</h2>
              <h3 className="w-1/5 text-blue-600 text-lg font-medium">
                {elem.taskNumbers.newTask}
              </h3>
              <h5 className="w-1/5 text-yellow-400 text-lg font-medium">
                {elem.taskNumbers.active}
              </h5>
              <h5 className="w-1/5 text-green-500 text-lg font-medium">
                {elem.taskNumbers.completed}
              </h5>
              <h5 className="w-1/5 text-red-600 text-lg font-medium">
                {elem.taskNumbers.failed}
              </h5>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllTask;
