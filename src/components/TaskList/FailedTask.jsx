const FailedTask = ({ data }) => {
  return (
    <div className=" flex-shrink-0 h-full p-5 w-[300px] bg-pink-300 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 px-3 py-1 text-sm rounded">{data.category}</h3>
        <h4 className=" text-sm">{data.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
      <p className="text-sm mt-2">{data.taskDescription}</p>
      <div className="mt-4">
        <button className="w-full bg-red-500 mt-5">Failed Task</button>
      </div>
    </div>
  );
};

export default FailedTask;
