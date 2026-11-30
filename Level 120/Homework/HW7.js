const exam = {
    student: "Nika",
    subject: "JavaScript",
    scores: [90, 85, 95, 80, 100],
    teacher: "Goga",
    status: "Completed"
}

let { student, scores, ...restDetails } = exam
let [firstScore, secondScore, ...ssScores] = scores
let newScores = [...scores, 100]

let updatedExam = {
  ...exam,
  scores: newScores,
  status: "Excellent"
}