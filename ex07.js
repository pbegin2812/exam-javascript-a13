function trouverMinimum(tab) {
    let minimum = tab[0];
    for (let i = 1; i < tab.length; i++) {
        if (tab[i] < minimum) {
            minimum = tab[i];
        }
    }
    return minimum;
}

console.log(trouverMinimum([3, 1, 7, 2, 9]));
console.log(trouverMinimum([10, -5, 3, 0]));
console.log(trouverMinimum([42]));