function calculateScore() {
    let attendance = parseFloat(document.getElementById('attendance').value);
    let quiz = parseFloat(document.getElementById('quiz').value);
    let exam = parseFloat(document.getElementById('exam').value);

    let resultElement = document.getElementById('result');
 
    if (isNaN(attendance) || isNaN(quiz) || isNaN(exam)) {
        resultElement.innerHTML = 'Error: All inputs must be numbers.';
        resultElement.style.color = 'red';
        return;
    }

    if (attendance < 0 || quiz < 0 || exam < 0) {
        resultElement.innerHTML = 'Error: Scores must be 0 or higher.';
        resultElement.style.color = 'red';
        return; 
    }

    if (attendance > 100 || quiz > 100 || exam > 100) {
        resultElement.innerHTML = 'Error: Scores cannot exceed 100.';
        resultElement.style.color = 'red';
        return; 
    }
    
    let finalscore = 0;
    
    finalscore = finalscore + (attendance * 0.25);
    finalscore = finalscore + (quiz * 0.25);
    finalscore = finalscore + (exam * 0.50);

    let resultMessage = '';

    if (finalscore >= 50) {
        resultMessage = 'Gōkaku omedetōgozaimasu!    translation: Congratulations you have passed! ';
        resultElement.style.color = 'green';
    } else {    
        resultMessage = 'Anata wa shippai shimashita.     translation: You have failed.';
        resultElement.style.color = 'red';
    }

    resultElement.innerHTML = 'Final Grade: ' + finalscore.toFixed(2) + '<br>' + resultMessage;
}
