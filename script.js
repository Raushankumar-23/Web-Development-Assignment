// Get HTML Elements

const greeting = document.getElementById("greeting");

const nameInput = document.getElementById("nameInput");

const greetBtn = document.getElementById("greetBtn");

const boxes = document.querySelectorAll(".box");


// 1. Greeting Function

greetBtn.addEventListener("click", function() {

    let name = nameInput.value.trim();

    if (name === "") {
        greeting.innerText = "Hello, Guest";
    } else {
        greeting.innerText = "Hello, " + name;
    }

});


// 2. Change Background Color on Box Click

boxes.forEach(function(box) {

    box.addEventListener("click", function() {

        let color = box.getAttribute("data-color");

        box.style.backgroundColor = color;

        // Change text color for visibility
        if (color === "yellow") {
            box.style.color = "black";
        } else {
            box.style.color = "white";
        }

    });

});