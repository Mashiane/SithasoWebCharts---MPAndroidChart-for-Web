(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 6, padded: "006", source: "frmExample006.bas", title: "Donut", note: "A donut is a pie with IsDonut = True, CenterText, DrawEntryLabels and DrawValues." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Donut");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  // 
  chart.setHoleRadius(55);
  chart.setSliceCornerRadius(8);
  chart.setPadAngle(3);
  chart.setSliceGradient(true);
  chart.setCenterText("2024");
  chart.setValueFontSize(11);
  // 
  const DataSetIndex = chart.AddDataSet("Browser share", 0);
  chart.addLabels(["Chrome", "Safari", "Firefox", "Other"]);
  chart.addValues(DataSetIndex, [52, 24, 14, 10]);
  chart.endUpdate();
    }
  };
})(window);
