(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 23, padded: "023", source: "frmExample023.bas", title: "Scatter coordinates", note: "A value of [x, y] places the point at a real coordinate." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Scatter coordinates");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_SCATTER);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("Cities", 0);
  const Pts = [[2, 18], [3, 25], [5, 22], [7, 39], [9, 34]];
  for (let i = 0; i < Pts.length; i++) {
    const Pt = Pts[i];
  chart.addDataSetEntry(DS0, Pt[0], Pt[1]);
  }
  chart.endUpdate();
    }
  };
})(window);
