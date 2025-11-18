import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

// --------- Dummy Data ---------
const INITIAL_TEAM_MEMBERS = [
  "Sanskaar",
  "Yukti",
  "Savvy",
  "Akshat",
  "Abira",
  "Prachi"
];

const INITIAL_PROJECTS = [
  { id: "coffee-therapy", name: "Coffee Therapy", client: "Coffee Therapy", status: "Active" },
  { id: "hart-cosmetics", name: "HART Cosmetics", client: "HART Cosmetics", status: "Active" },
  { id: "atulya-karigari", name: "Atulya Karigari", client: "Atulya Karigari", status: "Active" },
  { id: "vistaar-webx", name: "Vistaar WebX", client: "Vistaar WebX", status: "Internal" },
  { id: "vistaar-ops", name: "Vistaar Ops", client: "Vistaar WebX", status: "Internal" },
  { id: "mommys-chicken", name: "Mommy’s Chicken", client: "Mommy’s Chicken", status: "Active" },
  { id: "bizwit-research", name: "Bizwit Research", client: "Bizwit Research", status: "Active" },
  { id: "one-stop-studio", name: "One Stop Studio", client: "One Stop Studio", status: "Active" }
];

const INITIAL_CLIENTS = [
  { id: "coffee-therapy", name: "Coffee Therapy", segment: "Cafe / F&B", status: "Active" },
  { id: "hart-cosmetics", name: "HART Cosmetics", segment: "Beauty / D2C", status: "Active" },
  { id: "atulya-karigari", name: "Atulya Karigari", segment: "Handloom / Sarees", status: "Active" },
  { id: "mommys-chicken", name: "Mommy’s Chicken", segment: "F&B / QSR", status: "Active" },
  { id: "bizwit-research", name: "Bizwit Research", segment: "B2B / Research", status: "Active" },
  { id: "one-stop-studio", name: "One Stop Studio", segment: "Photography / Studio", status: "Active" }
];

const INITIAL_TASKS = [
  {
    id: 1,
    title: "Coffee Therapy – June content calendar",
    project: "Coffee Therapy",
    assignee: "Yukti",
    priority: "High",
    status: "In Progress",
    dueDate: "2025-11-19",
    type: "Client",
    impact: "High",
    urgent: true,
    blocked: false,
    blockedReason: ""
  },
  {
    id: 2,
    title: "Hart – WhatsApp funnel flow doc",
    project: "HART Cosmetics",
    assignee: "Akshat",
    priority: "High",
    status: "Internal Review",
    dueDate: "2025-11-18",
    type: "Client",
    impact: "High",
    urgent: true,
    blocked: true,
    blockedReason: "Waiting for founder approval"
  },
  {
    id: 3,
    title: "Atulya Karigari – Lenders meet deck",
    project: "Atulya Karigari",
    assignee: "Savvy",
    priority: "Medium",
    status: "Client Review",
    dueDate: "2025-11-21",
    type: "Client",
    impact: "High",
    urgent: false,
    blocked: false,
    blockedReason: ""
  },
  {
    id: 4,
    title: "Vistaar – Website case study section",
    project: "Vistaar WebX",
    assignee: "Prachi",
    priority: "Low",
    status: "Backlog",
    dueDate: "2025-11-30",
    type: "Internal",
    impact: "Medium",
    urgent: false,
    blocked: false,
    blockedReason: ""
  },
  {
    id: 5,
    title: "Mommy’s Chicken – Meta ad set v2",
    project: "Mommy’s Chicken",
    assignee: "Abira",
    priority: "High",
    status: "In Progress",
    dueDate: "2025-11-18",
    type: "Client",
    impact: "High",
    urgent: true,
    blocked: false,
    blockedReason: ""
  },
  {
    id: 6,
    title: "Bizwit – SEO page-level outline",
    project: "Bizwit Research",
    assignee: "Sanskaar",
    priority: "Medium",
    status: "Scheduled",
    dueDate: "2025-11-25",
    type: "Client",
    impact: "High",
    urgent: false,
    blocked: false,
    blockedReason: ""
  },
  {
    id: 7,
    title: "Internal – Founder reset SOP doc",
    project: "Vistaar Ops",
    assignee: "Sanskaar",
    priority: "High",
    status: "Backlog",
    dueDate: "2025-11-22",
    type: "Internal",
    impact: "High",
    urgent: true,
    blocked: false,
    blockedReason: ""
  },
  {
    id: 8,
    title: "One Stop Studio – Blog topics shortlist",
    project: "One Stop Studio",
    assignee: "Yukti",
    priority: "Medium",
    status: "Done",
    dueDate: "2025-11-15",
    type: "Client",
    impact: "Medium",
    urgent: false,
    blocked: false,
    blockedReason: ""
  }
];

const STATUSES = [
  "Backlog",
  "In Progress",
  "Internal Review",
  "Client Review",
  "Scheduled",
  "Done"
];

const PRIORITIES = ["High", "Medium", "Low"];

const todayISO = new Date().toISOString().slice(0, 10);

// --------- Utility Functions ---------
function isOverdue(task) {
  return task.dueDate < todayISO && task.status !== "Done";
}

function isDueToday(task) {
  return task.dueDate === todayISO && task.status !== "Done";
}

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

// --------- Components ---------

function SummaryCard({ label, value, subtitle, tone = "default" }) {
  const toneClasses = {
    default: "bg-white border-slate-200",
    danger: "bg-red-50 border-red-200",
    warning: "bg-amber-50 border-amber-200",
    success: "bg-emerald-50 border-emerald-200"
  };

  const textTone = {
    default: "text-slate-700",
    danger: "text-red-700",
    warning: "text-amber-700",
    success: "text-emerald-700"
  };

  return (
    <div
      className={classNames(
        "flex flex-col justify-between border rounded-2xl p-4 shadow-sm",
        toneClasses[tone]
      )}
    >
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className={classNames("mt-2 text-3xl font-semibold", textTone[tone])}>
        {value}
      </div>
      {subtitle && <div className="mt-1 text-xs text-slate-500">{subtitle}</div>}
    </div>
  );
}

function FilterBar({
  search,
  setSearch,
  assignee,
  setAssignee,
  priority,
  setPriority,
  status,
  setStatus,
  workType,
  setWorkType,
  onlyOverdue,
  setOnlyOverdue,
  teamMembers
}) {
  return (
    <div className="flex flex-wrap gap-3 items-center mb-4">
      <input
        type="text"
        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm flex-1 min-w-[180px]"
        placeholder="Search by task or project..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
      >
        <option value="">All team</option>
        {teamMembers.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      <select
        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <select
        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <select
        className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
        value={workType}
        onChange={(e) => setWorkType(e.target.value)}
      >
        <option value="">All work</option>
        <option value="Client">Client work</option>
        <option value="Internal">Internal work</option>
      </select>
      <label className="flex items-center gap-2 text-xs text-slate-600">
        <input
          type="checkbox"
          checked={onlyOverdue}
          onChange={(e) => setOnlyOverdue(e.target.checked)}
          className="rounded border-slate-300"
        />
        Show only overdue
      </label>
    </div>
  );
}

function TasksTable({ tasks, onStatusChange }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3 text-left">Task</th>
            <th className="px-4 py-3 text-left">Project</th>
            <th className="px-4 py-3 text-left">Assignee</th>
            <th className="px-4 py-3 text-left">Priority</th>
            <th className="px-4 py-3 text-left">Due</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Type</th>
            <th className="px-4 py-3 text-left">Flags</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 && (
            <tr>
              <td colSpan="8" className="px-4 py-6 text-center text-slate-400">
                No tasks matching filters.
              </td>
            </tr>
          )}
          {tasks.map((task) => {
            const overdue = isOverdue(task);
            const dueToday = isDueToday(task);

            return (
              <tr
                key={task.id}
                className="border-t border-slate-100 hover:bg-slate-50 transition"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-800">{task.title}</div>
                  <div className="text-xs text-slate-500">#{task.id}</div>
                </td>
                <td className="px-4 py-3 text-slate-700">{task.project}</td>
                <td className="px-4 py-3 text-slate-700">{task.assignee}</td>
                <td className="px-4 py-3">
                  <span
                    className={classNames(
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      task.priority === "High" &&
                        "bg-red-50 text-red-700 border border-red-100",
                      task.priority === "Medium" &&
                        "bg-amber-50 text-amber-700 border border-amber-100",
                      task.priority === "Low" &&
                        "bg-emerald-50 text-emerald-700 border border-emerald-100"
                    )}
                  >
                    {task.priority}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="text-xs font-medium text-slate-700">
                    {task.dueDate}
                  </div>
                  {overdue && (
                    <div className="text-[11px] text-red-600 font-medium">
                      Overdue
                    </div>
                  )}
                  {dueToday && !overdue && (
                    <div className="text-[11px] text-amber-600 font-medium">
                      Due today
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task.id, e.target.value)}
                    className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">{task.type}</td>
                <td className="px-4 py-3 text-xs">
                  <div className="flex flex-col gap-1">
                    {task.blocked && (
                      <span className="inline-flex rounded-full bg-red-50 text-red-700 border border-red-100 px-2 py-0.5">
                        Blocked: {task.blockedReason}
                      </span>
                    )}
                    {task.impact === "High" && (
                      <span className="inline-flex rounded-full bg-sky-50 text-sky-700 border border-sky-100 px-2 py-0.5">
                        High impact
                      </span>
                    )}
                    {task.urgent && (
                      <span className="inline-flex rounded-full bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5">
                        Urgent
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function KanbanBoard({ tasks, onStatusChange, compact = false }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {STATUSES.map((status) => {
        const tasksInColumn = tasks.filter((t) => t.status === status);

        return (
          <div
            key={status}
            className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col max-h-[520px]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                {status}
              </div>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-500">
                {tasksInColumn.length}
              </span>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto pr-1">
              {tasksInColumn.length === 0 && (
                <div className="text-[11px] text-slate-400 italic">
                  No tasks here yet.
                </div>
              )}
              {tasksInColumn.map((task) => (
                <div
                  key={task.id}
                  className="bg-white rounded-xl border border-slate-200 p-2.5 shadow-sm flex flex-col gap-1"
                >
                  <div className="text-xs font-semibold text-slate-800 line-clamp-2">
                    {task.title}
                  </div>
                  {!compact && (
                    <div className="text-[11px] text-slate-500">
                      {task.project} • {task.assignee}
                    </div>
                  )}
                  <div className="flex justify-between items-center mt-1">
                    <span
                      className={classNames(
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium",
                        task.priority === "High" &&
                          "bg-red-50 text-red-700 border border-red-100",
                        task.priority === "Medium" &&
                          "bg-amber-50 text-amber-700 border border-amber-100",
                        task.priority === "Low" &&
                          "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      )}
                    >
                      {task.priority}
                    </span>
                    <span className="text-[11px] text-slate-500">{task.dueDate}</span>
                  </div>
                  {task.blocked && (
                    <div className="mt-1 text-[11px] text-red-600">
                      Blocked: {task.blockedReason}
                    </div>
                  )}
                  <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task.id, e.target.value)}
                    className="mt-2 text-[11px] border border-slate-200 rounded-lg px-2 py-1 bg-slate-50 w-full"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TeamView({ tasks, teamMembers }) {
  const teamStats = useMemo(() => {
    const stats = {};

    teamMembers.forEach((member) => {
      stats[member] = {
        total: 0,
        done: 0,
        overdue: 0
      };
    });

    tasks.forEach((task) => {
      if (!stats[task.assignee]) {
        stats[task.assignee] = {
          total: 0,
          done: 0,
          overdue: 0
        };
      }

      stats[task.assignee].total += 1;
      if (task.status === "Done") stats[task.assignee].done += 1;
      if (isOverdue(task)) stats[task.assignee].overdue += 1;
    });

    return stats;
  }, [tasks, teamMembers]);

  const rows = Object.entries(teamStats).map(([member, data]) => {
    const completion =
      data.total === 0 ? 0 : Math.round((data.done / data.total) * 100);

    return {
      member,
      ...data,
      completion
    };
  });

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">
            Team workload & completion
          </h2>
          <p className="text-xs text-slate-500">
            High visibility on who is loaded and who can take more.
          </p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 text-left">Member</th>
              <th className="px-4 py-3 text-left">Total tasks</th>
              <th className="px-4 py-3 text-left">Completed</th>
              <th className="px-4 py-3 text-left">Overdue</th>
              <th className="px-4 py-3 text-left">Completion</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.member}
                className="border-t border-slate-100 hover:bg-slate-50"
              >
                <td className="px-4 py-3 text-slate-700 font-medium">
                  {row.member}
                </td>
                <td className="px-4 py-3 text-slate-700">{row.total}</td>
                <td className="px-4 py-3 text-slate-700">{row.done}</td>
                <td className="px-4 py-3">
                  <span
                    className={classNames(
                      "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                      row.overdue > 0
                        ? "bg-red-50 text-red-700 border border-red-100"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                    )}
                  >
                    {row.overdue}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={classNames(
                          "h-full rounded-full",
                          row.completion >= 75
                            ? "bg-emerald-500"
                            : row.completion >= 40
                            ? "bg-amber-400"
                            : "bg-red-500"
                        )}
                        style={{ width: `${row.completion}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-600 w-10 text-right">
                      {row.completion}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-4 py-6 text-center text-slate-400"
                >
                  No team data to show.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PriorityMatrix({ tasks }) {
  const buckets = {
    hi_hi: 0,
    hi_lo: 0,
    lo_hi: 0,
    lo_lo: 0
  };

  tasks.forEach((t) => {
    const highImpact = t.impact === "High";
    const urgent = t.urgent;

    if (highImpact && urgent) buckets.hi_hi += 1;
    else if (highImpact && !urgent) buckets.hi_lo += 1;
    else if (!highImpact && urgent) buckets.lo_hi += 1;
    else buckets.lo_lo += 1;
  });

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-800 mb-1">
        Priority matrix
      </h2>
      <p className="text-xs text-slate-500 mb-3">
        Quick split of work by impact and urgency.
      </p>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="border border-emerald-200 bg-emerald-50 rounded-xl p-3">
          <div className="font-semibold text-emerald-800">
            High impact • High urgency
          </div>
          <div className="mt-1 text-2xl font-bold text-emerald-900">
            {buckets.hi_hi}
          </div>
          <div className="mt-1 text-[11px] text-emerald-900">
            Execute now. No debate.
          </div>
        </div>
        <div className="border border-sky-200 bg-sky-50 rounded-xl p-3">
          <div className="font-semibold text-sky-800">
            High impact • Low urgency
          </div>
          <div className="mt-1 text-2xl font-bold text-sky-900">
            {buckets.hi_lo}
          </div>
          <div className="mt-1 text-[11px] text-sky-900">
            Schedule properly. These build the future.
          </div>
        </div>
        <div className="border border-amber-200 bg-amber-50 rounded-xl p-3">
          <div className="font-semibold text-amber-800">
            Low impact • High urgency
          </div>
          <div className="mt-1 text-2xl font-bold text-amber-900">
            {buckets.lo_hi}
          </div>
          <div className="mt-1 text-[11px] text-amber-900">
            Delegate or batch. Do not let these hijack your day.
          </div>
        </div>
        <div className="border border-slate-200 bg-slate-50 rounded-xl p-3">
          <div className="font-semibold text-slate-800">
            Low impact • Low urgency
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {buckets.lo_lo}
          </div>
          <div className="mt-1 text-[11px] text-slate-700">
            Park in backlog. Cut if needed.
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkloadByProjectChart({ tasks }) {
  const data = useMemo(() => {
    const map = new Map();

    tasks.forEach((task) => {
      const key = task.project;
      if (!map.has(key)) {
        map.set(key, {
          project: key,
          total: 0,
          client: 0,
          internal: 0
        });
      }
      const entry = map.get(key);
      entry.total += 1;
      if (task.type === "Client") entry.client += 1;
      if (task.type === "Internal") entry.internal += 1;
    });

    return Array.from(map.values());
  }, [tasks]);

  if (data.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-xs text-slate-500">
        No data for chart yet.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-800 mb-1">
        Workload by project
      </h2>
      <p className="text-xs text-slate-500 mb-3">
        See how tasks are distributed across active clients and internal work.
      </p>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="project" tick={{ fontSize: 10 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="total" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ClientRiskPanel({ tasks }) {
  const rows = useMemo(() => {
    const map = new Map();

    tasks.forEach((task) => {
      const key = task.project;
      if (!map.has(key)) {
        map.set(key, { project: key, overdue: 0, blocked: 0, total: 0 });
      }
      const entry = map.get(key);
      entry.total += 1;
      if (isOverdue(task)) entry.overdue += 1;
      if (task.blocked) entry.blocked += 1;
    });

    return Array.from(map.values())
      .sort((a, b) => b.overdue + b.blocked - (a.overdue + a.blocked))
      .slice(0, 5);
  }, [tasks]);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-xs">
      <h2 className="text-sm font-semibold text-slate-800 mb-1">
        Client risk snapshot
      </h2>
      <p className="text-xs text-slate-500 mb-3">
        Overdue and blocked items by project. Use this to decide who to call first.
      </p>
      {rows.length === 0 && (
        <div className="text-slate-400">No risk flags right now.</div>
      )}
      <ul className="space-y-2">
        {rows.map((row) => {
          const riskScore = row.overdue + row.blocked;
          return (
            <li
              key={row.project}
              className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0"
            >
              <div>
                <div className="font-medium text-slate-800 text-[13px]">
                  {row.project}
                </div>
                <div className="flex gap-2 mt-0.5">
                  <span className="inline-flex rounded-full bg-red-50 text-red-700 border border-red-100 px-1.5 py-0.5">
                    Overdue: {row.overdue}
                  </span>
                  <span className="inline-flex rounded-full bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5">
                    Blocked: {row.blocked}
                  </span>
                </div>
              </div>
              <span
                className={classNames(
                  "text-[11px] font-semibold px-2 py-0.5 rounded-full",
                  riskScore >= 3
                    ? "bg-red-100 text-red-700"
                    : riskScore === 2
                    ? "bg-amber-100 text-amber-700"
                    : "bg-emerald-100 text-emerald-700"
                )}
              >
                Risk {riskScore}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TeamDirectory({ teamMembers, onAddMember, tasks }) {
  const [name, setName] = useState("");

  const stats = useMemo(() => {
    const map = new Map();
    teamMembers.forEach((m) => {
      map.set(m, { member: m, total: 0 });
    });
    tasks.forEach((t) => {
      if (!map.has(t.assignee)) {
        map.set(t.assignee, { member: t.assignee, total: 0 });
      }
      const entry = map.get(t.assignee);
      entry.total += 1;
    });
    return Array.from(map.values());
  }, [teamMembers, tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAddMember(trimmed);
    setName("");
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Team</h2>
          <p className="text-xs text-slate-500">Manage who exists in the system.</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-3 text-xs">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add team member name"
          className="flex-1 px-2 py-1.5 rounded-xl border border-slate-200 bg-slate-50"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-medium"
        >
          + Add
        </button>
      </form>
      <div className="max-h-56 overflow-y-auto text-xs">
        <table className="min-w-full">
          <thead className="bg-slate-50 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2 text-left">Member</th>
              <th className="px-2 py-2 text-left">Tasks</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((row) => (
              <tr key={row.member} className="border-t border-slate-100">
                <td className="px-2 py-1.5 text-slate-700">{row.member}</td>
                <td className="px-2 py-1.5 text-slate-700">{row.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProjectsDirectory({ projects, onAddProject, tasks }) {
  const [projectName, setProjectName] = useState("");
  const [clientName, setClientName] = useState("");

  const stats = useMemo(() => {
    const map = new Map();
    tasks.forEach((t) => {
      if (!map.has(t.project)) {
        map.set(t.project, { project: t.project, tasks: 0 });
      }
      const entry = map.get(t.project);
      entry.tasks += 1;
    });
    return Array.from(map.values());
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const pName = projectName.trim();
    if (!pName) return;
    onAddProject(pName, clientName.trim() || pName);
    setProjectName("");
    setClientName("");
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Projects</h2>
          <p className="text-xs text-slate-500">
            Add new projects and see task load per project.
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-3 text-xs md:flex-row">
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="Project name (e.g., Urban Courtyard)"
          className="flex-1 px-2 py-1.5 rounded-xl border border-slate-200 bg-slate-50"
        />
        <input
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Client name (optional)"
          className="flex-1 px-2 py-1.5 rounded-xl border border-slate-200 bg-slate-50"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-medium"
        >
          + Add
        </button>
      </form>
      <div className="max-h-56 overflow-y-auto text-xs">
        <table className="min-w-full">
          <thead className="bg-slate-50 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2 text-left">Project</th>
              <th className="px-2 py-2 text-left">Client</th>
              <th className="px-2 py-2 text-left">Tasks</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => {
              const stat = stats.find((s) => s.project === p.name);
              return (
                <tr key={p.id} className="border-t border-slate-100">
                  <td className="px-2 py-1.5 text-slate-700">{p.name}</td>
                  <td className="px-2 py-1.5 text-slate-700">{p.client}</td>
                  <td className="px-2 py-1.5 text-slate-700">{stat ? stat.tasks : 0}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ClientsDirectory({ clients, onAddClient, projects }) {
  const [clientName, setClientName] = useState("");
  const [segment, setSegment] = useState("");

  const projectCounts = useMemo(() => {
    const map = new Map();
    projects.forEach((p) => {
      const key = p.client;
      if (!map.has(key)) {
        map.set(key, 0);
      }
      map.set(key, map.get(key) + 1);
    });
    return map;
  }, [projects]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = clientName.trim();
    if (!name) return;
    onAddClient(name, segment.trim());
    setClientName("");
    setSegment("");
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Clients</h2>
          <p className="text-xs text-slate-500">
            Maintain a central list of brands you serve.
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-3 text-xs md:flex-row">
        <input
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Client / brand name"
          className="flex-1 px-2 py-1.5 rounded-xl border border-slate-200 bg-slate-50"
        />
        <input
          value={segment}
          onChange={(e) => setSegment(e.target.value)}
          placeholder="Segment (e.g., F&B, D2C)"
          className="flex-1 px-2 py-1.5 rounded-xl border border-slate-200 bg-slate-50"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-medium"
        >
          + Add
        </button>
      </form>
      <div className="max-h-56 overflow-y-auto text-xs">
        <table className="min-w-full">
          <thead className="bg-slate-50 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2 text-left">Client</th>
              <th className="px-2 py-2 text-left">Segment</th>
              <th className="px-2 py-2 text-left">Projects</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-t border-slate-100">
                <td className="px-2 py-1.5 text-slate-700">{c.name}</td>
                <td className="px-2 py-1.5 text-slate-700">{c.segment}</td>
                <td className="px-2 py-1.5 text-slate-700">
                  {projectCounts.get(c.name) || 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [teamMembers, setTeamMembers] = useState(INITIAL_TEAM_MEMBERS);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [view, setView] = useState("overview");

  const [search, setSearch] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [workType, setWorkType] = useState("");
  const [onlyOverdue, setOnlyOverdue] = useState(false);

  const handleStatusChange = (taskId, newStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)));
  };

  const handleAddMember = (name) => {
    setTeamMembers((prev) => {
      if (prev.includes(name)) return prev;
      return [...prev, name];
    });
  };

  const handleAddProject = (projectName, clientName) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.name.toLowerCase() === projectName.toLowerCase());
      if (exists) return prev;
      return [
        ...prev,
        {
          id: slugify(projectName),
          name: projectName,
          client: clientName || projectName,
          status: "Active"
        }
      ];
    });

    // If client does not exist yet, add it as a basic client
    setClients((prev) => {
      const exists = prev.some((c) => c.name.toLowerCase() === clientName.toLowerCase());
      if (!clientName || exists) return prev;
      return [
        ...prev,
        {
          id: slugify(clientName),
          name: clientName,
          segment: "",
          status: "Active"
        }
      ];
    });
  };

  const handleAddClient = (clientName, segment) => {
    setClients((prev) => {
      const exists = prev.some((c) => c.name.toLowerCase() === clientName.toLowerCase());
      if (exists) return prev;
      return [
        ...prev,
        {
          id: slugify(clientName),
          name: clientName,
          segment,
          status: "Active"
        }
      ];
    });
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (search) {
        const q = search.toLowerCase();
        if (!t.title.toLowerCase().includes(q) && !t.project.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (assignee && t.assignee !== assignee) return false;
      if (priority && t.priority !== priority) return false;
      if (status && t.status !== status) return false;
      if (workType && t.type !== workType) return false;
      if (onlyOverdue && !isOverdue(t)) return false;
      return true;
    });
  }, [tasks, search, assignee, priority, status, workType, onlyOverdue]);

  const dueTodayCount = tasks.filter(isDueToday).length;
  const overdueCount = tasks.filter(isOverdue).length;
  const pendingClientReviewCount = tasks.filter((t) => t.status === "Client Review").length;
  const blockedCount = tasks.filter((t) => t.blocked).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-slate-400 font-semibold">
              Vistaar OS
            </div>
            <h1 className="text-lg md:text-xl font-semibold text-slate-900">
              Task Management Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              One view for tasks, people, projects, and clients.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end text-xs text-slate-500">
              <span>Today: {todayISO}</span>
              <span>
                Live owner: <span className="font-medium text-slate-700">Sanskaar</span>
              </span>
            </div>
            <button
              className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 text-white shadow-sm hover:bg-slate-800"
              onClick={() => alert("In production, this would open a quick-add task modal.")}
            >
              + Quick add task
            </button>
          </div>
        </div>
      </header>

      {/* Nav */}
      <nav className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2 text-xs flex-wrap">
          {[
            { id: "overview", label: "Overview" },
            { id: "tasks", label: "Tasks" },
            { id: "team", label: "Team" },
            { id: "projects", label: "Projects" },
            { id: "directory", label: "Directory" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={classNames(
                "px-3 py-1.5 rounded-full border text-xs font-medium transition",
                view === tab.id
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-4 space-y-4">
        {/* Summary row */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <SummaryCard
            label="Tasks due today"
            value={dueTodayCount}
            subtitle="Non negotiable items for today."
            tone={dueTodayCount > 0 ? "warning" : "success"}
          />
          <SummaryCard
            label="Overdue tasks"
            value={overdueCount}
            subtitle="Needs ruthless prioritisation."
            tone={overdueCount > 0 ? "danger" : "success"}
          />
          <SummaryCard
            label="Pending client review"
            value={pendingClientReviewCount}
            subtitle="Follow up or push content."
            tone="default"
          />
          <SummaryCard
            label="Blocked items"
            value={blockedCount}
            subtitle="Remove friction quickly."
            tone={blockedCount > 0 ? "danger" : "success"}
          />
        </section>

        {/* Filters (for task driven views) */}
        {(view === "tasks" || view === "projects" || view === "overview") && (
          <FilterBar
            search={search}
            setSearch={setSearch}
            assignee={assignee}
            setAssignee={setAssignee}
            priority={priority}
            setPriority={setPriority}
            status={status}
            setStatus={setStatus}
            workType={workType}
            setWorkType={setWorkType}
            onlyOverdue={onlyOverdue}
            setOnlyOverdue={setOnlyOverdue}
            teamMembers={teamMembers}
          />
        )}

        {/* View switch */}
        {view === "overview" && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-800">
                      Execution pipeline snapshot
                    </h2>
                    <p className="text-xs text-slate-500">
                      High level view of all tasks, grouped by status.
                    </p>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    Total tasks: {tasks.length}
                  </span>
                </div>
                <KanbanBoard tasks={filteredTasks} onStatusChange={handleStatusChange} compact />
              </div>

              <div>
                <TasksTable tasks={filteredTasks.slice(0, 5)} onStatusChange={handleStatusChange} />
                {filteredTasks.length > 5 && (
                  <div className="mt-2 text-[11px] text-slate-500">
                    Showing first 5 tasks. Switch to the Tasks tab for full detail.
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-4">
              <WorkloadByProjectChart tasks={tasks} />
              <PriorityMatrix tasks={tasks} />
              <ClientRiskPanel tasks={tasks} />
            </div>
          </section>
        )}

        {view === "tasks" && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">Task list</h2>
                <p className="text-xs text-slate-500">
                  Detailed view of every single task in the system.
                </p>
              </div>
              <span className="text-[11px] text-slate-500">
                Showing {filteredTasks.length} task(s)
              </span>
            </div>
            <TasksTable tasks={filteredTasks} onStatusChange={handleStatusChange} />
          </section>
        )}

        {view === "team" && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <TeamView tasks={tasks} teamMembers={teamMembers} />
              <WorkloadByProjectChart tasks={tasks} />
            </div>
            <div className="space-y-4">
              <PriorityMatrix tasks={tasks} />
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm text-xs text-slate-600">
                <h2 className="text-sm font-semibold text-slate-800 mb-2">
                  How to use this view
                </h2>
                <ul className="list-disc pl-4 space-y-1">
                  <li>Use completion % for 1:1s and performance reviews.</li>
                  <li>Rebalance work if one person has too many overdue items.</li>
                  <li>Pair juniors with seniors on high-impact tasks.</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {view === "projects" && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">
                  Project pipeline by status
                </h2>
                <p className="text-xs text-slate-500">
                  Move tasks between stages and track project-wise flow.
                </p>
              </div>
              <span className="text-[11px] text-slate-500">
                Drag-drop is not wired yet, but status updates work.
              </span>
            </div>
            <KanbanBoard tasks={filteredTasks} onStatusChange={handleStatusChange} />
          </section>
        )}

        {view === "directory" && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <TeamDirectory
              teamMembers={teamMembers}
              onAddMember={handleAddMember}
              tasks={tasks}
            />
            <ProjectsDirectory
              projects={projects}
              onAddProject={handleAddProject}
              tasks={tasks}
            />
            <ClientsDirectory
              clients={clients}
              onAddClient={handleAddClient}
              projects={projects}
            />
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-2 text-[11px] text-slate-400 flex justify-between flex-wrap gap-2">
          <span>Built as a Vistaar-style internal OSS dashboard skeleton.</span>
          <span>Now with live directories for team, projects, and clients.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
