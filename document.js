document.addEventListener("DOMContentLoaded", () => {

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let message = document.getElementById("message").value.trim();

let output = document.getElementById("formMessage");

if(name === "" || email === "" || message === ""){
    output.textContent = "Please complete all fields.";
    output.style.color = "red";
}
else{
    output.textContent = "Form submitted successfully!";
    output.style.color = "green";
    form.reset();
}

});

}

});