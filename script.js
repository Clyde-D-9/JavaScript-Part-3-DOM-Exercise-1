const generateButton = document.getElementById("generateButton");
const spellArea = document.getElementById("spellArea");
const ingredientsList = document.getElementById("ingredientsList");
const resetButton = document.getElementById("resetButton");
const heading = document.querySelector("h1");

const ingredients = ingredientsList.getElementsByTagName("li");

let countdown;

generateButton.addEventListener("click", function() {

    clearInterval(countdown);

    const randomIndex = Math.floor(Math.random() * ingredients.length);
    const selectedIngredient = ingredients[randomIndex].textContent;

    let count = 3;

    spellArea.textContent = count;

    countdown = setInterval(function() {

        count--;

        if (count > 0) {

            spellArea.textContent = count;

        } else {

            clearInterval(countdown);

            spellArea.textContent = "Your spell: " + selectedIngredient;

            const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);

            spellArea.style.backgroundColor = randomColor;
        }
    }, 1000);
});


resetButton.addEventListener("click", function() {

    clearInterval(countdown);

    spellArea.textContent = "Your spell will appear here!";
    spellArea.style.backgroundColor = "#EEE6FF";
    spellArea.style.color = "#4B247A";

});

//Styling

document.body.style.backgroundColor = "#241638";
document.body.style.color = "white";
document.body.style.fontFamily = "Georgia";
document.body.style.textAlign = "center";
document.body.style.padding = "30px";

heading.style.color = "#E6C77A";
heading.style.fontSize = "36px";

spellArea.style.backgroundColor = "#EEE6FF";
spellArea.style.color = "#4B247A";
spellArea.style.padding = "30px";
spellArea.style.textAlign = "center";
spellArea.style.borderRadius = "15px";
spellArea.style.fontSize = "20px";
spellArea.style.margin = "20px auto";

generateButton.style.backgroundColor = "#6B3FA0";
generateButton.style.color = "white";
generateButton.style.padding = "12px 20px";
generateButton.style.borderRadius = "8px";
generateButton.style.border = "none";
generateButton.style.cursor = "pointer";

resetButton.style.backgroundColor = "#B58B45";
resetButton.style.color = "white";
resetButton.style.padding = "12px 20px";
resetButton.style.borderRadius = "8px";
resetButton.style.border = "none";
resetButton.style.cursor = "pointer";

ingredientsList.style.backgroundColor = "#352444";
ingredientsList.style.padding = "20px";
ingredientsList.style.borderRadius = "10px";
ingredientsList.style.width = "200px";
ingredientsList.style.margin = "20px auto";
ingredientsList.style.textAlign = "left";