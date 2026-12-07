(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 40, padded: "040", source: "frmExample040.bas", title: "Stepped line", note: "LineMode = MODE_STEPPED produces a clean staircase plot for rate transitions." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Stepped line");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setLineMode(chart.MODE_STEPPED);
  chart.setAxisSuffix("%");
  // 
  const DS0 = chart.AddDataSet("Benchmark Rate", 0);
  chart.addValues(DS0, [1.25, 1.25, 1.50, 1.75, 1.75, 2.25, 2.00]);
  chart.addLabels(["2018", "2019", "2020", "2021", "2022", "2023", "2024"]);
  chart.endUpdate();
    }
  };
})(window);
