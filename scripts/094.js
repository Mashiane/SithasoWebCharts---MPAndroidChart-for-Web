(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 94, padded: "094", source: "frmExample094.bas", title: "Liberty: Sessions", note: "Liberty donut chart: oceanic teal slices, 72% hole, 2-line styled center text." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Liberty: Sessions");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyLibertyTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFCCFBF1);
  chart.setBadgeTextColor(0xFF0F766E);
  chart.setSubtitle("Last 30 days");
  chart.setShowSubtitle(true);
  chart.setPalette([0xFF2A6D82, 0xFF76AEAF, 0xFF88B4BB, 0xFF94D4D4, 0xFFCFF8F6]);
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
