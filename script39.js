let i=Number(prompt("Son kiriting:"));
let yigindi=0;

while (i!==0) {
    yigindi=yigindi+i;
    i=Number(prompt("Sonni qayta kiriting:"));
}
console.log(`Yigindi: ${yigindi}`);