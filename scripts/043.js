(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 43, padded: "043", source: "frmExample043.bas", title: "High density line", note: "40-point continuous line with DrawCirclesEnabled = False demonstrating smooth rendering." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("High density line");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setDrawCirclesEnabled(false);
  chart.setLineWidth(1.5);
  // 
  const DS0 = chart.AddDataSet("Telemetry", 0xFF008577);
  const HdList = [];
  let HdVal = 40;
  for (let k = 0; k <= 39; k++) {
    HdVal = HdVal + (k % 5) - 1.8;
  HdList.push(HdVal);
  }
  chart.addValues(DS0, HdList);
  chart.endUpdate();
    }
  };
})(window);
