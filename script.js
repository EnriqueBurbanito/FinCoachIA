const cards = document.querySelectorAll(".card, .step, .challenge-box div");

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
},{
  threshold:0.2
});

cards.forEach(card=>{
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "all .6s ease";
  observer.observe(card);
});


/* efecto navbar */
window.addEventListener("scroll", ()=>{
  const header = document.querySelector(".header");

  if(window.scrollY > 40){
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
  }else{
    header.style.boxShadow = "none";
  }
});
/* LOGIN MODAL */
const modal = document.getElementById("authModal");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const closeModal = document.getElementById("closeModal");

loginBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

registerBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
/* CHAT IA */

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

const savingValue = document.getElementById("savingValue");
const expenseValue = document.getElementById("expenseValue");
const healthValue = document.getElementById("healthValue");
const historyList = document.getElementById("historyList");

const goalText = document.getElementById("goalText");
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

let ahorro = 250000;
const meta = 1000000;
let gastos = 430000;

let comida = 25;
let transporte = 20;
let ocio = 15;

const savedHistory = JSON.parse(localStorage.getItem("history")) || [];

savedHistory.forEach(item => {

  const li = document.createElement("li");

  li.textContent = item;

  historyList.appendChild(li);

});

function updateGoalProgress(){

  const percent = Math.min((ahorro / meta) * 100, 100);

  goalText.textContent =
    `Ahorrado: $${ahorro.toLocaleString()} / $${meta.toLocaleString()}`;

  progressFill.style.width = `${percent}%`;

  progressPercent.textContent =
    `${Math.floor(percent)}%`;

}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    sendMessage();
  }
});

async function sendMessage(){

  const message = userInput.value.trim();

  const lowerMessage = message.toLowerCase();

const amountMatch = message.match(/\d+/);

let amount = 0;

if(amountMatch){
  amount = parseInt(amountMatch[0]);
}  

if(
  lowerMessage.includes("gasto") ||
  lowerMessage.includes("gasté") ||
  lowerMessage.includes("gaste")
){

  gastos += amount;

  expenseValue.textContent = `$${gastos.toLocaleString()}`;

  healthValue.textContent = "Regular";

  const movement = `💸 Gasto registrado: $${amount.toLocaleString()}`;

const li = document.createElement("li");

li.textContent = movement;

historyList.appendChild(li);

savedHistory.push(movement);

localStorage.setItem("history", JSON.stringify(savedHistory));

}

if(lowerMessage.includes("comida")){

  comida += 5;

  financeChart.data.datasets[0].data = [
    40,
    comida,
    transporte,
    ocio
  ];

  financeChart.update();

}

if(lowerMessage.includes("transporte")){

  transporte += 5;

  financeChart.data.datasets[0].data = [
    40,
    comida,
    transporte,
    ocio
  ];

  financeChart.update();

}

if(lowerMessage.includes("ocio")){

  ocio += 5;

  financeChart.data.datasets[0].data = [
    40,
    comida,
    transporte,
    ocio
  ];

  financeChart.update();

}

if(

  lowerMessage.includes("ahorro") ||
  lowerMessage.includes("ahorrar") ||
  lowerMessage.includes("ahorré") ||
  lowerMessage.includes("guardar dinero") ||
  lowerMessage.includes("meta") ||
  lowerMessage.includes("economizar") ||
  lowerMessage.includes("ahorrar dinero")

){

  ahorro += 50000;

  savingValue.textContent = `$${ahorro.toLocaleString()}`;

  updateGoalProgress();

  healthValue.textContent = "Excelente";

}

if(lowerMessage.includes("deuda")){
  healthValue.textContent = "En riesgo";
}

if(gastos > 700000){
  healthValue.textContent = "Crítica";
}

if(message === "") return;

  const userMsg = document.createElement("div");

  userMsg.classList.add("user");

  userMsg.textContent = message;

  chatMessages.appendChild(userMsg);

  userInput.value = "";

  const botMsg = document.createElement("div");

  botMsg.classList.add("bot");

  botMsg.textContent = "Pensando...";

  chatMessages.appendChild(botMsg);

  try {

    const response = await fetch("http://localhost:3000/chat", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message
      })

    });

    const data = await response.json();

    botMsg.textContent = data.reply;

  } catch (error) {

    botMsg.textContent =
"⚠️ La IA no está disponible ahora mismo, pero sigue registrando tus gastos y metas financieras.";

  }

}
const ctx = document.getElementById('financeChart');

const financeChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Ahorro', 'Comida', 'Transporte', 'Ocio'],
    datasets: [{
      label: 'Finanzas',
      data: [40, 25, 20, 15],
      borderWidth: 1
    }]
  }
});
updateGoalProgress();