function estStrictementPositif(nombre) {
	let pos;
	if (nombre > 0) {
		pos = "true";
	} else {
		pos = "false";
	}
	return pos;
}

console.log(estStrictementPositif(5));
console.log(estStrictementPositif(-3));
console.log(estStrictementPositif(0));
