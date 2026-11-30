"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const statuses = [
  { name: "In Progress", color: "#8b5cf6" },
  { name: "Pending", color: "#f59e0b" },
  { name: "Submitted", color: "#38bdf8" },
  { name: "Completed", color: "#34d399" },
];

export default function ProjectStatusChart({ projects }) {
  const data = statuses.map((status) => ({
    ...status,
    count: projects.filter((project) => project.status === status.name).length,
  }));
  const total = data.reduce((sum, status) => sum + status.count, 0);

  return (
    <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-6">
      <div>
        <h2 className="text-lg font-semibold text-[#F8FAFC]">
          Project status
        </h2>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          A breakdown of your current project workload.
        </p>
      </div>

      {total === 0 ? (
        <div className="flex h-56 items-center justify-center text-center text-sm text-[#A1A1AA]">
          Project status will appear here when you have projects.
        </div>
      ) : (
        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(180px,1fr)_1fr]">
          <div
            className="h-52 min-w-0"
            role="img"
            aria-label={`Project status chart for ${total} projects`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="name"
                  innerRadius="62%"
                  outerRadius="88%"
                  paddingAngle={3}
                  stroke="none"
                >
                  {data.map((status) => (
                    <Cell key={status.name} fill={status.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#211D2C",
                    border: "1px solid #393044",
                    borderRadius: "10px",
                    color: "#F8FAFC",
                  }}
                  formatter={(value, name) => [value, name]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-4">
            {data.map((status) => (
              <div
                key={status.name}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="flex items-center gap-2 text-[#A1A1AA]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: status.color }}
                    aria-hidden="true"
                  />
                  {status.name}
                </span>
                <span className="font-medium text-[#F8FAFC]">
                  {status.count}
                </span>
              </div>
            ))}
            <div className="flex justify-between border-t border-[#393044] pt-3 text-sm">
              <span className="text-[#A1A1AA]">Total projects</span>
              <span className="font-semibold text-[#C4B5FD]">{total}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
