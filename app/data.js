/* Pakistan in Numbers — the figures behind the site.
   Every figure carries its source and year in the site's Sources page.
   Values are rounded for display; the full precision and the exact
   publication live with the source named on each page. */

window.PAK = {
  country: "Pakistan",
  updated: "November 2026",
  currency: "Pakistani rupee (PKR)",

  /* Population by census, Pakistan Bureau of Statistics (PBS). */
  popTrend: [
    { year: 1951, pop: 33.7 }, { year: 1961, pop: 42.9 },
    { year: 1972, pop: 65.3 }, { year: 1981, pop: 84.3 },
    { year: 1998, pop: 132.4 }, { year: 2017, pop: 207.7 },
    { year: 2023, pop: 241.5 }
  ],

  /* 7th Population and Housing Census, 2023 (PBS). Areas in sq km. */
  provinces: [
    { id: "punjab", name: "Punjab", pop: 127.7, share: 52.9, area: 205344, capital: "Lahore", urban: 40.9, note: "Home to over half the country; the breadbasket — wheat, cotton and rice — and the industrial heartland around Lahore and Faisalabad." },
    { id: "sindh", name: "Sindh", pop: 55.7, share: 23.1, area: 140914, capital: "Karachi", urban: 54.2, note: "The most urbanised province: Karachi, the port city and financial centre, holds more than a third of Sindh's people." },
    { id: "kp", name: "Khyber Pakhtunkhwa", pop: 40.9, share: 16.9, area: 101741, capital: "Peshawar", urban: 15.2, note: "Mountain valleys and the Peshawar plain; the least urbanised province, with the youngest age profile of the four." },
    { id: "balochistan", name: "Balochistan", pop: 14.9, share: 6.2, area: 347190, capital: "Quetta", urban: 27.5, note: "The largest province by land and the smallest by people — vast, arid and mineral-rich, with fewer than 45 people per square kilometre." },
    { id: "ict", name: "Islamabad Capital Territory", pop: 2.4, share: 1.0, area: 906, capital: "Islamabad", urban: 100.0, note: "The federal capital: planned in the 1960s, the most literate and most urban territory in the country." }
  ],

  /* Largest cities, 2023 Census (PBS), urban population in millions. */
  cities: [
    { name: "Karachi", pop: 20.4, province: "Sindh" },
    { name: "Lahore", pop: 14.0, province: "Punjab" },
    { name: "Faisalabad", pop: 3.7, province: "Punjab" },
    { name: "Rawalpindi", pop: 3.4, province: "Punjab" },
    { name: "Gujranwala", pop: 2.5, province: "Punjab" },
    { name: "Multan", pop: 2.2, province: "Punjab" },
    { name: "Hyderabad", pop: 1.9, province: "Sindh" },
    { name: "Peshawar", pop: 1.9, province: "Khyber Pakhtunkhwa" }
  ],

  /* Age structure, UN World Population Prospects 2024 (medium variant). */
  ageGroups: [
    { band: "0–14 years", share: 36.8 },
    { band: "15–24 years", share: 19.4 },
    { band: "25–54 years", share: 33.9 },
    { band: "55–64 years", share: 5.7 },
    { band: "65+ years", share: 4.2 }
  ],

  /* Economy: fiscal years run July–June. Nominal GDP in current US$ billions (World Bank). */
  gdpNominal: [
    { year: 2019, v: 321 }, { year: 2020, v: 300 }, { year: 2021, v: 349 },
    { year: 2022, v: 375 }, { year: 2023, v: 338 }, { year: 2024, v: 373 }
  ],
  gdpPerCapita: [
    { year: 2019, v: 1566 }, { year: 2020, v: 1457 }, { year: 2021, v: 1658 },
    { year: 2022, v: 1758 }, { year: 2023, v: 1562 }, { year: 2024, v: 1545 }
  ],
  /* Real GDP growth, % per year (PBS, national accounts). */
  gdpGrowth: [
    { year: 2019, v: 3.1 }, { year: 2020, v: -0.9 }, { year: 2021, v: 5.8 },
    { year: 2022, v: 6.2 }, { year: 2023, v: -0.2 }, { year: 2024, v: 2.5 }
  ],
  /* Consumer price inflation, annual average % (PBS). */
  inflation: [
    { year: 2019, v: 6.8 }, { year: 2020, v: 10.7 }, { year: 2021, v: 8.9 },
    { year: 2022, v: 12.2 }, { year: 2023, v: 29.2 }, { year: 2024, v: 23.4 }
  ],
  /* Share of GDP by sector, FY2024 (PBS). */
  sectors: [
    { name: "Agriculture", share: 24.0, detail: "Crops, livestock, forestry and fishing" },
    { name: "Industry", share: 18.5, detail: "Manufacturing, mining, construction, utilities" },
    { name: "Services", share: 57.5, detail: "Trade, transport, finance, government, other services" }
  ],
  /* Trade in goods, US$ billions (State Bank of Pakistan). */
  trade: [
    { year: "FY2019", exports: 24.8, imports: 55.3, remittances: 21.8 },
    { year: "FY2020", exports: 22.5, imports: 44.6, remittances: 23.1 },
    { year: "FY2021", exports: 25.6, imports: 56.4, remittances: 29.4 },
    { year: "FY2022", exports: 32.5, imports: 72.3, remittances: 31.3 },
    { year: "FY2023", exports: 27.9, imports: 55.3, remittances: 27.3 },
    { year: "FY2024", exports: 30.7, imports: 54.8, remittances: 30.3 }
  ],
  /* Top export goods, FY2024 (SBP), US$ billions. */
  exports: [
    { good: "Textiles and garments", value: 16.7 },
    { good: "Rice", value: 3.9 },
    { good: "Leather goods", value: 0.9 },
    { good: "Sports goods", value: 0.4 },
    { good: "Surgical instruments", value: 0.4 }
  ],

  /* People: health, education, digital (sources on the People page). */
  health: [
    { label: "Life expectancy at birth", value: "66.1 years", source: "World Bank, 2023" },
    { label: "Infant mortality", value: "55 per 1,000 live births", source: "UN IGME, 2023" },
    { label: "Under-5 mortality", value: "67 per 1,000 live births", source: "UN IGME, 2023" },
    { label: "Maternal mortality", value: "154 per 100,000 live births", source: "UN MMEIG, 2023" },
    { label: "Physicians", value: "1.1 per 1,000 people", source: "WHO, 2019" },
    { label: "Health spending", value: "3.0% of GDP", source: "World Bank, 2021" }
  ],
  education: [
    { label: "Adult literacy (age 10+)", value: "60.7%", source: "PSLM, 2023–24" },
    { label: "Literacy — men", value: "68.0%", source: "PSLM, 2023–24" },
    { label: "Literacy — women", value: "52.8%", source: "PSLM, 2023–24" },
    { label: "Children out of school", value: "22.8 million", source: "UNICEF, 2023" },
    { label: "Mean years of schooling", value: "4.5 years", source: "UNDP, 2023/24" },
    { label: "Human Development Index", value: "0.544 (rank 164 of 193)", source: "UNDP, 2023/24" }
  ],
  digital: [
    { label: "Internet users", value: "111 million (45.7% of people)", source: "DataReportal, Jan 2024" },
    { label: "Mobile connections", value: "193 million", source: "DataReportal, Jan 2024" },
    { label: "Social media users", value: "71.7 million", source: "DataReportal, Jan 2024" },
    { label: "Access to electricity", value: "≈94% of people", source: "World Bank, 2022" }
  ],
  environment: [
    { label: "CO₂ emissions per person", value: "0.9 tonnes", source: "Global Carbon Budget, 2022" },
    { label: "Forest cover", value: "4.7% of land area", source: "FAO, 2020" },
    { label: "Population density", value: "287 people per km²", source: "PBS Census, 2023" },
    { label: "Median age", value: "22.7 years", source: "UN WPP, 2024" }
  ]
};
