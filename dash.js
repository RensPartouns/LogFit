// Haal de gebruikersnaam op uit sessionStorage
const username = sessionStorage.getItem("username") || "";

// Haal het huidige uur op
const now = new Date();
const hour = now.getHours(); // 0 - 23

// Bepaal de juiste groet
let greeting = "Goedemorgen"; // standaard
if(hour >= 12 && hour < 18) {
    greeting = "Goedemiddag";
} else if(hour >= 18 || hour < 6) {
    greeting = "Goedenavond";
}

// Voor de h1 op de hoofdpagina
const welcomeH1 = document.getElementById("Welcome"); 
if (welcomeH1) {
    welcomeH1.textContent = `${greeting} ${username}!`;
}

// Voor de sidebar of ander element
const sidebarName = document.getElementById("Name");
if (sidebarName) {
    sidebarName.textContent = `${username}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  const topbar = document.querySelector(".topbar");
  const week = document.querySelector(".week");
  const toggleBtn = document.getElementById("toggleSidebar");

  toggleBtn.addEventListener("click", () => {
    const isCollapsed = sidebar.classList.toggle("collapsed");

    // Hamburger X
    if(isCollapsed) {
      toggleBtn.classList.remove("active");   // sidebar verborgen → hamburger
      topbar.classList.add("shifted");        // topbar naar links als sidebar ingeklapt
    } else {
      toggleBtn.classList.add("active");      // sidebar zichtbaar → X
      topbar.classList.remove("shifted");     // topbar terug naar rechts
    }

      if(isCollapsed) {
      toggleBtn.classList.remove("active");   // sidebar verborgen → hamburger
      week.classList.add("shifted");        // topbar naar links als sidebar ingeklapt
    } else {
      toggleBtn.classList.add("active");      // sidebar zichtbaar → X
      week.classList.remove("shifted");     // topbar terug naar rechts
    }

    
  });
});


