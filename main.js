let height = document.getElementById("heightValue");
let weight = document.getElementById("weightValue");
let button = document.getElementById("btn");

let res = document.getElementById("result");
let text = document.getElementById("statusWeight")


button.addEventListener("click", function(){
    let height_value = height.value;
    let weight_value = weight.value;
    height_value = height_value / 100;
    let bmi = weight_value / (height_value * height_value);
    res.value = bmi;

    if(bmi < 18.5){
        text.style.display = "flex";
        text.textContent = "Under Weight";
    } else if(bmi >= 18.5 && bmi < 24.9){
        text.style.display = "flex";
        text.textContent = "Normal Weight";
    } else if(bmi >= 25 && bmi <= 29.9){
        text.style.display = "flex";
        text.textContent = "Overweight";
    } else if(bmi > 30){
        text.style.display = "flex";
        text.textContent = "Obesity";
    }
});

