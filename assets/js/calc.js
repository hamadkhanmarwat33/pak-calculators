/* Pak Calculators — pure calculation functions (also unit-tested with Node). */
(function (global) {
  "use strict";
  /* FY 2026-27 salaried slabs, Finance Act 2026 (First Schedule, Part I, Division I,
     Income Tax Ordinance 2001). Checked 24 Dec 2026. No 9% surcharge (abolished). */
  var TAX_SLABS = [
    { upTo: 600000, base: 0, rate: 0, floor: 0 },
    { upTo: 1200000, base: 0, rate: 0.01, floor: 600000 },
    { upTo: 2200000, base: 6000, rate: 0.11, floor: 1200000 },
    { upTo: 3200000, base: 116000, rate: 0.20, floor: 2200000 },
    { upTo: 4100000, base: 316000, rate: 0.25, floor: 3200000 },
    { upTo: 5600000, base: 541000, rate: 0.29, floor: 4100000 },
    { upTo: 7000000, base: 976000, rate: 0.32, floor: 5600000 },
    { upTo: Infinity, base: 1424000, rate: 0.35, floor: 7000000 }
  ];
  function incomeTax(annualTaxable) {
    if (!(annualTaxable > 0)) return 0;
    for (var i = 0; i < TAX_SLABS.length; i++) {
      var s = TAX_SLABS[i];
      if (annualTaxable <= s.upTo) return s.base + s.rate * (annualTaxable - s.floor);
    }
    return 0;
  }
  function electricityBill(units, ratePerUnit, fixedCharges, taxPercent) {
    var energy = units * ratePerUnit;
    var subtotal = energy + (fixedCharges || 0);
    var tax = subtotal * ((taxPercent || 0) / 100);
    return { energy: energy, fixed: fixedCharges || 0, subtotal: subtotal, tax: tax, total: subtotal + tax };
  }
  function percentage(obtained, total) { return total > 0 ? (obtained / total) * 100 : 0; }
  function gradeBand(pct) {
    if (pct >= 90) return "A+"; if (pct >= 80) return "A"; if (pct >= 70) return "B";
    if (pct >= 60) return "C"; if (pct >= 50) return "D"; if (pct >= 40) return "E"; return "F";
  }
  function cgpa(courses) { /* [{creditHours, gradePoint}] */
    var pts = 0, hrs = 0;
    courses.forEach(function (c) { pts += c.creditHours * c.gradePoint; hrs += c.creditHours; });
    return hrs > 0 ? pts / hrs : 0;
  }
  function cgpaToPercentage(c) { return c * 25; } /* common convention on 4.0 scale; varies */
  function zakat(netAssets) { return netAssets > 0 ? netAssets * 0.025 : 0; }
  var NISAB = { goldTola: 7.5, goldGrams: 87.48, silverTola: 52.5, silverGrams: 612.36 };
  function ageCalc(dob, today) {
    var y = today.getFullYear() - dob.getFullYear();
    var m = today.getMonth() - dob.getMonth();
    var d = today.getDate() - dob.getDate();
    var borrowMonth = today.getMonth(), borrowYear = today.getFullYear();
    while (d < 0) { m--; var prev = new Date(borrowYear, borrowMonth, 0); d += prev.getDate(); borrowMonth--; if (borrowMonth < 0) { borrowMonth = 11; borrowYear--; } }
    if (m < 0) { y--; m += 12; }
    var next = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
    if (next <= today) next = new Date(today.getFullYear() + 1, dob.getMonth(), dob.getDate());
    var daysToNext = Math.round((next - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
    var totalDays = Math.floor((new Date(today.getFullYear(),today.getMonth(),today.getDate()) - new Date(dob.getFullYear(),dob.getMonth(),dob.getDate())) / 86400000);
    return { years: y, months: m, days: d, nextBirthday: next, daysToNextBirthday: daysToNext, totalDays: totalDays };
  }
  function emi(principal, annualRatePercent, months) {
    if (months <= 0) return { monthly: 0, totalInterest: 0, totalPayment: 0 };
    var r = annualRatePercent / 1200;
    var monthly = r === 0 ? principal / months
      : principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
    return { monthly: monthly, totalPayment: monthly * months, totalInterest: monthly * months - principal };
  }
  /* Pakistan units: 1 tola = 11.664 g; 1 marla = 272.25 sq ft; 1 kanal = 20 marla; 1 acre = 8 kanal */
  var UNITS = {
    weight: { tola: 11.664, gram: 1, kilogram: 1000, maund: 37324.8 },
    land: { marla: 272.25, kanal: 5445, acre: 43560, sqft: 1, sqyard: 9 }
  };
  function convert(value, from, to, group) { return value * UNITS[group][from] / UNITS[group][to]; }
  function fmtPKR(n) {
    return "Rs " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  var api = { TAX_SLABS: TAX_SLABS, incomeTax: incomeTax, electricityBill: electricityBill,
    percentage: percentage, gradeBand: gradeBand, cgpa: cgpa, cgpaToPercentage: cgpaToPercentage,
    zakat: zakat, NISAB: NISAB, ageCalc: ageCalc, emi: emi, UNITS: UNITS, convert: convert, fmtPKR: fmtPKR };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.PakCalc = api;
})(typeof window !== "undefined" ? window : globalThis);
