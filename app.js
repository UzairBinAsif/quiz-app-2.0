let mockData = [
    {
        qName : "q1",
        name : "HTML stands for:",
        choice1 : "Hybrid Transformer Modeling Language",
        choice2 : "Hyper Text Marking Language",
        choice3 : "Hyper Text Markup Language",
        choice4 : "Hyoto Tokyo Maldives Larkana"
    },
    {
        qName : "q2",
        name : "Which tag is used to create a hyperlink in HTML?",
        choice1 : "<link>",
        choice2 : "<a>",
        choice3 : "<href>",
        choice4 : "<hyper>"
    },
    {
        qName : "q3",
        name : "Which HTML tag is used to insert a line break?",
        choice1 : "<break>",
        choice2 : "<br>",
        choice3 : "<lb>",
        choice4 : "<hr>"
    },
    {
        qName : "q4",
        name : "CSS stands for:",
        choice1 : "Cascading System Sheets",
        choice2 : "Central Style Syntax",
        choice3 : "Cascading Style Sheets",
        choice4 : "Computer Styling System"
    },
    {
        qName : "q5",
        name : "Which property is used to change text color in CSS?",
        choice1 : "font-color",
        choice2 : "text-color",
        choice3 : "color",
        choice4 : "foreground"
    },
    {
        qName : "q6",
        name : "Which CSS property controls the size of text?",
        choice1 : "font-size",
        choice2 : "text-style",
        choice3 : "size",
        choice4 : "font-weight"
    },
    {
        qName : "q7",
        name : "JavaScript is:",
        choice1 : "A styling language",
        choice2 : "A markup language",
        choice3 : "A programming language",
        choice4 : "A database language"
    },
    {
        qName : "q8",
        name : "Which symbol is used for comments in JavaScript?",
        choice1 : "//",
        choice2 : "<!-- -->",
        choice3 : "#",
        choice4 : "/* */"
    },
    {
        qName : "q9",
        name : "Which method is used to print something to the console in JS?",
        choice1 : "print()",
        choice2 : "console.print()",
        choice3 : "console.log()",
        choice4 : "log.console()"
    },
    {
        qName : "q10",
        name : "Which HTML tag is used to load JavaScript?",
        choice1 : "<javascript>",
        choice2 : "<script>",
        choice3 : "<js>",
        choice4 : "<code>"
    },
    {
        qName : "q11",
        name : "Which CSS property sets the background color?",
        choice1 : "bg-color",
        choice2 : "backgroundColor",
        choice3 : "background-color",
        choice4 : "bg"
    },
    {
        qName : "q12",
        name : "How do you declare a variable in JavaScript?",
        choice1 : "var name;",
        choice2 : "variable name;",
        choice3 : "v name;",
        choice4 : "let var;"
    },
    {
        qName : "q13",
        name : "Which tag is used to create an ordered list?",
        choice1 : "<ol>",
        choice2 : "<ul>",
        choice3 : "<list>",
        choice4 : "<order>"
    },
    {
        qName : "q14",
        name : "Which attribute is used in HTML to add inline CSS?",
        choice1 : "style",
        choice2 : "css",
        choice3 : "stylesheet",
        choice4 : "inline"
    },
    {
        qName : "q15",
        name : "Which operator is used to compare both value and type in JavaScript?",
        choice1 : "==",
        choice2 : "=",
        choice3 : "===",
        choice4 : "!=="
    }
];

let answers = {
    q1 : "Hyper Text Markup Language",
    q2 : "<a>",
    q3 : "<br>",
    q4 : "Cascading Style Sheets",
    q5 : "color",
    q6 : "font-size",
    q7 : "A programming language",
    q8 : "//",
    q9 : "console.log()",
    q10 : "<script>",
    q11 : "background-color",
    q12 : "var name;",
    q13 : "<ol>",
    q14 : "style",
    q15 : "==="
};

let percentage;
let totalMarks = 0;
let MarksObtained = 0;
let userAnswers = Object()
let iscalled = false

let uiQuestion = document.getElementById("uiQuestion")
let uiChoices = document.getElementsByClassName("uiChoices")
let progress = document.getElementsByClassName("progress-bar")[0]

uiQuestion.innerHTML = mockData[0].name
for (var i = 0; i < uiChoices.length; i++) {
    uiChoices[i].innerText = mockData[0][`choice${i+1}`]
}

let count = 0
function nextQuestion() {
    if (event.target.innerText == "Finish") {
        compileResult()
    } else {
        if (count < mockData.length) {
            var checkedChoice;
            for (var i = 0; i < uiChoices.length; i++) {
                if (uiChoices[i].className.includes("active")) {
                    checkedChoice = uiChoices[i]
                }
            }
            
            try {
                for (var i = 0; i < uiChoices.length; i++) {
                    if (answers[`q${count+1}`] == checkedChoice.innerText) {
                        checkedChoice.style.backgroundColor = "green"
                    } else {
                        checkedChoice.style.backgroundColor = "red"
                    }
                }
            } catch (e) {}
                
            if (checkedChoice) {
                userAnswers[`q${count+1}`] = checkedChoice.innerText
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Please select an option"
                  });
                return 
            }
        }

        setTimeout(() => {
            checkedChoice.style.backgroundColor = ""
            if (count < mockData.length - 1) {
                count++
                uiQuestion.innerHTML = mockData[count].name
                
                for (var i = 0; i < uiChoices.length; i++) {
                    uiChoices[i].className = uiChoices[i].className.replace(" active", "")
                    uiChoices[i].innerText = mockData[count][`choice${i+1}`]
                }
                progress.style.width = `${(count / (mockData.length - 1)) * 100}%`
            }
        }, 500);
        
        if (count == mockData.length - 1) {
            event.target.className = event.target.className.replace("outline-primary", "success")
            event.target.innerText = "Finish"
            event.target.style.display = "none"
            document.getElementById("finish").style.display = "block"
        }
    }
}

function prevQuestion() {
    if (count > 0) {
        count--
        uiQuestion.innerHTML = mockData[count].name

        for (var i = 0; i < uiChoices.length; i++) {
            uiChoices[i].innerText = mockData[count][`choice${i+1}`]
        }
    }
}

function checkActive(x) {
    let choices = uiChoices
    for (var i = 0; i < choices.length; i++) {
        choices[i].className = choices[i].className.replace(" active", "")
    }
    x.className += " active"
}

function compileResult() {
    if (!iscalled == true) {
    let uiPer = document.getElementById("uiPercentage")
    let totMarks = document.getElementById("uiTotalMarks")
    let marksObt = document.getElementById("uiMarksObtained")

    for (var i = 0; i < mockData.length; i++) {
        if (answers[`q${i+1}`] == userAnswers[`q${i+1}`]) {
            MarksObtained += 1
        }
        totalMarks += 1
    }
    percentage = (MarksObtained / totalMarks) * 100
    
    uiPer.innerText = `${percentage}%`
    totMarks.innerText = totalMarks
    marksObt.innerText = MarksObtained
    iscalled = true
    }
}

function hideUi(id1, id2) {
    document.getElementById(id1).classList.add("d-none")
    document.getElementById(id2).classList.remove("d-none")
}