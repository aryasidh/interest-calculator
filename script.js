// function isValidDate(d, m, y) {
//   let date = new Date(y, m, d);
//   return date.getDate() === d &&
//          date.getMonth() === m &&
//          date.getFullYear() === y;
// }

// function calculate() {

//   let amount = parseFloat(document.getElementById("amount").value);
//   let rate = parseFloat(document.getElementById("rate").value);

//   let sd = parseInt(document.getElementById("sd").value);
//   let sm = parseInt(document.getElementById("sm").value);
//   let sy = parseInt(document.getElementById("sy").value);

//   let ed = parseInt(document.getElementById("ed").value);
//   let em = parseInt(document.getElementById("em").value);
//   let ey = parseInt(document.getElementById("ey").value);

//   // ✅ proper empty check
//   if (
//     isNaN(amount) || isNaN(rate) ||
//     isNaN(sd) || isNaN(sm) || isNaN(sy) ||
//     isNaN(ed) || isNaN(em) || isNaN(ey)
//   ) {
//     alert("Please fill all fields correctly");
//     return;
//   }

//   // ✅ negative/zero check
//   if (amount <= 0 || rate <= 0) {
//     alert("Amount and rate must be greater than 0");
//     return;
//   }

//   // ✅ range validation
//   if (sd > 31 || ed > 31 || sm > 12 || em > 12 || sy < 1000 || ey < 1000) {
//     alert("Invalid date input");
//     return;
//   }

//   // ✅ convert month (0–11)
//   sm -= 1;
//   em -= 1;

//   // ✅ real date validation
//   if (!isValidDate(sd, sm, sy)) {
//     alert("Invalid Start Date");
//     return;
//   }

//   if (!isValidDate(ed, em, ey)) {
//     alert("Invalid End Date");
//     return;
//   }

//   let startDate = new Date(sy, sm, sd);
//   let endDate = new Date(ey, em, ed);

//   // ✅ logical validation
//   if (endDate <= startDate) {
//     alert("End date must be after start date");
//     return;
//   }

//   // ✅ months calculation
//   let months = (ey - sy) * 12 + (em - sm);

//   if (ed < sd) {
//     months--;
//   }

//   // extra safety
//   if (months < 0) {
//     alert("Invalid date range");
//     return;
//   }

//   // ✅ interest calculation (monthly simple interest)
//   let interest = (amount * rate * months) / 100;
//   let total = amount + interest;

//   let years = Math.floor(months / 12);
//   let remainingMonths = months % 12;

//   // ✅ output
//   document.getElementById("months").innerText = "Total Months: " + months;
//   document.getElementById("duration").innerText =
//     "Duration: " + years + " Years " + remainingMonths + " Months";
//   document.getElementById("interest").innerText =
//     "Interest: ₹" + interest.toFixed(2);
//   document.getElementById("total").innerText =
//     "Total Amount: ₹" + total.toFixed(2);

//   document.getElementById("result").style.display = "block";
// }



function calculate() {

  let amount = parseFloat(document.getElementById("amount").value);
  let rate = parseFloat(document.getElementById("rate").value);

  let startValue = document.getElementById("startDate").value;
  let endValue = document.getElementById("endDate").value;

  // ✅ empty check
  if (
    isNaN(amount) || isNaN(rate) ||
    !startValue || !endValue
  ) {
    alert("Please fill all fields correctly");
    return;
  }

  // ✅ negative check
  if (amount <= 0 || rate <= 0) {
    alert("Amount and rate must be greater than 0");
    return;
  }

  let startDate = new Date(startValue);
  let endDate = new Date(endValue);

  // ✅ logical validation
  if (endDate <= startDate) {
    alert("End date must be after start date");
    return;
  }

  // ✅ months calculation
  let yearsDiff = endDate.getFullYear() - startDate.getFullYear();
  let monthsDiff = endDate.getMonth() - startDate.getMonth();

  let months = yearsDiff * 12 + monthsDiff;

  if (endDate.getDate() < startDate.getDate()) {
    months--;
  }

  if (months < 0) {
    alert("Invalid date range");
    return;
  }

  // ✅ interest calculation
  let interest = (amount * rate * months) / 100;
  let total = amount + interest;

  let years = Math.floor(months / 12);
  let remainingMonths = months % 12;

  // ✅ output
  document.getElementById("months").innerText = "Total Months: " + months;
  document.getElementById("duration").innerText =
    "Duration: " + years + " Years " + remainingMonths + " Months";
  document.getElementById("interest").innerText =
    "Interest: ₹" + interest.toFixed(2);
  document.getElementById("total").innerText =
    "Total Amount: ₹" + total.toFixed(2);

  document.getElementById("result").style.display = "block";
}