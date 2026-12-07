(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 132, padded: "132", source: "frmChallenge05.bas", title: "Challenge 2.2: Dual Axis Chart", note: "Chapter 2 Challenge 2: Temperature on left Y axis and Pressure on right Y axis." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setShowRightAxis(true);
  chart.setYAxisTitle("Temperature (°C)");
  const DS0 = chart.AddDataSet("Temperature °C", 0xFFE65100);
  chart.setDataSetAxis(DS0, "left");
  chart.addValues(DS0, [21, 23, 27, 26, 22]);
  const DS1 = chart.AddDataSet("Pressure hPa", 0xFF1E88E5);
  chart.setDataSetAxis(DS1, "right");
  chart.addValues(DS1, [1012, 1015, 1008, 1010, 1014]);
  chart.addLabels(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  chart.endUpdate();
    }
  };
})(window);
