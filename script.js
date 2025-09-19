document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const email = document.getElementById("email").value;

  const message = document.getElementById("message").value;

  alert(`Thanks for contacting me!\nEmail: ${email}\nMessage: ${message}`);

  

  // Optionally, you can clear the form

  this.reset();

});