(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 133, padded: "133", source: "frmChallenge06.bas", title: "Challenge 2.3: Radial Gauge Anatomy", note: "Chapter 2 Challenge 3: 78% CPU radial gauge with gradient ring, rounded cap, and ring end labels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setRingGradient(true);
  chart.setRingEndLabels(true);
  chart.setMaxAngle(270);
  chart.setRotationAngle(315);
  chart.setValueFontSize(16);
  chart.setValueTextColor(0xFF20E647);
  chart.setCenterText("CPU");
  chart.setCenterSubtext("78%");
  chart.setCenterOffsetY(-8);
  // Chart.RingCenterImage = LoadBitmap(File.DirAssets, "clock.png") ' Optional
  const DS0 = chart.AddDataSet("CPU", 0);
  chart.addLabels(["CPU Usage"]);
  chart.addValues(DS0, [78]);
  chart.endUpdate();
    }
  };
})(window);
