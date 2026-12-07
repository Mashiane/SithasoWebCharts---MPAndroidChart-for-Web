(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 5, padded: "005", source: "frmExample005.bas", title: "Pie", note: "ChartType = CHART_PIE with DrawEntryLabels and DrawValues enabled." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pie");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setDrawHoleEnabled(false);
  // 
  chart.setSliceCornerRadius(6);
  chart.setPadAngle(2);
  chart.setSliceGradient(true);
  chart.setValueFontSize(11);
  // 
  const DataSetIndex = chart.AddDataSet("Browser share", 0);
  chart.addLabels(["Chrome", "Safari", "Firefox", "Other"]);
  chart.addValues(DataSetIndex, [52, 24, 14, 10]);
  chart.endUpdate();
    }
  };
})(window);
