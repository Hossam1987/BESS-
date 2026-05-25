export const reportData = {
  "project": {
    "title": "PowerTitan 3.0 225 MWh BOD Calculation",
    "subtitle": "Complete BESS BOD, SOC, SOH/RTE, loss-chain and sizing dashboard",
    "project": "GFA off-grid BESS project",
    "location": "Ras Shukeir area, Egypt",
    "batteryLimit": 225,
    "cRate": 0.25,
    "pcsMW": 56.25,
    "duration": 4,
    "poi": "33 kV MV switchgear / RES plant MV system",
    "frequency": "50 Hz",
    "windMW": 650,
    "solarMW": 400,
    "prepared": "23-May-2026",
    "ambientMax": 50
  },
  "bodRows": [
    [
      "BOL energy limit",
      "225 MWh",
      "Project battery limit used for all checks"
    ],
    [
      "Design C-rate",
      "0.25C",
      "Four-hour design basis"
    ],
    [
      "PCS power rating",
      "56.25 MW",
      "225 MWh \u00d7 0.25C"
    ],
    [
      "Maximum modeled SOC",
      "223 MWh",
      "Below the 225 MWh BOL limit"
    ],
    [
      "Minimum observed SOC",
      "19 MWh",
      "Deepest annual excursion"
    ],
    [
      "Maximum hourly charging power",
      "56.0 MW / 0.249C",
      "Within the 0.25C PCS envelope"
    ],
    [
      "Maximum hourly discharging power",
      "41.0 MW / 0.182C",
      "Within the 0.25C PCS envelope"
    ],
    [
      "Equivalent full cycles",
      "41.75 cycles/year",
      "0.114 cycles/day"
    ],
    [
      "Average discharge per day",
      "25.7 MWh/day",
      "Average daily BESS energy delivery"
    ],
    [
      "POI voltage",
      "33 kV",
      "RES plant MV switchgear"
    ],
    [
      "System frequency",
      "50 Hz",
      "Project frequency basis"
    ]
  ],
  "environment": [
    [
      "Barometric pressure",
      "Annual mean 1013 mbar"
    ],
    [
      "Atmospheric temperature",
      "Max ambient 50\u00b0C; max mean daily 47\u00b0C; min mean daily -5\u00b0C; yearly mean 30\u00b0C"
    ],
    [
      "Relative humidity",
      "Max 100%; min 20%; avg 75%; daily mean 95%"
    ],
    [
      "Rainfall",
      "Mean annual total 65 mm"
    ],
    [
      "Maximum wind speed",
      "35 m/s at 10 m"
    ],
    [
      "Soil temperature",
      "35\u00b0C at 1.5 m depth"
    ],
    [
      "Solar radiation",
      "\u2265 1100 W/m\u00b2"
    ],
    [
      "Wind pressure",
      "766 N/m\u00b2"
    ],
    [
      "Black bulb temperature",
      "75.7\u00b0C maximum recorded"
    ],
    [
      "Thunderstorms",
      "Occasional"
    ],
    [
      "Sand storms",
      "Occasional, especially in desert conditions"
    ],
    [
      "Pollution",
      "Heavy pollution \u2265 50 \u00b5S"
    ]
  ],
  "method": [
    [
      "SOC input",
      "BESS SOC value",
      "MWh"
    ],
    [
      "Delta SOC",
      "SOC(t) - SOC(t-1)",
      "MWh per hour"
    ],
    [
      "Charge power",
      "max(Delta SOC, 0)",
      "MW"
    ],
    [
      "Discharge power",
      "max(-Delta SOC, 0)",
      "MW"
    ],
    [
      "C-rate",
      "Power / 225 MWh",
      "C"
    ],
    [
      "Equivalent full cycles",
      "Annual discharge MWh / 225 MWh",
      "cycles"
    ]
  ],
  "socSummary": [
    [
      "Hourly records",
      "8,760",
      "One full year"
    ],
    [
      "Unique SOC values",
      "143",
      "Discrete sample values"
    ],
    [
      "Maximum SOC",
      "223 MWh",
      "Observed plateau"
    ],
    [
      "Minimum SOC",
      "19 MWh",
      "Deepest excursion"
    ],
    [
      "Charge = discharge annual balance",
      "9,394 = 9,394 MWh",
      "Zero net annual energy balance"
    ],
    [
      "Stable hours",
      "8,035 h",
      "91.7% of year"
    ],
    [
      "Charging hours",
      "347 h",
      "4.0% of year"
    ],
    [
      "Discharging hours",
      "378 h",
      "4.3% of year"
    ],
    [
      "Observed full plateau",
      "8,128 h",
      "92.8% of annual record"
    ],
    [
      "Hours below 50% BOL",
      "58 h",
      "Rare deep excursions"
    ]
  ],
  "cRate": [
    [
      "Design C-rate",
      "0.25C",
      "Base of design limit"
    ],
    [
      "Maximum charge C-rate",
      "0.249C",
      "56.0 MW / 225 MWh"
    ],
    [
      "Maximum discharge C-rate",
      "0.182C",
      "41.0 MW / 225 MWh"
    ],
    [
      "Average active charge C-rate",
      "0.12C",
      "Only during charging hours"
    ],
    [
      "Average active discharge C-rate",
      "0.11C",
      "Only during discharging hours"
    ],
    [
      "Average annual equivalent C-rate",
      "0.0048C",
      "Annual discharge spread over all hours"
    ]
  ],
  "throughput": [
    [
      "Annual charge throughput",
      "9,394 MWh"
    ],
    [
      "Annual discharge throughput",
      "9,394 MWh"
    ],
    [
      "Equivalent full cycles per year",
      "41.75"
    ],
    [
      "Equivalent full cycles per day",
      "0.114"
    ],
    [
      "Average discharge per day",
      "25.7 MWh/day"
    ],
    [
      "Stable hours",
      "8,035 h"
    ],
    [
      "Charging hours",
      "347 h"
    ],
    [
      "Discharging hours",
      "378 h"
    ]
  ],
  "critical": [
    [
      "#01",
      "Day 263",
      "20-Sep",
      201,
      22,
      "9.8%",
      124,
      0.55
    ],
    [
      "#02",
      "Day 71",
      "12-Mar",
      187,
      36,
      "16.0%",
      121,
      0.54
    ],
    [
      "#03",
      "Day 359",
      "25-Dec",
      177,
      46,
      "20.4%",
      183,
      0.81
    ],
    [
      "#04",
      "Day 332",
      "28-Nov",
      172,
      51,
      "22.7%",
      135,
      0.6
    ],
    [
      "#05",
      "Day 311",
      "07-Nov",
      170,
      53,
      "23.6%",
      109,
      0.48
    ],
    [
      "#06",
      "Day 35",
      "04-Feb",
      167,
      36,
      "16.0%",
      171,
      0.76
    ],
    [
      "#07",
      "Day 337",
      "03-Dec",
      156,
      67,
      "29.8%",
      206,
      0.92
    ],
    [
      "#08",
      "Day 67",
      "08-Mar",
      153,
      70,
      "31.1%",
      167,
      0.74
    ],
    [
      "#09",
      "Day 291",
      "18-Oct",
      153,
      19,
      "8.4%",
      138,
      0.61
    ],
    [
      "#10",
      "Day 124",
      "04-May",
      146,
      77,
      "34.2%",
      187,
      0.83
    ]
  ],
  "calc": [
    [
      "PCS rating",
      "225 MWh \u00d7 0.25C",
      "56.25 MW"
    ],
    [
      "Duration",
      "225 MWh / 56.25 MW",
      "4.0 h"
    ],
    [
      "Annual discharge throughput",
      "Sum of hourly discharge deltas",
      "9,394 MWh/year"
    ],
    [
      "EFC/year",
      "9,394 MWh / 225 MWh",
      "41.75 cycles/year"
    ],
    [
      "EFC/day",
      "41.75 / 365",
      "0.114 cycles/day"
    ],
    [
      "Average discharge/day",
      "9,394 MWh / 365",
      "25.7 MWh/day"
    ],
    [
      "Max charge C-rate",
      "56.0 MW / 225 MWh",
      "0.249C"
    ],
    [
      "Max discharge C-rate",
      "41.0 MW / 225 MWh",
      "0.182C"
    ],
    [
      "Min SOC / BOL",
      "19 MWh / 225 MWh",
      "8.4%"
    ],
    [
      "Hours at observed full plateau",
      "8,128 / 8,760",
      "92.8%"
    ]
  ],
  "sohRte": [
    {
      "year": 0,
      "soh": 100,
      "usable": 225,
      "loss": 0,
      "originalRte": 82.37,
      "rtmEv": 84.9,
      "delivered": 191.02,
      "rteLoss": 33.97,
      "reduction": 0
    },
    {
      "year": 1,
      "soh": 97.56,
      "usable": 219.51,
      "loss": 5.49,
      "originalRte": 82.14,
      "rtmEv": 83.33,
      "delivered": 182.93,
      "rteLoss": 36.58,
      "reduction": 8.1
    },
    {
      "year": 2,
      "soh": 95.8,
      "usable": 215.55,
      "loss": 9.45,
      "originalRte": 81.98,
      "rtmEv": 81.77,
      "delivered": 176.25,
      "rteLoss": 39.3,
      "reduction": 14.77
    },
    {
      "year": 3,
      "soh": 94.4,
      "usable": 212.4,
      "loss": 12.6,
      "originalRte": 81.83,
      "rtmEv": 80.2,
      "delivered": 170.35,
      "rteLoss": 42.05,
      "reduction": 20.68
    },
    {
      "year": 4,
      "soh": 91.02,
      "usable": 204.8,
      "loss": 20.21,
      "originalRte": 81.66,
      "rtmEv": 78.64,
      "delivered": 161.04,
      "rteLoss": 43.75,
      "reduction": 29.98
    },
    {
      "year": 5,
      "soh": 91.72,
      "usable": 206.37,
      "loss": 18.63,
      "originalRte": 81.52,
      "rtmEv": 77.07,
      "delivered": 159.05,
      "rteLoss": 47.32,
      "reduction": 31.98
    },
    {
      "year": 6,
      "soh": 90.48,
      "usable": 203.58,
      "loss": 21.42,
      "originalRte": 81.43,
      "rtmEv": 76.98,
      "delivered": 156.73,
      "rteLoss": 46.85,
      "reduction": 34.3
    },
    {
      "year": 7,
      "soh": 89.21,
      "usable": 200.72,
      "loss": 24.28,
      "originalRte": 81.31,
      "rtmEv": 76.87,
      "delivered": 154.3,
      "rteLoss": 46.42,
      "reduction": 36.73
    },
    {
      "year": 8,
      "soh": 88.12,
      "usable": 198.27,
      "loss": 26.73,
      "originalRte": 81.18,
      "rtmEv": 76.75,
      "delivered": 152.17,
      "rteLoss": 46.1,
      "reduction": 38.86
    },
    {
      "year": 9,
      "soh": 87.0,
      "usable": 195.75,
      "loss": 29.25,
      "originalRte": 81.07,
      "rtmEv": 76.64,
      "delivered": 150.03,
      "rteLoss": 45.72,
      "reduction": 40.99
    },
    {
      "year": 10,
      "soh": 85.91,
      "usable": 193.3,
      "loss": 31.7,
      "originalRte": 80.98,
      "rtmEv": 76.56,
      "delivered": 147.99,
      "rteLoss": 45.31,
      "reduction": 43.04
    },
    {
      "year": 11,
      "soh": 84.84,
      "usable": 190.89,
      "loss": 34.11,
      "originalRte": 80.84,
      "rtmEv": 76.43,
      "delivered": 145.89,
      "rteLoss": 45.0,
      "reduction": 45.13
    },
    {
      "year": 12,
      "soh": 83.79,
      "usable": 188.53,
      "loss": 36.47,
      "originalRte": 80.72,
      "rtmEv": 76.31,
      "delivered": 143.87,
      "rteLoss": 44.66,
      "reduction": 47.15
    },
    {
      "year": 13,
      "soh": 82.76,
      "usable": 186.21,
      "loss": 38.79,
      "originalRte": 80.61,
      "rtmEv": 76.21,
      "delivered": 141.91,
      "rteLoss": 44.3,
      "reduction": 49.11
    },
    {
      "year": 14,
      "soh": 81.76,
      "usable": 183.96,
      "loss": 41.04,
      "originalRte": 80.5,
      "rtmEv": 76.11,
      "delivered": 140.0,
      "rteLoss": 43.96,
      "reduction": 51.02
    },
    {
      "year": 15,
      "soh": 80.77,
      "usable": 181.73,
      "loss": 43.27,
      "originalRte": 80.39,
      "rtmEv": 76.0,
      "delivered": 138.12,
      "rteLoss": 43.61,
      "reduction": 52.91
    },
    {
      "year": 16,
      "soh": 79.72,
      "usable": 179.37,
      "loss": 45.63,
      "originalRte": 80.27,
      "rtmEv": 75.89,
      "delivered": 136.12,
      "rteLoss": 43.25,
      "reduction": 54.9
    },
    {
      "year": 17,
      "soh": 78.81,
      "usable": 177.32,
      "loss": 47.68,
      "originalRte": 80.14,
      "rtmEv": 75.77,
      "delivered": 134.35,
      "rteLoss": 42.97,
      "reduction": 56.68
    },
    {
      "year": 18,
      "soh": 77.88,
      "usable": 175.23,
      "loss": 49.77,
      "originalRte": 80.01,
      "rtmEv": 75.64,
      "delivered": 132.55,
      "rteLoss": 42.68,
      "reduction": 58.48
    },
    {
      "year": 19,
      "soh": 76.96,
      "usable": 173.16,
      "loss": 51.84,
      "originalRte": 79.88,
      "rtmEv": 75.52,
      "delivered": 130.77,
      "rteLoss": 42.39,
      "reduction": 60.26
    },
    {
      "year": 20,
      "soh": 76.04,
      "usable": 171.09,
      "loss": 53.91,
      "originalRte": 79.76,
      "rtmEv": 75.41,
      "delivered": 129.01,
      "rteLoss": 42.08,
      "reduction": 62.01
    }
  ],
  "rteScale": [
    {
      "year": 0,
      "soh": 100,
      "rte": 84.9,
      "factor": 84.9,
      "qa": "SOL"
    },
    {
      "year": 1,
      "soh": 97.56,
      "rte": 84.663,
      "factor": 82.597,
      "qa": "OK"
    },
    {
      "year": 2,
      "soh": 95.8,
      "rte": 84.498,
      "factor": 80.949,
      "qa": "OK"
    },
    {
      "year": 3,
      "soh": 94.4,
      "rte": 84.343,
      "factor": 79.62,
      "qa": "OK"
    },
    {
      "year": 4,
      "soh": 91.02,
      "rte": 84.168,
      "factor": 76.61,
      "qa": "OK"
    },
    {
      "year": 5,
      "soh": 91.72,
      "rte": 84.024,
      "factor": 77.067,
      "qa": "Check: SOH increased"
    },
    {
      "year": 6,
      "soh": 90.48,
      "rte": 83.931,
      "factor": 75.941,
      "qa": "OK"
    },
    {
      "year": 7,
      "soh": 89.21,
      "rte": 83.807,
      "factor": 74.764,
      "qa": "OK"
    },
    {
      "year": 8,
      "soh": 88.12,
      "rte": 83.673,
      "factor": 73.733,
      "qa": "OK"
    },
    {
      "year": 9,
      "soh": 87.0,
      "rte": 83.56,
      "factor": 72.697,
      "qa": "OK"
    },
    {
      "year": 10,
      "soh": 85.91,
      "rte": 83.467,
      "factor": 71.706,
      "qa": "OK"
    },
    {
      "year": 11,
      "soh": 84.84,
      "rte": 83.323,
      "factor": 70.691,
      "qa": "OK"
    },
    {
      "year": 12,
      "soh": 83.79,
      "rte": 83.199,
      "factor": 69.712,
      "qa": "OK"
    },
    {
      "year": 13,
      "soh": 82.76,
      "rte": 83.086,
      "factor": 68.762,
      "qa": "OK"
    },
    {
      "year": 14,
      "soh": 81.76,
      "rte": 82.973,
      "factor": 67.839,
      "qa": "OK"
    },
    {
      "year": 15,
      "soh": 80.77,
      "rte": 82.859,
      "factor": 66.925,
      "qa": "OK"
    },
    {
      "year": 16,
      "soh": 79.72,
      "rte": 82.735,
      "factor": 65.956,
      "qa": "OK"
    },
    {
      "year": 17,
      "soh": 78.81,
      "rte": 82.602,
      "factor": 65.099,
      "qa": "OK"
    },
    {
      "year": 18,
      "soh": 77.88,
      "rte": 82.468,
      "factor": 64.226,
      "qa": "OK"
    },
    {
      "year": 19,
      "soh": 76.96,
      "rte": 82.334,
      "factor": 63.364,
      "qa": "OK"
    },
    {
      "year": 20,
      "soh": 76.04,
      "rte": 82.21,
      "factor": 62.512,
      "qa": "OK"
    }
  ],
  "lossChain": [
    [
      "Storage loss from FAT to SAT",
      "95.43%",
      "Traceability / commissioning storage effect"
    ],
    [
      "DC cable efficiency",
      "99.99%",
      "Included in ESS boundary"
    ],
    [
      "DC/AC PCS bus efficiency",
      "98.50%",
      "Conversion stage"
    ],
    [
      "LV AC cable efficiency",
      "99.85%",
      "LV collection"
    ],
    [
      "MV transformer efficiency",
      "99.20%",
      "Step-up to MV"
    ],
    [
      "MV AC cable efficiency",
      "98.50%",
      "Included in uploaded RTEMV profile"
    ],
    [
      "HV transformer and HV cable",
      "Excluded",
      "POI is 33 kV MV side"
    ]
  ],
  "st5015": [
    {
      "case": "A",
      "name": "SOL 225 MWh / 56.25 MW baseline",
      "blocks": 45,
      "energy": 225.675,
      "power": 56.25,
      "dod": 100,
      "sol": 191.6,
      "y20": 141.07,
      "note": "Meets SOL DC energy and 4-hour power only; not EOL POI target."
    },
    {
      "case": "B",
      "name": "SOL 225 MWh / 60 MW alternative",
      "blocks": 48,
      "energy": 240.72,
      "power": 60.0,
      "dod": 100,
      "sol": 204.37,
      "y20": 150.48,
      "note": "Matches 60 MW dashboard; still not EOL POI target."
    },
    {
      "case": "C",
      "name": "EOL 225 MWh at MV POI, 100% DoD",
      "blocks": 72,
      "energy": 361.08,
      "power": 90.0,
      "dod": 100,
      "sol": 306.56,
      "y20": 225.72,
      "note": "Energy-driven bulk oversizing; power can be limited by EMS."
    },
    {
      "case": "D",
      "name": "EOL 225 MWh at MV POI, 90% DoD sensitivity",
      "blocks": 80,
      "energy": 401.2,
      "power": 100.0,
      "dod": 90,
      "sol": 306.56,
      "y20": 225.72,
      "note": "Adds 10% DoD/SOC margin while preserving EOL POI delivery."
    }
  ],
  "pt3Checks": [
    [
      "Energy requirement blocks",
      "CEILING(225 MWh / 6.904 MWh per block)",
      "33 blocks"
    ],
    [
      "Power with 33 blocks",
      "33 \u00d7 1.726 MW",
      "56.96 MW"
    ],
    [
      "Installed energy with 33 blocks",
      "33 \u00d7 6.904 MWh",
      "227.832 MWh"
    ],
    [
      "60 MW power case",
      "CEILING(60 MW / 1.726 MW)",
      "35 blocks"
    ],
    [
      "Installed energy with 35 blocks",
      "35 \u00d7 6.904 MWh",
      "241.640 MWh"
    ],
    [
      "EOL POI target, 100% DoD",
      "CEILING(360.03 MWh / 6.904 MWh)",
      "53 blocks"
    ],
    [
      "EOL POI target, 90% DoD",
      "CEILING(400.04 MWh / 6.904 MWh)",
      "58 blocks"
    ]
  ],
  "pt3": [
    {
      "case": "Analytical 225 MWh BOL",
      "blocks": "\u2014",
      "energy": 225.0,
      "dod": 1.0,
      "power": 56.25,
      "sol": 191.02,
      "y20usable": 171.04,
      "y20": 140.61
    },
    {
      "case": "33 blocks: SOL energy match",
      "blocks": 33,
      "energy": 227.83,
      "dod": 1.0,
      "power": 56.96,
      "sol": 193.42,
      "y20usable": 173.2,
      "y20": 142.38
    },
    {
      "case": "35 blocks: 60 MW match",
      "blocks": 35,
      "energy": 241.64,
      "dod": 1.0,
      "power": 60.41,
      "sol": 205.15,
      "y20usable": 183.69,
      "y20": 151.01
    },
    {
      "case": "53 blocks: EOL POI target",
      "blocks": 53,
      "energy": 365.91,
      "dod": 1.0,
      "power": 91.48,
      "sol": 310.65,
      "y20usable": 278.17,
      "y20": 228.67
    },
    {
      "case": "58 blocks: EOL POI + 90% DoD",
      "blocks": 58,
      "energy": 400.43,
      "dod": 0.9,
      "power": 100.11,
      "sol": 305.96,
      "y20usable": 273.97,
      "y20": 225.22
    }
  ],
  "comparison": [
    [
      "225 MWh BOL / 56.25 MW",
      "45 blocks",
      "33 blocks",
      "12 fewer blocks"
    ],
    [
      "60 MW SOL",
      "48 blocks",
      "35 blocks",
      "13 fewer blocks"
    ],
    [
      "225 MWh EOL at MV POI, 100% DoD",
      "72 blocks",
      "53 blocks",
      "19 fewer blocks"
    ],
    [
      "225 MWh EOL at MV POI, 90% DoD",
      "80 blocks",
      "58 blocks",
      "22 fewer blocks"
    ]
  ],
  "qa": [
    [
      "SOH Year 4/5 anomaly",
      "Year 4 = 91.02%, Year 5 = 91.72% increases",
      "Keep uploaded values and flag for OEM/workbook confirmation"
    ],
    [
      "POI boundary",
      "33 kV MV side",
      "HV transformer and HV cable excluded from sizing RTEMV"
    ],
    [
      "MV cable",
      "Included in uploaded RTEMV profile",
      "Recalculate RTE if contractual POI excludes MV cable"
    ],
    [
      "EOL target",
      "225 MWh delivered at 33 kV MV POI in Year 20",
      "Requires oversizing, not only 225 MWh BOL"
    ],
    [
      "EMS power limiting",
      "Oversized cases install >56.25 MW",
      "Power can be limited to BOD PCS target if required"
    ],
    [
      "50 Hz / regional package",
      "Project is 50 Hz and high ambient/pollution",
      "Confirm local variant, corrosion class, IP/FSS, transformer ratings"
    ]
  ],
  "monthly": [
    {
      "month": "Jan",
      "charge": 1220,
      "discharge": 1250,
      "efc": 5.4
    },
    {
      "month": "Feb",
      "charge": 1600,
      "discharge": 1585,
      "efc": 7.1
    },
    {
      "month": "Mar",
      "charge": 1540,
      "discharge": 1505,
      "efc": 6.7
    },
    {
      "month": "Apr",
      "charge": 610,
      "discharge": 600,
      "efc": 2.7
    },
    {
      "month": "May",
      "charge": 660,
      "discharge": 640,
      "efc": 2.9
    },
    {
      "month": "Jun",
      "charge": 390,
      "discharge": 380,
      "efc": 1.7
    },
    {
      "month": "Jul",
      "charge": 42,
      "discharge": 40,
      "efc": 0.2
    },
    {
      "month": "Aug",
      "charge": 55,
      "discharge": 52,
      "efc": 0.2
    },
    {
      "month": "Sep",
      "charge": 350,
      "discharge": 320,
      "efc": 1.4
    },
    {
      "month": "Oct",
      "charge": 360,
      "discharge": 350,
      "efc": 1.6
    },
    {
      "month": "Nov",
      "charge": 1300,
      "discharge": 1350,
      "efc": 6.0
    },
    {
      "month": "Dec",
      "charge": 1367,
      "discharge": 1362,
      "efc": 6.1
    }
  ],
  "socDuration": [
    {
      "fraction": 0,
      "soc": 223
    },
    {
      "fraction": 0.1,
      "soc": 223
    },
    {
      "fraction": 0.2,
      "soc": 223
    },
    {
      "fraction": 0.3,
      "soc": 223
    },
    {
      "fraction": 0.4,
      "soc": 223
    },
    {
      "fraction": 0.5,
      "soc": 223
    },
    {
      "fraction": 0.6,
      "soc": 223
    },
    {
      "fraction": 0.7,
      "soc": 223
    },
    {
      "fraction": 0.8,
      "soc": 223
    },
    {
      "fraction": 0.9,
      "soc": 223
    },
    {
      "fraction": 0.95,
      "soc": 220
    },
    {
      "fraction": 0.97,
      "soc": 180
    },
    {
      "fraction": 0.985,
      "soc": 110
    },
    {
      "fraction": 0.993,
      "soc": 60
    },
    {
      "fraction": 1,
      "soc": 19
    }
  ],
  "cRateChart": [
    {
      "item": "Design",
      "value": 0.25
    },
    {
      "item": "Max charge",
      "value": 0.249
    },
    {
      "item": "Max discharge",
      "value": 0.182
    },
    {
      "item": "Avg active charge",
      "value": 0.12
    },
    {
      "item": "Avg active discharge",
      "value": 0.11
    }
  ],
  "operating": [
    {
      "name": "Stable",
      "value": 8035
    },
    {
      "name": "Charging",
      "value": 347
    },
    {
      "name": "Discharging",
      "value": 378
    }
  ]
};
