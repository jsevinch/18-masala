let transport=prompt("Transport turini kiriting:");

switch(transport) {
    case "car": {
        console.log("Avtomobil");
        break;
    }
    case "bus": {
        console.log("Avtobus");
        break;
    }
    case "bike": {
        console.log("Velosiped");
        break;
    }
    case "train": {
        console.log("Poyezd");
        break;
    }
    default: {
        console.log("Siz notogri avtomobil turini kiritdingiz");
    }
}