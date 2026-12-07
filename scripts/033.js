(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 33, padded: "033", source: "frmExample033.bas", title: "Custom palette", note: "Palette is a List of colors that the series cycle through." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Custom palette");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  const Pal = [];
  Pal.push(0xFF6750A4);
  Pal.push(0xFF008577);
  Pal.push(0xFFC63E3E);
  chart.setPalette(Pal);
  // 
  const DS0 = chart.AddDataSet("Revenue", 0);
  chart.addValues(DS0, [10, 16, 13, 22, 28]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
