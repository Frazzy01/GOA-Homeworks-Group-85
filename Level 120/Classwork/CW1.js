function calculateScores(studentName, subject, ...scores){
    let sum = scores.reduce((total, curr) => total + curr, 0)
    let avarage = sum / scores.length
    if(avarage >= 90){
        return "Excellent"
    }else if(avarage >= 70){
        return "Good"
    }else{
        return "Needs Improvement"
    }
}

console.log(calculateScores("jimsheri", "math", 20, 40, 72, 67, 69, 52, 42, 14, 88, 10, 1, 2, 100, 92, 99, 12))
console.log(calculateScores("tato", "math", 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100,))
console.log(calculateScores("temuri", "math", 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,))