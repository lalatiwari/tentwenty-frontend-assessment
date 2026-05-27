"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface Entry {
  id: number;
  date: string;
  project: string;
  task: string;
  hours: string;
}

export default function TimesheetPage() {

  const router = useRouter();

  const [open, setOpen] = useState(false);

  const [entries, setEntries] = useState<Entry[]>([
    {
      id: 1,
      date: "Jan 21",
      project: "Project Name",
      task: "Homepage Development",
      hours: "4",
    },
    {
      id: 2,
      date: "Jan 21",
      project: "Project Name",
      task: "Homepage Development",
      hours: "4",
    },
    {
      id: 3,
      date: "Jan 22",
      project: "Project Name",
      task: "Homepage Development",
      hours: "4",
    },
    {
      id: 4,
      date: "Jan 22",
      project: "Project Name",
      task: "Homepage Development",
      hours: "4",
    },
    {
      id: 5,
      date: "Jan 23",
      project: "Project Name",
      task: "Homepage Development",
      hours: "4",
    },
  ]);

  const [project, setProject] = useState("");
  const [task, setTask] = useState("");
  const [hours, setHours] = useState("");
  const [selectedDate, setSelectedDate] = useState("Jan 21");

  const [editId, setEditId] = useState<number | null>(null);

  const days = [
    "Jan 21",
    "Jan 22",
    "Jan 23",
    "Jan 24",
    "Jan 25",
  ];

  // LOGIN CHECK
  useEffect(() => {

    const isLoggedIn = sessionStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      router.push("/login");
    }

  }, [router]);

  // REMOVE SESSION ON REFRESH
  useEffect(() => {

    const handleBeforeUnload = () => {
      sessionStorage.removeItem("isLoggedIn");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };

  }, []);

  // TOTAL HOURS
  const totalHours = entries.reduce((acc, item) => {
    return acc + Number(item.hours);
  }, 0);

  // PROGRESS %
  const progress = (totalHours / 40) * 100;

  // ADD / UPDATE TASK
  const handleSaveTask = () => {

    if (!project || !task || !hours) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {

      const updated = entries.map((item) =>
        item.id === editId
          ? {
              ...item,
              date: selectedDate,
              project,
              task,
              hours,
            }
          : item
      );

      setEntries(updated);

      setEditId(null);

    } else {

      const newEntry = {
        id: Date.now(),
        date: selectedDate,
        project,
        task,
        hours,
      };

      setEntries([...entries, newEntry]);
    }

    setProject("");
    setTask("");
    setHours("");

    setOpen(false);
  };

  // DELETE
  const handleDelete = (id: number) => {

    const filtered = entries.filter(
      (item) => item.id !== id
    );

    setEntries(filtered);
  };

  // EDIT
  const handleEdit = (item: Entry) => {

    setProject(item.project);
    setTask(item.task);
    setHours(item.hours);
    setSelectedDate(item.date);

    setEditId(item.id);

    setOpen(true);
  };

  return (

    <div className="min-h-screen bg-[#f5f5f5]">

      {/* NAVBAR */}
      <div className="bg-white border-b px-8 py-5 flex items-center justify-between">

        <div className="flex items-center gap-8">

          <h1 className="text-3xl font-bold">
            ticktock
          </h1>

          <p className="text-sm text-gray-500">
            Timesheets
          </p>

        </div>

        <div className="flex items-center gap-3">

          <p className="text-sm text-gray-600">
            John Doe
          </p>

          <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center">
            J
          </div>

          <button
            onClick={() => {
              sessionStorage.removeItem("isLoggedIn");
              router.push("/login");
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto py-10 px-4">

        <div className="bg-white rounded-xl border p-6">

          {/* HEADER */}
          <div className="flex items-start justify-between mb-8">

            <div>

              <h2 className="text-3xl font-bold">
                This week’s timesheet
              </h2>

              <p className="text-gray-500 mt-2">
                21 - 26 January, 2024
              </p>

            </div>

            {/* PROGRESS */}
            <div className="w-30">

              <div className="flex justify-between text-sm mb-1">

                <span className="font-semibold">
                  {totalHours}/40 hrs
                </span>

                <span className="text-gray-400">
                  {Math.round(progress)}%
                </span>

              </div>

              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">

                <div
                  className="bg-orange-400 h-full"
                  style={{
                    width: `${progress}%`,
                  }}
                ></div>

              </div>

            </div>

          </div>

          {/* DAYS */}
          <div className="space-y-8">

            {days.map((day, index) => {

              const dayEntries = entries.filter(
                (item) => item.date === day
              );

              return (

                <div
                  key={index}
                  className="flex gap-6"
                >

                  {/* DATE */}
                  <div className="w-17.5 font-semibold text-gray-800 pt-3">

                    {day}

                  </div>

                  {/* TASKS */}
                  <div className="flex-1 space-y-3">

                    {dayEntries.map((item) => (

                      <div
                        key={item.id}
                        className="border rounded-md px-4 py-3 flex items-center justify-between hover:border-blue-400 transition-all"
                      >

                        {/* LEFT */}
                        <div>

                          <p className="font-medium text-sm">
                            {item.task}
                          </p>

                        </div>

                        {/* RIGHT */}
                        <div className="flex items-center gap-4">

                          <p className="text-sm text-gray-400">
                            {item.hours} hrs
                          </p>

                          <span className="bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-md">
                            {item.project}
                          </span>

                          {/* MENU */}
                          <div className="relative group">

                            <button className="text-gray-400 text-xl px-2">
                              ⋯
                            </button>

                            <div className="absolute right-0 top-8 hidden group-hover:block bg-white border rounded-lg shadow-lg w-28 z-20">

                              <button
                                onClick={() => handleEdit(item)}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50 text-blue-600 text-sm"
                              >
                                Edit
                              </button>

                              <button
                                onClick={() => handleDelete(item.id)}
                                className="w-full text-left px-4 py-2 hover:bg-gray-50 text-red-500 text-sm"
                              >
                                Delete
                              </button>

                            </div>

                          </div>

                        </div>

                      </div>

                    ))}

                    {/* ADD TASK BUTTON */}
                    <button
                      onClick={() => {

                        setEditId(null);

                        setProject("");
                        setTask("");
                        setHours("");

                        setSelectedDate(day);

                        setOpen(true);
                      }}
                      className="w-full border border-dashed rounded-md py-3 text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all text-sm"
                    >
                      + Add new task
                    </button>

                  </div>

                </div>

              );
            })}

          </div>

        </div>

        {/* FOOTER */}
        <div className="bg-white border rounded-xl mt-5 py-6 text-center text-sm text-gray-500">

          © 2024 twentywenty. All rights reserved.

        </div>

      </div>

      {/* MODAL */}
      {open && (

        <div className="fixed inset-0 bg-black/40 flex justify-end z-50">

          <div className="w-full max-w-md bg-white h-full p-8 overflow-y-auto">

            {/* HEADER */}
            <div className="flex items-center justify-between mb-8">

              <h2 className="text-2xl font-bold">

                {editId !== null
                  ? "Edit Entry"
                  : "Add New Entry"}

              </h2>

              <button
                onClick={() => setOpen(false)}
                className="text-3xl"
              >
                ×
              </button>

            </div>

            {/* FORM */}
            <div className="space-y-5">

              {/* DATE */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Date
                </label>

                <select
                  value={selectedDate}
                  onChange={(e) =>
                    setSelectedDate(e.target.value)
                  }
                  className="w-full border rounded-md px-4 py-3 outline-none focus:border-blue-500"
                >

                  {days.map((day) => (

                    <option
                      key={day}
                      value={day}
                    >
                      {day}
                    </option>

                  ))}

                </select>

              </div>

              {/* PROJECT */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Project
                </label>

                <input
                  value={project}
                  onChange={(e) =>
                    setProject(e.target.value)
                  }
                  placeholder="Project Name"
                  className="w-full border rounded-md px-4 py-3 outline-none focus:border-blue-500"
                />

              </div>

              {/* TASK */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Task
                </label>

                <input
                  value={task}
                  onChange={(e) =>
                    setTask(e.target.value)
                  }
                  placeholder="Task Name"
                  className="w-full border rounded-md px-4 py-3 outline-none focus:border-blue-500"
                />

              </div>

              {/* HOURS */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Hours
                </label>

                <input
                  value={hours}
                  onChange={(e) =>
                    setHours(e.target.value)
                  }
                  placeholder="4"
                  className="w-full border rounded-md px-4 py-3 outline-none focus:border-blue-500"
                />

              </div>

              {/* BUTTON */}
              <button
                onClick={handleSaveTask}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md transition-all"
              >

                {editId !== null
                  ? "Update Entry"
                  : "Save Entry"}

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}