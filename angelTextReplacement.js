const img = document.getElementById('#Hover1');
const placeH = document.getElementById('.ImageH')
// Change image on hover
img.addEventListener('mouseover', function () {
  this.src = 'Practice Sites (for interests and in general)/PHOTOS/Screenshot 2026-06-24 163127.png'; // URL of the hover image
});

// Revert to default when mouse leaves
img.addEventListener('mouseout', function () {
  this.src = 'default.jpg'; // URL of the default image
});