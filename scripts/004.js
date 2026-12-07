(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 4, padded: "004", source: "frmExample004.bas", title: "Bar", note: "ChartType = CHART_BAR draws horizontal bars with BarCornerRadius and BarGradient." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Bar");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  // 
  chart.setBarCornerRadius(8);
  chart.setBarCornerStyle(chart.BAR_CORNER_TIP);
  chart.setBarGradient(true);
  // 
  const DataSetIndex = chart.AddDataSet("Share", 0);
  chart.addLabels(["Desktop", "Mobile", "Tablet", "Other"]);
  chart.addValues(DataSetIndex, [42, 31, 18, 9]);
  chart.endUpdate();
    }
  };
})(window);
