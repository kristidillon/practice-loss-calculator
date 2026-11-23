(function () {
  var DATA = window.PRACTICE_DATA;
  var ZIPS = window.ZIP_DATA;
  var Model = window.LossModel;
  if (!DATA || !ZIPS || !Model) return;

  var $ = function (id) { return document.getElementById(id); };
  var t = function (key, vars) { return window.I18N ? I18N.t(key, vars) : key; };
  var withLang = function (href) { return window.I18N ? I18N.withLang(href) : href; };
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = Object.assign({ remakeLinked: true, touched: {} }, DATA.defaults);
  var region = { code: "US", zip: "", via: "default" };
  var shownAnnual = 0;

  function num(value) {
    var n = parseFloat(value);
    return Number.isFinite(n) ? n : 0;
  }
  function money(value) {
    var v = Math.round(num(value));
    var sign = v < 0 ? "-" : "";
    return sign + "$" + Math.abs(v).toLocaleString("en-US");
  }
  function fmt(value, digits) {
    return num(value).toLocaleString("en-US", { maximumFractionDigits: digits == null ? 0 : digits });
  }
  function wageText(value) {
    return "$" + num(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function paintRange(el) {
    var min = num(el.min), max = num(el.max), v = num(el.value);
    var span = max - min || 1;
    el.style.setProperty("--pct", ((v - min) / span * 100) + "%");
  }

  function sync(name, source) {
    var value = state[name];
    document.querySelectorAll('[data-field="' + name + '"]').forEach(function (el) {
      if (el === source && el.type !== "range") return;
      if (el.type === "range") {
        var min = num(el.min), max = num(el.max);
        var clamped = Math.min(max, Math.max(min, num(value)));
        el.value = String(clamped);
        paintRange(el);
        return;
      }
      var next = String(value);
      if (el.value !== next) el.value = next;
    });
  }

  function syncAll() {
    Object.keys(DATA.defaults).forEach(function (name) { sync(name); });
  }

  function wageRecord() {
    var wages = DATA.wages;
    var national = wages.national;
    if (region.code === "US" || region.code === "MIL" || !wages.states[region.code]) {
      return {
        hygienist: national.hygienist,
        assistant: national.assistant,
        receptionist: national.receptionist,
        receptionistFromNational: region.code !== "US",
        teamHour: national.teamHour,
        teamPublished: true,
        national: true,
        name: region.code === "MIL" ? t("placeMilitary") : t("placeUS")
      };
    }
    var st = wages.states[region.code];
    var fromNational = st.receptionist == null;
    var receptionist = fromNational ? national.receptionist : st.receptionist;
    return {
      hygienist: st.hygienist,
      assistant: st.assistant,
      receptionist: receptionist,
      receptionistFromNational: fromNational,
      teamHour: st.teamHour,
      teamPublished: st.teamHour != null,
      teamUsed: Math.round((st.hygienist + st.assistant + receptionist) * 100) / 100,
      national: false,
      name: st.name
    };
  }

  function applyWages() {
    var rec = wageRecord();
    state.daWage = rec.assistant;
    state.hygWage = rec.hygienist;
    state.receptionistWage = rec.receptionist;
    sync("daWage");
    sync("hygWage");
    sync("receptionistWage");
  }

  function setProduction(value, mark) {
    state.productionPerHour = value;
    if (mark) state.touched.productionPerHour = true;
    sync("productionPerHour");
  }

  function applyRegion(code, zip) {
    region.code = code || "US";
    region.zip = zip || "";
    applyWages();
    if (!state.touched.productionPerHour) setProduction(DATA.production.perHourMeanRounded, false);
    var select = $("statePick");
    if (select && DATA.wages.states[region.code]) select.value = region.code;
    else if (select && region.code === "US") select.value = "US";
    paint();
  }

  function lookupZip(raw) {
    var digits = String(raw || "").replace(/\D/g, "").slice(0, 5);
    if (digits.length !== 5) return { error: t("zipNeed5") };
    var code = ZIPS.exact[digits];
    var via = "ZIP";
    if (!code && ZIPS.prefixUnanimous[digits.slice(0, 3)]) {
      code = ZIPS.prefixUnanimous[digits.slice(0, 3)];
      via = "ZIP prefix";
    }
    if (!code || code === "MIL" || !DATA.wages.states[code]) return { unmatched: true, zip: digits, error: t("zipInvalid") };
    return { zip: digits, code: code, via: via };
  }

  function regionSentence() {
    var rec = wageRecord();
    var place = rec.name;
    if (region.zip) place = place + " · " + region.zip;
    var prod = state.touched.productionPerHour
      ? t("prodEntered")
      : (state.productionPerHour === DATA.production.oneCaseStart
        ? t("prodStill500")
        : t("prodNational"));
    if (region.code === "MIL" || (rec.national && region.code !== "US")) {
      return t("regionMilitary", { place: place, prod: prod });
    }
    if (rec.receptionistFromNational && !rec.national) {
      return t("regionReceptionistNa", { place: place, prod: prod });
    }
    return t("regionWages", { place: place, prod: prod });
  }

  function derivedUnits() {
    return Math.max(0, num(state.fixedCases)) + Math.max(0, num(state.removableCases));
  }
  function estimateNow() { return Model.scaledEstimate(state); }
  function estimateScenario() { return Model.scaledEstimate(Model.scenarioInput(state)); }

  function bar(loss) {
    var parts = [
      [loss.lostProduction, "#0A7C86"],
      [loss.staffCost, "#1D1D1F"],
      [loss.overheadBurn, "#6E6E73"],
      [loss.labCost, "#C7C7CC"],
      [loss.turnaroundCost, "#3A3A3F"]
    ];
    var total = parts.reduce(function (sum, part) { return sum + part[0]; }, 0);
    var weights = parts.map(function (part) {
      var pct = total > 0 ? part[0] / total * 100 : 0;
      return part[0] > 0 && pct < 0.9 ? 0.9 : pct;
    });
    var scale = weights.reduce(function (sum, pct) { return sum + pct; }, 0) || 1;
    var row = document.createElement("div");
    var label = document.createElement("div");
    label.className = "bar-label";
    var name = document.createElement("span");
    name.textContent = t("estimate");
    var amount = document.createElement("span");
    amount.textContent = money(loss.total);
    label.appendChild(name);
    label.appendChild(amount);
    var track = document.createElement("div");
    track.className = "stackbar";
    parts.forEach(function (part) {
      var slice = document.createElement("i");
      slice.style.width = (weights[parts.indexOf(part)] / scale * 100) + "%";
      slice.style.background = part[1];
      track.appendChild(slice);
    });
    row.appendChild(label);
    row.appendChild(track);
    return row;
  }

  function addRow(parent, color, title, detail, annual, monthly) {
    var row = document.createElement("div");
    row.className = "break-row";
    var name = document.createElement("div");
    name.className = "name";
    name.textContent = title;
    if (detail) {
      var small = document.createElement("small");
      small.textContent = detail;
      name.appendChild(small);
    }
    var nums = document.createElement("div");
    nums.className = "nums";
    var year = document.createElement("b");
    year.textContent = monthly == null ? money(annual) : money(annual) + t("perYearSuffix");
    nums.appendChild(year);
    if (monthly != null) {
      var month = document.createElement("span");
      month.textContent = money(monthly) + t("perMonthSuffix");
      nums.appendChild(month);
    }
    if (color) {
      var swatch = document.createElement("i");
      swatch.className = "swatch";
      swatch.style.background = color;
      row.appendChild(swatch);
    }
    row.appendChild(name);
    row.appendChild(nums);
    parent.appendChild(row);
  }

  function paintMoney(value) {
    var text = money(value);
    $("outAnnual").textContent = text;
    $("outMonth").textContent = money(value / 12);
    $("stickyAnnual").textContent = text;
  }
  function animateAnnual(target) {
    var el = $("outAnnual");
    var finish = function (value) {
      paintMoney(value);
      shownAnnual = value;
      $("liveTotal").textContent = t("liveTotal", { money: money(value), hours: $("outCrowns").textContent });
    };
    if (reduced) { finish(target); return; }
    var start = shownAnnual, t0 = performance.now(), dur = 520;
    cancelAnimationFrame(el._raf);
    var tick = function (t) {
      var p = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      paintMoney(start + (target - start) * eased);
      if (p < 1) el._raf = requestAnimationFrame(tick);
      else finish(target);
    };
    el._raf = requestAnimationFrame(tick);
  }

  function paint() {
    if (!state.touched.units && document.activeElement !== $("units")) {
      state.units = derivedUnits();
      sync("units");
    }
    if (!state.touched.remakesPerMonth && document.activeElement !== $("remakesPerMonth")) {
      var caseCount = Math.max(0, num(state.fixedCases)) + Math.max(0, num(state.removableCases));
      state.remakesPerMonth = Math.round(caseCount * Math.max(0, num(state.remakePct)) / 100);
      sync("remakesPerMonth");
    }
    state.unitsTouched = !!state.touched.units;
    var est = estimateNow();
    var estSc = estimateScenario();
    var now = est.loss;
    var scenario = estSc.loss;
    var eq = Model.equivalents(now, state);
    var original = Model.originalComparison(state);
    var rec = wageRecord();

    $("outCrowns").textContent = fmt(est.hours, 1);
    var monthHours = est.hours / 12;
    var fullDays = monthHours / Math.max(1, num(state.hoursPerDay));
    $("outPace").textContent = t("pace", {
      hours: fmt(monthHours, 1),
      hourWord: Math.abs(monthHours - 1) < 0.05 ? t("chairHour") : t("chairHours"),
      days: fmt(fullDays, 1),
      dayWord: Math.abs(fullDays - 1) < 0.05 ? t("fullDay") : t("fullDays")
    });
    var wageLine = $("wagePlaceLine");
    if (wageLine) wageLine.innerHTML = t("wagesForPlaceHtml", { name: escapeHtml(rec.name) });
    $("staffRate").textContent = wageText((num(rec.assistant) + num(rec.receptionist)) / 2);
    $("staffNote").textContent = rec.receptionistFromNational && !rec.national
      ? t("staffNoteReceptionist")
      : t("staffNote");
    animateAnnual(Math.round(est.chairDollars) + Math.round(est.staffDollars) + Math.round(est.otherDollars));

    if (document.activeElement !== $("productionPerDay")) {
      $("productionPerDay").value = String(Math.round(state.productionPerHour * state.hoursPerDay));
    }
    if (document.activeElement !== $("overheadPerHour")) {
      $("overheadPerHour").value = (state.productionPerHour * state.overheadPct / 100).toFixed(2);
    }
    $("remakeHoursEcho").value = String(state.remakeHours);

    var prodNote = t("prodNoteStart", {
      mean: wageText(DATA.production.perHourMeanRounded),
      median: wageText(DATA.production.perHourMedianRounded)
    });
    if (state.productionPerHour === DATA.production.perHourMeanRounded) {
      prodNote = t("prodNoteMean");
    } else if (state.productionPerHour === DATA.production.perHourMedianRounded) {
      prodNote = t("prodNoteMedian");
    }
    $("prodMeta").textContent = prodNote;

    var place = rec.national ? t("usMeanDot") : t("stateMeanDot", { name: rec.name });
    $("daMeta").textContent = t("wageMetaDa", { place: place });
    $("hygMeta").textContent = t("wageMetaHyg", { place: place });
    $("recMeta").textContent = rec.receptionistFromNational && !rec.national
      ? t("recMetaNa", { name: rec.name, wage: wageText(DATA.wages.national.receptionist) })
      : (rec.national ? t("recMetaNational") : t("recMetaState"));
    $("teamLine").textContent = rec.teamPublished
      ? t("teamLinePublished", { wage: wageText(rec.teamHour) })
      : t("teamLineNa", { wage: wageText(rec.teamUsed) });

    $("overheadMeta").textContent = t("overheadMeta", {
      expenses: DATA.overhead.expensesPerDentist.toLocaleString("en-US"),
      billings: DATA.overhead.billingsPerDentist.toLocaleString("en-US"),
      percent: DATA.overhead.percentRounded,
      perHour: money(DATA.overhead.perHourAtMeanBillings)
    });

    var sumHours = (num(state.prepMin) + num(state.seatMin)) / 60;
    $("remakeHoursHint").textContent = state.remakeLinked
      ? t("remakeHoursHintLinked", { hours: fmt(sumHours, 2) })
      : t("remakeHoursHintDirect", { hours: fmt(state.remakeHours, 2), sum: fmt(sumHours, 2) });

    $("areaTitle").textContent = region.code === "US"
      ? t("areaTitleUS")
      : t("areaTitleState", { name: rec.name });
    $("areaEyebrow").textContent = region.zip ? t("yourAreaZip", { zip: region.zip }) : t("yourArea");

    var bars = $("bars");
    bars.textContent = "";
    var nowBar = {
      lostProduction: est.chairDollars,
      staffCost: est.staffDollars,
      overheadBurn: est.overheadDollars,
      labCost: est.loss.labCost,
      turnaroundCost: est.otherDollars - est.loss.labCost,
      total: est.total
    };
    var scBar = {
      lostProduction: estSc.chairDollars,
      staffCost: estSc.staffDollars,
      overheadBurn: estSc.overheadDollars,
      labCost: estSc.loss.labCost,
      turnaroundCost: estSc.otherDollars - estSc.loss.labCost,
      total: estSc.total
    };
    var nowLabel = bar(nowBar);
    nowLabel.querySelector(".bar-label span").textContent = t("now");
    var scLabel = bar(scBar);
    scLabel.querySelector(".bar-label span").textContent = t("fewerAdjustmentsRemakes");
    bars.appendChild(nowLabel);
    bars.appendChild(scLabel);

    var rows = $("rows");
    rows.textContent = "";
    addRow(rows, "", t("chairTime"), "", est.chairDollars, null);
    addRow(rows, "", t("staff"), "", est.staffDollars, null);
    if (est.otherDollars > 0) addRow(rows, "", t("labTempsCarry"), "", est.otherDollars, null);

    $("overlapNote").textContent = t("overlapNote", {
      overhead: money(est.overheadDollars),
      queue: money(now.queueBillings),
      carry: state.carryRatePct > 0 ? t("overlapCarry", { cost: money(now.carryCost) }) : t("overlapNoCarry")
    });

    $("buildFormula").textContent = t("buildFormula", {
      units: fmt(now.unitsYear, 0),
      adjustHours: fmt(now.adjustmentHours, 1),
      remakes: fmt(now.remakesYear, 1),
      remakeHours: fmt(state.remakeHours, 2),
      prod: money(state.productionPerHour),
      overhead: fmt(state.overheadPct, 2),
      visits: fmt(now.visits, 2)
    });

    $("nowTotal").textContent = money(est.total);
    $("scTotal").textContent = money(estSc.total);
    $("nowQueue").textContent = t("queueLine", { queue: money(now.queueBillings), visits: fmt(now.visits, 2) });
    $("scQueue").textContent = t("queueLine", { queue: money(scenario.queueBillings), visits: fmt(scenario.visits, 2) });
    var diff = est.total - estSc.total;
    $("outDiff").textContent = Math.round(diff) === 0
      ? t("outDiffMatch")
      : (diff > 0
        ? t("outDiffLess", { money: money(diff) })
        : t("outDiffMore", { money: money(-diff) }));
    $("nowProd").textContent = money(est.chairDollars);
    $("scProd").textContent = money(estSc.chairDollars);
    var recoverGap = Math.round(est.chairDollars) - Math.round(estSc.chairDollars);
    var recover = $("outRecover");
    if (recover) {
      if (recoverGap > 0) recover.textContent = t("recover", { money: money(recoverGap) });
      else if (recoverGap < 0) recover.textContent = t("recoverMore", { money: money(-recoverGap) });
      else recover.textContent = t("recoverMatch");
    }
    var barScale = Math.max(est.chairDollars, estSc.chairDollars, 1);
    $("barNow").style.width = (est.chairDollars / barScale * 100) + "%";
    $("barSc").style.width = (estSc.chairDollars / barScale * 100) + "%";

    $("deltaDollars").textContent = money(original.dollars);
    $("deltaHours").textContent = fmt(original.chairHours, 0);
    $("deltaRemakes").textContent = fmt(original.remakesAvoided, 0);
    $("deltaStaffHours").textContent = fmt(original.staffHoursYear, 0);
    $("deltaStaffCost").textContent = money(original.staffDollars);
    $("deltaMonth").textContent = t("deltaMonth", { money: money(original.monthly) });
    $("deltaFormula").textContent = t("deltaFormula", {
      yearly: fmt(original.yearly, 0),
      remakePct: fmt(state.remakePct, 1),
      targetRemakePct: fmt(state.targetRemakePct, 1),
      remakesAvoided: fmt(original.remakesAvoided, 0),
      remakeHours: fmt(state.remakeHours, 2),
      adjustMin: fmt(state.adjustMin, 0),
      targetAdjustMin: fmt(state.targetAdjustMin, 0),
      prod: money(state.productionPerHour),
      staffHrs: fmt(state.staffHrs, 2),
      targetStaffHrs: fmt(state.targetStaffHrs, 2),
      staffWage: money(state.staffWage)
    });
  }

  function onField(el) {
    var name = el.dataset.field;
    if (el.value === "" || el.value === "-" || el.value === "." || el.value === "-.") return;
    var n = num(el.value);
    if (!Number.isFinite(parseFloat(el.value))) return;
    if (name === "productionPerDay") {
      if (state.productionPerHour > 0) {
        state.hoursPerDay = n / state.productionPerHour;
        state.touched.hoursPerDay = true;
        sync("hoursPerDay");
      }
      paint();
      return;
    }
    if (name === "overheadPerHour") {
      if (state.productionPerHour > 0) {
        state.overheadPct = Math.round(n / state.productionPerHour * 10000) / 100;
        state.touched.overheadPct = true;
        sync("overheadPct");
      }
      paint();
      return;
    }
    state[name] = n;
    state.touched[name] = true;
    if ((name === "prepMin" || name === "seatMin") && state.remakeLinked) {
      state.remakeHours = Math.round((num(state.prepMin) + num(state.seatMin)) / 60 * 100) / 100;
      sync("remakeHours");
    }
    if (name === "remakeHours") state.remakeLinked = false;
    sync(name, el);
    paint();
  }

  function clamp(el) {
    var name = el.dataset.field;
    if (!name || el.type === "range" || name === "productionPerDay" || name === "overheadPerHour") return;
    if (el.value === "") {
      var fallback = el.min !== "" ? num(el.min) : 0;
      state[name] = fallback;
    } else {
      var n = num(el.value);
      if (el.min !== "" && n < num(el.min)) n = num(el.min);
      if (el.max !== "" && n > num(el.max)) n = num(el.max);
      state[name] = n;
    }
    sync(name);
    paint();
  }

  function fillStates() {
    var select = $("statePick");
    if (!select) return;
    var us = document.createElement("option");
    us.value = "US";
    us.textContent = t("usAverage");
    us.selected = true;
    select.appendChild(us);
    Object.keys(DATA.wages.states).sort(function (a, b) {
      return DATA.wages.states[a].name.localeCompare(DATA.wages.states[b].name);
    }).forEach(function (code) {
      var opt = document.createElement("option");
      opt.value = code;
      opt.textContent = DATA.wages.states[code].name;
      select.appendChild(opt);
    });
  }

  document.body.addEventListener("input", function (event) {
    if (event.target && event.target.dataset && event.target.dataset.field) onField(event.target);
  });
  document.body.addEventListener("focusout", function (event) {
    if (event.target && event.target.dataset && event.target.dataset.field) clamp(event.target);
  });

  $("useStudyRemake").addEventListener("click", function () {
    state.remakePct = DATA.studies.remakePct;
    state.touched.remakePct = true;
    sync("remakePct");
    paint();
  });
  $("useCrowns18").addEventListener("click", function () {
    state.units = DATA.studies.crownsPerMonth;
    state.touched.units = true;
    sync("units");
    paint();
  });
  $("useAdaMean").addEventListener("click", function () { setProduction(DATA.production.perHourMeanRounded, true); paint(); });
  $("useAdaMedian").addEventListener("click", function () { setProduction(DATA.production.perHourMedianRounded, true); paint(); });
  $("useFiveHundred").addEventListener("click", function () { setProduction(DATA.production.oneCaseStart, true); paint(); });
  $("usePrepSeat").addEventListener("click", function () {
    state.remakeLinked = true;
    state.remakeHours = Math.round((num(state.prepMin) + num(state.seatMin)) / 60 * 100) / 100;
    sync("remakeHours");
    paint();
  });

  document.body.addEventListener("click", function (event) {
    var btn = event.target.closest && event.target.closest(".step");
    if (!btn) return;
    var name = btn.getAttribute("data-step");
    var input = $(name);
    if (!input) return;
    var next = num(state[name]) + num(btn.getAttribute("data-dir"));
    if (input.min !== "" && next < num(input.min)) next = num(input.min);
    if (input.max !== "" && next > num(input.max)) next = num(input.max);
    state[name] = next;
    state.touched[name] = true;
    sync(name);
    paint();
  });

  function resultsPlain() {
    var rows = Array.prototype.map.call(document.querySelectorAll("#rows .break-row"), function (row) {
      return row.innerText.replace(/\s+/g, " ").trim();
    }).join("\n");
    return [
      t("resultsTitle"),
      t("resultsAnnual", { money: $("outAnnual").textContent }),
      t("resultsMonth", { money: $("outMonth").textContent }),
      t("resultsHours", { hours: $("outCrowns").textContent }),
      $("outPace").textContent,
      rows,
      t("resultsNow", { money: $("nowProd").textContent }),
      t("resultsFewer", { money: $("scProd").textContent }),
      $("outRecover") ? $("outRecover").textContent : ""
    ].join("\n");
  }
  function markCopied() { $("copyStatus").textContent = t("copied"); }
  $("copyResults").addEventListener("click", function () {
    var text = resultsPlain();
    var fallback = function () {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("aria-hidden", "true");
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); markCopied(); }
      catch (err) { $("copyStatus").textContent = t("copyUnavailable"); }
      area.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(markCopied, fallback);
    else fallback();
  });
  $("printResults").addEventListener("click", function () { window.print(); });

  if ("IntersectionObserver" in window) {
    var stickyWatch = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      var past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      $("stickyTotal").classList.toggle("is-on", past);
    });
    stickyWatch.observe($("result"));
  }

  var params = new URLSearchParams(window.location.search);
  var initialZip = (params.get("zip") || "").replace(/\D/g, "").slice(0, 5);
  var found = initialZip.length === 5 ? lookupZip(initialZip) : { error: "missing" };
  if (found.error) {
    var back = "index.html" + (initialZip ? "?zip=" + initialZip + "&invalid=1" : "");
    window.location.replace(withLang(back));
    return;
  }

  function updateChangeZip() {
    var change = $("changeZip");
    if (change && region.zip) change.setAttribute("href", withLang("index.html?zip=" + region.zip));
  }

  fillStates();
  applyWages();
  syncAll();
  applyRegion(found.code, found.zip);
  updateChangeZip();
  if (window.I18N && I18N.onChange) {
    I18N.onChange(function () {
      var usOpt = $("statePick") && $("statePick").querySelector('option[value="US"]');
      if (usOpt) usOpt.textContent = t("usAverage");
      updateChangeZip();
      paint();
    });
  }
})();
