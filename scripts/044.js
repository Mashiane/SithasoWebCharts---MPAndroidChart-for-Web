(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 44, padded: "044", source: "frmExample044.bas", title: "24-Hour timeline", note: "24-hour timeline with timestamp intervals and filled spline curve." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("24-Hour timeline");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLineMode(chart.MODE_CUBIC_BEZIER);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Time");
  chart.setYAxisTitle("Temperature (°C)");
  chart.setAxisSuffix("°C");
  chart.setDrawFilledEnabled(true);
  chart.setFillAlpha(50);
  // 
  const DS0 = chart.AddDataSet("Ambient Temp", 0xFF6750A4);
  chart.addValues(DS0, [14, 12, 18, 27, 24, 19, 15]);
  chart.addLabels(["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"]);
  chart.endUpdate();
    }
  };
})(window);
