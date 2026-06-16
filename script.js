if (localStorage.getItem("isLoggedIn") !== "true") {

    window.location.href = "login.html";
}

function calculateBMI() {

    const weight = parseFloat(
        document.getElementById("weight").value
    );

    const height = parseFloat(
        document.getElementById("height").value
    );

    const bmiResult =
        document.getElementById("bmiResult");

    const exerciseSuggestion =
        document.getElementById("exerciseSuggestion");

    const dietSuggestion =
        document.getElementById("dietSuggestion");

    if (
        isNaN(weight) ||
        isNaN(height) ||
        weight <= 0 ||
        height <= 0
    ) {

        bmiResult.innerHTML =
            "Please enter valid height and weight.";

        exerciseSuggestion.innerHTML = "";
        dietSuggestion.innerHTML = "";

        return;
    }

    const heightInMeters = height / 100;

    const bmi =
        weight / (heightInMeters * heightInMeters);

    let category = "";
    let categoryClass = "";

    let exercises = "";
    let diet = "";


    if (bmi < 18.5) {

        category = "Underweight";
        categoryClass = "underweight";

        exercises = `
            <strong>Recommended Exercises:</strong>
            <ul>
                <li>Strength Training</li>
                <li>Push-ups</li>
                <li>Squats</li>
                <li>Resistance Band Exercises</li>
                <li>Yoga</li>
            </ul>
        `;

        diet = `
            <strong>Diet Recommendations:</strong>
            <ul>
                <li>Milk and dairy products</li>
                <li>Paneer</li>
                <li>Eggs</li>
                <li>Nuts and seeds</li>
                <li>Peanut butter</li>
                <li>Banana smoothies</li>
            </ul>
        `;
    }

    

    else if (bmi >= 18.5 && bmi < 25) {

        category = "Fit (Normal Weight)";
        categoryClass = "fit";

        exercises = `
            <strong>Recommended Exercises:</strong>
            <ul>
                <li>Brisk Walking</li>
                <li>Jogging</li>
                <li>Cycling</li>
                <li>Strength Training</li>
                <li>Yoga & Stretching</li>
            </ul>
        `;

        diet = `
            <strong>Diet Recommendations:</strong>
            <ul>
                <li>Fresh fruits</li>
                <li>Vegetables</li>
                <li>Whole grains</li>
                <li>Lean proteins</li>
                <li>Curd/Yogurt</li>
                <li>Healthy fats</li>
            </ul>
        `;
    }


    else if (bmi >= 25 && bmi < 30) {

        category = "Overweight";
        categoryClass = "overweight";

        exercises = `
            <strong>Recommended Exercises:</strong>
            <ul>
                <li>Walking (30–45 min)</li>
                <li>Cycling</li>
                <li>Swimming</li>
                <li>Light Cardio</li>
                <li>Bodyweight Exercises</li>
            </ul>
        `;

        diet = `
            <strong>Diet Recommendations:</strong>
            <ul>
                <li>Oats</li>
                <li>Dal</li>
                <li>Salads</li>
                <li>Roasted chana</li>
                <li>Seasonal fruits</li>
                <li>High-fibre foods</li>
            </ul>
        `;
    }

  

    else {

        category = "Obese";
        categoryClass = "obese";

        exercises = `
            <strong>Recommended Exercises:</strong>
            <ul>
                <li>Low-impact Walking</li>
                <li>Chair Exercises</li>
                <li>Water Aerobics</li>
                <li>Gentle Yoga</li>
                <li>Light Resistance Training</li>
            </ul>
        `;

        diet = `
            <strong>Diet Recommendations:</strong>
            <ul>
                <li>Portion-controlled meals</li>
                <li>Protein-rich foods</li>
                <li>Vegetables</li>
                <li>Reduce sugary drinks</li>
                <li>Avoid fried foods</li>
                <li>Choose whole foods</li>
            </ul>
        `;
    }

    bmiResult.innerHTML = `
        Your BMI is:
        <strong>${bmi.toFixed(2)}</strong>
        <br>
        Category:
        <span class="${categoryClass}">
            ${category}
        </span>
    `;

    exerciseSuggestion.innerHTML = exercises;

    dietSuggestion.innerHTML = diet;

    /* Update Summary */

    document.getElementById(
        "summaryBMI"
    ).textContent = bmi.toFixed(2);

    /* Save latest BMI for charts */

    localStorage.setItem(
        "latestBMI",
        bmi.toFixed(2)
    );
}


function calculateCalories() {

    const age = parseInt(document.getElementById("age").value);

    const gender = document.getElementById("gender").value;

    const activity = parseFloat(
        document.getElementById("activity").value
    );

    const weight = parseFloat(
        document.getElementById("weight").value
    );

    const height = parseFloat(
        document.getElementById("height").value
    );

    const calorieResult =
        document.getElementById("calorieResult");

    if (
        isNaN(age) ||
        isNaN(weight) ||
        isNaN(height) ||
        !gender ||
        isNaN(activity)
    ) {
        calorieResult.innerHTML =
            "Please enter all required details.";

        return;
    }

    let bmr;

    /* Mifflin-St Jeor Equation */

    if (gender === "male") {

        bmr =
            (10 * weight) +
            (6.25 * height) -
            (5 * age) +
            5;

    } else {

        bmr =
            (10 * weight) +
            (6.25 * height) -
            (5 * age) -
            161;
    }

    const calories =
        Math.round(bmr * activity);

    calorieResult.innerHTML =
        `Recommended Daily Calories:
         <strong>${calories} kcal/day</strong>`;

    /* Update Summary */

    document.getElementById(
        "summaryCalories"
    ).textContent = `${calories} kcal`;
}




let waterConsumed =
    parseInt(localStorage.getItem("water")) || 0;

updateWaterDisplay();

function updateWaterDisplay() {

    const weight = parseFloat(
        document.getElementById("weight").value
    );

    let goal = 2000;

    

    if (!isNaN(weight) && weight > 0) {

        goal = weight * 35;
    }

    document.getElementById(
        "waterGoal"
    ).innerHTML =
        `Daily Goal: ${(goal / 1000).toFixed(1)} L`;

    document.getElementById(
        "waterConsumed"
    ).innerHTML =
        `Consumed: ${waterConsumed} ml`;

    const percentage =
        Math.min((waterConsumed / goal) * 100, 100);

    document.getElementById(
        "waterProgress"
    ).value = percentage;

    document.getElementById(
        "summaryWater"
    ).textContent =
        `${waterConsumed} ml`;
}


function addWater(amount) {

    waterConsumed += amount;

    localStorage.setItem(
        "water",
        waterConsumed
    );

    updateWaterDisplay();
}


function resetWater() {

    waterConsumed = 0;

    localStorage.setItem(
        "water",
        waterConsumed
    );

    updateWaterDisplay();
}



let totalSteps =
    parseInt(localStorage.getItem("steps")) || 0;

updateStepDisplay();


function addSteps() {

    const input =
        parseInt(
            document.getElementById(
                "stepsInput"
            ).value
        );

    if (isNaN(input) || input <= 0) {

        alert("Please enter valid steps.");

        return;
    }

    totalSteps += input;

    localStorage.setItem(
        "steps",
        totalSteps
    );

    document.getElementById(
        "stepsInput"
    ).value = "";

    updateStepDisplay();
}


function updateStepDisplay() {

    document.getElementById(
        "stepDisplay"
    ).innerHTML =
        `${totalSteps} / 10000 Steps`;

    document.getElementById(
        "stepProgress"
    ).value = totalSteps;

    document.getElementById(
        "summarySteps"
    ).textContent =
        totalSteps;
}


function resetSteps() {

    totalSteps = 0;

    localStorage.setItem(
        "steps",
        totalSteps
    );

    updateStepDisplay();
}



document.getElementById(
    "weight"
).addEventListener(
    "input",
    updateWaterDisplay
);


let progressChart;


function saveProgress() {

    const bmi =
        localStorage.getItem("latestBMI") || "--";

    const calories =
        document.getElementById(
            "summaryCalories"
        ).textContent || "--";

    const water = waterConsumed;

    const steps = totalSteps;

    const today =
        new Date().toLocaleDateString();

    const history =
        JSON.parse(
            localStorage.getItem("fitnessHistory")
        ) || [];

    history.push({
        date: today,
        bmi: bmi,
        calories: calories,
        water: water,
        steps: steps
    });

    localStorage.setItem(
        "fitnessHistory",
        JSON.stringify(history)
    );

    alert("Today's progress has been saved!");

    loadChart();
}


function loadChart() {

    const history =
        JSON.parse(
            localStorage.getItem("fitnessHistory")
        ) || [];

    const dates = [];
    const bmiValues = [];

    history.forEach(item => {

        dates.push(item.date);

        bmiValues.push(
            Number(item.bmi) || 0
        );
    });

    const ctx =
        document.getElementById(
            "progressChart"
        );

    if (progressChart) {

        progressChart.destroy();
    }

    progressChart =
        new Chart(ctx, {

            type: "line",

            data: {

                labels: dates,

                datasets: [

                    {
                        label: "BMI Progress",

                        data: bmiValues,

                        borderColor:
                            "#4CAF50",

                        backgroundColor:
                            "rgba(76,175,80,0.2)",

                        fill: true,

                        tension: 0.3
                    }
                ]
            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        display: true
                    }
                },

                scales: {

                    y: {

                        beginAtZero: false
                    }
                }
            }
        });
}


function clearHistory() {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete all saved progress?"
        );

    if (!confirmDelete) {

        return;
    }

    localStorage.removeItem(
        "fitnessHistory"
    );

    if (progressChart) {

        progressChart.destroy();
    }

    alert("History cleared successfully.");
}


window.onload = function () {


    updateWaterDisplay();

 

    updateStepDisplay();

  

    const savedBMI =
        localStorage.getItem("latestBMI");

    if (savedBMI) {

        document.getElementById(
            "summaryBMI"
        ).textContent = savedBMI;
    }

    loadChart();


    document.getElementById(
        "summaryWater"
    ).textContent =
        waterConsumed + " ml";

    document.getElementById(
        "summarySteps"
    ).textContent =
        totalSteps;
};

function resetDailyData() {

    waterConsumed = 0;
    totalSteps = 0;

    localStorage.setItem(
        "water",
        0
    );

    localStorage.setItem(
        "steps",
        0
    );

    updateWaterDisplay();

    updateStepDisplay();

    alert("Daily data has been reset.");
}
function logout() {

    localStorage.removeItem("isLoggedIn");

    alert("Logged out successfully!");

    window.location.href = "login.html";
}