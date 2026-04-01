function mentionExam(note) {
    if (note >= 75) return "A2";
    if (note >= 66) return "A1";
    if (note >= 33) return "EC";
    if (note >= 0) return "NA";
    if (note < 0) return "NE";
}

console.log(mentionExam(75));
console.log(mentionExam(68));
console.log(mentionExam(50));
console.log(mentionExam(33));
console.log(mentionExam(-7));