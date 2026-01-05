document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const order = document.getElementById("order").value.trim();

  if (name.length < 3) {
    alert("Please enter a valid name (minimum 3 characters).");
    return;
  }

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (order === "") {
    alert("Please enter order details.");
    return;
  }

  alert("Thank you! Your order has been submitted successfully.");
  this.reset();
});
