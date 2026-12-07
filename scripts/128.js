(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 128, padded: "128", source: "frmChallenge01.bas", title: "Challenge 1.1: Hello Chart", note: "Chapter 1 Challenge 1: 7-day steps line chart using AddDataSet, AddLabels, and AddValues." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  const DS0 = chart.AddDataSet("Steps", 0);
  chart.addLabels(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
  chart.addValues(DS0, [3200, 4100, 2800, 5500, 6200, 7100, 4800]);
  chart.endUpdate();
    }
  };
})(window);
