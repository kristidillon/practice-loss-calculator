(function (global) {
  var STORAGE_KEY = "plc-lang";
  var listeners = [];
  var current = "en";

  var STRINGS = {
    en: {
      langNav: "Language",
      langEn: "English",
      langEs: "Spanish",
      docTitle: "Dental Practice Production/Revenue Loss Calculator",
      wordmark: "Practice Loss Calculator",
      gateH1: "How many chair hours is your lab costing you?",
      gateLead: "Most practices never measure it. Get your number in about a minute.",
      zipLabel: "Enter your practice ZIP code",
      zipPlaceholder: "e.g. 10001",
      continue: "Continue",
      micro: "No sign-up. Uses your state’s average wages.",
      zipNeed5: "Enter a 5-digit ZIP code.",
      zipInvalid: "That ZIP code isn't in our state wage table. Check the number and try again.",
      skip: "Skip to the estimate",
      change: "Change",
      wagesForPlaceHtml: "<b>{name}</b> wages",
      placeUS: "the U.S.",
      placeMilitary: "U.S. military mail",
      staffNote: "staff cost per hour. Wages only, before benefits.",
      staffNoteReceptionist: "staff cost per hour. Receptionist uses the U.S. mean. Wages only, before benefits.",
      estimatedAnnualLoss: "Your estimated annual loss",
      perMonth: "per month",
      hoursLost: "hours lost",
      stickyLoss: "Estimated loss per year",
      whereItGoes: "Where it goes",
      now: "Now",
      withFewerRemakes: "With fewer remakes",
      fewerAdjustmentsRemakes: "Fewer adjustments and remakes",
      copyResults: "Copy results",
      printResults: "Print / save as PDF",
      copied: "Copied.",
      copyUnavailable: "Copy is unavailable in this browser.",
      chairTime: "Chair time",
      staff: "Staff",
      labTempsCarry: "Lab, temps, and carrying cost",
      estimate: "Estimate",
      perYearSuffix: " / yr",
      perMonthSuffix: " / mo",
      liveTotal: "Estimated loss per year {money}. {hours} hours lost.",
      pace: "That's about {hours} {hourWord} a month, or {days} {dayWord}.",
      chairHour: "chair hour",
      chairHours: "chair hours",
      fullDay: "full day",
      fullDays: "full days",
      recover: "Production you could recover: {money}/yr",
      recoverMore: "This comparison shows {money}/yr more production lost.",
      recoverMatch: "This comparison matches current production.",
      yourPractice: "Your practice",
      yourLab: "Your lab",
      operatories: "How many operatories are in use?",
      fewerOperatories: "Fewer operatories",
      moreOperatories: "More operatories",
      providers: "How many providers see patients?",
      fewerProviders: "Fewer providers",
      moreProviders: "More providers",
      staffSize: "How many other staff are on the team?",
      fewerStaff: "Fewer staff",
      moreStaff: "More staff",
      staffHint: "Staff are not providers. Assumption — enter your own.",
      fixedCases: "How many crowns, bridges & implant crowns do you send a month?",
      fewerFixed: "Fewer fixed cases",
      moreFixed: "More fixed cases",
      removableCases: "How many partials & dentures?",
      fewerRemovable: "Fewer removable cases",
      moreRemovable: "More removable cases",
      turnaroundDays: "How many days until cases are back in your hands?",
      fewerTurnaround: "Fewer turnaround days",
      moreTurnaround: "More turnaround days",
      adjustMin: "Minutes spent adjusting each case at seat",
      fewerAdjust: "Fewer adjustment minutes",
      moreAdjust: "More adjustment minutes",
      remakesLastMonth: "Remakes last month",
      fewerRemakes: "Fewer remakes",
      moreRemakes: "More remakes",
      remakesHint: "Remakes start at 3.8% of these cases, rounded. Partials start at 30 minutes. Assumption — enter your own.",
      assumeChip: "Assumption — enter your own",
      factsAria: "Survey findings",
      tileHygienists: "of hygienists switched jobs last year",
      tileDentists: "of dentists lost time to no-shows and late cancels",
      tileStaff: "couldn’t fill open staff roles",
      stand: "Your lab and workflow shouldn’t contribute to these causes.",
      fineTune: "Fine-tune",
      scenarioRemakes: "Remakes per month in the comparison",
      scenarioRemakesSub: "The “With fewer remakes” bar uses this count. Starts at 1.",
      scenarioAdjust: "Adjustment time in the comparison (min)",
      scenarioAdjustSub: "Starts at 5 minutes.",
      unitMin: "min",
      scenarioTurnaround: "Turnaround in the comparison (days)",
      scenarioTurnaroundSub: "Starts at 7 days. Changes the bar when extra visits, temps, or a carrying rate are set.",
      unitDays: "days",
      units: "Crown and bridge units per month",
      unitsSub: "Starts from operatories and providers. Edit to override.",
      unitMo: "/ mo",
      unitsPerChair: "Units per provider or operatory",
      unitsPerChairSub: "Used when the monthly units field has not been edited",
      remakePct: "Cases that come back as remakes",
      remakePctSub: "Starts at 3.8%, the single-unit crown remake rate in that study.",
      remakeRateAria: "Remake rate percent",
      useStudyRemake: "Use 3.8% from the practice-network study",
      adjustMinFine: "Fixed cases: adjustment minutes",
      adjustMinFineSub: "Crowns, bridges, and implant crowns. Same field as the lab step.",
      fixedAdjustAria: "Fixed adjustment minutes",
      removableAdjustMin: "Removable cases: adjustment minutes",
      removableAdjustMinSub: "Partials and dentures. No public average is loaded. Starts at 30.",
      removableRemakeHours: "Removable cases: chair hours per remake",
      removableRemakeHoursSub: "Starts at 2.5. Fixed remakes use the chair-hours field below. Remakes you enter are split between the two in proportion to the cases you send.",
      unitHr: "hr",
      yourArea: "Your area",
      yourAreaZip: "Your area · {zip}",
      areaTitleUS: "U.S. averages, ready to edit.",
      areaTitleState: "{name} wages, ready to edit.",
      areaLede: "Wages follow the state for your ZIP. Production and overhead are national, because the ADA survey is not published by state. Anything without a public figure is marked assumption.",
      production: "Production",
      adaNational: "ADA HPI, 2025 · national",
      productionPerHour: "Gross billings per practice hour",
      productionPerHourAria: "Production per hour in dollars",
      useAdaMean: "Use ADA average $621.15",
      useAdaMedian: "Use ADA median $529.15",
      useFiveHundred: "Use the $500 starting value",
      hoursPerDay: "Hours per day",
      productionPerDay: "Production per day",
      productionPerDayHint: "Hourly figure times hours per day. An estimate.",
      officeHoursYear: "Office hours per year",
      officeHoursYearHint: "ADA: 1,726 hours in the office for owner general practitioners, 2025. Used to spread the annual estimate across office days.",
      prodNoteStart: "Starts at $500, the one-case calculator’s starting value, until a ZIP is entered. ADA Table 9, solo general practitioners, 2025: average gross billings per practice hour {mean} (median {median}, 246 responses). National only.",
      prodNoteMean: "ADA Table 9 average for solo general practitioners, 2025. Practice billings per practice hour, not a dentist-only wage. The same national figure is used in every state.",
      prodNoteMedian: "ADA Table 9 median for solo general practitioners, 2025. National only.",
      wagesHeading: "Wages",
      hygWage: "Dental hygienist, mean hourly wage",
      daWage: "Dental assistant, mean hourly wage",
      receptionistWage: "Receptionist, mean hourly wage",
      staffHrs: "Staff hours a week chasing cases",
      staffHrsAria: "Staff hours per week chasing cases",
      staffHrsHint: "Used in the one-case comparison below, not in the annual loss above.",
      staffWage: "Hourly cost of that chasing time",
      staffWageAria: "Chasing wage in dollars",
      staffWageHint: "Starts at $28, the one-case calculator’s starting value. Not a BLS wage.",
      usMeanDot: "U.S. mean.",
      stateMeanDot: "{name} mean.",
      wageMetaDa: "{place} SOC 31-9091, official May 2024 cross-industry mean hourly wage. Benefits are not included.",
      wageMetaHyg: "{place} SOC 29-1292, official May 2024 cross-industry mean hourly wage. Benefits are not included.",
      recMetaNa: "n/a for {name} in the May 2024 Offices of Dentists research estimates. The U.S. mean {wage} is used.",
      recMetaNational: "SOC 43-4171. Official national mean for Offices of Dentists, NAICS 621200. Benefits are not included.",
      recMetaState: "SOC 43-4171. May 2024 research estimate for Offices of Dentists, NAICS 621200. Benefits are not included.",
      teamLinePublished: "Team/hr, one of each: {wage}. Wages only.",
      teamLineNa: "Team/hr is n/a because the receptionist wage was not published. The estimate uses {wage} (state hygienist + state assistant + U.S. receptionist).",
      chairTimeHeading: "Chair time",
      prepMin: "Prep appointment (minutes)",
      seatMin: "Seat appointment (minutes)",
      remakeHours: "Chair hours a remake costs",
      remakeHoursHintLinked: "Prep plus seat is {hours} hours. Assumption — enter your own. No public U.S. average is loaded.",
      remakeHoursHintDirect: "Set directly to {hours} hours. Prep plus seat would be {sum} hours.",
      usePrepSeat: "Use prep + seat",
      assistantPerChairHour: "Assistant hours per chair hour",
      assistantHint: "Assumption — enter your own. Starts at 1.",
      hygPerChairHour: "Hygienist hours per chair hour",
      receptionistPerChairHour: "Receptionist hours per chair hour",
      staffRatioHint: "These three start at 1, so staff cost begins at Team/hr: one hygienist, one assistant, and one receptionist for each chair hour counted. Assumption — enter your own.",
      hygHoursPerRemake: "Hygienist hours per remake",
      hygHoursPerSeat: "Hygienist hours per seat",
      hygExtraHint: "Both start at 0. They add hours on top of hygienist hours per chair hour. Assumption — enter your own.",
      overheadHeading: "Overhead, remakes, turnaround",
      overheadPct: "Overhead, percent of gross billings",
      overheadMeta: "Derived from ADA Tables 5 and 13: ${expenses} expenses (excluding shareholder salaries) / ${billings} gross billings = {percent}%. Not an ADA-published overhead rate, and not by state. At the ADA hourly average this is about {perHour} per practice hour.",
      overheadPerHour: "Overhead per practice hour",
      overheadPerHourHint: "Production per hour times the percent above. Editing this recalculates the percent.",
      labFee: "Lab fee per remake",
      labFeeHint: "No public U.S. lab-fee average is loaded. Starts at $0.",
      turnaroundDaysFine: "Lab turnaround (days)",
      turnaroundDaysFineHint: "Starts at 14 days. Not a measured U.S. average.",
      tempCost: "Temp cost per case",
      extraVisits: "Extra visits per case",
      extraVisitAfterDays: "Count those visits after (days)",
      extraVisitAfterHint: "Visits count only when turnaround is longer than this. Assumption — enter your own.",
      extraVisitMin: "Minutes per extra visit",
      hygHoursPerExtraVisit: "Hygienist hours per extra visit",
      carryRatePct: "Carrying rate on delayed billings (% per year)",
      carryRateHint: "Starts at 0, so delayed collections are shown as billings in the queue and are not added to the loss until you set a rate.",
      useCrowns18: "Use 18 crowns a month, the self-reported study average",
      comparisonEyebrow: "Same math as the one-case page",
      comparisonH2: "Chair and staff time, against a lower target.",
      comparisonLede: "This is the original calculator. It prices the gap between your remake rate, adjustment time, and chasing hours and the lower targets below. It does not include overhead, lab fees, or turnaround.",
      deltaLbl: "Chair + staff time, per year, at your targets",
      deltaHint: "From remakes you’d avoid, minutes back at the seat, and staff hours no longer spent chasing a case — at your own numbers.",
      deltaHoursLbl: "chair hours in the gap, per year",
      deltaRemakesLbl: "remakes in the gap, per year",
      deltaStaffHoursLbl: "chasing hours in the gap, per year",
      deltaStaffCostLbl: "chasing cost in the gap, per year",
      deltaMonth: "Every month, that gap is about {money}.",
      targetRemakePct: "Comparison remake rate (%)",
      targetAdjustMin: "Comparison adjustment (min)",
      targetStaffHrs: "Comparison chasing hours / week",
      remakeHoursEcho: "Chair hours per remake",
      remakeHoursEchoHint: "Edited under Your area.",
      comparisonFoot: "These targets start where the one-case calculator starts. They are editable assumptions, not a predicted result. This comparison does not price turnover.",
      deltaFormula: "{yearly} units a year × ({remakePct}% − {targetRemakePct}% remakes) = {remakesAvoided} remakes × {remakeHours} chair hours, plus {adjustMin} − {targetAdjustMin} minutes per unit at {prod}/hour, plus {staffHrs} − {targetStaffHrs} chasing hours a week at {staffWage}/hour.",
      overlapNote: "Overhead is {overhead} of the lost production and is not added to the total. Queue of billings while cases are out: {queue}. That queue is not in the total{carry}.",
      overlapCarry: " except through the carrying rate ({cost} a year).",
      overlapNoCarry: ".",
      buildFormula: "{units} units a year. Adjustments {adjustHours} hours. Remakes {remakes} × {remakeHours} hours. Production {prod}/hour. Overhead {overhead}%. Extra visits counted: {visits}.",
      queueLine: "Billings in the queue: {queue}. Not added to the loss. Extra visits counted: {visits}.",
      outDiffMatch: "These two estimates match at the current inputs.",
      outDiffLess: "About {money} less per year in this scenario.",
      outDiffMore: "About {money} more per year in this scenario.",
      usAverage: "U.S. average",
      sourceBls2024: "Source: BLS OEWS, 2024",
      sourceMcCracken: "Source: McCracken et al., 2018",
      sourceAdaHpi: "Source: ADA HPI, 2025",
      sourceAdaTables: "Source: ADA Tables 5 and 13, 2025",
      sourcesEyebrow: "Sources and assumptions",
      sourcesH2: "Where the numbers come from.",
      sourcesWagesH3: "Wages — BLS OEWS, May 2024",
      sourcesWagesHtml: "Dental hygienists (SOC 29-1292) and dental assistants (SOC 31-9091) are official published mean hourly wages, cross-industry, for all 50 states and the District of Columbia. Receptionists (SOC 43-4171) are mean hourly wages for Offices of Dentists (NAICS 621200). State receptionist figures are May 2024 OEWS research estimates: BLS publishes them for research, they do not get every quality check of the standard release, and model error may be higher. The national receptionist figure is the official national industry mean, $21.39. Team/hr is one of each role. Wages only; benefits and payroll taxes are not included. Minnesota, Montana, and Vermont have no published dental-office receptionist wage, so Team/hr is n/a there and the estimate uses the U.S. receptionist mean, labeled as such. <a href=\"https://www.bls.gov/oes/tables.htm\">BLS OEWS tables</a>. <a href=\"https://www.bls.gov/oes/oes_research_2024.htm\">May 2024 research estimates</a>.",
      sourcesProdH3: "Production and hours — ADA Health Policy Institute, 2025",
      sourcesProdHtml: "2026 Survey of Dental Practice, results for 2025. Table 9: solo general practitioners, average gross billings per practice hour $621.15 (median $529.15, 246 responses). That is practice billings per practice hour, not a dentist-only wage, and it is national only. Table 19: owner general practitioners averaged 1,726 hours in the office in 2025. <a href=\"https://www.ada.org/resources/research/health-policy-institute/dental-practice-research\">ADA dental practice research</a>.",
      sourcesOverheadH3: "Overhead — derived, not an ADA-published percent",
      sourcesOverheadHtml: "Table 13: average practice expenses per owner general practitioner, excluding shareholder salaries, $556,450 (367 responses). Table 5: average gross billings per owner general practitioner, $965,660 (423 responses). 556,450 / 965,660 = 57.62% rounded to the cent. Gross billings are not collections, the two averages are from different respondents, and owner pay is excluded. Per practice hour applies that percent to the production-per-hour field. At the ADA hourly average, that is about $358. That share is shown next to lost production and is not added to the annual total, because gross billings per hour already include overhead.",
      sourcesStudiesH3: "Studies you can apply, not the starting case volume",
      sourcesStudies1Html: "McCracken et al., Journal of Prosthodontics, published online November 22, 2018. 205 dentists evaluated 3,750 single-unit crowns. The remake rate was 3.8%. The conclusions describe that rate as about 4%. <a href=\"https://pubmed.ncbi.nlm.nih.gov/30412320/\">PubMed 30412320</a>. <a href=\"https://doi.org/10.1111/jopr.12995\">doi:10.1111/jopr.12995</a>. The remake field starts at this 3.8%.",
      sourcesStudies2Html: "McCracken et al., Journal of the American Dental Association 2017;148(11):788–796.e4. Dentists in that questionnaire reported a mean of 18 crowns a month. Most (59%) reported a remake rate under 2%, and 17% reported a rate over 4%. That is self-report, separate from the 3.8% try-in study. <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC5793929/\">PMC5793929</a>. Units per month start at 25, the one-case calculator’s starting value.",
      sourcesZipH3: "ZIP codes",
      sourcesZipHtml: "GeoNames postal codes, CC BY 4.0, U.S. file. <a href=\"https://www.geonames.org/\">geonames.org</a>. A ZIP maps to a state, then to that state’s OEWS wages. It is not a ZIP-level wage. Military mail entries in that file have no state, so the page uses U.S. means. Puerto Rico is not in this wage file. Two Hawaii ZIP codes that also appear as military mail, 96860 and 96863, map to Hawaii.",
      sourcesFormulaH3: "Comparison formula",
      sourcesFormulaHtml: "The lower comparison prices the gap in remake rate, adjustment minutes, and chasing hours. It does not include overhead, lab fees, or turnaround. A 5–10% industry-average remake line is not used here; this page did not find a public source for that range.",
      sourcesAssumeH3: "Marked “assumption — enter your own”",
      sourcesAssume1: "Adjustment minutes, prep minutes, seat minutes, and chair hours per remake.",
      sourcesAssume2: "Assistant, hygienist, and receptionist hours per chair hour start at 1, which is Team/hr. Extra hygienist hours per remake and per seat start at 0.",
      sourcesAssume3: "Lab fee per remake and temp cost (both start at $0).",
      sourcesAssume4: "Extra visits (starts at 1), the day threshold (7), and minutes per extra visit (20).",
      sourcesAssume5: "Carrying rate (starts at 0, so the queue of billings is shown and not added).",
      sourcesAssume6: "Hours per day (8). Turnaround days (14). The scenario’s 2%, 5 minutes, and 7 days.",
      sourcesClose: "The annual total is lost production plus staff wages for that unproductive time. Overhead is not added again. Lab fees, temps, and carrying cost are added only when those fields are set. Estimates update as you type. They are not a quote.",
      footerTitle: "Dental Practice Production/Revenue Loss Calculator",
      footerDisclaimer: "Estimates based on the numbers you enter plus BLS May 2024 state wages. Not a guarantee.",
      fn1Html: "<sup>1</sup> DentalPost, 2024 Dental Hygienist Salary Survey, fielded July–October 2023, 1,802 registered dental hygienists. 19.35% changed employers in the previous 12 months. <a href=\"https://www.dental-post.com/hubfs/salarysurvey2024/ss2024-dentalhygienist.pdf\">Survey PDF</a>.",
      fn2Html: "<sup>2</sup> ADA Health Policy Institute, Economic Outlook and Emerging Issues in Dentistry, December 2023. 923 dentists, December 11–17, 2023. Question: which factors prevented the appointment schedule from reaching 100% last week. The reasons were no-shows or cancellations with less than 24 hours’ notice (82%), cancellations with more than 24 hours’ notice (51%), not enough patients making appointments (37%), and trouble filling vacant staff positions (27%). <a href=\"https://www.ada.org/-/media/project/ada-organization/ada/ada-org/files/resources/research/hpi/dec2023_hpi_economic_outlook_dentistry_slides.pdf\">Slides</a>. A 2017 ranking of the top causes of lost production was not used; this poll is the verified source.",
      fn3Html: "<sup>3</sup> The annual total is chair time priced at gross billings per practice hour, plus staff wages for that time. ADA gross billings already include overhead, so the 57.62% share is not added on top. Staff wages are added because the billings figure is production, not the wage paid to assistants and receptionists for those hours.",
      fnWages: "Wages follow the state for the ZIP, from BLS OEWS May 2024. Production per hour and the overhead share are U.S. figures; ADA does not publish them by state. Minnesota, Montana, and Vermont have no published dental-office receptionist wage, so the U.S. mean of $21.39 is used there. Military mail uses the U.S. means. The estimate includes 1 assumed extra visit per case when lab turnaround is longer than 7 days. That visit count is an assumption.",
      fnAverages: "Averages used in the calculator: U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics, May 2024 state estimates and Offices of Dentists industry estimates; ADA Health Policy Institute, Survey of Dental Practice (2025 results); GeoNames postal codes for ZIP-to-state. Figures are estimates. Assumptions are yours to edit.",
      noscript: "This estimate needs JavaScript. The page is still a single file you can open locally once JavaScript is available.",
      resultsTitle: "Dental Practice Production/Revenue Loss Calculator",
      resultsAnnual: "Estimated loss per year: {money}",
      resultsMonth: "Per month: {money}",
      resultsHours: "Hours lost: {hours}",
      resultsNow: "Production lost now: {money}",
      resultsFewer: "With fewer remakes: {money}",
      prodEntered: "Production per hour is the figure you entered.",
      prodStill500: "Production is still the $500 starting value.",
      prodNational: "Production and overhead are U.S. figures. ADA does not publish them by state.",
      regionMilitary: "{place}. No state wage row is used, so the U.S. May 2024 means are filled in. {prod}",
      regionReceptionistNa: "{place} wages, BLS OEWS May 2024. Receptionist is n/a here; the U.S. dental-office mean is used. {prod}",
      regionWages: "{place} wages, BLS OEWS May 2024. {prod}"
    },
    es: {
      langNav: "Idioma",
      langEn: "Inglés",
      langEs: "Español",
      docTitle: "Calculadora de pérdida de producción e ingresos del consultorio dental",
      wordmark: "Calculadora de pérdidas",
      gateH1: "¿Cuántas horas de silla le está costando su laboratorio?",
      gateLead: "La mayoría de los consultorios nunca lo mide. Obtenga su cifra en aproximadamente un minuto.",
      zipLabel: "Ingrese el código postal de su consultorio",
      zipPlaceholder: "ej. 10001",
      continue: "Continuar",
      micro: "Sin registro. Usa los salarios promedio de su estado.",
      zipNeed5: "Ingrese un código postal de 5 dígitos.",
      zipInvalid: "Ese código postal no está en nuestra tabla de salarios por estado. Revise el número e inténtelo de nuevo.",
      skip: "Ir al estimado",
      change: "Cambiar",
      wagesForPlaceHtml: "Salarios de <b>{name}</b>",
      placeUS: "EE. UU.",
      placeMilitary: "correo militar de EE. UU.",
      staffNote: "costo de personal por hora. Solo salarios, sin prestaciones.",
      staffNoteReceptionist: "costo de personal por hora. La recepcionista usa el promedio de EE. UU. Solo salarios, sin prestaciones.",
      estimatedAnnualLoss: "Su pérdida anual estimada",
      perMonth: "al mes",
      hoursLost: "horas perdidas",
      stickyLoss: "Pérdida estimada por año",
      whereItGoes: "Desglose",
      now: "Ahora",
      withFewerRemakes: "Con menos retrabajos",
      fewerAdjustmentsRemakes: "Menos ajustes y retrabajos",
      copyResults: "Copiar resultados",
      printResults: "Imprimir / guardar como PDF",
      copied: "Copiado.",
      copyUnavailable: "No se puede copiar en este navegador.",
      chairTime: "Tiempo de silla",
      staff: "Personal",
      labTempsCarry: "Laboratorio, provisionales y costo financiero",
      estimate: "Estimado",
      perYearSuffix: " / año",
      perMonthSuffix: " / mes",
      liveTotal: "Pérdida estimada por año {money}. {hours} horas perdidas.",
      pace: "Eso equivale a {hours} {hourWord} al mes, o {days} {dayWord}.",
      chairHour: "hora de silla",
      chairHours: "horas de silla",
      fullDay: "día completo",
      fullDays: "días completos",
      recover: "Producción que podría recuperar: {money}/año",
      recoverMore: "Esta comparación muestra {money}/año más de producción perdida.",
      recoverMatch: "Esta comparación coincide con la producción actual.",
      yourPractice: "Su consultorio",
      yourLab: "Su laboratorio",
      operatories: "¿Cuántos operatorios están en uso?",
      fewerOperatories: "Menos operatorios",
      moreOperatories: "Más operatorios",
      providers: "¿Cuántos profesionales atienden a los pacientes?",
      fewerProviders: "Menos profesionales",
      moreProviders: "Más profesionales",
      staffSize: "¿Cuántos otros miembros del personal hay en el equipo?",
      fewerStaff: "Menos personal",
      moreStaff: "Más personal",
      staffHint: "El personal no son los profesionales. Supuesto — ingrese su propio valor.",
      fixedCases: "¿Cuántas coronas, puentes y coronas sobre implante envía al mes?",
      fewerFixed: "Menos casos fijos",
      moreFixed: "Más casos fijos",
      removableCases: "¿Cuántos parciales y dentaduras?",
      fewerRemovable: "Menos casos removibles",
      moreRemovable: "Más casos removibles",
      turnaroundDays: "¿En cuántos días le devuelven los casos?",
      fewerTurnaround: "Menos días de entrega",
      moreTurnaround: "Más días de entrega",
      adjustMin: "Minutos que dedica a ajustar cada caso en la colocación",
      fewerAdjust: "Menos minutos de ajuste",
      moreAdjust: "Más minutos de ajuste",
      remakesLastMonth: "Retrabajos del mes pasado",
      fewerRemakes: "Menos retrabajos",
      moreRemakes: "Más retrabajos",
      remakesHint: "Los retrabajos empiezan en 3.8% de estos casos, redondeado. Los parciales empiezan en 30 minutos. Supuesto — ingrese su propio valor.",
      assumeChip: "Supuesto — ingrese su propio valor",
      factsAria: "Hallazgos de encuestas",
      tileHygienists: "de las higienistas cambiaron de trabajo el año pasado",
      tileDentists: "de los dentistas perdieron tiempo por inasistencias y cancelaciones de último momento",
      tileStaff: "no pudieron cubrir puestos de personal vacantes",
      stand: "Su laboratorio y su flujo de trabajo no deberían sumarse a estas causas.",
      fineTune: "Ajuste fino",
      scenarioRemakes: "Retrabajos al mes en la comparación",
      scenarioRemakesSub: "La barra “Con menos retrabajos” usa esta cantidad. Empieza en 1.",
      scenarioAdjust: "Tiempo de ajuste en la comparación (min)",
      scenarioAdjustSub: "Empieza en 5 minutos.",
      unitMin: "min",
      scenarioTurnaround: "Tiempo de entrega en la comparación (días)",
      scenarioTurnaroundSub: "Empieza en 7 días. Cambia la barra cuando hay visitas extra, provisionales o una tasa de costo financiero.",
      unitDays: "días",
      units: "Unidades de corona y puente al mes",
      unitsSub: "Se calcula a partir de los operatorios y los profesionales. Edítelo para reemplazar el valor.",
      unitMo: "/ mes",
      unitsPerChair: "Unidades por profesional u operatorio",
      unitsPerChairSub: "Se usa cuando no se ha editado el campo de unidades mensuales",
      remakePct: "Casos que regresan como retrabajos",
      remakePctSub: "Empieza en 3.8%, la tasa de retrabajo de coronas unitarias en ese estudio.",
      remakeRateAria: "Porcentaje de retrabajos",
      useStudyRemake: "Usar 3.8% del estudio de la red de prácticas",
      adjustMinFine: "Casos fijos: minutos de ajuste",
      adjustMinFineSub: "Coronas, puentes y coronas sobre implante. El mismo campo que en el paso del laboratorio.",
      fixedAdjustAria: "Minutos de ajuste de casos fijos",
      removableAdjustMin: "Casos removibles: minutos de ajuste",
      removableAdjustMinSub: "Parciales y dentaduras. No se carga un promedio publicado. Empieza en 30.",
      removableRemakeHours: "Casos removibles: horas de silla por retrabajo",
      removableRemakeHoursSub: "Empieza en 2.5. Los retrabajos fijos usan el campo de horas de silla más abajo. Los retrabajos que usted ingresa se reparten entre ambos tipos en proporción a los casos que envía.",
      unitHr: "h",
      yourArea: "Su zona",
      yourAreaZip: "Su zona · {zip}",
      areaTitleUS: "Promedios de EE. UU., listos para editar.",
      areaTitleState: "Salarios de {name}, listos para editar.",
      areaLede: "Los salarios siguen el estado de su código postal. La producción y los gastos generales son nacionales, porque la encuesta de la ADA no se publica por estado. Todo lo que no tiene una cifra publicada está marcado como supuesto.",
      production: "Producción",
      adaNational: "ADA HPI, 2025 · nacional",
      productionPerHour: "Facturación bruta por hora de consultorio",
      productionPerHourAria: "Producción por hora en dólares",
      useAdaMean: "Usar el promedio de la ADA $621.15",
      useAdaMedian: "Usar la mediana de la ADA $529.15",
      useFiveHundred: "Usar el valor inicial de $500",
      hoursPerDay: "Horas por día",
      productionPerDay: "Producción por día",
      productionPerDayHint: "La cifra por hora multiplicada por las horas por día. Un estimado.",
      officeHoursYear: "Horas de consultorio por año",
      officeHoursYearHint: "ADA: 1,726 horas en el consultorio para odontólogos generales propietarios, 2025. Se usa para repartir el estimado anual entre los días de consultorio.",
      prodNoteStart: "Empieza en $500, el valor inicial de la calculadora de un caso, hasta que se ingresa un código postal. Tabla 9 de la ADA, odontólogos generales en práctica individual, 2025: facturación bruta promedio por hora de consultorio {mean} (mediana {median}, 246 respuestas). Solo nacional.",
      prodNoteMean: "Promedio de la Tabla 9 de la ADA para odontólogos generales en práctica individual, 2025. Facturación del consultorio por hora de consultorio, no un salario solo del dentista. La misma cifra nacional se usa en todos los estados.",
      prodNoteMedian: "Mediana de la Tabla 9 de la ADA para odontólogos generales en práctica individual, 2025. Solo nacional.",
      wagesHeading: "Salarios",
      hygWage: "Higienista dental, salario promedio por hora",
      daWage: "Asistente dental, salario promedio por hora",
      receptionistWage: "Recepcionista, salario promedio por hora",
      staffHrs: "Horas semanales del personal dando seguimiento a los casos",
      staffHrsAria: "Horas semanales del personal dando seguimiento a los casos",
      staffHrsHint: "Se usa en la comparación de un caso más abajo, no en la pérdida anual de arriba.",
      staffWage: "Costo por hora de ese tiempo de seguimiento",
      staffWageAria: "Salario de seguimiento en dólares",
      staffWageHint: "Empieza en $28, el valor inicial de la calculadora de un caso. No es un salario de BLS.",
      usMeanDot: "Promedio de EE. UU.",
      stateMeanDot: "Promedio de {name}.",
      wageMetaDa: "{place} SOC 31-9091, salario promedio oficial por hora entre industrias, mayo de 2024. No incluye prestaciones.",
      wageMetaHyg: "{place} SOC 29-1292, salario promedio oficial por hora entre industrias, mayo de 2024. No incluye prestaciones.",
      recMetaNa: "n/a para {name} en las estimaciones de investigación de Offices of Dentists de mayo de 2024. Se usa el promedio de EE. UU. de {wage}.",
      recMetaNational: "SOC 43-4171. Promedio nacional oficial para Offices of Dentists, NAICS 621200. No incluye prestaciones.",
      recMetaState: "SOC 43-4171. Estimación de investigación de mayo de 2024 para Offices of Dentists, NAICS 621200. No incluye prestaciones.",
      teamLinePublished: "Equipo/hora, uno de cada puesto: {wage}. Solo salarios.",
      teamLineNa: "Equipo/hora no está disponible porque no se publicó el salario de recepcionista. El estimado usa {wage} (higienista del estado + asistente del estado + recepcionista de EE. UU.).",
      chairTimeHeading: "Tiempo de silla",
      prepMin: "Cita de preparación (minutos)",
      seatMin: "Cita de colocación (minutos)",
      remakeHours: "Horas de silla que cuesta un retrabajo",
      remakeHoursHintLinked: "Preparación más colocación son {hours} horas. Supuesto — ingrese su propio valor. No se carga un promedio publicado de EE. UU.",
      remakeHoursHintDirect: "Fijado directamente en {hours} horas. Preparación más colocación serían {sum} horas.",
      usePrepSeat: "Usar preparación + colocación",
      assistantPerChairHour: "Horas de asistente por hora de silla",
      assistantHint: "Supuesto — ingrese su propio valor. Empieza en 1.",
      hygPerChairHour: "Horas de higienista por hora de silla",
      receptionistPerChairHour: "Horas de recepcionista por hora de silla",
      staffRatioHint: "Estos tres empiezan en 1, de modo que el costo de personal comienza en Equipo/hora: una higienista, un asistente y una recepcionista por cada hora de silla contabilizada. Supuesto — ingrese su propio valor.",
      hygHoursPerRemake: "Horas de higienista por retrabajo",
      hygHoursPerSeat: "Horas de higienista por colocación",
      hygExtraHint: "Ambos empiezan en 0. Se suman a las horas de higienista por hora de silla. Supuesto — ingrese su propio valor.",
      overheadHeading: "Gastos generales, retrabajos y tiempo de entrega",
      overheadPct: "Gastos generales, porcentaje de la facturación bruta",
      overheadMeta: "Derivado de las Tablas 5 y 13 de la ADA: ${expenses} de gastos (sin sueldos de accionistas) / ${billings} de facturación bruta = {percent}%. No es una tasa de gastos generales publicada por la ADA, ni es por estado. Con el promedio por hora de la ADA, esto es unos {perHour} por hora de consultorio.",
      overheadPerHour: "Gastos generales por hora de consultorio",
      overheadPerHourHint: "La producción por hora multiplicada por el porcentaje de arriba. Si lo edita, se recalcula el porcentaje.",
      labFee: "Tarifa de laboratorio por retrabajo",
      labFeeHint: "No se carga un promedio publicado de tarifas de laboratorio de EE. UU. Empieza en $0.",
      turnaroundDaysFine: "Tiempo de entrega del laboratorio (días)",
      turnaroundDaysFineHint: "Empieza en 14 días. No es un promedio medido de EE. UU.",
      tempCost: "Costo de provisional por caso",
      extraVisits: "Visitas extra por caso",
      extraVisitAfterDays: "Contar esas visitas a partir de (días)",
      extraVisitAfterHint: "Las visitas solo cuentan cuando el tiempo de entrega es mayor que este valor. Supuesto — ingrese su propio valor.",
      extraVisitMin: "Minutos por visita extra",
      hygHoursPerExtraVisit: "Horas de higienista por visita extra",
      carryRatePct: "Tasa de costo financiero sobre la facturación diferida (% anual)",
      carryRateHint: "Empieza en 0, de modo que los cobros diferidos se muestran como facturación en cola y no se suman a la pérdida hasta que usted fije una tasa.",
      useCrowns18: "Usar 18 coronas al mes, el promedio autoinformado del estudio",
      comparisonEyebrow: "La misma fórmula que la página de un caso",
      comparisonH2: "Tiempo de silla y de personal, frente a una meta más baja.",
      comparisonLede: "Esta es la calculadora original. Calcula la diferencia entre su tasa de retrabajos, el tiempo de ajuste y las horas de seguimiento, y las metas más bajas de abajo. No incluye gastos generales, tarifas de laboratorio ni tiempo de entrega.",
      deltaLbl: "Tiempo de silla + personal, por año, según sus metas",
      deltaHint: "Por los retrabajos que evitaría, los minutos recuperados en la colocación y las horas de personal que ya no se dedican a dar seguimiento a un caso, con sus propias cifras.",
      deltaHoursLbl: "horas de silla en la diferencia, por año",
      deltaRemakesLbl: "retrabajos en la diferencia, por año",
      deltaStaffHoursLbl: "horas de seguimiento en la diferencia, por año",
      deltaStaffCostLbl: "costo de seguimiento en la diferencia, por año",
      deltaMonth: "Cada mes, esa diferencia es de unos {money}.",
      targetRemakePct: "Tasa de retrabajos de comparación (%)",
      targetAdjustMin: "Ajuste de comparación (min)",
      targetStaffHrs: "Horas de seguimiento de comparación / semana",
      remakeHoursEcho: "Horas de silla por retrabajo",
      remakeHoursEchoHint: "Se edita en Su zona.",
      comparisonFoot: "Estas metas empiezan donde empieza la calculadora de un caso. Son supuestos editables, no un resultado previsto. Esta comparación no calcula la rotación de personal.",
      deltaFormula: "{yearly} unidades al año × ({remakePct}% − {targetRemakePct}% de retrabajos) = {remakesAvoided} retrabajos × {remakeHours} horas de silla, más {adjustMin} − {targetAdjustMin} minutos por unidad a {prod}/hora, más {staffHrs} − {targetStaffHrs} horas de seguimiento a la semana a {staffWage}/hora.",
      overlapNote: "Los gastos generales son {overhead} de la producción perdida y no se suman al total. Cola de facturación mientras los casos están fuera: {queue}. Esa cola no entra en el total{carry}.",
      overlapCarry: ", salvo a través de la tasa de costo financiero ({cost} al año).",
      overlapNoCarry: ".",
      buildFormula: "{units} unidades al año. Ajustes {adjustHours} horas. Retrabajos {remakes} × {remakeHours} horas. Producción {prod}/hora. Gastos generales {overhead}%. Visitas extra contabilizadas: {visits}.",
      queueLine: "Facturación en cola: {queue}. No se suma a la pérdida. Visitas extra contabilizadas: {visits}.",
      outDiffMatch: "Estos dos estimados coinciden con los datos actuales.",
      outDiffLess: "Unos {money} menos al año en este escenario.",
      outDiffMore: "Unos {money} más al año en este escenario.",
      usAverage: "Promedio de EE. UU.",
      sourceBls2024: "Fuente: BLS OEWS, 2024",
      sourceMcCracken: "Fuente: McCracken et al., 2018",
      sourceAdaHpi: "Fuente: ADA HPI, 2025",
      sourceAdaTables: "Fuente: Tablas 5 y 13 de la ADA, 2025",
      sourcesEyebrow: "Fuentes y supuestos",
      sourcesH2: "De dónde salen las cifras.",
      sourcesWagesH3: "Salarios — BLS OEWS, mayo de 2024",
      sourcesWagesHtml: "Las higienistas dentales (SOC 29-1292) y los asistentes dentales (SOC 31-9091) son salarios promedio oficiales por hora, entre industrias, para los 50 estados y el Distrito de Columbia. Las recepcionistas (SOC 43-4171) son salarios promedio por hora para Offices of Dentists (NAICS 621200). Las cifras estatales de recepcionista son estimaciones de investigación OEWS de mayo de 2024: BLS las publica para investigación, no reciben todas las comprobaciones de calidad de la publicación estándar, y el error del modelo puede ser mayor. La cifra nacional de recepcionista es el promedio oficial nacional del sector, $21.39. Equipo/hora es uno de cada puesto. Solo salarios; no se incluyen prestaciones ni impuestos sobre la nómina. Minnesota, Montana y Vermont no tienen un salario publicado de recepcionista en consultorios dentales, así que Equipo/hora no está disponible allí y el estimado usa el promedio de recepcionista de EE. UU., indicado como tal. <a href=\"https://www.bls.gov/oes/tables.htm\">Tablas BLS OEWS</a>. <a href=\"https://www.bls.gov/oes/oes_research_2024.htm\">Estimaciones de investigación de mayo de 2024</a>.",
      sourcesProdH3: "Producción y horas — ADA Health Policy Institute, 2025",
      sourcesProdHtml: "2026 Survey of Dental Practice, resultados de 2025. Tabla 9: odontólogos generales en práctica individual, facturación bruta promedio por hora de consultorio $621.15 (mediana $529.15, 246 respuestas). Esa cifra es la facturación del consultorio por hora de consultorio, no un salario solo del dentista, y es solo nacional. Tabla 19: los odontólogos generales propietarios promediaron 1,726 horas en el consultorio en 2025. <a href=\"https://www.ada.org/resources/research/health-policy-institute/dental-practice-research\">Investigación de práctica dental de la ADA</a>.",
      sourcesOverheadH3: "Gastos generales — cifra derivada, no un porcentaje publicado por la ADA",
      sourcesOverheadHtml: "Tabla 13: gastos promedio del consultorio por odontólogo general propietario, sin sueldos de accionistas, $556,450 (367 respuestas). Tabla 5: facturación bruta promedio por odontólogo general propietario, $965,660 (423 respuestas). 556,450 / 965,660 = 57.62% redondeado al centavo. La facturación bruta no es lo mismo que lo cobrado, los dos promedios provienen de distintos encuestados y se excluye la remuneración del propietario. Por hora de consultorio se aplica ese porcentaje al campo de producción por hora. Con el promedio por hora de la ADA, eso es unos $358. Esa parte se muestra junto a la producción perdida y no se suma al total anual, porque la facturación bruta por hora ya incluye los gastos generales.",
      sourcesStudiesH3: "Estudios que puede aplicar, no el volumen inicial de casos",
      sourcesStudies1Html: "McCracken et al., Journal of Prosthodontics, published online November 22, 2018. 205 dentistas evaluaron 3,750 coronas unitarias. La tasa de retrabajo fue de 3.8%. Las conclusiones describen esa tasa como de aproximadamente 4%. <a href=\"https://pubmed.ncbi.nlm.nih.gov/30412320/\">PubMed 30412320</a>. <a href=\"https://doi.org/10.1111/jopr.12995\">doi:10.1111/jopr.12995</a>. El campo de retrabajos empieza en este 3.8%.",
      sourcesStudies2Html: "McCracken et al., Journal of the American Dental Association 2017;148(11):788–796.e4. En ese cuestionario, los dentistas informaron un promedio de 18 coronas al mes. La mayoría (59%) informó una tasa de retrabajo inferior al 2%, y el 17% informó una tasa superior al 4%. Eso es autoinforme, distinto del estudio de prueba en boca del 3.8%. <a href=\"https://pmc.ncbi.nlm.nih.gov/articles/PMC5793929/\">PMC5793929</a>. Las unidades al mes empiezan en 25, el valor inicial de la calculadora de un caso.",
      sourcesZipH3: "Códigos postales",
      sourcesZipHtml: "Códigos postales de GeoNames, CC BY 4.0, archivo de EE. UU. <a href=\"https://www.geonames.org/\">geonames.org</a>. Un código postal se asocia a un estado y luego a los salarios OEWS de ese estado. No es un salario a nivel de código postal. Las entradas de correo militar en ese archivo no tienen estado, así que la página usa los promedios de EE. UU. Puerto Rico no está en este archivo de salarios. Dos códigos postales de Hawái que también aparecen como correo militar, 96860 y 96863, se asignan a Hawái.",
      sourcesFormulaH3: "Fórmula de comparación",
      sourcesFormulaHtml: "La comparación inferior calcula la diferencia en la tasa de retrabajos, los minutos de ajuste y las horas de seguimiento. No incluye gastos generales, tarifas de laboratorio ni tiempo de entrega. Aquí no se usa una línea de retrabajo promedio del sector del 5–10%; esta página no encontró una fuente pública para ese rango.",
      sourcesAssumeH3: "Marcados como “supuesto — ingrese su propio valor”",
      sourcesAssume1: "Minutos de ajuste, minutos de preparación, minutos de colocación y horas de silla por retrabajo.",
      sourcesAssume2: "Las horas de asistente, higienista y recepcionista por hora de silla empiezan en 1, que es Equipo/hora. Las horas extra de higienista por retrabajo y por colocación empiezan en 0.",
      sourcesAssume3: "Tarifa de laboratorio por retrabajo y costo de provisional (ambos empiezan en $0).",
      sourcesAssume4: "Visitas extra (empieza en 1), el umbral de días (7) y los minutos por visita extra (20).",
      sourcesAssume5: "Tasa de costo financiero (empieza en 0, de modo que se muestra la cola de facturación y no se suma).",
      sourcesAssume6: "Horas por día (8). Días de entrega (14). El 2%, 5 minutos y 7 días del escenario.",
      sourcesClose: "El total anual es la producción perdida más los salarios del personal por ese tiempo improductivo. Los gastos generales no se vuelven a sumar. Las tarifas de laboratorio, los provisionales y el costo financiero se suman solo cuando se completan esos campos. Los estimados se actualizan a medida que escribe. No son una cotización.",
      footerTitle: "Calculadora de pérdida de producción e ingresos del consultorio dental",
      footerDisclaimer: "Estimados basados en las cifras que usted ingresa y en los salarios estatales de BLS de mayo de 2024. No es una garantía.",
      fn1Html: "<sup>1</sup> DentalPost, 2024 Dental Hygienist Salary Survey, realizada entre julio y octubre de 2023, 1,802 higienistas dentales tituladas. El 19.35% cambió de empleador en los 12 meses anteriores. <a href=\"https://www.dental-post.com/hubfs/salarysurvey2024/ss2024-dentalhygienist.pdf\">PDF de la encuesta</a>.",
      fn2Html: "<sup>2</sup> ADA Health Policy Institute, Economic Outlook and Emerging Issues in Dentistry, December 2023. 923 dentistas, 11–17 de diciembre de 2023. Pregunta: qué factores impidieron que la agenda de citas llegara al 100% la semana pasada. Las razones fueron inasistencias o cancelaciones con menos de 24 horas de aviso (82%), cancelaciones con más de 24 horas de aviso (51%), no suficientes pacientes haciendo citas (37%) y dificultad para cubrir puestos de personal vacantes (27%). <a href=\"https://www.ada.org/-/media/project/ada-organization/ada/ada-org/files/resources/research/hpi/dec2023_hpi_economic_outlook_dentistry_slides.pdf\">Diapositivas</a>. No se usó una clasificación de 2017 de las principales causas de pérdida de producción; esta encuesta es la fuente verificada.",
      fn3Html: "<sup>3</sup> El total anual es el tiempo de silla valorado a la facturación bruta por hora de consultorio, más los salarios del personal por ese tiempo. La facturación bruta de la ADA ya incluye los gastos generales, así que la parte del 57.62% no se suma encima. Los salarios del personal se agregan porque la cifra de facturación es producción, no el salario pagado a asistentes y recepcionistas por esas horas.",
      fnWages: "Los salarios siguen el estado del código postal, según BLS OEWS de mayo de 2024. La producción por hora y la parte de gastos generales son cifras de EE. UU.; la ADA no las publica por estado. Minnesota, Montana y Vermont no tienen un salario publicado de recepcionista en consultorios dentales, así que allí se usa el promedio de EE. UU. de $21.39. El correo militar usa los promedios de EE. UU. El estimado incluye 1 visita extra supuesta por caso cuando el tiempo de entrega del laboratorio es mayor de 7 días. Esa cantidad de visitas es un supuesto.",
      fnAverages: "Promedios usados en la calculadora: U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics, estimaciones estatales de mayo de 2024 y estimaciones del sector Offices of Dentists; ADA Health Policy Institute, Survey of Dental Practice (resultados de 2025); códigos postales de GeoNames para asignar el código postal al estado. Las cifras son estimados. Los supuestos los puede editar usted.",
      noscript: "Este estimado necesita JavaScript. La página sigue siendo un solo archivo que puede abrir en su computadora una vez que JavaScript esté disponible.",
      resultsTitle: "Calculadora de pérdida de producción e ingresos del consultorio dental",
      resultsAnnual: "Pérdida estimada por año: {money}",
      resultsMonth: "Al mes: {money}",
      resultsHours: "Horas perdidas: {hours}",
      resultsNow: "Producción perdida ahora: {money}",
      resultsFewer: "Con menos retrabajos: {money}",
      prodEntered: "La producción por hora es la cifra que usted ingresó.",
      prodStill500: "La producción sigue siendo el valor inicial de $500.",
      prodNational: "La producción y los gastos generales son cifras de EE. UU. La ADA no las publica por estado.",
      regionMilitary: "{place}. No se usa una fila salarial estatal, así que se cargan los promedios de EE. UU. de mayo de 2024. {prod}",
      regionReceptionistNa: "Salarios de {place}, BLS OEWS mayo de 2024. La recepcionista no está disponible aquí; se usa el promedio de consultorios dentales de EE. UU. {prod}",
      regionWages: "Salarios de {place}, BLS OEWS mayo de 2024. {prod}"
    }
  };

  function detect() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = (params.get("lang") || "").toLowerCase();
    if (fromUrl === "en" || fromUrl === "es") return fromUrl;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (err) {}
    var nav = (navigator.language || navigator.userLanguage || "").toLowerCase();
    if (nav.indexOf("es") === 0) return "es";
    return "en";
  }

  function interpolate(text, vars) {
    if (!vars) return text;
    Object.keys(vars).forEach(function (key) {
      text = text.split("{" + key + "}").join(vars[key] == null ? "" : String(vars[key]));
    });
    return text;
  }

  function t(key, vars) {
    var dict = STRINGS[current] || STRINGS.en;
    var text = dict[key];
    if (text == null) text = STRINGS.en[key];
    if (text == null) return key;
    return interpolate(text, vars);
  }

  function withLang(href) {
    href = String(href || "");
    var hash = "";
    var hashAt = href.indexOf("#");
    if (hashAt >= 0) {
      hash = href.slice(hashAt);
      href = href.slice(0, hashAt);
    }
    href = href.replace(/([?&])lang=(en|es)(&|$)/, function (_, sep, _lang, end) {
      return end === "&" ? sep : "";
    });
    href = href.replace(/\?$/, "").replace(/&$/, "");
    var join = href.indexOf("?") >= 0 ? "&" : "?";
    return href + join + "lang=" + current + hash;
  }

  function applyLinks() {
    document.querySelectorAll("a[href]").forEach(function (anchor) {
      var href = anchor.getAttribute("href");
      if (!href || !/^(index|calculator)\.html/.test(href)) return;
      anchor.setAttribute("href", withLang(href));
    });
  }

  function applyStatic() {
    document.documentElement.lang = current === "es" ? "es" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });
    var titleKey = document.documentElement.getAttribute("data-i18n-doc-title");
    if (titleKey) document.title = t(titleKey);
    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === current ? "true" : "false");
    });
    applyLinks();
  }

  function syncUrl() {
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.get("lang") === current) return;
      url.searchParams.set("lang", current);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (err) {}
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "es") return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (err) {}
    syncUrl();
    applyStatic();
    listeners.forEach(function (fn) { fn(lang); });
  }

  function ready() {
    applyStatic();
  }

  current = detect();
  try { localStorage.setItem(STORAGE_KEY, current); } catch (err) {}
  document.documentElement.lang = current === "es" ? "es" : "en";
  syncUrl();

  document.addEventListener("click", function (event) {
    var btn = event.target.closest && event.target.closest(".lang-toggle [data-lang]");
    if (!btn) return;
    event.preventDefault();
    setLang(btn.getAttribute("data-lang"));
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();

  global.I18N = {
    t: t,
    getLang: function () { return current; },
    setLang: setLang,
    onChange: function (fn) { listeners.push(fn); },
    apply: applyStatic,
    withLang: withLang
  };
})(window);
