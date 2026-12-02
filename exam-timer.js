
let examDuration = 60;
let timeLeft = examDuration;

function startExamTimer() {
    const timer = setInterval(() => {
        timeLeft--;

        console.log("Time Left:", timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timer);
            console.log("Exam Time Over!");
        }
    }, 1000);
}

startExamTimer();
