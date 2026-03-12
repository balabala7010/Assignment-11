console.log("Health & Wellness Chatbot Loaded");

alert("Welcome to the Health Guide Chatbot! Ask about water, sleep, exercise, or diet.");function sendMessage(){

let input = document.getElementById("userInput").value.toLowerCase();
let chat = document.getElementById("chat");

chat.innerHTML += "<p><b>You:</b> " + input + "</p>";

let response = "";

if(input.includes("water") || input.includes("hydration")){
    response = "Drink about 8 glasses or 2 liters of water daily.";
}

else if(input.includes("exercise")){
    response = "Try to exercise at least 30 minutes per day.";
}

else if(input.includes("sleep")){
    response = "Adults need around 7 to 9 hours of sleep.";
}

else if(input.includes("diet") || input.includes("food")){
    response = "Eat fruits, vegetables, whole grains, and protein for a balanced diet.";
}

else if(input.includes("hello") || input.includes("hi")){
    response = "Hello! Ask me about water, exercise, sleep, or healthy food.";
}

else{
    response = "Sorry, I can only help with water, exercise, sleep, or diet advice.";
}

chat.innerHTML += "<p><b>Bot:</b> " + response + "</p>";

document.getElementById("userInput").value = "";
}