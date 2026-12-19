let son=prompt("0 dan 999 gacha bolgan sonlar miqdorini kiriting:");

if(son>=0 && son<10) {
    console.log("Bir xonali son");
}
else if (son>9 && son<100) {
    console.log("2 xonali son");
}
else if (son>100 && son<1000) {
    console.log ("3 xonali son");
}
else {
    console.log ("SIz notogri son kiritdingiz");
}