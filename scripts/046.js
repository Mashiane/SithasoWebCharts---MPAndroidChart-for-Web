(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 46, padded: "046", source: "frmExample046.bas", title: "Title and subtitle", note: "Demonstrates Title and Subtitle header rows above the chart." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Fiscal Year");
  chart.setYAxisTitle("ARR ($M)");
  chart.setChartTitle("Company Growth");
  chart.setShowTitle(true);
  chart.setSubtitle("Annual recurring revenue in millions (USD)");
  chart.setShowSubtitle(true);
  // 
  const DS0 = chart.AddDataSet("Annual Revenue", 0xFF2196F3);
  chart.addValues(DS0, [12, 19, 28, 42, 65, 95]);
  chart.addLabels(["2019", "2020", "2021", "2022", "2023", "2024"]);
  chart.endUpdate();
    }
  };
})(window);
