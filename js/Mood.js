window.onload = function() {
    var moodForm = document.getElementById("mood-form");

    var resultArea = document.getElementById("result-area");

    moodForm.onsubmit = function(event) {
        event.preventDefault(); 

        var score = 0; // Initialize score

        for (var i = 1; i <= 10; i++) {
            var radios = document.getElementsByName("mood-" + i);
            
            for (var j = 0; j < radios.length; j++) {
                if (radios[j].checked) {
                    score = score + parseInt(radios[j].value); // Add the selected value to the score
                }
            }
        }

        // Prepare a message based on the score
        var resultMessage = "";
        if (score <= 20) {
            resultMessage = "Your mood and stress level seems low. Keep up the good work!";
        } else if (score <= 40) {
            resultMessage = "You have moderate mood and stress levels. Consider finding time to relax.";
        } else if (score <= 60) {
            resultMessage = "You may be experiencing high levels of stress. It's important to take breaks and de-stress.";
        } else {
            resultMessage = "You seem to be under a lot of stress. Please consider seeking help or talking to someone.";
        }

        // Display the score and message on the page
        resultArea.innerHTML = "<h3>Your total score is: " + score + "</h3><p>" + resultMessage + "</p>";
    };
};
