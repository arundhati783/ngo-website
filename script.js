document.addEventListener("DOMContentLoaded", () => {
  const volunteerBtn = document.getElementById("volunteerBtn");
  if (volunteerBtn) {
    volunteerBtn.addEventListener("click", () => {
      window.location.href = "volunteer.html";
    });
  }
});
