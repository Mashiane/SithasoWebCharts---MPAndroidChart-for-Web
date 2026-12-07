(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 24, padded: "024", source: "frmExample024.bas", title: "Series colors", note: "A series Map may carry its own color key, which wins over Palette." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Series colors");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("2024", 0xFF6750A4);
  chart.addValues(DS0, [10, 18, 14, 25]);
  const DS1 = chart.AddDataSet("2025", 0xFF008577);
  chart.addValues(DS1, [13, 16, 22, 29]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr"]);
  chart.endUpdate();
    }
  };
})(window);
