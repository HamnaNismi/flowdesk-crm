const scrollBtn = document.getElementById("scrollBtn");

scrollBtn.addEventListener("click", function () {

    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
});

const questions = document.querySelectorAll(".faq-question");

questions.forEach(function (question) {

    question.addEventListener("click", function () {

        const answer = this.nextElementSibling;

        document.querySelectorAll(".faq-answer").forEach(function (item) {

            if (item !== answer) {
                item.style.display = "none";
            }

        });

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});