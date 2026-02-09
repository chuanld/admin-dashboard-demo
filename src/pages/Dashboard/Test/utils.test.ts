
import * as utils from '../utils'




//Test utils
describe("dashboardUtils", () => {
  describe("checkHasChartData", () => {
    it("Tests return chart with has data", () => {
      const data1 = {
        userActivity: { dates: [1, 2], values: [1, 3] },
        stats: { categories: [1,7], values: [10,34,67] },
      };
      const data2 = {
        userActivity: { dates: [1,32], values: [1,5,6,6] },
        stats: { categories: [1, 2], values: [24,56,3,5] },
      };

      expect(utils.checkHasChartData(data1)).toBe(true);
      expect(utils.checkHasChartData(data2)).toBe(true)
    });

    it("Tests chart dislay null false with no data", () => {
      const data = {
        userActivity: { dates: [], values: [] },
        stats: { categories: [], values: [] },
      };

      expect(utils.checkHasChartData(data)).toBe(false);
    });
  });
});


