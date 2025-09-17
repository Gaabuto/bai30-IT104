import  {useState } from "react";

interface Job {
  name: string;
  status: string;
}

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "done" | "doing">("all");


  const addJob = () => {
    if (input.trim() === "") {
      alert("Vui lòng nhập tên công việc");
      return;
    }
    const newJob: Job = {
      name: input,
      status: "doing",
    };
    setJobs([...jobs, newJob]);
    setInput("");
  };

  const toggleJob = (name: string) => {
    setJobs(
      jobs.map((job) =>
        job.name === name
          ? { ...job, status: job.status === "done" ? "doing" : "done" }
          : job
      )
    );
  };

  const deleteJob = (name: string) => {
    setJobs(jobs.filter((job) => job.name !== name));
  };

  const clearDone = () => {
    setJobs(jobs.filter((job) => job.status !== "done"));
  };

  const clearAll = () => {
    setJobs([]);
  };

  const filteredJobs = jobs.filter((job) => {
    if (filter === "all") return true;
    return filter === "done" ? job.status === "done" : job.status === "doing";
  });

  return (
    <div className="app">
      <h2>Quản lý công việc</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập tên công việc"
      />
      <button onClick={addJob}>Thêm công việc</button>

      <div>
        <button onClick={() => setFilter("all")}>Tất cả</button>
        <button onClick={() => setFilter("done")}>Hoàn thành</button>
        <button onClick={() => setFilter("doing")}>Đang thực hiện</button>
      </div>

      <ul>
        {filteredJobs.map((job, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={job.status === "done"}
              onChange={() => toggleJob(job.name)}
            />
            <span
              style={{
                textDecoration:
                  job.status === "done" ? "line-through" : "none",
              }}
            >
              {job.name}
            </span>
            <button onClick={() => deleteJob(job.name)}>Xóa</button>
          </li>
        ))}
      </ul>

      <button onClick={clearDone}>Xóa công việc hoàn thành</button>
      <button onClick={clearAll}>Xóa tất cả công việc</button>
    </div>
  );
}
