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


// Grid chứa các chart card
export const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
  gap: 32px;
  padding: 16px 0;

  /* Responsive */
  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 24px;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 8px 0;
  }
`;

// Card chứa từng chart
export const ChartCard = styled.div`
  background: var(--card-bg, #ffffff);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  border: 1px solid var(--border-color, rgba(0, 0, 0, 0.04));
  transition: all 0.25s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
    border-color: var(--primary-color, #6366f1);
  }

  /* Dark mode adjustment example */
  @media (prefers-color-scheme: dark) {
    background: var(--card-bg-dark, #1f2937);
    border-color: var(--border-color-dark, rgba(255, 255, 255, 0.08));
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  }

  /* Optional: loading state */
  &[data-loading="true"] {
    background: var(--skeleton-bg, #f3f4f6);
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.4),
        transparent
      );
      animation: loading 1.5s infinite;
    }
  }

  @keyframes loading {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

// Tiêu đề chart
export const ChartTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary, #111827);
  margin: 0 0 20px 0;
  display: flex;
  align-items: center;
  gap: 12px;

  /* Optional: thêm icon hoặc badge */
  & > svg {
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    color: var(--primary-color, #6366f1);
  }

  @media (max-width: 768px) {
    font-size: 18px;
    margin-bottom: 16px;
  }
`;

// Bonus: Container cho phần nội dung chart (nếu cần)
export const ChartContent = styled.div`
  height: 320px;           // chiều cao mặc định, có thể override
  min-height: 280px;
  position: relative;

  canvas {
    width: 100% !important;
    height: 100% !important;
  }
`;

// Bonus: Subtitle / description dưới title
export const ChartSubtitle = styled.p`
  font-size: 14px;
  color: var(--text-secondary, #6b7280);
  margin: 0 0 16px 0;
  line-height: 1.5;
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
  height: ${({ $isVisible }) => ($isVisible ? 'auto' : '0')};          // ← thêm cái này
  min-height: ${({ $isVisible }) => ($isVisible ? 'auto' : '0')};      // phòng trường hợp
  
  padding: ${({ $isVisible }) => ($isVisible ? '16px' : '0')};         // điều chỉnh theo padding gốc
  margin: ${({ $isVisible }) => ($isVisible ? '16px 0' : '0')};
  
  opacity: ${({ $isVisible }) => ($isVisible ? 1 : 0)};
  
  > * {
    transform: ${({ $isVisible }) => 
      $isVisible ? 'translateX(0)' : 'translateX(-30px)'
    };
  }

  transition: 
    width 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    height 0.5s cubic-bezier(0.4, 0, 0.2, 1),          // ← thêm transition height
    opacity 0.4s ease 0.1s,                            // delay nhẹ cho mượt
    padding 0.5s ease,
    margin 0.5s ease;

  > * {
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
`;