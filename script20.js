let parol=prompt("Parolni kiriting:");
let login=prompt("Loginni kiriting:");

if (parol==="sevinch1234" && login==="50466") {
    console.log("Tizimga xush kelibsiz");
}

else if(parol==="sevinch1234" && login!=="50466") {
    console.log("Parolni togri terdingiz");
} 
else if(login==="50466" && parol!=="sevinch1234") {
    console.log("Loginni togri kiritdingiz");
}
else {
    console.log("Siz parol va loginni xato kiritdingiz");
}