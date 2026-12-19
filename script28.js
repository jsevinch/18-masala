let menyu= Number(prompt("Xizmatdan foydalanish uchun 1-4gacha son tanlang:"));

switch(menyu) {
    case 1: {
        console.log("Balansni korish");
        break;
    }
     case 2: {
        console.log("Pul o'tkazish");
        break;
    }
     case 3: {
        console.log("Pulni yechib olish");
        break;
    }
     case 4: {
        console.log("CHiqish");
        break;
    }
    default: {
        console.log("Siz 1-4gacha son kiritmadingiz");
    }

}