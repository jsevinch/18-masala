let til= prompt("Tilni tanlang (uzb, rus, eng):");

switch(til) {
    case "uzb": {
        console.log("Salom");
        break;
    }
    case "rus": {
        console.log("Privet");
        break;
    }
    case "eng": {
        console.log("Hello");
        break;
    }
    default: {
        console.log("SIz bor tilni tanlamadingiz");
    }
}