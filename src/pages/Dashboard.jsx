import { Users, DollarSign, Activity, Clock, ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const statsData = [
  {
    label: "Monthly Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    changeValue: "+$7,621",
    icon: DollarSign,
    trend: "up",
  },
  {
    label: "Active Subscribers",
    value: "2,345",
    change: "+12.5%",
    changeValue: "+294",
    icon: Users,
    trend: "up",
  },
  {
    label: "Engagement Rate",
    value: "84.3%",
    change: "+5.2%",
    changeValue: "+4.1pp",
    icon: Activity,
    trend: "up",
  },
  {
    label: "Avg. Session Time",
    value: "4m 32s",
    change: "-2.1%",
    changeValue: "-6s",
    icon: Clock,
    trend: "down",
  },
];

const chartData = [
  { id: "jan", month: "Jan", revenue: 28420, subscribers: 1845 },
  { id: "feb", month: "Feb", revenue: 32150, subscribers: 1923 },
  { id: "mar", month: "Mar", revenue: 29800, subscribers: 1998 },
  { id: "apr", month: "Apr", revenue: 35200, subscribers: 2076 },
  { id: "may", month: "May", revenue: 38900, subscribers: 2145 },
  { id: "jun", month: "Jun", revenue: 42100, subscribers: 2234 },
  { id: "jul", month: "Jul", revenue: 45231, subscribers: 2345 },
];

const recentActivity = [
  { id: 1, action: "New subscriber milestone reached", project: "Premium Plan", time: "2 minutes ago", icon: TrendingUp, color: "emerald" },
  { id: 2, action: "Monthly analytics report generated", project: "Performance Dashboard", time: "1 hour ago", icon: Activity, color: "indigo" },
  { id: 3, action: "User feedback submitted", project: "Creator Studio Beta", time: "3 hours ago", icon: Users, color: "purple" },
  { id: 4, action: "Revenue threshold exceeded", project: "Q1 2026 Goals", time: "5 hours ago", icon: DollarSign, color: "emerald" },
  { id: 5, action: "Content project completed", project: "Brand Refresh Campaign", time: "Yesterday at 4:32 PM", icon: TrendingUp, color: "indigo" },
];

const colorMap = {
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400" },
  indigo: { bg: "bg-indigo-500/10", text: "text-indigo-400" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400" },
};

function Dashboard() {
  return (
    <div className="mx-auto flex max-w-270 flex-col gap-4">
      <section>
        <h2 className="text-3xl font-bold mt-3">Dashboard</h2>
        <p className="mt-2 text-[16px] text-slate-400">
          Welcome back! Here's what's happening with your business today.
        </p>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-9">
          {statsData.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#1F2937] rounded-xl p-6 border border-gray-700/50 hover:border-gray-600 transition-all duration-200 hover:shadow-lg hover:shadow-black/20 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="p-3 bg-gradient-to-br from-[#6366F1]/20 to-[#6366F1]/5 rounded-lg group-hover:from-[#6366F1]/30 group-hover:to-[#6366F1]/10 transition-all duration-200">
                  <stat.icon className="size-5 text-[#6366F1]" />
                </div>
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-md ${stat.trend === "up" ? "bg-emerald-500/10" : "bg-red-500/10"}`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="size-3 text-emerald-400" />
                  ) : (
                    <ArrowDownRight className="size-3 text-red-400" />
                  )}
                  <span
                    className={`text-xs font-semibold ${stat.trend === "up" ? "text-emerald-400" : "text-red-400"}`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2 font-medium">
                {stat.label}
              </p>
              <p className="text-2xl font-bold mb-2">{stat.value}</p>
              <p className="text-xs text-gray-500">
                {stat.changeValue} from last month
              </p>
            </div>
          ))}
        </div>

        {/* Performance chart */}
      <div className="bg-[#1F2937] rounded-xl p-8 border mt-10 border-gray-700/50 hover:border-gray-600 transition-all duration-200">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Revenue & Growth Overview</h2>
          <p className="text-gray-400 text-sm">Monthly performance metrics for January - July 2026</p>
        </div>
        <div style={{ width: '100%', height: 360 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis
                key="xAxis"
                dataKey="month"
                stroke="#9CA3AF"
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: '#374151' }}
              />
              <YAxis
                key="yAxis"
                stroke="#9CA3AF"
                fontSize={12}
                tickLine={false}
                axisLine={{ stroke: '#374151' }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip
                key="tooltip"
                contentStyle={{
                  backgroundColor: "#1F2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  padding: "12px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.3)",
                }}
                labelStyle={{ color: "#FFFFFF", fontWeight: "600", marginBottom: "8px" }}
                itemStyle={{ color: "#9CA3AF", fontSize: "13px" }}
                formatter={(value) => [`$${value.toLocaleString()}`, ""]}
              />
              <Legend
                wrapperStyle={{ paddingTop: "24px" }}
                iconType="circle"
                formatter={(value) => <span style={{ color: "#9CA3AF", fontSize: "13px" }}>{value === "revenue" ? "Revenue" : "Subscribers"}</span>}
              />
              <Line
                key="revenue-line"
                type="monotone"
                dataKey="revenue"
                stroke="#6366F1"
                strokeWidth={3}
                dot={{ fill: "#6366F1", r: 4, strokeWidth: 2, stroke: "#1F2937" }}
                activeDot={{ r: 6, strokeWidth: 2 }}
              />
              <Line
                key="subscribers-line"
                type="monotone"
                dataKey="subscribers"
                stroke="#7C3AED"
                strokeWidth={3}
                dot={{ fill: "#7C3AED", r: 4, strokeWidth: 2, stroke: "#1F2937" }}
                activeDot={{ r: 6, strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-[#1F2937] rounded-xl p-8 border border-gray-700/50 mt-10">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Recent Activity</h2>
          <p className="text-gray-400 text-sm">Latest updates and milestones from your account</p>
        </div>
        <div className="space-y-1">
          {recentActivity.map((activity, index) => {
            const tone = colorMap[activity.color] ?? colorMap.indigo;
            const Icon = activity.icon;

            return (
              <div
                key={activity.id}
                className={`flex items-start gap-4 p-4 rounded-lg hover:bg-[#374151]/50 transition-all duration-200 cursor-pointer group ${
                  index !== recentActivity.length - 1 ? 'border-b border-gray-700/30' : ''
                }`}
              >
                <div className={`p-2.5 ${tone.bg} rounded-lg group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`size-4 ${tone.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium mb-1 text-sm">{activity.action}</p>
                  <p className="text-xs text-gray-400">{activity.project}</p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</span>
              </div>
            );
          })}
        </div>
      </div>
      </section>
    </div>
  );
}

export default Dashboard;
