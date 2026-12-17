const arr = [1, 40, -5, 10, 0];

function sortMass(mass) {
    for(let i = 0; i < mass.length; i++) {
        for(let j = 0; j < mass.length; j++) {
            if (mass[i] > mass[j]) {
                let s = mass[j];
                mass[j] = mass[i];
                mass[i] = s;
            }
        }
    }
    return mass;
}

console.log(sortMass(arr));
