(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 49, padded: "049", source: "frmExample049.bas", title: "Multi-series area", note: "DrawFilledEnabled = True across multiple series plots overlapping translucent area fills." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Multi-series area");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Month");
  chart.setYAxisTitle("Traffic (k)");
  chart.setDrawFilledEnabled(true);
  chart.setFillAlpha(70);
  chart.setLineWidth(2);
  chart.setCircleRadius(3);
  // 
  const DS0 = chart.AddDataSet("Desktop", 0xFF4285F4);
  chart.addValues(DS0, [45, 52, 60, 58, 65, 72]);
  const DS1 = chart.AddDataSet("Mobile", 0xFFEA4335);
  chart.addValues(DS1, [25, 34, 42, 50, 56, 68]);
  const DS2 = chart.AddDataSet("Tablet", 0xFF34A853);
  chart.addValues(DS2, [12, 16, 15, 19, 22, 25]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.endUpdate();
    }
  };
})(window);
