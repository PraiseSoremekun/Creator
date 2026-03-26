import { TrendingUp, Eye, MousePointer, Users, ArrowUpRight, ArrowDownRight, Download } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const lineChartData = [
  { id: 1, date: "Mar 1", views: 12450, clicks: 3240, conversions: 642 },
  { id: 2, date: "Mar 8", views: 15320, clicks: 4180, conversions: 836 },
  { id: 3, date: "Mar 15", views: 13890, clicks: 3750, conversions: 712 },
  { id: 4, date: "Mar 22", views: 17420, clicks: 4830, conversions: 965 },
  { id: 5, date: "Mar 29", views: 16240, clicks: 4520, conversions: 904 },
  { id: 6, date: "Apr 5", views: 19850, clicks: 5690, conversions: 1138 },
  { id: 7, date: "Apr 12", views: 21430, clicks: 6340, conversions: 1268 },
  { id: 8, date: "Apr 19", views: 20180, clicks: 5920, conversions: 1184 },
];

const barChartData = [
  { id: 1, category: "Web Design", revenue: 42800, projects: 12 },
  { id: 2, category: "Development", revenue: 58600, projects: 18 },
  { id: 3, category: "Marketing", revenue: 51200, projects: 24 },
  { id: 4, category: "Consulting", revenue: 36400, projects: 9 },
  { id: 5, category: "Branding", revenue: 44900, projects: 15 },
];

const metrics = [
  { label: "Total Page Views", value: "142,832", change: "+18.2%", changeValue: "+21,945", trend: "up", icon: Eye },
  { label: "Click-through Rate", value: "28.4%", change: "+23.1%", changeValue: "+5.3pp", trend: "up", icon: MousePointer },
  { label: "Conversion Rate", value: "5.86%", change: "+4.3%", changeValue: "+0.24pp", trend: "up", icon: TrendingUp },
  { label: "Active Users", value: "8,234", change: "-2.7%", changeValue: "-228", trend: "down", icon: Users },
];

function Analytics() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics</h1>
          <p className="text-gray-400 text-base">Track your performance metrics and growth insights</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-[#1F2937] border border-gray-700/50 hover:border-gray-600 hover:bg-[#374151] rounded-lg transition-all duration-200 font-medium">
          <Download className="size-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="bg-[#1F2937] rounded-xl p-6 border border-gray-700/50 hover:border-gray-600 transition-all duration-200 hover:shadow-lg hover:shadow-black/20 cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-5">
              <div className="p-3 bg-gradient-to-br from-[#7C3AED]/20 to-[#7C3AED]/5 rounded-lg group-hover:from-[#7C3AED]/30 group-hover:to-[#7C3AED]/10 transition-all duration-200">
                <metric.icon className="size-5 text-[#7C3AED]" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-md ${metric.trend === 'up' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                {metric.trend === 'up' ? (
                  <ArrowUpRight className="size-3 text-emerald-400" />
                ) : (
                  <ArrowDownRight className="size-3 text-red-400" />
                )}
                <span className={`text-xs font-semibold ${metric.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {metric.change}
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-xs uppercase tracking-wider mb-2 font-medium">{metric.label}</p>
            <p className="text-2xl font-bold mb-1">{metric.value}</p>
            <p className="text-xs text-gray-500">{metric.changeValue} vs last period</p>
          </div>
        ))}
      </div>

      {/* Line chart */}
      <div className="bg-[#1F2937] rounded-xl p-8 border border-gray-700/50 hover:border-gray-600 transition-all duration-200">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Traffic & Engagement Trends</h2>
          <p className="text-gray-400 text-sm">Weekly performance metrics for March - April 2026</p>
        </div>
        <div style={{ width: '100%', height: 360 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineChartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis
                key="xAxis"
                dataKey="date"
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
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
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
                formatter={(value) => [value.toLocaleString(), ""]}
              />
              <Legend
                wrapperStyle={{ paddingTop: "24px" }}
                iconType="circle"
                formatter={(value) => {
                  const labels = { views: "Page Views", clicks: "Clicks", conversions: "Conversions" };
                  return <span style={{ color: "#9CA3AF", fontSize: "13px" }}>{labels[value] || value}</span>;
                }}
              />
              <Line
                key="views-line"
                type="monotone"
                dataKey="views"
                stroke="#6366F1"
                strokeWidth={3}
                dot={{ fill: "#6366F1", r: 4, strokeWidth: 2, stroke: "#1F2937" }}
                activeDot={{ r: 6, strokeWidth: 2 }}
              />
              <Line
                key="clicks-line"
                type="monotone"
                dataKey="clicks"
                stroke="#7C3AED"
                strokeWidth={3}
                dot={{ fill: "#7C3AED", r: 4, strokeWidth: 2, stroke: "#1F2937" }}
                activeDot={{ r: 6, strokeWidth: 2 }}
              />
              <Line
                key="conversions-line"
                type="monotone"
                dataKey="conversions"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: "#10B981", r: 4, strokeWidth: 2, stroke: "#1F2937" }}
                activeDot={{ r: 6, strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar chart */}
      <div className="bg-[#1F2937] rounded-xl p-8 border border-gray-700/50 hover:border-gray-600 transition-all duration-200">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-2">Revenue by Service Category</h2>
          <p className="text-gray-400 text-sm">Breakdown of earnings across different service offerings</p>
        </div>
        <div style={{ width: '100%', height: 360 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barChartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis
                key="xAxis"
                dataKey="category"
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
                formatter={(value, name) => {
                  if (name === "revenue") return [`$${value.toLocaleString()}`, "Revenue"];
                  return [value, "Projects"];
                }}
              />
              <Legend
                wrapperStyle={{ paddingTop: "24px" }}
                iconType="square"
                formatter={(value) => <span style={{ color: "#9CA3AF", fontSize: "13px" }}>{value === "revenue" ? "Revenue" : "Projects"}</span>}
              />
              <Bar
                key="revenue-bar"
                dataKey="revenue"
                fill="#6366F1"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                key="projects-bar"
                dataKey="projects"
                fill="#7C3AED"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
