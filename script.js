document.getElementById("appointmentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;

  alert("Dhanyavad " + name + "! Tumchi appointment " + date + " sathi nondvli geli.");

  this.reset();
});