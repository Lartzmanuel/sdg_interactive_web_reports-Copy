export const goalTitles = {
  1: 'No Poverty',
  2: 'Zero Hunger',
  3: 'Good Health and Well-being',
  4: 'Quality Education',
  5: 'Gender Equality',
  6: 'Clean Water and Sanitation',
  7: 'Affordable and Clean Energy',
  8: 'Decent Work and Economic Growth',
  9: 'Industry, Innovation and Infrastructure',
  10: 'Reduced Inequality',
  11: 'Sustainable Cities and Communities',
  12: 'Responsible Consumption and Production',
  13: 'Climate Action',
  14: 'Life Below Water',
  15: 'Life on Land',
  16: 'Peace, Justice and Strong Institutions',
  17: 'Partnerships for the Goals'
};

export const sdgColors = {
  1: '#E5243B',
  2: '#DDA63A',
  3: '#4C9F38',
  // 4: '#C5192D',
  4: '#b01c2dff',
  5: '#FF3A21',
  6: '#26BDE2',
  7: '#FCC30B',
  8: '#A21942',
  9: '#FD6925',
  10: '#DD1367',
  11: '#FD9D24',
  12: '#BF8B2E',
  13: '#3F7E44',
  14: '#0A97D9',
  15: '#56C02B',
  16: '#00689D',
  17: '#19486A'
};


// src/data/sdgData.js
const sdgData = {
  "1": {
    title: "Goal 1: No Poverty",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 168180000],
        ["Consolidated Other Fund", 882960000],
        ["Development Partners", 952210000],
        ["Statutory Funds", 107390000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 370000],
          ["Consolidated Other Fund", 8460000],
          ["Development Partners", 270000],
          ["Statutory Funds", 9780000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 90000],
          ["Consolidated Other Fund", 130000],
          ["Development Partners", 4660000],
          ["Statutory Funds", 5750000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 210000],
          ["Consolidated Other Fund", 510000],
          ["Development Partners", 380000],
          ["Statutory Funds", 7650000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 1300000],
          ["Development Partners", 0],
          ["Statutory Funds", 2510000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 10000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 3520000],
          ["Statutory Funds", 2540000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 50000],
          ["Development Partners", 30000],
          ["Statutory Funds", 1270000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["1.1", 69350, 50000, 3980496, 3413126],
        ["1.2", 8136413, 163119421, 443087600, 10068277],
        ["1.3", 1597744, 100000, 4671512, 39759134],
        ["1.4", 118850, 1304000, 999000, 4976081],
        ["1.5", 29945845, 512858389, 483334426, 29930525],
        ["1.a", 123015986, 205495228, 16132827, 18354880],
        ["1.b", 5292266, 32419, 0, 888857],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["1.2", 71000, 2180262, 983566, 0],
          ["1.3", 175500, 0, 256366, 3865677],
          ["1.4", 18500, 1304000, 9000, 2278478],
          ["1.5", 92000, 0, 418137, 1571381],
          ["1.a", 0, 4520478, 195000, 0],
          ["1.b", 15000, 32419, 888857, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["1.1", 0, 30000, 3293000, 196000],
          ["1.3", 47300, 0, 256700, 1526843],
          ["1.4", 840000, 0, 1040000, 0],
          ["1.5", 32000, 100000, 267326, 2685667],
          ["1.a", 6000, 0, 302507, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["1.1", 16500, 0, 1156000, 0],
          ["1.3", 151967, 0, 196000, 3300427],
          ["1.5", 36000, 210237, 118197, 1526986],
          ["1.a", 20000, 302511, 50000, 1661914],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["1.4", 16000, 1304000, 0, 2242000],
          ["1.5", 90000, 0, 0, 0],
          ["1.a", 175000, 0, 0, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["1.1", 0, 0, 3248000, 176000],
          ["1.5", 0, 0, 267326, 2061267],
          ["1.a", 6000, 0, 302507, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["1.5", 6000, 54378, 57900, 0],
          ["1.a", 10000, 25000, 1210762, 0],
        ],
      ],
    },
  },
  "2": {
    title: "Goal 2: Zero Hunger",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 13470000],
        ["Consolidated Other Fund", 614570000],
        ["Development Partners", 450830000],
        ["Statutory Funds", 63140000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 440000],
          ["Consolidated Other Fund", 8090000],
          ["Development Partners", 4820000],
          ["Statutory Funds", 4190000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 200000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 12550000],
          ["Statutory Funds", 2310000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 170000],
          ["Consolidated Other Fund", 450000],
          ["Development Partners", 9580000],
          ["Statutory Funds", 1900000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 60000],
          ["Consolidated Other Fund", 7950000],
          ["Development Partners", 80000],
          ["Statutory Funds", 320000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 30000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 3360000],
          ["Statutory Funds", 180000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 10000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 2430000],
          ["Statutory Funds", 110000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["2.1", 1218848, 450000, 21155106, 14486990],
        ["2.2", 525180, 1102844, 6373757, 1489900],
        ["2.3", 2437480, 3349909, 23596150, 20417457],
        ["2.4", 0, 0, 0, 0],
        ["2.5", 20000, 0, 299259034, 311000],
        ["2.a", 9203927, 608858626, 100076344, 22540944],
        ["2.c", 60000, 805651, 371395, 3893501],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["2.1", 221508, 0, 2421024, 1680033],
          ["2.3", 125896, 144492, 1939478, 1420500],
          ["2.a", 82000, 7950000, 319581, 546488],
          ["2.c", 15000, 135000, 350000, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["2.1", 15000, 0, 1104639, 135000],
          ["2.2", 25180, 0, 939851, 1101000],
          ["2.3", 55593, 0, 2808262, 194936],
          ["2.a", 103577, 0, 7701144, 882065],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["2.1", 144000, 450000, 8136924, 1727289],
          ["2.2", 0, 621415, 66200, 0],
          ["2.3", 27000, 819887, 102500, 0],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["2.a", 55000, 7950000, 83187, 316000],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["2.a", 28000, 0, 3364096, 179600],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["2.1", 12000, 0, 2432894, 105000],
        ],
      ],
    },
  },
  "3": {
    title: "Goal 3: Good Health and Well-being",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 571440000],
        ["Consolidated Other Fund", 374970000],
        ["Development Partners", 3904390000],
        ["Statutory Funds", 5917760000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 290000],
          ["Consolidated Other Fund", 9770000],
          ["Development Partners", 2610000],
          ["Statutory Funds", 39960000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 30000],
          ["Consolidated Other Fund", 3110000],
          ["Development Partners", 4550000],
          ["Statutory Funds", 8640000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 10000],
          ["Consolidated Other Fund", 16470000],
          ["Development Partners", 15670000],
          ["Statutory Funds", 11570000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 550000],
          ["Development Partners", 560000],
          ["Statutory Funds", 2700000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 930000],
          ["Development Partners", 0],
          ["Statutory Funds", 1600000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 9850000],
          ["Development Partners", 0],
          ["Statutory Funds", 850000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["3.1", 0, 26000, 605859, 1052500],
        ["3.2", 21000, 10603213, 1534000, 2616709],
        ["3.3", 6010380, 2509320, 1002760, 7445789],
        ["3.4", 305585, 0, 0, 0],
        ["3.5", 0, 49000, 0, 0],
        ["3.6", 26119280, 20487859, 821600000, 26671937],
        ["3.7", 298494784, 125372206, 36502337, 58359712],
        ["3.8", 237239534, 213789415, 3043513469, 5812878591],
        ["3.d", 3524300, 1604174, 239072, 8281838],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["3.1", 26000, 45859, 0, 490000],
          ["3.2", 251000, 0, 0, 0],
          ["3.3", 12000, 100000, 32000, 592010],
          ["3.6", 56000, 0, 3423486, 0],
          ["3.7", 133164, 750000, 562785, 15132692],
          ["3.8", 229213, 8130384, 2016080, 550526365],
          ["3.d", 0, 743033, 1255713, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["3.2", 6000, 614113, 1530000, 870343],
          ["3.3", 12000, 32294, 270300, 0],
          ["3.6", 0, 0, 0, 1083994],
          ["3.7", 54378, 0, 2152848, 0],
          ["3.8", 12000, 2441141, 2985666, 4240886],
          ["3.d", 22000, 0, 0, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["3.1", 85500, 0, 0, 0],
          ["3.2", 9852000, 0, 0, 2000],
          ["3.3", 0, 0, 0, 192858],
          ["3.7", 6000, 494108, 446111, 5061373],
          ["3.8", 0, 6125307, 15221841, 6228616],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["3.6", 0, 0, 0, 1083994],
          ["3.8", 0, 928000, 0, 513327],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["3.7", 22000, 562785, 1687924, 0],
          ["3.8", 0, 549000, 1010688, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["3.1", 0, 83500, 0, 0],
          ["3.2", 0, 9852000, 0, 0],
          ["3.3", 0, 0, 97384, 0],
          ["3.7", 0, 0, 0, 670000],
        ],
      ],
    },
  },
  "4": {
    title: "Goal 4: Quality Education",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 334930000],
        ["Consolidated Other Fund", 3149240000],
        ["Development Partners", 1762760000],
        ["Statutory Funds", 2643560000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 50000],
          ["Consolidated Other Fund", 29600000],
          ["Development Partners", 2510000],
          ["Statutory Funds", 54940000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 8550000],
          ["Development Partners", 7580000],
          ["Statutory Funds", 19310000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 6640000],
          ["Development Partners", 1420000],
          ["Statutory Funds", 11120000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 2230000],
          ["Development Partners", 0],
          ["Statutory Funds", 3090000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 690000],
          ["Development Partners", 0],
          ["Statutory Funds", 1980000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 350000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 3650000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["4.1", 328253502, 3120905005, 108999233, 1562350541],
        ["4.2", 7900, 2292961, 30048, 8432731],
        ["4.3", 163194, 20000, 7770645, 0],
        ["4.4", 1641437, 1996834, 4249096, 5640656],
        ["4.5", 34200, 2408678, 0, 3748249],
        ["4.6", 3743440, 5488710, 0, 13715499],
        ["4.7", 870974, 1288474, 480000, 30293997],
        ["4.a", 63000, 14836458, 1649206386, 1011498563],
        ["4.c", 156000, 105000, 0, 0],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["4.1", 20000, 22223688, 2053597, 45482477],
          ["4.2", 7900, 1441550, 1527700, 0],
          ["4.4", 1177514, 0, 2149371, 0],
          ["4.5", 3200, 0, 21000, 0],
          ["4.6", 0, 2654244, 3107500, 0],
          ["4.7", 16974, 500000, 450000, 971096],
          ["4.a", 0, 1606965, 10000, 1684262],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["4.1", 0, 8482186, 7550422, 17306997],
          ["4.4", 0, 44800, 30000, 365103],
          ["4.5", 0, 581830, 0, 0],
          ["4.6", 0, 300000, 0, 0],
          ["4.7", 0, 0, 0, 0],
          ["4.a", 0, 18795, 759408, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["4.1", 6539913, 0, 0, 10803960],
          ["4.4", 0, 0, 1416000, 316046],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["4.1", 0, 2230048, 0, 3085414],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["4.1", 0, 686204, 0, 1975105],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["4.1", 0, 350000, 0, 3654293],
        ],
      ],
    },
  },
  "5": {
    title: "Goal 5: Gender Equality",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 1369280000],
        ["Consolidated Other Fund", 30000],
        ["Development Partners", 79030000],
        ["Statutory Funds", 18060000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 160000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 180000],
          ["Statutory Funds", 5440000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 60000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 310000],
          ["Statutory Funds", 1730000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 130000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 30000],
          ["Statutory Funds", 1210000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 110000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 2510000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 10000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 40000],
          ["Statutory Funds", 740000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 10000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 360000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["5.1", 106315, 0, 591400, 3383107],
        ["5.2", 15000, 59099, 0, 750019],
        ["5.3", 77862, 324000, 0, 1506914],
        ["5.5", 43192, 0, 209550, 770634],
        ["5.6", 23829, 28918, 0, 0],
        ["5.a", 12000, 20000, 0, 335015],
        ["5.b", 739999, 0, 0, 7263714],
        ["5.c", 1368257761, 12700, 77850000, 4018621],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Development Partners", "Statutory Fund"],
          ["5.1", 22315, 95000, 399832],
          ["5.2", 15000, 59099, 640019],
          ["5.3", 0, 0, 0],
          ["5.5", 13000, 28020, 98634],
          ["5.6", 0, 0, 28918],
          ["5.a", 0, 0, 110000],
          ["5.b", 108000, 0, 4007266],
          ["5.c", 157000, 0, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Development Partners", "Statutory Fund"],
          ["5.1", 5000, 165000, 868500],
          ["5.3", 23862, 80000, 91000],
          ["5.5", 2000, 10000, 0],
          ["5.c", 29800, 60000, 762700],
        ],
        [
          ["Target", "Consolidated Fund", "Development Partners", "Statutory Fund"],
          ["5.1", 12000, 0, 358000],
          ["5.a", 0, 0, 0],
          ["5.b", 0, 75000, 262000],
          ["5.c", 39000, 25000, 585626],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Statutory Fund"],
          ["5.1", 3000, 25657],
          ["5.b", 108000, 2486014],
        ],
        [
          ["Target", "Consolidated Fund", "Development Partners", "Statutory Fund"],
          ["5.1", 5000, 35000, 743000],
        ],
        [
          ["Target", "Consolidated Fund", "Development Partners", "Statutory Fund"],
          ["5.1", 12000, 0, 358000],
        ],
      ],
    },
  },
  "6": {
    title: "Goal 6: Clean Water and Sanitation",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 18670000],
        ["Consolidated Other Fund", 128360000],
        ["Development Partners", 1768920000],
        ["Statutory Funds", 230670000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 40000],
          ["Consolidated Other Fund", 25830000],
          ["Development Partners", 5400000],
          ["Statutory Funds", 13380000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 110000],
          ["Consolidated Other Fund", 11740000],
          ["Development Partners", 2860000],
          ["Statutory Funds", 40430000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 1240000],
          ["Development Partners", 10720000],
          ["Statutory Funds", 5860000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 25340000],
          ["Development Partners", 2950000],
          ["Statutory Funds", 2190000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 90000],
          ["Development Partners", 400000],
          ["Statutory Funds", 2510000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 600000],
          ["Development Partners", 4200000],
          ["Statutory Funds", 1860000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["6.1", 5968082, 96311245, 1628661787, 81702847],
        ["6.2", 3791632, 28799915, 138911287, 132178942],
        ["6.3", 20000, 0, 145000, 0],
        ["6.4", 966106, 0, 0, 0],
        ["6.5", 25180, 1266998, 0, 1619454],
        ["6.a", 16000, 129378, 784187, 0],
        ["6.b", 8851684, 1856375, 1345369, 13268834],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["6.1", 0, 24438433, 4339306, 2873780],
          ["6.2", 24000, 101600, 1061261, 8529371],
          ["6.3", 0, 20000, 0, 105000],
          ["6.b", 0, 0, 1294846, 1874865],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["6.1", 0, 2053521, 540000, 7245541],
          ["6.2", 108000, 9142442, 1822469, 27893435],
          ["6.4", 0, 956106, 0, 0],
          ["6.5", 0, 206998, 320000, 0],
          ["6.b", 2000, 335530, 500000, 4010289],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["6.1", 0, 882472, 7518675, 2804322],
          ["6.2", 15000, 360898, 3200904, 3052287],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["6.1", 0, 24261616, 2949306, 999413],
          ["6.b", 0, 1079595, 0, 1195369],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["6.1", 0, 90229, 400000, 1651267],
          ["6.2", 0, 858494, 0, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["6.1", 240783, 1600000, 625600, 0],
          ["6.2", 15000, 360898, 2601102, 1230000],
        ],
      ],
    },
  },
  "7": {
    title: "Goal 7: Affordable and Clean Energy",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 38920000],
        ["Consolidated Other Fund", 119840000],
        ["Development Partners", 575590000],
        ["Statutory Funds", 219510000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 60000],
          ["Consolidated Other Fund", 1310000],
          ["Development Partners", 12280000],
          ["Statutory Funds", 3090000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 15220000],
          ["Development Partners", 0],
          ["Statutory Funds", 2360000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 30000],
          ["Consolidated Other Fund", 28310000],
          ["Development Partners", 0],
          ["Statutory Funds", 1910000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 1160000],
          ["Development Partners", 7010000],
          ["Statutory Funds", 1170000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 14860000],
          ["Development Partners", 0],
          ["Statutory Funds", 1240000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 28190000],
          ["Development Partners", 1230000],
          ["Statutory Funds", 0],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["7.1", 114000, 46733192, 13588246, 12796376],
        ["7.3", 38802469, 71358320, 562006000, 205730940],
        ["7.b", 0, 1745480, 980000, 0],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["7.1", 59000, 1305048, 12275246, 3076301],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["7.1", 0, 15219568, 0, 2359461],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["7.1", 25000, 28309171, 0, 1910357],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["7.1", 0, 1160000, 7010000, 1170000],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["7.1", 0, 14862558, 0, 1239461],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["7.1", 15000, 28189171, 0, 1230000],
        ],
      ],
    },
  },
  "8": {
    title: "Goal 8: Decent Work and Economic Growth",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 79973400],
        ["Consolidated Other Fund", 200120000],
        ["Development Partners", 209500000],
        ["Statutory Funds", 2028990000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 40000],
          ["Consolidated Other Fund", 24880000],
          ["Development Partners", 30000],
          ["Statutory Funds", 2720000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 80000],
          ["Consolidated Other Fund", 300000],
          ["Development Partners", 170000],
          ["Statutory Funds", 7310000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 30000],
          ["Consolidated Other Fund", 2930000],
          ["Development Partners", 2270000],
          ["Statutory Funds", 4110000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 22550000],
          ["Development Partners", 0],
          ["Statutory Funds", 250000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 20000],
          ["Consolidated Other Fund", 50000],
          ["Development Partners", 30000],
          ["Statutory Funds", 2630000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 1290000],
          ["Development Partners", 0],
          ["Statutory Funds", 500000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["8.2", 422540, 23846498, 227294, 1255628],
        ["8.3", 39022697, 171474644, 80198284, 111152657],
        ["8.5", 630259, 881790, 30455996, 10092706],
        ["8.6", 1127549, 817231, 525000, 3867550],
        ["8.7", 260477, 30000, 6000, 0],
        ["8.8", 1841163, 592468, 1715000, 4468382],
        ["8.9", 13422578, 2512154, 96297070, 28099125],
        ["8.a", 79916670752, 0, 50000, 1870045858],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["8.2", 15000, 22552498, 32294, 572309],
          ["8.3", 6100, 1227110, 480800, 0],
          ["8.5", 3900, 441400, 0, 0],
          ["8.6", 48571, 295000, 0, 0],
          ["8.8", 6000, 95859, 0, 597588],
          ["8.9", 0, 954317, 0, 325000],
          ["8.a", 6000, 11250, 0, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["8.3", 3000, 116500, 0, 3399475],
          ["8.5", 41500, 241896, 27500, 2998664],
          ["8.6", 10000, 0, 0, 0],
          ["8.7", 6000, 30000, 6000, 0],
          ["8.8", 6000, 62519, 24000, 0],
          ["8.9", 25000, 858910, 0, 0],
          ["8.a", 15000, 0, 0, 0],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["8.2", 0, 1294000, 0, 520319],
          ["8.3", 0, 1034841, 300000, 1774707],
          ["8.5", 8000, 210000, 908594, 0],
          ["8.8", 22000, 142994, 1715000, 675515],
          ["8.9", 0, 246009, 254452, 235254],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["8.2", 0, 22552498, 0, 247000],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["8.5", 21500, 45859, 27500, 2626415],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["8.2", 0, 1294000, 0, 495319],
        ],
      ],
    },
  },
  "9": {
  title: "Goal 9: Industry, Innovation and Infrastructure",
  pie: {
    national: [
      ["Fund", "Amount (M)"],
      ["Consolidated Fund", 88620000],
      ["Consolidated Other Fund", 286400000],
      ["Development Partners", 485620000],
      ["Statutory Funds", 485620000],
    ],
    regional: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 640000],
        ["Consolidated Other Fund", 104340000],
        ["Development Partners", 5860000],
        ["Statutory Funds", 74640000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 130000],
        ["Consolidated Other Fund", 6330000],
        ["Development Partners", 5860000],
        ["Statutory Funds", 5810000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 870000],
        ["Consolidated Other Fund", 35410000],
        ["Development Partners", 30910000],
        ["Statutory Funds", 33500000],
      ],
    ],
    district: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 51470000],
        ["Development Partners", 0],
        ["Statutory Funds", 2510000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 30000],
        ["Consolidated Other Fund", 1150000],
        ["Development Partners", 5620000],
        ["Statutory Funds", 2210000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 40000],
        ["Consolidated Other Fund", 14480000],
        ["Development Partners", 0],
        ["Statutory Funds", 1480000],
      ],
    ],
  },
  bar: {
    national: [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["9.1", 1503111, 71254080, 55653509, 114812930],
      ["9.2", 1233655, 1418628, 61000, 160046248],
      ["9.3", 41500, 10435708, 2163809, 11297698],
      ["9.4", 27000, 819850, 8101500, 1272464],
      ["9.5", 2889838, 117179, 0, 2271843],
      ["9.a", 12714621, 145147125, 109266342, 207167168],
      ["9.b", 70083093, 57211761, 310237539, 340754793],
      ["9.c", 125965, 140000, 2472406, 0],
    ],
    regional: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["9.1", 101000, 14468489, 160000, 12516534],
        ["9.2", 213773, 652937, 0, 0],
        ["9.3", 614500, 1450000, 3738521, 0],
        ["9.5", 12000, 0, 0, 302000],
        ["9.a", 519151, 33375866, 4252465, 56090176],
        ["9.b", 8000, 55670254, 1337735, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["9.2", 35000, 0, 0, 0],
        ["9.3", 948573, 115000, 0, 0],
        ["9.a", 125000, 5381890, 5860706, 5663312],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["9.1", 255780, 20472341, 7945226, 15754255],
        ["9.2", 220000, 643000, 0, 0],
        ["9.3", 1074085, 0, 1415850, 0],
        ["9.5", 33180, 0, 0, 27000],
        ["9.a", 577729, 13648415, 22968124, 15641508],
        ["9.b", 7000, 15000, 0, 0],
      ],
    ],
    district: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["9.a", 0, 5080334, 0, 1778236],
        ["9.b", 0, 46388010, 0, 732170],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["9.a", 34000, 1150000, 5620706, 2205618],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["9.1", 26000, 14480170, 0, 437000],
        ["9.a", 15000, 1040492, 0, 0],
      ],
    ],
  },
  },
  "10":{
  title: "Goal 10: Reduced Inequality",
  pie: {
    national: [
      ["Fund", "Amount (M)"],
      ["Consolidated Fund", 8800000],
      ["Consolidated Other Fund", 370000],
      ["Development Partners", 348210000],
      ["Statutory Funds", 53010000],
    ],
    regional: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 90000],
        ["Consolidated Other Fund", 150000],
        ["Development Partners", 50000],
        ["Statutory Funds", 7530000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 80000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 160000],
        ["Statutory Funds", 460000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 10000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 0],
        ["Statutory Funds", 650000],
      ],
    ],
    district: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 10000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 0],
        ["Statutory Funds", 1580000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 40000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 160000],
        ["Statutory Funds", 460000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 10000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 0],
        ["Statutory Funds", 650000],
      ],
    ],
  },
  bar: {
    national: [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["10.1", 105180, 220000, 0, 1811993],
      ["10.2", 820759, 80502, 348170500, 7295578],
      ["10.3", 12000, 35001, 430000, 0],
      ["10.7", 7854890, 74000, 42857554, 0],
      ["10.c", 12000, 0, 614980, 0],
    ],
    regional: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["10.1", 28000, 0, 0, 1737692],
        ["10.2", 40000, 80502, 45000, 3030259],
        ["10.7", 8000, 74000, 2149800, 0],
        ["10.c", 12000, 0, 614980, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["10.1", 64180, 0, 0, 4000],
        ["10.2", 17000, 160500, 455000, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["10.1", 0, 0, 0, 0],
        ["10.2", 10000, 0, 0, 646300],
      ],
    ],
    district: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["10.1", 8000, 0, 0, 1580000],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["10.1", 25000, 0, 3000, 0],
        ["10.2", 17000, 160500, 455000, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["10.2", 10000, 0, 0, 646300],
      ],
    ],
  },
 },
 "11":{
  title: "Goal 11: Sustainable Cities and Communities",
  pie: {
    national: [
      ["Fund", "Amount (M)"],
      ["Consolidated Fund", 1490370000],
      ["Consolidated Other Fund", 2633020000],
      ["Development Partners", 3866810000],
      ["Statutory Funds", 149370000],
    ],
    regional: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 500000],
        ["Consolidated Other Fund", 3100000],
        ["Development Partners", 43910000],
        ["Statutory Funds", 10580000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 190000],
        ["Consolidated Other Fund", 29830000],
        ["Development Partners", 100000],
        ["Statutory Funds", 8540000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 880000],
        ["Consolidated Other Fund", 20800000],
        ["Development Partners", 4150000],
        ["Statutory Funds", 29610000],
      ],
    ],
    district: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 50000],
        ["Consolidated Other Fund", 1630000],
        ["Development Partners", 22350000],
        ["Statutory Funds", 780000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 30000],
        ["Consolidated Other Fund", 27900000],
        ["Development Partners", 0],
        ["Statutory Funds", 2460000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 40000],
        ["Consolidated Other Fund", 14510000],
        ["Development Partners", 0],
        ["Statutory Funds", 2410000],
      ],
    ],
  },
  bar: {
    national: [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["11.1", 15642783, 206792505, 300000, 4114517],
      ["11.2", 5204701, 131196284, 109449265, 370332507],
      ["11.3", 1446620870, 2219093609, 3223281702, 1083557832],
      ["11.6", 0, 0, 0, 0],
      ["11.7", 76319, 1480981, 560000, 5150163],
      ["11.a", 13617170, 5426002, 451035585, 25574733],
      ["11.b", 9207911, 69032876, 82180574, 6643303],
      ["11.c", 0, 0, 0, 0],
    ],
    regional: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["11.1", 70000, 0, 0, 0],
        ["11.2", 132272, 2357624, 29107544, 5554751],
        ["11.3", 228360, 725000, 14519095, 3368163],
        ["11.7", 20000, 0, 0, 0],
        ["11.a", 13640, 507988, 0, 0],
        ["11.b", 49000, 285023, 1056281, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["11.1", 45000, 0, 0, 0],
        ["11.2", 83279, 23472354, 100000, 1913491],
        ["11.3", 111533, 6360076, 0, 6500423],
        ["11.b", 79000, 0, 0, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["11.1", 10000, 177000, 0, 0],
        ["11.2", 326359, 20049407, 4147653, 23768423],
        ["11.3", 459861, 678928, 0, 4837389],
        ["11.6", 0, 0, 0, 0],
        ["11.7", 10000, 100000, 0, 0],
        ["11.a", 0, 0, 0, 0],
        ["11.b", 34000, 75859, 722500, 0],
      ],
    ],
    district: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["11.2", 34000, 908225, 12636855, 717694],
        ["11.3", 0, 725000, 9515364, 0],
        ["11.b", 13000, 200000, 60000, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["11.2", 18000, 23472354, 0, 472223],
        ["11.3", 13000, 4422657, 1985111, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["11.2", 26000, 14430979, 0, 2208300],
        ["11.3", 13000, 78928, 0, 201000],
      ],
    ],
  },
 },
 "12": {
  title: "Goal 12: Responsible Consumption and Production",
  pie: {
    national: [
      ["Fund", "Amount (M)"],
      ["Consolidated Fund", 74470000],
      ["Consolidated Other Fund", 18790000],
      ["Development Partners", 79950000],
      ["Statutory Funds", 549730000],
    ],
    regional: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 20000],
        ["Consolidated Other Fund", 1120000],
        ["Development Partners", 870000],
        ["Statutory Funds", 29710000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 50000],
        ["Development Partners", 0],
        ["Statutory Funds", 3410000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 40000],
        ["Consolidated Other Fund", 2380000],
        ["Development Partners", 100000],
        ["Statutory Funds", 6350000],
      ],
    ],
    district: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 20000],
        ["Statutory Funds", 7070000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 50000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 0],
        ["Statutory Funds", 1880000],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 30000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 0],
        ["Statutory Funds", 2260000],
      ],
    ],
  },
  bar: {
    national: [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["12.2", 69281089, 15673812, 74400000, 467283428],
      ["12.3", 40000, 0, 0, 0],
      ["12.4", 2673, 0, 0, 0],
      ["12.5", 70761, 2858218, 3863187, 20695581],
      ["12.6", 351001, 54859, 0, 0],
      ["12.7", 2963751, 138378, 1535069, 30616905],
      ["12.8", 1780374, 30416852, 0, 0],
      ["12.b", 20000, 65000, 108034, 713350],
    ],
    regional: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["12.2", 845714, 0, 0, 0],
        ["12.5", 1069358, 114000, 0, 9194871],
        ["12.7", 8000, 54000, 754627, 19172075],
        ["12.8", 8000, 496400, 0, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["12.5", 0, 0, 0, 0],
        ["12.7", 0, 50000, 0, 3412850],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["12.2", 820000, 547000, 0, 0],
        ["12.5", 0, 1508860, 2681319, 0],
        ["12.6", 6000, 54859, 0, 0],
        ["12.7", 25000, 100000, 3036545, 0],
        ["12.b", 8000, 90000, 0, 0],
      ],
    ],
    district: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["12.5", 0, 0, 16000, 909100],
        ["12.7", 0, 0, 6163200, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["12.5", 0, 0, 0, 0],
        ["12.7", 0, 50000, 0, 1878000],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["12.7", 25000, 0, 0, 2257783],
      ],
    ],
  },
  },
  "13": {
    title: "Goal 13: Climate Action",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 2000000],
        ["Consolidated Other Fund", 58620000],
        ["Development Partners", 13320000],
        ["Statutory Funds", 70410000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 1800000],
          ["Consolidated Other Fund", 56920000],
          ["Development Partners", 10470000],
          ["Statutory Funds", 60050000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 30000],
          ["Consolidated Other Fund", 150000],
          ["Development Partners", 770000],
          ["Statutory Funds", 1220000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 50000],
          ["Consolidated Other Fund", 130000],
          ["Development Partners", 0],
          ["Statutory Funds", 2040000],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 40000],
          ["Consolidated Other Fund", 2780000],
          ["Development Partners", 500000],
          ["Statutory Funds", 2580000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 30000],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 770000],
          ["Statutory Funds", 890000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 880000],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["13.1", 924776, 56101551, 11642605, 59390350],
        ["13.2", 81000, 504378, 941415, 1499592],
        ["13.3", 95000, 2017867, 737150, 9156669],
        ["13.a", 900000, 0, 0, 366896],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["13.1", 67102, 2832590, 601053, 4310391],
          ["13.2", 0, 42000, 0, 0],
          ["13.3", 27000, 1084000, 40000, 4229812],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["13.1", 25180, 769832, 0, 886313],
          ["13.3", 6000, 147659, 0, 335500],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["13.1", 12000, 54459, 1456540, 0],
          ["13.2", 30000, 50000, 369192, 0],
          ["13.3", 6000, 25859, 0, 215000],
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["13.1", 43102, 2777787, 500877, 2578538],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["13.1", 25180, 0, 769832, 886313],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["13.1", 0, 0, 0, 877951],
        ],
      ],
    },
  },
  "14": {
    title: "Goal 14: Life Below Water",
    pie: {
      national: [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 6630000],
        ["Consolidated Other Fund", 28000000],
        ["Development Partners", 31600000],
        ["Statutory Funds", 130350000],
      ],
      regional: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 10000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 0],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 0],
        ],
      ],
      district: [
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 10000],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 0],
        ],
        [
          ["Fund", "Amount (M)"],
          ["Consolidated Fund", 0],
          ["Consolidated Other Fund", 0],
          ["Development Partners", 0],
          ["Statutory Funds", 0],
        ],
      ],
    },
    bar: {
      national: [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["14.2", 0, 0, 0, 0],
        ["14.4", 0, 0, 14000, 0],
        ["14.5", 0, 0, 0, 0],
        ["14.6", 0, 0, 0, 0],
        ["14.b", 6628470, 28000000, 31600000, 130338940],
        ["14.c", 0, 0, 0, 0],
      ],
      regional: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["14.4", 0, 0, 0, 14000],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          // No data
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          // No data
        ],
      ],
      district: [
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          ["14.4", 0, 0, 0, 14000],
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          // No data
        ],
        [
          ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
          // No data
        ],
      ],
    },
  },
  "15": {
  "title": "Goal 15: Life on Land",
  "pie": {
    "national": [
      ["Fund", "Amount"],
      ["Consolidated Fund", 128170000],
      ["Consolidated Other Fund", 250000],
      ["Development Partners", 73580000],
      ["Statutory Funds", 70540000],
    ],
    "regional": [
      [
        ["Fund", "Amount"],
        ["Consolidated Fund", 10000],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 3300000],
        ["Statutory Funds", 120000],
      ],
      [
        ["Fund", "Amount"],
        ["Consolidated Fund", 20000],
        ["Consolidated Other Fund", 60000],
        ["Development Partners", 1200000],
        ["Statutory Funds", 1040000],
      ],
      [
        ["Fund", "Amount"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 950000],
        ["Statutory Funds", 60000],
      ],
    ],
    "district": [
      [
        ["Fund", "Amount"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 2480000],
        ["Statutory Funds", 20000],
      ],
      [
        ["Fund", "Amount"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 1200000],
        ["Statutory Funds", 40000],
      ],
      [
        ["Fund", "Amount"],
        ["Consolidated Fund", 0],
        ["Consolidated Other Fund", 0],
        ["Development Partners", 590000],
        ["Statutory Funds", 0],
      ],
    ],
  },
  "bar": {
    "national": [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["15.1", 8000, 0, 0, 11224],
      ["15.2", 18000, 55859, 4530354, 11760007],
      ["15.4", 141181, 0, 0, 0],
      ["15.5", 399000, 0, 0, 0],
      ["15.a", 15000, 0, 0, 0],
      ["15.b", 100010000, 0, 1200000, 56901454],
      ["15.c", 28129858, 192378, 67864465, 1310000],
    ],
    "regional": [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["15.2", 3300000, 0, 0, 30000],
        ["15.c", 13185, 0, 0, 91000],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["15.2", 18000, 55859, 0, 933300],
        ["15.b", 0, 0, 1200000, 105000],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["15.2", 0, 0, 950000, 45075],
        ["15.c", 0, 0, 10000, 0],
      ],
    ],
    "district": [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["15.2", 0, 0, 2480000, 20000],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["15.b", 0, 0, 1200000, 40000],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["15.2", 0, 0, 590000, 0],
      ],
    ],
  }
},
  "16": {
  title: "Goal 16: Peace, Justice and Strong Institutions",
  pie: {
    national: [
      ["Fund", "Amount (M)"],
      ["Consolidated Fund", 1472680000.00],
      ["Consolidated Other Fund", 1462590000.00],
      ["Development Partners", 637710000.00],
      ["Statutory Funds", 8446230000.00],
    ],
    regional: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 80000.00],
        ["Consolidated Other Fund", 1400000.00],
        ["Development Partners", 0.00],
        ["Statutory Funds", 13360000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 190000.00],
        ["Consolidated Other Fund", 410000.00],
        ["Development Partners", 1420000.00],
        ["Statutory Funds", 25960000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 250000.00],
        ["Consolidated Other Fund", 640000.00],
        ["Development Partners", 490000.00],
        ["Statutory Funds", 38440000.00],
      ],
    ],
    district: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 20000.00],
        ["Consolidated Other Fund", 50000.00],
        ["Development Partners", 0.00],
        ["Statutory Funds", 2920000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 0.00],
        ["Consolidated Other Fund", 0.00],
        ["Development Partners", 0.00],
        ["Statutory Funds", 1980000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 30000.00],
        ["Consolidated Other Fund", 0.00],
        ["Development Partners", 0.00],
        ["Statutory Funds", 5310000.00],
      ],
    ],
  },
  bar: {
    national: [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["16.1", 267725280, 220000000, 505745200, 29366774],
      ["16.10", 2018500, 0, 997426, 0],
      ["16.2", 289663, 92048, 574130, 6214706],
      ["16.3", 187402479, 0, 63194923, 0],
      ["16.4", 0, 0, 0, 0],
      ["16.5", 170455459, 153234, 66460176, 27237764],
      ["16.6", 463498297, 1565494, 2719123, 105591865],
      ["16.7", 331864912, 1238258874, 60756923, 8052505166],
      ["16.8", 10120384, 110000, 10000, 37441777],
      ["16.9", 26415966, 2197030, 433134, 30314299],
      ["16.a", 32000, 215000, 207241, 1077838],
      ["16.b", 12856000, 808900, 92284388, 0],
    ],
    regional: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["16.6", 50500, 813259, 0, 7971912],
        ["16.7", 21000, 237780, 0, 3799980],
        ["16.9", 8000, 353653, 1583762, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["16.2", 25000, 25000, 0, 189885],
        ["16.6", 42400, 99860, 272698, 2140959],
        ["16.7", 94360, 209678, 1126255, 23277245],
        ["16.8", 0, 0, 0, 0],
        ["16.9", 30000, 100178, 276000, 0],
        ["16.a", 0, 0, 71350, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["16.1", 12000, 0, 0, 380775],
        ["16.2", 24000, 0, 0, 882506],
        ["16.5", 8000, 153234, 100176, 1799706],
        ["16.6", 0, 60000, 0, 15668221],
        ["16.7", 127238, 135859, 213375, 15755802],
        ["16.9", 67500, 347134, 120176, 2814209],
        ["16.b", 15000, 0, 0, 1135000],
      ],
    ],
    district: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["16.6", 16000, 45859, 0, 2919168],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["16.7", 0, 0, 0, 1983596],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["16.6", 0, 0, 0, 3868500],
        ["16.7", 25180, 0, 0, 1437750],
      ],
    ],
  },
 },
 "17": {
  title: "Goal 17: Partnerships for the Goals",
  pie: {
    national: [
      ["Fund", "Amount (M)"],
      ["Consolidated Fund", 49179710000.00],
      ["Consolidated Other Fund", 2152450000.00],
      ["Development Partners", 1351400000.00],
      ["Statutory Funds", 2201780000.00],
    ],
    regional: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 210000.00],
        ["Consolidated Other Fund", 1440000.00],
        ["Development Partners", 0.00],
        ["Statutory Funds", 32030000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 190000.00],
        ["Consolidated Other Fund", 270000.00],
        ["Development Partners", 120000.00],
        ["Statutory Funds", 12300000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 90000.00],
        ["Consolidated Other Fund", 890000.00],
        ["Development Partners", 3230000.00],
        ["Statutory Funds", 18520000.00],
      ],
    ],
    district: [
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 30000.00],
        ["Consolidated Other Fund", 0.00],
        ["Development Partners", 0.00],
        ["Statutory Funds", 8080000.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 30000.00],
        ["Consolidated Other Fund", 110000.00],
        ["Development Partners", 2520000.00],
        ["Statutory Funds", 0.00],
      ],
      [
        ["Fund", "Amount (M)"],
        ["Consolidated Fund", 20000.00],
        ["Consolidated Other Fund", 0.00],
        ["Development Partners", 3180000.00],
        ["Statutory Funds", 9640000.00],
      ],
    ],
  },
  bar: {
    national: [
      ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
      ["17.1", 120641208, 39537751, 1256996051, 147103722],
      ["17.10", 359872, 400000, 0, 13323075],
      ["17.11", 32562317, 0, 6488669, 0],
      ["17.13", 35094630, 24000, 83200000, 85801561],
      ["17.14", 16453644, 55000, 238000, 8455270],
      ["17.15", 13500, 0, 0, 0],
      ["17.16", 0, 0, 0, 0],
      ["17.17", 2506922, 2602846, 0, 7440307],
      ["17.18", 2318642, 4342626, 733015, 30040230],
      ["17.19", 80828, 20000, 0, 772020],
      ["17.3", 2165104, 155856, 2194322, 21998476],
      ["17.6", 1230000, 0, 0, 0],
      ["17.7", 3859626, 290000, 8042500, 151371294],
      ["17.8", 48963623287, 2104999999, 1727452820, 0],
      ["17.9", 28000, 20000, 300600, 0],
    ],
    regional: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["17.1", 25000, 200000, 0, 13904447],
        ["17.3", 10001, 0, 3777, 9646496],  
        ["17.6", 1230000, 0, 0, 0],
        ["17.10", 400000, 80000, 0, 0],
        ["17.14", 8000, 724691, 0, 0],
        ["17.18", 169360, 839600, 0, 6447499],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["17.1", 65500, 273859, 121500, 8869461],
        ["17.13", 0, 0, 0, 0],
        ["17.18", 87180, 0, 2370676, 0],
        ["17.19", 37180, 575020, 0, 0],
        ["17.3", 0, 489059, 0, 0],
        ["17.7", 0, 0, 0, 0],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["17.1", 22500, 267718, 3184640, 16399733],
        ["17.10", 0, 0, 0, 0],
        ["17.18", 64000, 374378, 0, 1117543],
        ["17.7", 0, 250000, 42500, 1000000],
      ],
    ],
    district: [
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["17.18", 20500, 10000, 0, 0],
        ["17.3", 10000, 0, 0, 8070148],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["17.1", 30000, 110000, 0, 2518931],
      ],
      [
        ["Target", "Consolidated Fund", "Consolidated Other Fund", "Development Partners", "Statutory Fund"],
        ["17.1", 5000, 0, 3184640, 9281356],
        ["17.18", 10000, 0, 0, 355000],
      ],
    ],
  },
 }
};

export default sdgData;






