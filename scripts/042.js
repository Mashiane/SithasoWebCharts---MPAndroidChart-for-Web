(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 42, padded: "042", source: "frmExample042.bas", title: "Scatter shapes", note: "Distinct per-series point shapes: Triangle, Circle, and Square on one chart." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Scatter shapes");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_SCATTER);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setScatterShapeSize(10);
  // 
  const DS0 = chart.AddDataSet("Triangles", 0xFFE65100);
  const T0 = [[1, 14], [2, 22], [4, 18], [6, 29]];
  for (let i = 0; i < T0.length; i++) {
    const P0 = T0[i];
  chart.addDataSetEntry(DS0, P0[0], P0[1]);
  }
  chart.setDataSetShape(DS0, chart.SHAPE_TRIANGLE);
  const DS1 = chart.AddDataSet("Circles", 0xFF1E88E5);
  const T1 = [[1.5, 10], [3, 26], [5, 15], [7, 33]];
  for (let i = 0; i < T1.length; i++) {
    const P1 = T1[i];
  chart.addDataSetEntry(DS1, P1[0], P1[1]);
  }
  chart.setDataSetShape(DS1, chart.SHAPE_CIRCLE);
  const DS2 = chart.AddDataSet("Squares", 0xFF4CAF50);
  const T2 = [[2, 8], [3.5, 19], [4.5, 24], [6.5, 12]];
  for (let i = 0; i < T2.length; i++) {
    const P2 = T2[i];
  chart.addDataSetEntry(DS2, P2[0], P2[1]);
  }
  chart.setDataSetShape(DS2, chart.SHAPE_SQUARE);
  chart.endUpdate();
    }
  };
})(window);
