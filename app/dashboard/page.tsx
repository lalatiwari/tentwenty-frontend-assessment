"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface Timesheet {
  id: number;
  week: string;
  date: string;
  status: string;
  hours?: number;
}

const DashboardPage = () => {

  const router = useRouter();

  const [data, setData] = useState<Timesheet[]>([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState("ALL");

  // LOGIN CHECK
  useEffect(() => {

    const isLoggedIn = sessionStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      router.push("/login");
    }

  }, [router]);

  // SESSION REMOVE ON REFRESH
  useEffect(() => {

    const handleBeforeUnload = () => {
      sessionStorage.removeItem("isLoggedIn");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };

  }, []);

  useEffect(() => {
    fetchTimesheets();
  }, []);

  const fetchTimesheets = async () => {

    try {

      const response = await axios.get("/api/timesheets");

      setData(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  // FILTER DATA
  const filteredData = useMemo(() => {

    if (statusFilter === "ALL") {
      return data;
    }

    return data.filter(
      (item) => item.status === statusFilter
    );

  }, [data, statusFilter]);

  // STATUS COLORS
  const getStatusStyle = (status: string) => {

    switch (status) {

      case "COMPLETED":
        return "bg-green-100 text-green-700";

      case "INCOMPLETE":
        return "bg-yellow-100 text-yellow-700";

      case "MISSING":
        return "bg-pink-100 text-pink-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // ACTION CONDITIONS
  const getActionText = (status: string) => {

    switch (status) {

      case "COMPLETED":
        return "View";

      case "INCOMPLETE":
        return "Update";

      case "MISSING":
        return "Create";

      default:
        return "View";
    }
  };

  return (

    <div className="min-h-screen bg-[#f5f5f5]">

      {/* NAVBAR */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between">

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

        </div>

      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-5xl mx-auto mt-10">

        <div className="bg-white rounded-xl border p-6">

          {/* TITLE */}
          <h2 className="text-3xl font-bold mb-6">
            Your Timesheets
          </h2>

          {/* FILTERS */}
          <div className="flex gap-4 mb-6">

            <select
              className="border rounded-md px-4 py-2 text-sm outline-none"
            >
              <option>Date Range</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded-md px-4 py-2 text-sm outline-none"
            >
              <option value="ALL">Status</option>
              <option value="COMPLETED">Completed</option>
              <option value="INCOMPLETE">Incomplete</option>
              <option value="MISSING">Missing</option>
            </select>

          </div>

          {/* TABLE */}
          {loading ? (

            <p>Loading...</p>

          ) : (

            <div className="overflow-x-auto border rounded-lg">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr className="text-left text-xs text-gray-500 uppercase">

                    <th className="px-5 py-4">
                      WEEK #
                    </th>

                    <th className="px-5 py-4">
                      DATE
                    </th>

                    <th className="px-5 py-4">
                      STATUS
                    </th>

                    <th className="px-5 py-4 text-right">
                      ACTIONS
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredData.map((item) => (

                    <tr
                      key={item.id}
                      className="border-t"
                    >

                      <td className="px-5 py-5">
                        {item.week}
                      </td>

                      <td className="px-5 py-5 text-gray-600">
                        {item.date}
                      </td>

                      <td className="px-5 py-5">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>

                      </td>

                      <td className="px-5 py-5 text-right">

                        <Link
                          href="/timesheet"
                          className="text-blue-600 font-medium hover:underline"
                        >
                          {getActionText(item.status)}
                        </Link>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

          {/* PAGINATION */}
          <div className="flex items-center justify-between mt-6">

            <select className="border rounded-md px-3 py-2 text-sm">

              <option>5 per page</option>

            </select>

            <div className="flex items-center gap-2 text-sm text-gray-500">

              <button className="border px-3 py-1 rounded">
                Previous
              </button>

              <button className="px-3 py-1 rounded bg-blue-50 text-blue-600">
                1
              </button>

              <button className="border px-3 py-1 rounded">
                2
              </button>

              <button className="border px-3 py-1 rounded">
                3
              </button>

              <button className="border px-3 py-1 rounded">
                Next
              </button>

            </div>

          </div>

        </div>

        {/* FOOTER */}
        <div className="bg-white border rounded-xl mt-5 py-6 text-center text-sm text-gray-500">

          © 2024 twentywenty. All rights reserved.

        </div>

      </div>

    </div>
  );
};

export default DashboardPage;