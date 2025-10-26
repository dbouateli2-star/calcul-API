
function addition(a, b) {
    return Number(a) + Number(b);
}

function soustraction(a, b) {
    return Number(a) - Number(b);
}

function multiplication(a, b) {
    return Number(a) * Number(b);
}

function division(a, b) {
    if (Number(b) === 0) throw new Error("Division par zéro !");
    return Number(a) / Number(b);
}
function puissance(a, b) {
    return Number(a) ** Number(b);
}


module.exports = {
    addition,
    soustraction,
    multiplication,
    division,
    puissance,
};