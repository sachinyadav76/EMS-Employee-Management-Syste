const TaskListNumber = ({data}) => {
  return (
    <div className="flex mt-10 screen gap-5 justify-between">
      <div className="w-[45%] bg-blue-400 rounded-xl py-6 px-9">
        <h2 className="text-3xl font-semibold bg-blue-400">{data.taskNumbers.active}</h2>
        <h3 className="text-xl font-medium bg-blue-400">Active Task</h3>
      </div>

      <div className="w-[45%] bg-green-400 rounded-xl py-6 px-9">
        <h2 className="text-3xl font-semibold bg-green-400">{data.taskNumbers.completed}</h2>
        <h3 className="text-xl font-medium bg-green-400">Completed Task</h3>
      </div>

      <div className="w-[45%] bg-yellow-400 rounded-xl py-6 px-9">
        <h2 className="text-3xl font-semibold bg-yellow-400">{data.taskNumbers.newTask}</h2>
        <h3 className="text-xl font-medium bg-yellow-400">New Task</h3>
      </div>

      <div className="w-[45%] bg-red-400 rounded-xl py-6 px-9">
        <h2 className="text-3xl font-semibold bg-red-400">{data.taskNumbers.failed}</h2>
        <h3 className="text-xl font-medium bg-red-400 ">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
