function categorieAge(age) {
	if (age < 13) return "enfant";
	if (age < 18) return "adolescent";
	if (age < 65) return "adulte";
	if (age >= 65) return "senior";
}

console.log(categorieAge(8)); 
console.log(categorieAge(15));
console.log(categorieAge(34));
console.log(categorieAge(70));
