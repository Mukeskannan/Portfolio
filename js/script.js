const roles = [
    "Backend Developer",
    "Linux Learner",
    "AI Enthusiast",
    "Agentic AI Explorer",
    "Java Developer"
];

const roleText = document.getElementById("role-text");

let index = 0;

function changeRole() {

    roleText.style.opacity = 0;

    setTimeout(() => {

        index = (index + 1) % roles.length;

        roleText.textContent = roles[index];

        roleText.style.opacity = 1;

    }, 500);
}

setInterval(changeRole, 2500);

/* ===================== */
/* CONTACT FORM */
/* ===================== */

const purpose =
document.getElementById("purpose");

const projectField =
document.getElementById("projectField");

purpose.addEventListener(
"change",
function(){

    if(this.value === "project"){

        projectField.style.display = "block";

    }else{

        projectField.style.display = "none";

    }

});
async function loadCodingStats() {

    const response =
        await fetch(
            "http://localhost:8080/api/coding-stats"
        );

    const data =
        await response.json();

    document.getElementById(
        "leetcode-count"
    ).innerText =
    data.leetcode;

    document.getElementById(
        "hackerrank-count"
    ).innerText =
    data.hackerrank;

    document.getElementById(
        "codechef-count"
    ).innerText =
    data.codechef;

    document.getElementById(
        "total-count"
    ).innerText =
    data.total;
}

loadCodingStats();

document
.getElementById("contactForm")
.addEventListener(
"submit",
async function(e){

    e.preventDefault();

    const data = {

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        mobile:
        document.getElementById("mobile").value,

        purpose:
        document.getElementById("purpose").value,

        projectDescription:
        document.getElementById(
        "projectDescription"
        ).value
    };

    const response =
    await fetch(
    "http://localhost:8080/api/contact",
    {
        method:"POST",

        headers:{
            "Content-Type":
            "application/json"
        },

        body:
        JSON.stringify(data)
    });

    if(response.ok){

        alert(
        "Message Sent Successfully!"
        );

        document
        .getElementById(
        "contactForm"
        )
        .reset();
    }
});