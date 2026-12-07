(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 119, padded: "119", source: "frmExample119.bas", title: "Radial gauge", note: "A 270 degree dial via MaxAngle = 270 and RotationAngle = 315, gauge style." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial gauge");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setMaxAngle(270);
  chart.setRingDashLength(0);
  chart.setRingDashSpace(0);
  chart.setRingLineCap(chart.RING_CAP_BUTT);
  chart.setRotationAngle(315);
  chart.setCenterText("78%");
  chart.setCenterSubtext("Battery");
  chart.setValueFontSize(11);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Battery", 0);
  chart.addValues(DS0, [78]);
  chart.addLabels(["Battery"]);
  chart.endUpdate();
    }
  };
})(window);
