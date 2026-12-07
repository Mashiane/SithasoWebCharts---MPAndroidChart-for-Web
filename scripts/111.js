(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 111, padded: "111", source: "frmExample111.bas", title: "Radial bar labels", note: "270 degree dial with name and value stacked at top-left via RingEndLabels. ValueFontSize = 16 matches the Apex barLabels fontSize; ValueAlign anchors the block; ValueTextColor overrides the series colors." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial bar labels");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setMaxAngle(270);
  chart.setRadialDashed(true);
  chart.setRotationAngle(0);
  chart.setRingLineCap(chart.RING_CAP_BUTT);
  chart.setRingEndLabels(true);
  chart.setValueFontSize(16);
  chart.setValueAlign(chart.VALUE_ALIGN_RIGHT);
  // 
  const DS0 = chart.AddDataSet("Email", 0xFF1AB7EA);
  chart.addValues(DS0, [76]);
  const DS1 = chart.AddDataSet("Push", 0xFF0084FF);
  chart.addValues(DS1, [67]);
  const DS2 = chart.AddDataSet("In-App", 0xFF39539E);
  chart.addValues(DS2, [61]);
  const DS3 = chart.AddDataSet("SMS", 0xFF0077B5);
  chart.addValues(DS3, [90]);
  chart.addLabels(["Email", "Push", "In-App", "SMS"]);
  chart.endUpdate();
    }
  };
})(window);
