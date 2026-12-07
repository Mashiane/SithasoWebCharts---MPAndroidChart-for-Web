(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 37, padded: "037", source: "frmExample037.bas", title: "Dual Y-Axis", note: "Temperature on Left axis, Pressure on Right axis with independent auto scaling." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Dual Y-Axis");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setShowRightAxis(true);
  // 
  const DS0 = chart.AddDataSet("Temperature", 0xFFE65100);
  chart.addValues(DS0, [21, 23, 27, 26, 22]);
  const DS1 = chart.AddDataSet("Pressure", 0xFF1E88E5);
  chart.addValues(DS1, [1012, 1015, 1008, 1010, 1014]);
  chart.setDataSetAxis(DS1, "right");
  chart.addLabels(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  chart.endUpdate();
    }
  };
})(window);
