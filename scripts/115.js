(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 115, padded: "115", source: "frmExample115.bas", title: "Radial", note: "Concentric progress rings, one 0-100 value per series. Tap a ring to select it. RotationAngle and MaxAngle reshape the dial; RingDashLength dashes the arcs." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setCenterText("74%");
  chart.setCenterSubtext("Average");
  chart.setValueFontSize(11);
  chart.setRingDashLength(0);
  chart.setRingDashSpace(0);
  // 
  const DS0 = chart.AddDataSet("North", 0);
  chart.addValues(DS0, [68]);
  const DS1 = chart.AddDataSet("South", 0);
  chart.addValues(DS1, [82]);
  const DS2 = chart.AddDataSet("East", 0);
  chart.addValues(DS2, [54]);
  const DS3 = chart.AddDataSet("West", 0);
  chart.addValues(DS3, [91]);
  chart.addLabels(["North", "South", "East", "West"]);
  chart.endUpdate();
    }
  };
})(window);
