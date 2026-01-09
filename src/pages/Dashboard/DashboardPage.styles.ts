import styled from "styled-components";

export const DashboardContainer = styled.div`
  padding: 24px;
  background: var(--bg-primary);
  min-height: 100vh;
`;

export const Container = styled.div`
  padding: 24px;
  background: var(--bg-primary);
  min-height: calc(100vh - 64px);
`;

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 32px;
`;

export const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 32px;
`;

export const MetricsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 24px;
 
`;

export const MetricCard = styled.div`
  background: var(--card-bg);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 16px;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const MetricIcon = styled.div<{ color: string }>`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: ${({ color }) => color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
`;

export const MetricContent = styled.div`
  flex: 1;
`;

export const MetricLabel = styled.div`
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 4px;
`;

export const MetricValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
`;

export const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.div`
  background: var(--card-bg);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
`;

export const ChartTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
`;

// Skeleton Loading
export const SkeletonCard = styled.div`
  background: var(--border);
  border-radius: 12px;
  height: 120px;
  animation: pulse 1.5s ease-in-out infinite;
  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.6;
    }
    100% {
      opacity: 1;
    }
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
  font-size: 18px;
`;

export const AnimatedChartsGrid = styled(ChartsGrid)<{ $isVisible: boolean }>`
overflow: hidden;
width: 100%;


  transform: ${({ $isVisible }) =>
    $isVisible ? "translateX(0)" : "translateX(-100%)"};
  opacity: ${({ $isVisible }) => ($isVisible ? "1" : "0")};
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease;
`;

export const AnimatedMetricsGrid = styled(MetricsGrid)<{ $isVisible: boolean }>`
  overflow: hidden;
  width: ${({ $isVisible }) => ($isVisible ? '100%' : '0')};
  min-width: ${({ $isVisible }) => ($isVisible ? 'auto' : '0')};
  padding: ${({ $isVisible }) => ($isVisible ? '0' : '0')};
  margin: ${({ $isVisible }) => ($isVisible ? '0' : '0')};

  opacity: ${({ $isVisible }) => ($isVisible ? '1' : '0')};

  > * {
    transform: ${({ $isVisible }) => 
      $isVisible ? 'translateX(0)' : 'translateX(-30px)'
    };
  }

  transition: 
    width 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    min-width 0.5s ease,
    opacity 0.4s ease,
    padding 0.5s ease,
    margin 0.5s ease;

  > * {
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
`;
