(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 8, padded: "008", source: "frmExample008.bas", title: "Bubble", note: "Bubble values are [x, y, size] triples. The third number sizes the circle." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Bubble");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BUBBLE);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("Campaigns", 0);
  const Pts = [[1, 3, 8], [2, 5, 14], [4, 4, 11], [6, 8, 20], [8, 6, 16]];
  for (let i = 0; i < Pts.length; i++) {
    const Pt = Pts[i];
  chart.addDataSetBubble(DS0, Pt[0], Pt[1], Pt[2]);
  }
  chart.endUpdate();
    }
  };
})(window);
