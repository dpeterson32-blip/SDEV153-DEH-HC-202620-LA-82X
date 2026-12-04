document.getElementById("contactForm")
.addEventListener("submit", function(event){

    let email =
    document.getElementById("email").value;

    if(email === ""){
        alert("Email is required.");
        event.preventDefault();
    }
});