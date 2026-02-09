import { memo, useEffect } from "react";
import Plot from "react-plotly.js";


const StatiticsChart = memo(({ data, layout }: { data: any[]; layout: any }) => {

  return (
    <Plot
      data={data}
      layout={layout}
      useResizeHandler={true}
      style={{ width: "100%", height: "420px" }}
    />
  );
});

StatiticsChart.displayName = "StatiticsChart";
export default StatiticsChart;