/* date&time */

function showDateTime() {
  let now = new Date();

  document.getElementById("datetime").innerHTML = now.toLocaleString();
}

setInterval(showDateTime, 1000);

/* membershipOption */

function toggleMembership() {
  let membership = document.getElementById("membershipContent");

  if (membership.style.display === "block") {
    membership.style.display = "none";
  } 
  else {
    membership.style.display = "block";
  }
}

/* plantMatchMaker */

function recommendPlant() {
  let sunlight = document.querySelector('input[name="sunlight"]:checked');

  let care = document.querySelector('input[name="care"]:checked');

  let pet = document.querySelector('input[name="pet"]:checked');

  let result = document.getElementById("recommendation");

  if (!sunlight || !care || !pet) {
    result.innerHTML =
      '<div class="alert alert-warning">Please answer all the questions.</div>';

    return;
  }

  let plant = "";

  if (
    sunlight.value === "Low" &&
    care.value === "Easy" &&
    pet.value === "Yes"
  ) {
    plant = "Parlor Palm";
  } else if 
  (sunlight.value === "Medium" && care.value === "Easy") {
    plant = "Spider Plant";
  } 
  else if 
  (sunlight.value === "High" && care.value === "Easy") {
    plant = "Snake Plant";
  } 
  else if 
  (sunlight.value === "High" && care.value === "Medium") {
    plant = "Monstera";
  } 
  else {
    plant = "Peace Lily";
  }

  result.innerHTML =
    '<div class="alert alert-success">' +
    "<strong>Recommended Plant:</strong> " +
    plant +
    "</div>";
}

/* contactForm */

function submitForm(event) {
  event.preventDefault();

  alert("Thank you! Your message has been submitted.");
}

/* chat */

function sendMessage() {
  let input = document.getElementById("chatInput");

  let chatArea = document.getElementById("chatArea");

  if 
  (input.value.trim() === "") {
    return;
  }

  chatArea.innerHTML +=
    '<div class="alert alert-secondary mt-2">' +
    "<strong>You:</strong> " +
    input.value +
    "</div>";

  chatArea.innerHTML +=
    '<div class="alert alert-success">' +
    "<strong>Plant Specialist:</strong> Thank you! We will help you choose the perfect plant." +
    "</div>";

  input.value = "";
}

/* addToCart */

function addToCart(plantName) {
  alert(plantName + " has been added to your cart.");
}

/* pageLoad */

window.onload = function () {
  if (document.getElementById("datetime")) {
    showDateTime();
  }
};
