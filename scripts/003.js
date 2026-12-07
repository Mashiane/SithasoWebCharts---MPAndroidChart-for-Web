(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 3, padded: "003", source: "frmExample003.bas", title: "Column", note: "ChartType = CHART_COLUMN draws vertical bars with BarCornerRadius and BarGradient." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Column");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  // 
  chart.setBarCornerRadius(8);
  chart.setBarCornerStyle(chart.BAR_CORNER_TIP);
  chart.setBarGradient(true);
  chart.setBackgroundColor(0xFFFFFFFF);
  chart.setElevation(6);
  chart.setCornerRadius(16);
  // 
  const DataSetIndex = chart.AddDataSet("Sales", 0);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.addValues(DataSetIndex, [18, 25, 20, 31, 39]);
  chart.endUpdate();
    }
  };
})(window);
