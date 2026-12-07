(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 67, padded: "067", source: "frmExample067.bas", title: "Cyberpunk: Sessions", note: "Cyberpunk donut chart: 72% hole, rounded slice ends, neon palette, 2-line center text." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Cyberpunk: Sessions");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyCyberpunkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF00F0FF);
  chart.setBadgeTextColor(0xFF080B10);
  chart.setSubtitle("Last 30 days");
  chart.setShowSubtitle(true);
  chart.setPalette([0xFF00F0FF, 0xFFFF0055, 0xFFFFE600, 0xFF7928CA, 0xFF00FF66]);
  chart.setHoleRadius(72);
  chart.setTransparentCircleRadius(0);
  chart.setDrawRoundedSlices(true);
  chart.setSliceSpace(3);
  chart.setDrawEntryLabels(false);
  chart.setShowValues(false);
  chart.setCenterText("44%");
  chart.setCenterSubtext("Mobile");
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendPosition(chart.LEGEND_RIGHT);
  chart.setLegendFontSize(12);
  chart.setLegendFormSize(10);
  chart.setExtraOffsets(0, 0, 24, 0);
  // 
  const DS0 = chart.AddDataSet("", 0);
  chart.addValues(DS0, [44, 28, 18, 10]);
  chart.addLabels(["Mobile", "Web", "Desktop", "Other"]);
  chart.endUpdate();
    }
  };
})(window);
