(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 117, padded: "117", source: "frmExample117.bas", title: "Radial dashed", note: "RingDashLength and RingDashSpace dash the value arcs. The track stays solid." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial dashed");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setCenterText("62%");
  chart.setRadialDashed(true);
  chart.setCenterSubtext("Average");
  chart.setValueFontSize(11);
  // 
  const DS0 = chart.AddDataSet("CPU", 0);
  chart.addValues(DS0, [80]);
  const DS1 = chart.AddDataSet("Memory", 0);
  chart.addValues(DS1, [60]);
  const DS2 = chart.AddDataSet("Disk", 0);
  chart.addValues(DS2, [45]);
  chart.addLabels(["CPU", "Memory", "Disk"]);
  chart.endUpdate();
    }
  };
})(window);
