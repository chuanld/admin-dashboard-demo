import DashboardPage from '../DashboardPage';
import { render, screen, act, waitFor } from '@testing-library/react'
import * as utils from '../utils'
jest.mock('../utils', () => ({
    ...jest.requireActual('../utils'),
    checkHasChartData: jest.fn()
}))
jest.mock('react-plotly.js', () => {
  return function MockPlotly() {
    return <div data-testid="plotly-chart" />;
  };
}); 

//Test component
describe('Dashboard - Empty chart', () => {
    it('shows empty chart when no chart data', async () => {
  jest.useFakeTimers();

  (utils.checkHasChartData as jest.Mock).mockReturnValue(false);

  render(<DashboardPage />);

  act(() => {
    jest.runAllTimers(); // kết thúc loading
  });

  // loading đã biến mất
  expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument();

  // empty state xuất hiện
  expect(await screen.findByText(/Không có số liệu để hiển thị | No data/i)).toBeInTheDocument();

  jest.useRealTimers();
});

})