function submitForm() {

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;

  if (name == "" || email == "" || message == "") {
    alert("Please fill in all fields.");
    return false; 
  }

  var successMessage = document.createElement("p");
  successMessage.innerHTML = "Thank you for your interest in this counseling session. We will contact you to notify you of the date for your session.";

  document.getElementById("counselingForm").appendChild(successMessage);

  document.getElementById("counselingForm").reset();

  return false; 
}
