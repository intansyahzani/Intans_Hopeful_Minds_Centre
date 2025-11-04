window.onload = function () {
    var lifestyleForm = document.getElementById("lifestyle-form");

    var resultArea = document.getElementById("result-area");

    lifestyleForm.onsubmit = function (event) {
        event.preventDefault(); 

        var score = 0; 

        for (var i = 1; i <= 10; i++) {
           
            var radios = document.getElementsByName("lifestyle-" + i);

            for (var j = 0; j < radios.length; j++) {
                if (radios[j].checked) {
                    score += parseInt(radios[j].value); // Add the selected value to the score
                }
            }
        }

        // Prepare a message based on the score
        var resultMessage = "";
        if (score <= 20) {
            resultMessage = "Amazing! Your sleep and lifestyle habits are well-balanced, promoting optimal mental health.";
        } else if (score <= 40) {
            resultMessage = "Good effort! While your habits are positive, a few adjustments could enhance your well-being.";
        } else if (score <= 60) {
            resultMessage = "Your habits are somewhat balanced, but there's noticeable room for improvement. Prioritize consistent sleep and healthy routines.";
        } else {
            resultMessage = "It appears your sleep and lifestyle habits may be affecting your overall well-being. Consider seeking guidance to make meaningful changes.";
        }

        // Display the score and message on the page
        resultArea.innerHTML = "<h3>Your total score is: " + score + "</h3><p>" + resultMessage + "</p>";
    };
};
