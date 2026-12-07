(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 131, padded: "131", source: "frmChallenge04.bas", title: "Challenge 2.1: Anatomy Labeler", note: "Chapter 2 Challenge 1: Title, Subtitle, BadgeText, XTitle, YTitle, Legend, and DrawValues enabled." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowTitle(true);
  chart.setChartTitle("TITLE ROW → Title");
  chart.setShowSubtitle(true);
  chart.setSubtitle("TITLE ROW → Subtitle");
  chart.setBadgeText("BADGE");
  chart.setBadgeBackgroundColor(0xFFC2410C);
  chart.setBadgeTextColor(0xFFFFFFFF);
  chart.setXAxisTitle("X AXIS TITLE");
  chart.setYAxisTitle("Y AXIS TITLE");
  chart.setValueFontSize(10);
  const DS0 = chart.AddDataSet("Revenue", 0);
  const DS1 = chart.AddDataSet("Expenses", 0);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.addValues(DS0, [12, 19, 15, 28, 24, 35]);
  chart.addValues(DS1, [8, 14, 12, 20, 18, 25]);
  chart.endUpdate();
    }
  };
})(window);
