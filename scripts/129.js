(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 129, padded: "129", source: "frmChallenge02.bas", title: "Challenge 1.2: Theme Swap", note: "Chapter 1 Challenge 2: Tap Next Theme to cycle all 7 built-in themes." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  const DS0 = chart.AddDataSet("Revenue", 0);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.addValues(DS0, [12, 19, 15, 28, 24, 35]);
  chart.endUpdate();

  if (controls) {
    const names = ['Default', 'Nightfall', 'Nightfall Dark', 'Material', 'Pastel', 'Cyberpunk', 'Liberty'];
    let currentTheme = 0;
    const btn = document.createElement('button');
    btn.className = 'btn btn-xs btn-outline';
    btn.textContent = 'Next Theme (Default)';
    btn.onclick = () => {
      currentTheme = (currentTheme + 1) % 7;
      chart.beginUpdate();
      chart.setTheme(currentTheme);
      chart.setAllowZoom(true);
      chart.setDragEnabled(true);
      chart.setLegendEnabled(chart.LEGEND_AUTO);
      chart.endUpdate();
      btn.textContent = 'Theme: ' + names[currentTheme];
    };
    controls.appendChild(btn);
  }
    }
  };
})(window);
