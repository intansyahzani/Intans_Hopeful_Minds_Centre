window.onload = function() {
    var moodForm = document.getElementById("focus-form");

    var resultArea = document.getElementById("result-area");

    moodForm.onsubmit = function(event) {
        event.preventDefault(); 

        var score = 0; 

        for (var i = 1; i <= 10; i++) {
           
            var radios = document.getElementsByName("focus-" + i);
            
            for (var j = 0; j < radios.length; j++) {
                if (radios[j].checked) {
                    score = score + parseInt(radios[j].value); 
                }
            }
        }

        // Prepare a message based on the score
        var resultMessage = "";
        if (score <= 20) {
            resultMessage = "Your focus and energy are low. Try resting and recharging.";
        } else if (score <= 40) {
            resultMessage = "You have moderate focus and energy level. Consider managing distractions for better productivity.";
        } else if (score <= 60) {
            resultMessage = "High focus and energy level. Keep up the good work and stay productive.";
        } else if (score <= 80) {
            resultMessage = "Very high focus and energy level. Maintain balance and avoid burnout.";
        } else {
            resultMessage = "Critical focus and energy level. Take a break and consider relaxation techniques.";
        }

        // Display the score and message on the page
        resultArea.innerHTML = "<h3>Your total score is: " + score + "</h3><p>" + resultMessage + "</p>";
    };
};
