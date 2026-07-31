/* =========================================
   OUR LITTLE JOURNEY
   Girlfriend's Day Quest
   PART 3 — SCRIPT.JS
   ========================================= */


// =========================================
// GAME VARIABLES
// =========================================

let herName = "";
let birthDate = "";

let currentQuestion = 0;

let answers = {};


// =========================================
// QUESTIONS
// =========================================

const questions = [

    {
        title: "Are you happy with this relationship? ❤️",

        description:
        "Be completely honest with me. There are no wrong answers.",

        type: "choice",

        options: [
            "Yes ❤️",
            "Most of the time 💕",
            "Not always 🥺",
            "I'm not sure 🤍"
        ]
    },

    {
        title: "Why? 💭",

        description:
        "Tell me what makes you feel the way you answered.",

        type: "text"
    },

    {
        title: "What's the best thing about our relationship? ✨",

        description:
        "It could be something big or something really small.",

        type: "text"
    },

    {
        title: "What's one thing you wish I did more often? 🥺",

        description:
        "Something you wish I would do that I don't usually do.",

        type: "text"
    },

    {
        title: "What's your love language? 💌",

        description:
        "Tell me how you most naturally feel loved and appreciated.",

        type: "choice",

        options: [
            "Quality Time 🫂",
            "Words of Affirmation 💌",
            "Acts of Service 🤍",
            "Gifts 🎁",
            "Physical Touch 🫶",
            "Something else 💭"
        ]
    },

    {
        title: "What's your honest opinion about our relationship? ❤️",

        description:
        "Tell me what you genuinely think about where we are.",

        type: "text"
    },

    {
        title: "What's one challenge you think our relationship faces? 🌧️",

        description:
        "Distance, communication, time, school, misunderstandings...",
        
        type: "text"
    },

    {
        title: "How do you think we could solve it together? 🌱",

        description:
        "I want to know what you think we could do better.",

        type: "text"
    },

    {
        title: "What's one memory with me you'll always remember? 🥹",

        description:
        "Tell me about a moment that means something to you.",

        type: "text"
    },

    {
        title: "Is there something you've wanted to tell me? 💭",

        description:
        "Anything you've thought about saying but haven't found the right words for.",

        type: "text"
    }

];


// =========================================
// SCREEN NAVIGATION
// =========================================

function goToScreen(current, next) {

    const currentScreen =
        document.getElementById("screen" + current);

    const nextScreen =
        document.getElementById("screen" + next);


    if (!currentScreen || !nextScreen) {
        return;
    }


    currentScreen.classList.remove("active");

    nextScreen.classList.add("active");

}


// =========================================
// FLOATING HEARTS
// =========================================

function createHeart() {

    const container =
        document.getElementById("hearts");

    if (!container) {
        return;
    }


    const heart =
        document.createElement("div");

    heart.className = "floating-heart";

    const heartChoices = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💓",
        "💞"
    ];

    heart.innerText =
        heartChoices[
            Math.floor(
                Math.random() * heartChoices.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        (14 + Math.random() * 25) + "px";


    heart.style.animationDuration =
        (6 + Math.random() * 7) + "s";


    container.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 14000);

}


setInterval(createHeart, 700);


// =========================================
// SAVE HER NAME
// =========================================

function saveName() {

    const input =
        document.getElementById("herName");

    const value =
        input.value.trim();


    if (value === "") {

        alert(
            "💕 Please enter your name before continuing."
        );

        input.focus();

        return;
    }


    herName = value;


    goToScreen(4, 5);

}


// =========================================
// SAVE BIRTH DATE
// =========================================

function saveBirthDate() {

    const input =
        document.getElementById("birthDate");

    const value =
        input.value;


    if (value === "") {

        alert(
            "🎂 Please enter your birthday before continuing."
        );

        input.focus();

        return;
    }


    birthDate = value;


    goToScreen(5, 6);

}


// =========================================
// START QUESTIONS
// =========================================

function startQuestions() {

    currentQuestion = 0;

    answers = {};

    showQuestion();

}


// =========================================
// SHOW CURRENT QUESTION
// =========================================

function showQuestion() {

    const question =
        questions[currentQuestion];


    const number =
        document.getElementById("questionNumber");

    const title =
        document.getElementById("questionTitle");

    const description =
        document.getElementById("questionDescription");

    const area =
        document.getElementById("questionArea");

    const nextButton =
        document.getElementById("questionNext");


    number.innerText =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;


    title.innerText =
        question.title;


    description.innerText =
        question.description;


    area.innerHTML = "";


    // -----------------------------------------
    // MULTIPLE CHOICE
    // -----------------------------------------

    if (question.type === "choice") {

        question.options.forEach((option, index) => {

            const button =
                document.createElement("button");

            button.className =
                "answer-option";


            button.innerText =
                option;


            button.type =
                "button";


            button.onclick = function () {

                selectChoice(
                    index,
                    option
                );

            };


            area.appendChild(button);

        });


        nextButton.innerText =
            "Continue ➜";

    }


    // -----------------------------------------
    // TEXT ANSWER
    // -----------------------------------------

    if (question.type === "text") {

        const textarea =
            document.createElement("textarea");


        textarea.id =
            "textAnswer";


        textarea.placeholder =
            "Write your answer here... 💭";


        textarea.rows =
            6;


        area.appendChild(textarea);


        nextButton.innerText =
            currentQuestion === questions.length - 1
            ? "Finish Questions 💌"
            : "Continue ➜";

    }


    goToScreen(6, 7);

}


// =========================================
// SELECT CHOICE
// =========================================

function selectChoice(index, text) {

    answers[currentQuestion] =
        text;


    const buttons =
        document.querySelectorAll(
            ".answer-option"
        );


    buttons.forEach(button => {

        button.classList.remove(
            "selected"
        );

    });


    if (buttons[index]) {

        buttons[index].classList.add(
            "selected"
        );

    }

}


// =========================================
// NEXT QUESTION
// =========================================

function nextQuestion() {

    const question =
        questions[currentQuestion];


    // -----------------------------------------
    // TEXT ANSWER
    // -----------------------------------------

    if (question.type === "text") {

        const textarea =
            document.getElementById(
                "textAnswer"
            );


        if (!textarea) {
            return;
        }


        const answer =
            textarea.value.trim();


        if (answer === "") {

            alert(
                "💭 Take your time and write something before continuing."
            );

            textarea.focus();

            return;
        }


        answers[currentQuestion] =
            answer;

    }


    // -----------------------------------------
    // CHOICE ANSWER
    // -----------------------------------------

    if (question.type === "choice") {

        if (
            !answers.hasOwnProperty(
                currentQuestion
            )
        ) {

            alert(
                "💕 Please choose an answer first."
            );

            return;
        }

    }


    // -----------------------------------------
    // LAST QUESTION
    // -----------------------------------------

    if (
        currentQuestion ===
        questions.length - 1
    ) {

        goToScreen(7, 8);

        return;
    }


    // -----------------------------------------
    // NEXT
    // -----------------------------------------

    currentQuestion++;

    showQuestion();

}


// =========================================
// PREPARE RESPONSE DATA
// =========================================

function buildResponseData() {

    return {

        name: herName,

        birthDate: birthDate,

        happyWithRelationship:
            answers[0] || "",

        why:
            answers[1] || "",

        bestThing:
            answers[2] || "",

        wishesYouDidMore:
            answers[3] || "",

        loveLanguage:
            answers[4] || "",

        relationshipOpinion:
            answers[5] || "",

        relationshipChallenge:
            answers[6] || "",

        possibleSolution:
            answers[7] || "",

        favoriteMemory:
            answers[8] || "",

        somethingToSay:
           answers[9] || "",

        somethingYouWantedToTellMe:
           answers[10] || "",

	somethingYouHopeNeverChanges:
    	   answers[11] || "",

        submittedAt:
            new Date().toISOString()

    };

}


// =========================================
// SUBMIT ANSWERS
// =========================================
async function submitAnswers() {

    const response = buildResponseData();

    const formLink =
        "https://docs.google.com/forms/d/e/1FAIpQLSd5GHebQhYXR7VHYm0mRB5n4djf6KuuckBIgsI43mt_3YqWCA/viewform?usp=pp_url";

    const params = new URLSearchParams();

    params.set("entry.173043074", response.name);
    params.set("entry.354886815", response.birthDate);
    params.set("entry.1259382184", response.happyWithRelationship);
    params.set("entry.294470795", response.why);
    params.set("entry.383559031", response.bestThing);
    params.set("entry.409745205", response.wishesYouDidMore);
    params.set("entry.374307295", response.loveLanguage);
    params.set("entry.1225805032", response.relationshipOpinion);
    params.set("entry.156950205", response.relationshipChallenge);
    params.set("entry.1322500029", response.possibleSolution);
    params.set("entry.659443133", response.favoriteMemory);
    params.set("entry.516916737", response.somethingYouWantedToTellMe);
    params.set("entry.1754763034", response.somethingYouHopeNeverChanges);

    const prefilledURL =
        formLink + "&" + params.toString();

    window.open(prefilledURL, "_blank");
}

// =========================================
// GROW ROSE GARDEN
// =========================================

let rosesGrown = 0;


function growGarden() {

    const garden =
        document.getElementById(
            "roseGarden"
        );


    const rose =
        document.createElement("div");


    rose.className =
        "rose";


    rose.innerText =
        "🌹";


    rose.style.left =
        (5 + Math.random() * 90) + "%";


    rose.style.bottom =
        (15 + Math.random() * 35) + "px";


    rose.style.animationDelay =
        (Math.random() * 0.5) + "s";


    garden.appendChild(rose);


    rosesGrown++;


    if (rosesGrown >= 12) {

        const button =
            document.getElementById(
                "gardenContinue"
            );


        button.classList.remove(
            "hidden"
        );

    }

}


// =========================================
// OPEN GIFT
// =========================================

function openGift() {

    const gift =
        document.getElementById(
            "giftBox"
        );


    const hint =
        document.getElementById(
            "giftHint"
        );


    gift.innerText =
        "💥";


    hint.innerText =
        "✨ Surprise! ✨";


    setTimeout(() => {

        createConfetti();

        goToScreen(11, 12);

        createFinalHearts();

    }, 800);

}


// =========================================
// CONFETTI
// =========================================

function createConfetti() {

    const symbols = [
        "❤️",
        "💕",
        "💖",
        "✨",
        "🌹",
        "💗",
        "🎀"
    ];


    for (
        let i = 0;
        i < 120;
        i++
    ) {

        const piece =
            document.createElement("div");


        piece.className =
            "confetti";


        piece.innerText =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        piece.style.left =
            Math.random() * 100 + "vw";


        piece.style.fontSize =
            (10 + Math.random() * 18) + "px";


        piece.style.animationDuration =
            (2 + Math.random() * 4) + "s";


        piece.style.animationDelay =
            Math.random() * 1.5 + "s";


        document.body.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 6500);

    }

}


// =========================================
// FINAL HEARTS
// =========================================

function createFinalHearts() {

    const container =
        document.getElementById(
            "finalHearts"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    const hearts = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💓",
        "💞"
    ];


    for (
        let i = 0;
        i < 12;
        i++
    ) {

        const heart =
            document.createElement("span");


        heart.className =
            "final-heart";


        heart.innerText =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.animationDelay =
            (i * 0.12) + "s";


        container.appendChild(
            heart
        );

    }

}


// =========================================
// PREVENT ACCIDENTAL FORM SUBMISSION
// =========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter" &&
            event.target.tagName === "TEXTAREA"
        ) {

            return;

        }

    }
);


// =========================================
// INITIAL SETUP
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        createHeart();

        createHeart();

        createHeart();

    }
);