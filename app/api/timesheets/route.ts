import { NextResponse } from "next/server";

const timesheets = [
  {
    id: 1,
    week: "1",
    date: "1 - 5 January, 2024",
    status: "COMPLETED",
  },
  {
    id: 2,
    week: "2",
    date: "8 - 12 January, 2024",
    status: "COMPLETED",
  },
  {
    id: 3,
    week: "3",
    date: "15 - 19 January, 2024",
    status: "INCOMPLETE",
  },
  {
    id: 4,
    week: "4",
    date: "22 - 26 January, 2024",
    status: "MISSING",
  },
];

export async function GET() {
  return NextResponse.json(timesheets);
}