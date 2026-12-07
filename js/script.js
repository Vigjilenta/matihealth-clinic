// BEGIN Member 1
var isDark = false;

function toggleTheme() {
  isDark = !isDark;
  if (isDark) {
    document.getElementById("themeStyle").href = "css/dark.css";
    document.getElementById("themeIcon").src = "images/sun.svg";
    localStorage.setItem("theme", "dark");
  } else {
    document.getElementById("themeStyle").href = "css/light.css";
    document.getElementById("themeIcon").src = "images/moon.svg";
    localStorage.setItem("theme", "light");
  }
}

function loadTheme() {
  if (localStorage.getItem("theme") == "dark") {
    toggleTheme();
  }
}

var doctors = [
  ["Dr. Arta Krasniqi", "General Dentist", "images/arta.jpg"],
  ["Dr. Driton Berisha", "Pediatric Dentist", "images/driton.jpg"],
  ["Dr. Elira Gashi", "Orthodontist", "images/elira.jpg"],
  ["Dr. Besnik Morina", "Cosmetic Dentist", "images/besnik.jpg"],
];
var current = 0;

function changeDoctor(step) {
  current = current + step;
  if (current >= doctors.length) {
    current = 0;
  }
  if (current < 0) {
    current = doctors.length - 1;
  }
  document.getElementById("doctorImg").src = doctors[current][2];
  document.getElementById("doctorName").innerHTML = doctors[current][0];
  document.getElementById("doctorRole").innerHTML = doctors[current][1];
  document.getElementById("doctorNumber").innerHTML =
    current + 1 + " / " + doctors.length;
}

function toggleMenu() {
  var nav = document.getElementById("mainNav");
  if (nav.className == "main-nav") {
    nav.className = "main-nav open";
  } else {
    nav.className = "main-nav";
  }
}
function toggleFaq(number) {
  var answer = document.getElementById("faq" + number);
  if (answer.style.display == "block") {
    answer.style.display = "none";
  } else {
    answer.style.display = "block";
  }
}
// END Member 1

// BEGIN Member 2
function searchPrices() {
  var text = document
    .getElementById("priceSearch")
    .value.toLowerCase()
    .split(".")
    .join("");
  var rows = document.querySelectorAll(".prices tbody tr");
  var count = 0;
  var headingMatches = false;

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase().split(".").join("");

    if (rows[i].className.indexOf("group") != -1) {
      headingMatches = rowText.indexOf(text) != -1;
    }

    var matchesText = rowText.indexOf(text) != -1 || headingMatches;

    if (matchesText) {
      rows[i].style.display = "";
      if (rows[i].className.indexOf("group") == -1) {
        count = count + 1;
      }
    } else {
      rows[i].style.display = "none";
    }
  }

  if (count == 0) {
    document.getElementById("noResults").style.display = "block";
  } else {
    document.getElementById("noResults").style.display = "none";
  }
}
// END Member 2

// BEGIN Vigjilenta Sertolli.
function showOpenStatus() {
  var day = new Date().getDay();
  var hour = new Date().getHours();
  var isOpen =
    (day >= 1 && day <= 5 && hour >= 9 && hour < 19) ||
    (day == 6 && hour >= 9 && hour < 14);

  if (isOpen) {
    document.getElementById("statusDot").className = "dot open";
    document.getElementById("statusText").innerHTML = "Open now";
  } else {
    document.getElementById("statusDot").className = "dot closed";
    document.getElementById("statusText").innerHTML = "Closed now";
  }
}

function highlightToday() {
  document.getElementById("day" + new Date().getDay()).className = "today";
}

function filterDoctors(type, button) {
  var doctors = document.getElementsByClassName("member");
  for (var i = 0; i < doctors.length; i++) {
    if (type == "all" || doctors[i].className == "member " + type) {
      doctors[i].style.display = "block";
    } else {
      doctors[i].style.display = "none";
    }
  }
  var buttons = document.getElementsByClassName("filter-btn");
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].className = "filter-btn";
  }
  button.className = "filter-btn active";
}
// END Vigjilenta Sertolli.

// BEGIN Member 4
var doctorNames = [
  "Dr. Arta Krasniqi",
  "Dr. Driton Berisha",
  "Dr. Elira Gashi",
  "Dr. Besnik Morina",
];
var doctorServices = [
  ["Check-up", "Cleaning", "Filling", "Gum", "Whitening"],
  ["Check-up", "Cleaning", "Sealants"],
  ["Braces", "Aligners", "Retainer"],
  ["Whitening", "Veneers", "Bonding"],
];
var doctorDays = [
  "Monday to Friday",
  "Monday, Wednesday, Friday and Saturday",
  "Tuesday, Thursday and Saturday",
  "Monday, Tuesday and Thursday",
];
var dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
var stars = [
  "",
  "&#9733;&#9734;&#9734;&#9734;&#9734;",
  "&#9733;&#9733;&#9734;&#9734;&#9734;",
  "&#9733;&#9733;&#9733;&#9734;&#9734;",
  "&#9733;&#9733;&#9733;&#9733;&#9734;",
  "&#9733;&#9733;&#9733;&#9733;&#9733;",
];

function fillSpecialists(preselectDoctor) {
  var service = document.getElementById("service").value;
  var specialist = document.getElementById("specialist");
  if (preselectDoctor === undefined && specialist.value != "") {
    preselectDoctor = specialist.value;
  }
  if (service == "") {
    specialist.innerHTML = '<option value="">Choose a treatment first</option>';
    return;
  }
  var options = '<option value="">Choose a specialist</option>';
  for (var i = 0; i < doctorNames.length; i++) {
    if (doctorServices[i].indexOf(service) != -1) {
      var selected =
        preselectDoctor !== undefined && i == preselectDoctor
          ? " selected"
          : "";
      options +=
        '<option value="' +
        i +
        '"' +
        selected +
        ">" +
        doctorNames[i] +
        "</option>";
    }
  }
  specialist.innerHTML = options;
}

function greyOutTreatments(doctor) {
  var options = document.getElementById("service").options;
  for (var i = 0; i < options.length; i++) {
    var value = options[i].value;
    options[i].disabled =
      doctor != "" &&
      doctorServices[doctor] &&
      value != "" &&
      doctorServices[doctor].indexOf(value) == -1;
  }
}
function loadDoctor() {
  var params = new URLSearchParams(location.search);
  var doctor = params.get("doctor");
  if (doctor !== null && doctorServices[doctor]) {
    document.getElementById("service").value = doctorServices[doctor][0];
    greyOutTreatments(doctor);
    fillSpecialists(doctor);
  }
}

function validateBooking() {
  var doctor = document.getElementById("specialist").value;
  var serviceSelect = document.getElementById("service");
  var treatment = serviceSelect.options[serviceSelect.selectedIndex].text;
  var date = document.getElementById("visitDate").value;
  var time = document.getElementById("visitTime").value;
  var day = new Date(date + "T00:00").getDay();
  var dayOff = false;

  if (new Date(date + "T" + time) < new Date()) {
    alert("This time has already passed. Please choose a later date or time.");
    return false;
  }
  if (day == 0) dayOff = true;
  if (doctor == 0 && day == 6) dayOff = true;
  if (doctor == 1 && (day == 2 || day == 4)) dayOff = true;
  if (doctor == 2 && (day == 1 || day == 3 || day == 5)) dayOff = true;
  if (doctor == 3 && (day == 3 || day == 5 || day == 6)) dayOff = true;
  if (dayOff) {
    alert(
      doctorNames[doctor] +
        " does not work on " +
        dayNames[day] +
        ". They work " +
        doctorDays[doctor] +
        ".",
    );
    return false;
  }
  if (day == 6 && time > "13:30") {
    alert("On Saturday the last appointment is at 13:30.");
    return false;
  }

  var name = document.getElementById("fullName").value;
  document.getElementById("confirmDetails").innerHTML =
    "<strong>" +
    name +
    "</strong>, your <strong>" +
    treatment +
    "</strong> appointment with " +
    doctorNames[doctor] +
    " is booked for <strong>" +
    dayNames[day] +
    ", " +
    date +
    " at " +
    time +
    "</strong>.";
  document.getElementById("bookingArea").style.display = "none";
  document.getElementById("confirmation").style.display = "block";
  location.hash = "book";
  return false;
}

function validateFeedback() {
  var name = document.getElementById("fbName").value;
  var rating = document.getElementById("fbRating").value;
  document.getElementById("feedbackThanks").innerHTML =
    "Thank you, " + name + "! You rated us " + stars[rating];
  document.getElementById("feedbackThanks").style.display = "block";
  return false;
}
// END Member 4
