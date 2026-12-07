(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 118, padded: "118", source: "frmExample118.bas", title: "Radial gradient", note: "RingGradient = True fades the value arc from its series color to a lighter tint along the sweep." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial gradient");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setRingGradient(true);
  chart.setRingDashLength(0);
  chart.setRingDashSpace(0);
  chart.setCenterText("76%");
  chart.setCenterSubtext("On-time");
  chart.setValueFontSize(11);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("On-time", 0);
  chart.addValues(DS0, [76]);
  chart.addLabels(["On-time"]);
  chart.endUpdate();
    }
  };
})(window);
