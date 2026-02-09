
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
import { buildStatsLayout, buildStatsTrace, buildUserActivityLayout, buildUserActivityTrace, checkHasChartData, getMetrics } from "./utils";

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


  // const hasChartData = dashboardMockData.userActivity.dates.length > 0
  //   || dashboardMockData.stats.categories.length > 0;

  const hasChartData = useMemo(()=>{
    return checkHasChartData(dashboardMockData)
  },[dashboardMockData])

  const userActivityTrace: any = useMemo(
    () => (buildUserActivityTrace(dashboardMockData)),
    [dashboardMockData.userActivity.dates, dashboardMockData.userActivity.values]
  );

  const statsTrace: any = useMemo(
    () => (buildStatsTrace(dashboardMockData)),
    [dashboardMockData.stats.categories,dashboardMockData.stats.values]
  );

  // Metrics từ mock data (có thể mở rộng)
  const metrics = getMetrics()


  const userActivityLayout = useMemo(() => (buildUserActivityLayout()), []);

  const statsLayout = useMemo(() => (buildStatsLayout()), []);


  if (loading) {
    return (
      <Container>
        <Title>Dashboard Overview Loading</Title>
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
          <h3>Không có số liệu để hiển thị | No data</h3>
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
          <h3>Không có số liệu để hiển thị | No data</h3>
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
          {metrics.length === 0 ? emptyMetricsData() : metrics.map((metric) => (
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