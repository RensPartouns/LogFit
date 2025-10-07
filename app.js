// --- Account Formulier ---
function showForm1() {
    document.getElementById("mainContent").classList.add("hidden");
    document.getElementById("formContainer1").classList.remove("hidden");
}

function closeForm1() {
    document.getElementById("formContainer1").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");
}

document.getElementById("myForm1").addEventListener("submit", function(e){
    e.preventDefault();
    
    // Verberg accountformulier
    document.getElementById("formContainer1").classList.add("hidden");

    // Toon extra formulier
    document.getElementById("formContainerExtra").classList.remove("hidden");
});

// --- Extra Formulier ---
function closeFormExtra() {
    document.getElementById("formContainerExtra").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");
}

document.getElementById("myFormExtra").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Gegevens verstuurd!");
    closeFormExtra();
});

// --- Login Formulier ---
function showForm2() {
    document.getElementById("mainContent").classList.add("hidden");
    document.getElementById("formContainer2").classList.remove("hidden");
}

function closeForm2() {
    document.getElementById("formContainer2").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");
}

 

// Event listener voor formulier
document.getElementById("myForm2").addEventListener("submit", function(e){
    e.preventDefault(); // voorkomt herladen van de pagina
    
    // Haal de gebruikersnaam op uit het invoerveld
    const username = document.getElementById("username").value; // Zorg dat je input id="username" hebt
    
    // Sla de gebruikersnaam op in sessionStorage
    sessionStorage.setItem("username", username);
    
    // Direct doorverwijzen naar dash.html
    window.location.href = "dash.html";
});





