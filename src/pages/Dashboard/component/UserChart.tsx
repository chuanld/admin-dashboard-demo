import { memo, useEffect } from "react";
import Plot from "react-plotly.js";


const UserActivityChart = memo(({ data, layout }: { data: any[]; layout: any }) => {
  

  useEffect(() => {
    console.log("%c📈 UserActivityChart rendered", "color: blue; font-weight: bold;");
  });

  return (
    <Plot
      data={data}
      layout={layout}
      useResizeHandler={true}
      style={{ width: "100%", height: "420px" }}
    />
  );
});

UserActivityChart.displayName = "UserActivityChart";
export default UserActivityChart;