const buttons = document.querySelectorAll(".day-btn");
const container = document.getElementById("workoutContainer");

const workouts = [
    [
        { 
            title: "Push Day",
            exercises: ["Bench Press – 4x10", "Shoulder Press – 3x12", "Tricep Dips – 3x15"],
            advice: ["Warm up shoulders properly before heavy pressing.", "Focus on controlled movement, not just weight.","Rest 60–90 seconds between sets."],
        }
    ],
    [
        { 
            title: "Pull Day", 
            exercises: ["Pull Ups – 4x8", "Barbell Rows – 4x10", "Bicep Curls – 3x12"],
            advice: ["Keep your chest up during rows.","Strength comes from control."]
        }
    ],
    [
        { 
            title: "Leg Day", 
            exercises: ["Squats – 4x10", "Lunges – 3x12", "Leg Press – 3x15"],
            advice: ["Always warm up hips and knees.","Don’t skip hamstrings."]
        }
    ],
    [
        { 
            title: "Core Training", 
            exercises: ["Plank – 1 min", "Sit Ups – 3x20"],
            advice: ["Breathe properly during holds.","Stability creates power."]
        }
    ],
    [
        { 
            title: "HIIT", 
            exercises: ["Burpees – 3x15", "Mountain Climbers – 3x30 sec"],
            advice: ["Stay hydrated.","Push beyond comfort"]
        }
    ],
    [
        { 
            title: "Active Recovery", 
            exercises: ["Stretching – 20 mins"],
            advice: ["Light stretching.","Foam rolling."]
        }
    ],
    [
        { 
            title: "Rest Day", 
            exercises: ["Full Body Recovery"],
            advice: ["Get enough sleep.","Hydrate."]
        }
    ]
];

function loadWorkouts(index) {
    container.innerHTML = "";

    workouts[index].forEach(workout => {
        const card = document.createElement("div")
        const card1 = document.createElement("div")
        card.classList.add("workout-card")
        card1.classList.add("advices")

        const title = document.createElement("h2")
        title.textContent = workout.title
        const adtitle = document.createElement("h2")
        adtitle.textContent = "Advices"
        const list = document.createElement("ul")
        const advices = document.createElement("ul")
        workout.advice.forEach(ad => {
            const adv = document.createElement("li")
            adv.textContent = ad;
            advices.appendChild(adv)
        })
        workout.exercises.forEach(ex => {
            const li = document.createElement("li")
            li.textContent = ex
            list.appendChild(li)
        })
        card.appendChild(title)
        card.appendChild(list)
        card1.appendChild(adtitle)
        card1.appendChild(advices)
        container.appendChild(card)
        container.appendChild(card1)
        
    })
}

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"))
        button.classList.add("active")

        loadWorkouts(index)
    })
})
loadWorkouts(0);
