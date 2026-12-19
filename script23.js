let son1=Number(prompt("Birinchi sonni kiriting:"));
let son2=Number(prompt("Ikkinchi sonni kiriting:"));
let amal=Number(prompt("(1: + 2:- 3:/ 4: *) Amallarni 1-4 gacha son yordamida tanlang:"));

switch (amal) {
    case 1: {
      console.log(`${son1+son2}`);
      break;
    }
    case 2: {
        console.log(`${son1-son2}`);
        break;
    }
    case 3: {
        console.log(`${son1/son2}`);
        break;
    }
    case 4: {
        console.log(`${son1*son2}`);
        break;
    }
    default: {
        console.log("SIz 1-4 gacha bolgan son kiritmadingiz");
    }

}