const passwordBox = document.querySelector("#Password");
const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "01234567889";
const symbol = "!@#$%^&*()_+{}[]?></'\~`";

const allchars = upperCase + lowerCase + numbers + symbol;

function createPassword(){
    let password = " ";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];

    while(length > password.length){
        password += allchars[Math.floor(Math.random() * allchars.length)]
    };
    passwordBox.value = password
}