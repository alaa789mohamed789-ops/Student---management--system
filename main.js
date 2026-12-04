//   Student Class
class Student {
    // Private Fields
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;
    // Constructor
    constructor(name, grade1, grade2, grade3, attendance) {
        if (!name || name.trim() === "") {
            throw new Error("Please enter student name");
        }
        this.#name = name.trim();
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }
    // Getters
    get name() {
        return this.#name;
    }
    get grade1() {
        return this.#grade1;
    }
    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Setters
    set grade1(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Grade 1 must be between 0 and 100");
        }

        this.#grade1 = Number(value);
    }
    set grade2(value) {
        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Grade 2 must be between 0 and 100");
        }

        this.#grade2 = Number(value);
    }

    set grade3(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Grade 3 must be between 0 and 100");
        }

        this.#grade3 = Number(value);
    }

    set attendance(value) {

        if (value === "" || !Number.isFinite(Number(value)) ||
            Number(value) < 0 || Number(value) > 100) {

            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = Number(value);
    }

    // Calculate Average
    get average() {

        return (
            this.#grade1 +
            this.#grade2 +
            this.#grade3
        ) / 3;
    }
}



//  Students Array

let studentsList = [];

//  DOM Elements

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudent");
const mercyCommitteeBtn = document.getElementById("mercyCommittee");

const errorMessage = document.getElementById("errorMessage");
const studentsDisplay = document.getElementById("studentsList");
const finalReport = document.getElementById("finalReport");



// Add Student


addStudentBtn.addEventListener("click", function () {

    try {

        errorMessage.textContent = "";

        // Create Student Object
        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // Add Student To Array
        studentsList.push(student);

        // Display Student
        const listItem = document.createElement("li");

        listItem.className = "list-group-item";

        listItem.textContent =
            `${student.name} - Average: ${student.average.toFixed(2)}`;

        studentsDisplay.appendChild(listItem);

        // Clear Inputs
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        // Update Report
        finalReport.textContent =
            "Please generate the report again.";

    }

    catch (error) {

        errorMessage.textContent = error.message;

    }

});
mercyCommitteeBtn.addEventListener("click", function () {

    errorMessage.textContent = "";

    // Filter Students Between 40 And 49
    const strugglingStudents = studentsList.filter(student => {

        return student.average >= 40 &&
               student.average <= 49;

    });
    if (strugglingStudents.length === 0) {

        finalReport.innerHTML = `
            <div class="alert alert-info">
                No struggling students found.
            </div>
        `;

        return;
    }
    // Map: Add 5 Mercy Marks
    const updatedStudents = strugglingStudents.map(student => {

        return {

            name: student.name,
            oldAverage: student.average,
            newAverage: student.average + 5

        };

    });
    // Reduce: Calculate Total
    const totalAverage = updatedStudents.reduce(
        (total, student) => {

            return total + student.newAverage;

        },
        0
    );
    // Calculate General Average
    const generalAverage =
        totalAverage / updatedStudents.length;
    // Display Students Details
    const studentsHTML = updatedStudents.map(student => {

        return `
            <li class="list-group-item">

                <strong>${escapeHTML(student.name)}</strong>

                <br>

                Old Average:
                ${student.oldAverage.toFixed(2)}

                <br>

                New Average:
                ${student.newAverage.toFixed(2)}

            </li>
        `;

    }).join("");

    // Final Report
    finalReport.innerHTML = `

        <div class="alert alert-success">

            <h5>Mercy Committee Report</h5>

            <p>
                Number of Struggling Students:
                <strong>${updatedStudents.length}</strong>
            </p>

            <p>
                General Average After Mercy:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>

        </div>

        <h6>Students Details:</h6>

        <ul class="list-group">
            ${studentsHTML}
        </ul>

    `;

});

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}