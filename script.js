// 1. Data (Variables and Arrays) 
const myName = "Pavan Kumar Akula"; // Replace with your name 
const mySkills = ["HTML5", "CSS3", "JavaScript", "Python", "Java","C","SQL"]; 
const myLanguages = ["English", "Telugu", "Hindi"];
// 2. Logic (Functions and DOM) 
function loadPortfolio() { 
    // Update Name 
    document.getElementById("user-name").innerText = myName; 
    // Generate Skills List using a Loop 
    const listContainer = document.getElementById("skills-list"); 
    for (let i = 0; i < mySkills.length; i++) { 
        const card = document.createElement("div"); 
        card.className = "skill-card"; 
        card.innerText = mySkills[i]; 
        listContainer.appendChild(card); 
    } 
   
} 
function showContact() { 
    alert(`Contacting ${myName}... \nEmail: pavankumarakula009@gmail.com  \nPhone Number: 9573316898`); 
} 
// Initialize the app 
loadPortfolio();