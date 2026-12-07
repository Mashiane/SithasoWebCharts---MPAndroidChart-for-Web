(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 26, padded: "026", source: "frmExample026.bas", title: "Currency prefix", note: "AxisPrefix and ThousandSeparator change how every number is written." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Currency prefix");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAxisPrefix("$");
  chart.setThousandSeparator(true);
  // 
  const DS0 = chart.AddDataSet("Revenue", 0);
  chart.addValues(DS0, [1200, 1850, 1540, 2300]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
