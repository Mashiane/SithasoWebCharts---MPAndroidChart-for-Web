(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 76, padded: "076", source: "frmExample076.bas", title: "Material: Sessions", note: "Material donut chart: Material primary hues, rounded ends, 2-line styled center text." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: Sessions");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyMaterialTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFE8F5E9);
  chart.setBadgeTextColor(0xFF2E7D32);
  chart.setSubtitle("Last 30 days");
  chart.setShowSubtitle(true);
  chart.setPalette([0xFF2ECC71, 0xFF3498DB, 0xFFF1C40F, 0xFFE74C3C, 0xFF9B59B6]);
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
