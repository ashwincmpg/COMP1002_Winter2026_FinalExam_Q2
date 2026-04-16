
let form = document.getElementById("welcomeForm"); 
let input = document.getElementById("nameInput");
let message = document.getElementById("welcomeMessage");


// Add event listener for form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();   // Prevent page refresh by removing default action

    // Getting the entered name
    let name = input.value;

    // Display welcome message with the entered name
    message.textContent = "Thank you, " + name + " You have registered!";

});