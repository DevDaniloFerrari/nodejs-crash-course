function generateRandomNumber(){
    return Math.floor(Math.random() * 100) + 1;
}

function celciusToFahrenhit(celcius) {
    return (celcius * 9) / 5 + 32;
}

module.exports = {
    generateRandomNumber,
    celciusToFahrenhit
}