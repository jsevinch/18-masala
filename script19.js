let tezlik=prompt("Transport tezligini kiriting:");

if (tezlik>=0 && tezlik<31) {
    console.log("Sekin");
}
else if (tezlik>30 && tezlik <61) {
    console.log("O'rtacha");
}
else if (tezlik>60 && tezlik<91) {
    console.log("Tez");
}
else if(tezlik>90) {
    console.log("Juda tez");
}

else {
    console.log("Siz notog'ri tezzlik kiritingiz");
}