
import { memo, useEffect, useMemo, useState } from "react";
import { dashboardMockData } from "../../mocks/dashboard-mock-data";
import {
  DashboardContainer,
  PageTitle,
  MetricsGrid,

  ChartsGrid,
  ChartCard,
  ChartTitle,
  SkeletonCard,
  Title,
  Container,
  EmptyState,
  MetricCard,
  MetricIcon,
  MetricContent,
  MetricLabel,
  MetricValue,
  AnimatedChartsGrid,
  AnimatedMetricsGrid,
} from "./DashboardPage.styles";
import UserActivityChart from "./component/UserChart";
import StatiticsChart from "./component/StatChart";

type TabKey = "overview" | "metrics" | "details";

// Memoized Plot Component


const DashboardPageInner = memo(() => {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [loading, setLoading] = useState(true);
  // Dữ liệu charts từ mock
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    console.log("%c🔥 DashboardPage re-rendered", "color: red; font-size: 16px; font-weight: bold;");
  }, [activeTab]);

  const hasChartData = dashboardMockData.userActivity.dates.length > 0
    || dashboardMockData.stats.categories.length > 0;
  const userActivityTrace: any = useMemo(
    () => ({
      x: dashboardMockData.userActivity.dates,
      y: dashboardMockData.userActivity.values,
      type: "line" as const,
      name: "User Activity",
      line: { color: "#3b82f6", width: 3 },
      marker: { size: 8 },
    }),
    [dashboardMockData.userActivity.dates, dashboardMockData.userActivity.values]
  );

  const statsTrace: any = useMemo(
    () => ({
      x: dashboardMockData.stats.categories,
      y: dashboardMockData.stats.values,
      type: "bar" as const,
      name: "Statistics",
      marker: { color: "#10b981" },
      text: dashboardMockData.stats.values.map((v) => v.toLocaleString()),
      textposition: "outside",
    }),
    []
  );

  // Metrics từ mock data (có thể mở rộng)
  const metrics = [
    { label: "Active Users", value: 8500, icon: "👥", color: "#3b82f6" },
    { label: "New Signups", value: 1200, icon: "📈", color: "#10b981" },
    { label: "Total Sessions", value: 45000, icon: "🔄", color: "#f59e0b" },
    { label: "Bounce Rate", value: "32.5%", icon: "📉", color: "#ef4444" },
  ];

  const commonLayout = useMemo(() => ({
    autosize: true,
    margin: { l: 50, r: 50, t: 40, b: 60 },
    paper_bgcolor: "transparent",
    plot_bgcolor: "transparent",
    font: { family: "Inter, sans-serif", color: "#475569" },
  }), []);

  const userActivityLayout = useMemo(() => ({
    ...commonLayout,
    xaxis: { title: "Month", gridcolor: "#e2e8f0" },
    yaxis: { title: "Active Users", gridcolor: "#e2e8f0" },
  }), [commonLayout]);

  const statsLayout = useMemo(() => ({
    ...commonLayout,
    xaxis: { gridcolor: "#e2e8f0" },
    yaxis: { title: "Value", gridcolor: "#e2e8f0" },
  }), [commonLayout]);


  if (loading) {
    return (
      <Container>
        <Title>Dashboard Overview</Title>
        <MetricsGrid>
          {[1, 2, 3, 4].map(i => <SkeletonCard style={{ height: '160px' }} key={i} />)}
        </MetricsGrid>
        <ChartsGrid>
          <SkeletonCard style={{ height: '460px' }} />
          <SkeletonCard style={{ height: '460px' }} />
        </ChartsGrid>
      </Container>
    );
  }

  const emptyChartData = () => {
    return (
      <Container>
        <EmptyState>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>📊</div>
          <h3>Không có dữ liệu để hiển thị</h3>
          <p>Dữ liệu sẽ xuất hiện khi hệ thống thu thập đủ thông tin.</p>
        </EmptyState>
      </Container>
    )
  }

  const emptyMetricsData = () => {
    return (
      <Container>
        <EmptyState>
          <div style={{ fontSize: '64px' }}>📉</div>
          <h3>Không có số liệu để hiển thị</h3>
          <p>Số liệu sẽ xuất hiện khi hệ thống thu thập đủ thông tin.</p>
        </EmptyState>
      </Container>
    )
  }



  return (
    <DashboardContainer>
      <PageTitle>Dashboard Overview</PageTitle>



      <div>
        <title>Tabs</title>
        <button onClick={() => setActiveTab("overview")}>Overview</button>
        <button onClick={() => setActiveTab("metrics")}>Metrics</button>
        <button onClick={() => setActiveTab("details")}>Details</button>
        <p>Active Tab: {activeTab}</p>
      </div>

      {/* Metrics Cards */}
      <AnimatedMetricsGrid $isVisible={activeTab === "metrics"}>
        <MetricsGrid >
          {metrics.length !== 0 ? emptyMetricsData() : metrics.map((metric) => (
            <MetricCard key={metric.label}>
              <MetricIcon color={metric.color}>{metric.icon}</MetricIcon>
              <MetricContent>
                <MetricLabel>{metric.label}</MetricLabel>
                <MetricValue>{metric.value.toLocaleString()}</MetricValue>
              </MetricContent>
            </MetricCard>
          ))}
        </MetricsGrid>
      </AnimatedMetricsGrid>

      {/* Charts */}
      <AnimatedChartsGrid $isVisible={activeTab === "overview"} >
        {!hasChartData ? emptyChartData() : (
          <ChartsGrid>
            {/* User Activity Chart */}
            <ChartCard >
              <ChartTitle>User Activity (2025)</ChartTitle>
              {/* <MemoPlot
              data={[userActivityTrace]}
              layout={{
                ...commonLayout,
                title: { text: "", x: 0.05 },
                xaxis: { title: {text: "Month"}, gridcolor: "#e2e8f0" },
                yaxis: { title: {text: "Active Users"}, gridcolor: "#e2e8f0" },
              }}
              style={{ width: "100%", height: "420px" }}
              useResizeHandler={true}
            /> */}
              <UserActivityChart data={[userActivityTrace]} layout={userActivityLayout} />
            </ChartCard>

            {/* Statistics Chart */}
            <ChartCard>
              <ChartTitle>Key Statistics</ChartTitle>
              {/* <MemoPlot
              data={[statsTrace]}
              layout={{
                ...commonLayout,
                title: { text: "", x: 0.05 },
                xaxis: { gridcolor: "#e2e8f0" },
                yaxis: { title: {text: "Value"}, gridcolor: "#e2e8f0" },
              }}
              style={{ width: "100%", height: "420px" }}
              useResizeHandler={true}
            /> */}
              <StatiticsChart data={[statsTrace]} layout={statsLayout} />
            </ChartCard>
          </ChartsGrid>
        )}

      </AnimatedChartsGrid>
    </DashboardContainer>
  );
});

const DashboardPage = memo(DashboardPageInner);
DashboardPage.displayName = "DashboardPage";

export default DashboardPage;