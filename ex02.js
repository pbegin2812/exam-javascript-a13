function convertirEnSecondes(heures, minutes) {
    const secondesHeures = heures * 3600;
    const secondesMinutes = minutes * 60;
    return secondesHeures + secondesMinutes;
}

console.log(convertirEnSecondes(1, 30)); 
console.log(convertirEnSecondes(0, 45)); 
console.log(convertirEnSecondes(2, 0));  