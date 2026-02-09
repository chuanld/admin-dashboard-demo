
type ChartData = {
  userActivity: {
    dates: any[];
    values: number[];
  };
  stats: {
    categories: any[];
    values: number[];
  };
};

export const checkHasChartData = (data: ChartData): boolean => {
  return data.userActivity.dates.length > 0 || data.stats.categories.length > 0;
};

export const buildUserActivityTrace = (data: ChartData) => ({
  x: data.userActivity.dates,
  y: data.userActivity.values,
  type: "line" as const,
  name: "User Activity",
  line: { color: "#3b82f6", width: 3 },
  marker: { size: 8 },
});

export const buildStatsTrace = (data: ChartData) => ({
  x: data.stats.categories,
  y: data.stats.values,
  type: "bar" as const,
  name: "Statistics",
  marker: { color: "#10b981" },
  text: data.stats.values.map((v) => v.toLocaleString()),
  textposition: "outside",
});

export const getMetrics = () => [
    { label: "Active Users", value: 8500, icon: "👥", color: "#3b82f6" },
    { label: "New Signups", value: 1200, icon: "📈", color: "#10b981" },
    { label: "Total Sessions", value: 45000, icon: "🔄", color: "#f59e0b" },
    { label: "Bounce Rate", value: "32.5%", icon: "📉", color: "#ef4444" },
];

export const commonChartLayout = {
  autoSize: true,
  margin: {l:50, r: 50, t:40,b:60},
  paper_bgcolor: 'transparent',
  plot_bgcolor: 'transparent',
  font: { family: 'Inner, san-serif', color: '#475569'},
};

export const buildUserActivityLayout = () => ({
  ...commonChartLayout,
  xaxis: { title: "Month", gridcolor: "#e2e8f0" },
  yaxis: { title: "Active Users", gridcolor: "#e2e8f0" },
});

export const buildStatsLayout = () => ({
  ...commonChartLayout,
  xaxis: { gridcolor: "#e2e8f0" },
  yaxis: { title: "Value", gridcolor: "#e2e8f0" },
});