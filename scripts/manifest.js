(function (global) {
  'use strict';
  global.SITHASO_EXAMPLES = [
  {
    "index": 1,
    "padded": "001",
    "source": "frmExample001.bas",
    "title": "Line",
    "note": "Recreated with DataSet methodology: AddDataSet + AddValues + AddLabels."
  },
  {
    "index": 2,
    "padded": "002",
    "source": "frmExample002.bas",
    "title": "Area",
    "note": "Area is a line with DrawFilledEnabled = True. It is not a separate chart type."
  },
  {
    "index": 3,
    "padded": "003",
    "source": "frmExample003.bas",
    "title": "Column",
    "note": "ChartType = CHART_COLUMN draws vertical bars with BarCornerRadius and BarGradient."
  },
  {
    "index": 4,
    "padded": "004",
    "source": "frmExample004.bas",
    "title": "Bar",
    "note": "ChartType = CHART_BAR draws horizontal bars with BarCornerRadius and BarGradient."
  },
  {
    "index": 5,
    "padded": "005",
    "source": "frmExample005.bas",
    "title": "Pie",
    "note": "ChartType = CHART_PIE with DrawEntryLabels and DrawValues enabled."
  },
  {
    "index": 6,
    "padded": "006",
    "source": "frmExample006.bas",
    "title": "Donut",
    "note": "A donut is a pie with IsDonut = True, CenterText, DrawEntryLabels and DrawValues."
  },
  {
    "index": 7,
    "padded": "007",
    "source": "frmExample007.bas",
    "title": "Scatter",
    "note": "Scatter plots plain numbers on a numeric x axis, so no labels are needed."
  },
  {
    "index": 8,
    "padded": "008",
    "source": "frmExample008.bas",
    "title": "Bubble",
    "note": "Bubble values are [x, y, size] triples. The third number sizes the circle."
  },
  {
    "index": 9,
    "padded": "009",
    "source": "frmExample009.bas",
    "title": "Radar",
    "note": "Two series, so the legend appears automatically."
  },
  {
    "index": 10,
    "padded": "010",
    "source": "frmExample010.bas",
    "title": "Candlestick",
    "note": "ChartType = CHART_CANDLE. Each point is an OHLC list [high, low, open, close]."
  },
  {
    "index": 11,
    "padded": "011",
    "source": "frmExample011.bas",
    "title": "Combo",
    "note": "Combo mixes shapes. BarWidth sets bar width ratio; line and bar combine seamlessly."
  },
  {
    "index": 12,
    "padded": "012",
    "source": "frmExample012.bas",
    "title": "Nightingale rose",
    "note": "Nightingale Rose: equal sector angles, radius by value, 28% donut hole, slice corner radius = 8, pad angle = 4."
  },
  {
    "index": 13,
    "padded": "013",
    "source": "frmExample013.bas",
    "title": "Polar area",
    "note": "Polar coordinate chart: concentric web rings, radial spokes, rounded petal slices (corner radius = 8, pad angle = 3)."
  },
  {
    "index": 14,
    "padded": "014",
    "source": "frmExample014.bas",
    "title": "Half donut gauge",
    "note": "Half Doughnut Gauge: IsDonut = True, MaxAngle = 180, RotationAngle = 180, HoleRadius = 65%."
  },
  {
    "index": 15,
    "padded": "015",
    "source": "frmExample015.bas",
    "title": "Grouped columns",
    "note": "Multi-series columns group side-by-side automatically when Stacked = False."
  },
  {
    "index": 16,
    "padded": "016",
    "source": "frmExample016.bas",
    "title": "Stacked columns",
    "note": "A bar value that is itself a List becomes a stack when Stacked = True."
  },
  {
    "index": 17,
    "padded": "017",
    "source": "frmExample017.bas",
    "title": "Stacked bars",
    "note": "Horizontal stacked bars: ChartType = CHART_BAR with Stacked = True, StackLabels, and per-stack values."
  },
  {
    "index": 18,
    "padded": "018",
    "source": "frmExample018.bas",
    "title": "Value alignment",
    "note": "Same stacked bars, but ValueAlign = VALUE_ALIGN_LEFT parks each value at the segment start. CENTER is the default; VALUE_ALIGN_RIGHT mirrors it."
  },
  {
    "index": 19,
    "padded": "019",
    "source": "frmExample019.bas",
    "title": "Pill stacked columns",
    "note": "Stacked columns with PillShape = True, floating capsule sections, and stack gap."
  },
  {
    "index": 20,
    "padded": "020",
    "source": "frmExample020.bas",
    "title": "Pill stacked bars",
    "note": "Horizontal stacked bars with PillShape = True and capsule sections separated by StackGap."
  },
  {
    "index": 21,
    "padded": "021",
    "source": "frmExample021.bas",
    "title": "Pill columns",
    "note": "Regular single columns rendered as full rounded pill capsules via PillShape = True."
  },
  {
    "index": 22,
    "padded": "022",
    "source": "frmExample022.bas",
    "title": "Multiple series",
    "note": "Two series on one chart. Colors come from Palette in order."
  },
  {
    "index": 23,
    "padded": "023",
    "source": "frmExample023.bas",
    "title": "Scatter coordinates",
    "note": "A value of [x, y] places the point at a real coordinate."
  },
  {
    "index": 24,
    "padded": "024",
    "source": "frmExample024.bas",
    "title": "Series colors",
    "note": "A series Map may carry its own color key, which wins over Palette."
  },
  {
    "index": 25,
    "padded": "025",
    "source": "frmExample025.bas",
    "title": "Data values",
    "note": "DrawValues = True prints the number beside each point."
  },
  {
    "index": 26,
    "padded": "026",
    "source": "frmExample026.bas",
    "title": "Currency prefix",
    "note": "AxisPrefix and ThousandSeparator change how every number is written."
  },
  {
    "index": 27,
    "padded": "027",
    "source": "frmExample027.bas",
    "title": "Axis limits",
    "note": "AxisMinimum and AxisMaximum pin the scale instead of auto fitting."
  },
  {
    "index": 28,
    "padded": "028",
    "source": "frmExample028.bas",
    "title": "Limit lines",
    "note": "AddLimitLine draws threshold and target lines with optional dash styles."
  },
  {
    "index": 29,
    "padded": "029",
    "source": "frmExample029.bas",
    "title": "Straight line",
    "note": "LineMode = MODE_LINEAR together with DrawCirclesEnabled = False."
  },
  {
    "index": 30,
    "padded": "030",
    "source": "frmExample030.bas",
    "title": "Dashed lines",
    "note": "A series Map with dashed = True draws dashed. Solid and dashed series mix on one chart."
  },
  {
    "index": 31,
    "padded": "031",
    "source": "frmExample031.bas",
    "title": "No grid",
    "note": "DrawGrid = False removes the background grid lines."
  },
  {
    "index": 32,
    "padded": "032",
    "source": "frmExample032.bas",
    "title": "Pan and zoom off",
    "note": "AllowZoom and DragEnabled turn the touch gestures off."
  },
  {
    "index": 33,
    "padded": "033",
    "source": "frmExample033.bas",
    "title": "Custom palette",
    "note": "Palette is a List of colors that the series cycle through."
  },
  {
    "index": 34,
    "padded": "034",
    "source": "frmExample034.bas",
    "title": "Legend hidden",
    "note": "LegendEnabled = LEGEND_HIDE switches the legend off explicitly."
  },
  {
    "index": 35,
    "padded": "035",
    "source": "frmExample035.bas",
    "title": "Legend at bottom",
    "note": "LegendPosition = LEGEND_BOTTOM moves the legend under the plot."
  },
  {
    "index": 36,
    "padded": "036",
    "source": "frmExample036.bas",
    "title": "Legend at top",
    "note": "LegendPosition = LEGEND_TOP moves the legend above the plot."
  },
  {
    "index": 37,
    "padded": "037",
    "source": "frmExample037.bas",
    "title": "Dual Y-Axis",
    "note": "Temperature on Left axis, Pressure on Right axis with independent auto scaling."
  },
  {
    "index": 38,
    "padded": "038",
    "source": "frmExample038.bas",
    "title": "Positive negative column",
    "note": "Gains and losses plotted above and below zero with per-entry color customization."
  },
  {
    "index": 39,
    "padded": "039",
    "source": "frmExample039.bas",
    "title": "Negative horizontal bar",
    "note": "Horizontal bars with surplus and deficit entries centered around the zero line."
  },
  {
    "index": 40,
    "padded": "040",
    "source": "frmExample040.bas",
    "title": "Stepped line",
    "note": "LineMode = MODE_STEPPED produces a clean staircase plot for rate transitions."
  },
  {
    "index": 41,
    "padded": "041",
    "source": "frmExample041.bas",
    "title": "Sine wave bars",
    "note": "Mathematical sine wave oscillating smoothly across 16 columns."
  },
  {
    "index": 42,
    "padded": "042",
    "source": "frmExample042.bas",
    "title": "Scatter shapes",
    "note": "Distinct per-series point shapes: Triangle, Circle, and Square on one chart."
  },
  {
    "index": 43,
    "padded": "043",
    "source": "frmExample043.bas",
    "title": "High density line",
    "note": "40-point continuous line with DrawCirclesEnabled = False demonstrating smooth rendering."
  },
  {
    "index": 44,
    "padded": "044",
    "source": "frmExample044.bas",
    "title": "24-Hour timeline",
    "note": "24-hour timeline with timestamp intervals and filled spline curve."
  },
  {
    "index": 45,
    "padded": "045",
    "source": "frmExample045.bas",
    "title": "Rotated labels",
    "note": "XLabelAngle = -90 rotates category labels 90 degrees vertical so they never overlap."
  },
  {
    "index": 46,
    "padded": "046",
    "source": "frmExample046.bas",
    "title": "Title and subtitle",
    "note": "Demonstrates Title and Subtitle header rows above the chart."
  },
  {
    "index": 47,
    "padded": "047",
    "source": "frmExample047.bas",
    "title": "Single series colors",
    "note": "Single series where each bar has an individual color via NewSeriesColors."
  },
  {
    "index": 48,
    "padded": "048",
    "source": "frmExample048.bas",
    "title": "Multi-line straight",
    "note": "Multi-series line chart with LineMode = MODE_LINEAR (straight segments, not spline)."
  },
  {
    "index": 49,
    "padded": "049",
    "source": "frmExample049.bas",
    "title": "Multi-series area",
    "note": "DrawFilledEnabled = True across multiple series plots overlapping translucent area fills."
  },
  {
    "index": 50,
    "padded": "050",
    "source": "frmExample050.bas",
    "title": "Multi-series gradient",
    "note": "Same three series, but FillGradient = True fades each series in its own color."
  },
  {
    "index": 51,
    "padded": "051",
    "source": "frmExample051.bas",
    "title": "Empty state",
    "note": "Empty data is fine. NoDataText explains why nothing is drawn."
  },
  {
    "index": 52,
    "padded": "052",
    "source": "frmExample052.bas",
    "title": "Animate X and Y",
    "note": "AnimateXY = True animates both X and Y axes simultaneously over the animation duration."
  },
  {
    "index": 53,
    "padded": "053",
    "source": "frmExample053.bas",
    "title": "Animate XY columns",
    "note": "AnimateXY on column charts grows bars horizontally and vertically at the same time."
  },
  {
    "index": 54,
    "padded": "054",
    "source": "frmExample054.bas",
    "title": "Realtime streaming",
    "note": "Live dynamic data feed updated at 60ms. Tap chart to pause/resume, long-press to clear."
  },
  {
    "index": 55,
    "padded": "055",
    "source": "frmExample055.bas",
    "title": "Nightfall: Revenue",
    "note": "Nightfall line chart: cubic spline, gradient fill, pill tooltip on highlighted October point, delta badge +9.4%."
  },
  {
    "index": 56,
    "padded": "056",
    "source": "frmExample056.bas",
    "title": "Nightfall: Orders",
    "note": "Nightfall bar chart: rounded bars with vertical gradient, highlighted Q2 2026 bar (82) with pill marker."
  },
  {
    "index": 57,
    "padded": "057",
    "source": "frmExample057.bas",
    "title": "Nightfall: Budget",
    "note": "Nightfall horizontal bar chart: corner radius 11, background track shadow, percentage value labels, no axis lines."
  },
  {
    "index": 58,
    "padded": "058",
    "source": "frmExample058.bas",
    "title": "Nightfall: Sessions",
    "note": "Nightfall donut chart: 72% hole, rounded slice ends, 2-line styled center text (44% Mobile), vertical legend on right."
  },
  {
    "index": 59,
    "padded": "059",
    "source": "frmExample059.bas",
    "title": "Nightfall: Spend",
    "note": "Nightfall stacked bar chart: 8 months across 3 categories with corner radius 6."
  },
  {
    "index": 60,
    "padded": "060",
    "source": "frmExample060.bas",
    "title": "Nightfall: ACME Corp",
    "note": "Nightfall candlestick chart: 20 periods, filled green/coral candles, 1.5 shadow width, delta badge +2.1%."
  },
  {
    "index": 61,
    "padded": "061",
    "source": "frmExample061.bas",
    "title": "Nightfall: Team profile",
    "note": "Nightfall radar chart: translucent web background, dual skill polygons with alpha 56, bottom legend."
  },
  {
    "index": 62,
    "padded": "062",
    "source": "frmExample062.bas",
    "title": "Nightfall: Growth",
    "note": "Nightfall combo chart: translucent violet bars and amber cubic spline with hollow dots."
  },
  {
    "index": 63,
    "padded": "063",
    "source": "frmExample063.bas",
    "title": "Nightfall: Deal size",
    "note": "Nightfall bubble chart: 16 deals across probabilities and stages with translucent palette colors."
  },
  {
    "index": 64,
    "padded": "064",
    "source": "frmExample064.bas",
    "title": "Cyberpunk: Revenue",
    "note": "Cyberpunk line chart: high-contrast dark neon styling, cubic spline, cyan glow gradient fill, pill tooltip."
  },
  {
    "index": 65,
    "padded": "065",
    "source": "frmExample065.bas",
    "title": "Cyberpunk: Orders",
    "note": "Cyberpunk bar chart: neon rounded bars on dark canvas, pink highlight bar with pill marker."
  },
  {
    "index": 66,
    "padded": "066",
    "source": "frmExample066.bas",
    "title": "Cyberpunk: Budget",
    "note": "Cyberpunk horizontal bar chart: corner radius 11, neon track shadows, percentage value labels."
  },
  {
    "index": 67,
    "padded": "067",
    "source": "frmExample067.bas",
    "title": "Cyberpunk: Sessions",
    "note": "Cyberpunk donut chart: 72% hole, rounded slice ends, neon palette, 2-line center text."
  },
  {
    "index": 68,
    "padded": "068",
    "source": "frmExample068.bas",
    "title": "Cyberpunk: Spend",
    "note": "Cyberpunk stacked bar chart: neon stacks across 8 months with corner radius 6."
  },
  {
    "index": 69,
    "padded": "069",
    "source": "frmExample069.bas",
    "title": "Cyberpunk: ACME Corp",
    "note": "Cyberpunk candlestick chart: neon green and neon pink candles on dark background."
  },
  {
    "index": 70,
    "padded": "070",
    "source": "frmExample070.bas",
    "title": "Cyberpunk: Team profile",
    "note": "Cyberpunk radar chart: glowing cyan web, dual neon polygons with alpha 56, bottom legend."
  },
  {
    "index": 71,
    "padded": "071",
    "source": "frmExample071.bas",
    "title": "Cyberpunk: Growth",
    "note": "Cyberpunk combo chart: translucent neon violet bars and yellow spline with hollow dots."
  },
  {
    "index": 72,
    "padded": "072",
    "source": "frmExample072.bas",
    "title": "Cyberpunk: Deal size",
    "note": "Cyberpunk bubble chart: translucent neon deals on dark canvas."
  },
  {
    "index": 73,
    "padded": "073",
    "source": "frmExample073.bas",
    "title": "Material: Revenue",
    "note": "Material line chart: Material Design green and blue palette, cubic spline, gradient fill."
  },
  {
    "index": 74,
    "padded": "074",
    "source": "frmExample074.bas",
    "title": "Material: Orders",
    "note": "Material bar chart: clean Material cards, highlighted quarter with pill marker."
  },
  {
    "index": 75,
    "padded": "075",
    "source": "frmExample075.bas",
    "title": "Material: Budget",
    "note": "Material horizontal bar chart: 5 Material category colors, corner radius 11, value labels."
  },
  {
    "index": 76,
    "padded": "076",
    "source": "frmExample076.bas",
    "title": "Material: Sessions",
    "note": "Material donut chart: Material primary hues, rounded ends, 2-line styled center text."
  },
  {
    "index": 77,
    "padded": "077",
    "source": "frmExample077.bas",
    "title": "Material: Spend",
    "note": "Material stacked bar chart: green, blue, yellow stacked bars with corner radius 6."
  },
  {
    "index": 78,
    "padded": "078",
    "source": "frmExample078.bas",
    "title": "Material: ACME Corp",
    "note": "Material candlestick chart: Material Green (up) and Material Red (down) filled bodies."
  },
  {
    "index": 79,
    "padded": "079",
    "source": "frmExample079.bas",
    "title": "Material: Team profile",
    "note": "Material radar chart: Material purple and blue dual skill polygons, bottom legend."
  },
  {
    "index": 80,
    "padded": "080",
    "source": "frmExample080.bas",
    "title": "Material: Growth",
    "note": "Material combo chart: translucent Material purple bars with yellow cubic spline."
  },
  {
    "index": 81,
    "padded": "081",
    "source": "frmExample081.bas",
    "title": "Material: Deal size",
    "note": "Material bubble chart: translucent Material palette bubbles across deal stages."
  },
  {
    "index": 82,
    "padded": "082",
    "source": "frmExample082.bas",
    "title": "Pastel: Revenue",
    "note": "Pastel line chart: soft editorial pastel palette, cubic spline, smooth gradient fill."
  },
  {
    "index": 83,
    "padded": "083",
    "source": "frmExample083.bas",
    "title": "Pastel: Orders",
    "note": "Pastel bar chart: soft muted columns, rose highlight with pill marker."
  },
  {
    "index": 84,
    "padded": "084",
    "source": "frmExample084.bas",
    "title": "Pastel: Budget",
    "note": "Pastel horizontal bar chart: 5 soft editorial colors, percentage value labels."
  },
  {
    "index": 85,
    "padded": "085",
    "source": "frmExample085.bas",
    "title": "Pastel: Sessions",
    "note": "Pastel donut chart: elegant muted pastel slices, 72% hole, 2-line center text."
  },
  {
    "index": 86,
    "padded": "086",
    "source": "frmExample086.bas",
    "title": "Pastel: Spend",
    "note": "Pastel stacked bar chart: soft pastel stacks across 8 months with corner radius 6."
  },
  {
    "index": 87,
    "padded": "087",
    "source": "frmExample087.bas",
    "title": "Pastel: ACME Corp",
    "note": "Pastel candlestick chart: soft sage green and muted rose candle bodies."
  },
  {
    "index": 88,
    "padded": "088",
    "source": "frmExample088.bas",
    "title": "Pastel: Team profile",
    "note": "Pastel radar chart: muted rose and blue dual polygons, soft grid."
  },
  {
    "index": 89,
    "padded": "089",
    "source": "frmExample089.bas",
    "title": "Pastel: Growth",
    "note": "Pastel combo chart: translucent pastel blue bars with sand cubic spline."
  },
  {
    "index": 90,
    "padded": "090",
    "source": "frmExample090.bas",
    "title": "Pastel: Deal size",
    "note": "Pastel bubble chart: soft translucent pastel bubbles across stages."
  },
  {
    "index": 91,
    "padded": "091",
    "source": "frmExample091.bas",
    "title": "Liberty: Revenue",
    "note": "Liberty line chart: oceanic teal and mint palette, mint canvas, cubic spline gradient fill."
  },
  {
    "index": 92,
    "padded": "092",
    "source": "frmExample092.bas",
    "title": "Liberty: Orders",
    "note": "Liberty bar chart: oceanic teal columns on mint card, highlight bar with pill marker."
  },
  {
    "index": 93,
    "padded": "093",
    "source": "frmExample093.bas",
    "title": "Liberty: Budget",
    "note": "Liberty horizontal bar chart: 5 oceanic teal shades, corner radius 11, value labels."
  },
  {
    "index": 94,
    "padded": "094",
    "source": "frmExample094.bas",
    "title": "Liberty: Sessions",
    "note": "Liberty donut chart: oceanic teal slices, 72% hole, 2-line styled center text."
  },
  {
    "index": 95,
    "padded": "095",
    "source": "frmExample095.bas",
    "title": "Liberty: Spend",
    "note": "Liberty stacked bar chart: oceanic palette stacks with corner radius 6."
  },
  {
    "index": 96,
    "padded": "096",
    "source": "frmExample096.bas",
    "title": "Liberty: ACME Corp",
    "note": "Liberty candlestick chart: mint green up and deep teal down candles on mint card."
  },
  {
    "index": 97,
    "padded": "097",
    "source": "frmExample097.bas",
    "title": "Liberty: Team profile",
    "note": "Liberty radar chart: oceanic dual skill polygons on soft mint web, bottom legend."
  },
  {
    "index": 98,
    "padded": "098",
    "source": "frmExample098.bas",
    "title": "Liberty: Growth",
    "note": "Liberty combo chart: translucent teal bars with deep ocean cubic spline."
  },
  {
    "index": 99,
    "padded": "099",
    "source": "frmExample099.bas",
    "title": "Liberty: Deal size",
    "note": "Liberty bubble chart: oceanic translucent bubbles on mint background."
  },
  {
    "index": 100,
    "padded": "100",
    "source": "frmExample100.bas",
    "title": "Nightfall Dark: Revenue",
    "note": "Nightfall Dark line chart: dark slate canvas, teal cubic spline, gradient fill, tooltip on October point."
  },
  {
    "index": 101,
    "padded": "101",
    "source": "frmExample101.bas",
    "title": "Nightfall Dark: Orders",
    "note": "Nightfall Dark bar chart: rounded bars on dark canvas, violet highlight bar with pill marker."
  },
  {
    "index": 102,
    "padded": "102",
    "source": "frmExample102.bas",
    "title": "Nightfall Dark: Budget",
    "note": "Nightfall Dark horizontal bar chart: corner radius 11, dark track shadow, percentage value labels."
  },
  {
    "index": 103,
    "padded": "103",
    "source": "frmExample103.bas",
    "title": "Nightfall Dark: Sessions",
    "note": "Nightfall Dark donut chart: 72% hole, rounded slice ends, 2-line center text on dark card."
  },
  {
    "index": 104,
    "padded": "104",
    "source": "frmExample104.bas",
    "title": "Nightfall Dark: Spend",
    "note": "Nightfall Dark stacked bar chart: 8 months across 3 categories with corner radius 6."
  },
  {
    "index": 105,
    "padded": "105",
    "source": "frmExample105.bas",
    "title": "Nightfall Dark: ACME Corp",
    "note": "Nightfall Dark candlestick chart: green and coral candles on dark slate card."
  },
  {
    "index": 106,
    "padded": "106",
    "source": "frmExample106.bas",
    "title": "Nightfall Dark: Team profile",
    "note": "Nightfall Dark radar chart: translucent web, dual skill polygons with alpha 56, bottom legend."
  },
  {
    "index": 107,
    "padded": "107",
    "source": "frmExample107.bas",
    "title": "Nightfall Dark: Growth",
    "note": "Nightfall Dark combo chart: translucent violet bars and amber cubic spline with hollow dots."
  },
  {
    "index": 108,
    "padded": "108",
    "source": "frmExample108.bas",
    "title": "Nightfall Dark: Deal size",
    "note": "Nightfall Dark bubble chart: 16 deals with translucent palette colors on dark canvas."
  },
  {
    "index": 109,
    "padded": "109",
    "source": "frmExample109.bas",
    "title": "Radial single",
    "note": "Single full ring with flush butt arc ends, Apex circle-chart style."
  },
  {
    "index": 110,
    "padded": "110",
    "source": "frmExample110.bas",
    "title": "Radial center image",
    "note": "Clock bitmap in the hollow via RingCenterImage (64dip), value sits below it, Apex hollow image style."
  },
  {
    "index": 111,
    "padded": "111",
    "source": "frmExample111.bas",
    "title": "Radial bar labels",
    "note": "270 degree dial with name and value stacked at top-left via RingEndLabels. ValueFontSize = 16 matches the Apex barLabels fontSize; ValueAlign anchors the block; ValueTextColor overrides the series colors."
  },
  {
    "index": 112,
    "padded": "112",
    "source": "frmExample112.bas",
    "title": "Radial gauge label",
    "note": "Single gradient ring with large name and value center text, Apex gauge label style."
  },
  {
    "index": 113,
    "padded": "113",
    "source": "frmExample113.bas",
    "title": "Radial single dashed",
    "note": "Single ring with Apex-default 4/4 dashes. RingWidth sets the dash thickness."
  },
  {
    "index": 114,
    "padded": "114",
    "source": "frmExample114.bas",
    "title": "Radial dashed gauge",
    "note": "Apex dashed gauge: 270 degree dial with gap at the bottom via MaxAngle = 270 and RotationAngle = 225, gradient ticks via RingGradient with default 4/4 dashes, value and name center text with ValueTextColor painting the name."
  },
  {
    "index": 115,
    "padded": "115",
    "source": "frmExample115.bas",
    "title": "Radial",
    "note": "Concentric progress rings, one 0-100 value per series. Tap a ring to select it. RotationAngle and MaxAngle reshape the dial; RingDashLength dashes the arcs."
  },
  {
    "index": 116,
    "padded": "116",
    "source": "frmExample116.bas",
    "title": "Radial semi",
    "note": "Half dial via MaxAngle = 180 and RotationAngle = 270. Same rings, gauge look."
  },
  {
    "index": 117,
    "padded": "117",
    "source": "frmExample117.bas",
    "title": "Radial dashed",
    "note": "RingDashLength and RingDashSpace dash the value arcs. The track stays solid."
  },
  {
    "index": 118,
    "padded": "118",
    "source": "frmExample118.bas",
    "title": "Radial gradient",
    "note": "RingGradient = True fades the value arc from its series color to a lighter tint along the sweep."
  },
  {
    "index": 119,
    "padded": "119",
    "source": "frmExample119.bas",
    "title": "Radial gauge",
    "note": "A 270 degree dial via MaxAngle = 270 and RotationAngle = 315, gauge style."
  },
  {
    "index": 120,
    "padded": "120",
    "source": "frmExample120.bas",
    "title": "Easing bounce",
    "note": "AnimationEasing = EASING_EASE_OUT_BOUNCE. The entrance settles with a bounce instead of the default EaseOutCubic."
  },
  {
    "index": 121,
    "padded": "121",
    "source": "frmExample121.bas",
    "title": "Percent donut",
    "note": "UsePercentValues = True renders each slice as a share of the total (slices sum to 120, labels show percent)."
  },
  {
    "index": 122,
    "padded": "122",
    "source": "frmExample122.bas",
    "title": "Slice leaders",
    "note": "Values sit at each slice center while entry names ride outside on leader lines: X outside plus Y inside, engine polyline demo style. Wide offsets shrink the pie so labels fit. Values refresh every 5s to show the auto placement live."
  },
  {
    "index": 123,
    "padded": "123",
    "source": "frmExample123.bas",
    "title": "Bar borders",
    "note": "BarBorderWidth and BarBorderColor outline every bar."
  },
  {
    "index": 124,
    "padded": "124",
    "source": "frmExample124.bas",
    "title": "Combo layers",
    "note": "Combo now takes scatter and candle layers too. DrawOrder controls which layer paints on top."
  },
  {
    "index": 125,
    "padded": "125",
    "source": "frmExample125.bas",
    "title": "Axis chrome",
    "note": "Full axis chrome: grid background, borders, axis line color and width, a red zero line, and headroom via SpaceTop and SpaceBottom."
  },
  {
    "index": 126,
    "padded": "126",
    "source": "frmExample126.bas",
    "title": "Candle style",
    "note": "CandleShadowColor recolors the wicks independently of the candle bodies."
  },
  {
    "index": 127,
    "padded": "127",
    "source": "frmExample127.bas",
    "title": "Radar web",
    "note": "Independent inner web rings via WebLineWidthInner and WebColorInner, softer fill via WebAlpha, fewer rings via SkipWebLineCount."
  },
  {
    "index": 128,
    "padded": "128",
    "source": "frmChallenge01.bas",
    "title": "Challenge 1.1: Hello Chart",
    "note": "Chapter 1 Challenge 1: 7-day steps line chart using AddDataSet, AddLabels, and AddValues."
  },
  {
    "index": 129,
    "padded": "129",
    "source": "frmChallenge02.bas",
    "title": "Challenge 1.2: Theme Swap",
    "note": "Chapter 1 Challenge 2: Tap Next Theme to cycle all 7 built-in themes."
  },
  {
    "index": 130,
    "padded": "130",
    "source": "frmChallenge03.bas",
    "title": "Challenge 1.3: Chart Type Picker",
    "note": "Chapter 1 Challenge 3: Pick a chart type from the spinner to swap the inner chart."
  },
  {
    "index": 131,
    "padded": "131",
    "source": "frmChallenge04.bas",
    "title": "Challenge 2.1: Anatomy Labeler",
    "note": "Chapter 2 Challenge 1: Title, Subtitle, BadgeText, XTitle, YTitle, Legend, and DrawValues enabled."
  },
  {
    "index": 132,
    "padded": "132",
    "source": "frmChallenge05.bas",
    "title": "Challenge 2.2: Dual Axis Chart",
    "note": "Chapter 2 Challenge 2: Temperature on left Y axis and Pressure on right Y axis."
  },
  {
    "index": 133,
    "padded": "133",
    "source": "frmChallenge06.bas",
    "title": "Challenge 2.3: Radial Gauge Anatomy",
    "note": "Chapter 2 Challenge 3: 78% CPU radial gauge with gradient ring, rounded cap, and ring end labels."
  }
];
})(window);
