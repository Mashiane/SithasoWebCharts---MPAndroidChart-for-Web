(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 112, padded: "112", source: "frmExample112.bas", title: "Radial gauge label", note: "Single gradient ring with large name and value center text, Apex gauge label style." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial gauge label");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setRingGradient(true);
  chart.setRingDashLength(0);
  chart.setRingDashSpace(0);
  chart.setCenterText("58%");
  chart.setCenterSubtext("CPU Usage");
  chart.setValueFontSize(14);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("CPU Usage", 0);
  chart.addValues(DS0, [58]);
  chart.addLabels(["CPU Usage"]);
  chart.endUpdate();
    }
  };
})(window);
