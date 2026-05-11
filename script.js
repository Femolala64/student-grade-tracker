"use strict";
// this array holds all stduents
let students = [];

// a coutnter that bives every stduent a unique ID
let nextId = 1;

// grab all elemtents we need
const addBtn = document.getElementById("addBtn");
const studentName = document.getElementById("studentName");
const studentGrade = document.getElementById("studentGrade");
const studentBody = document.getElementById("studentBody");
const averageDisplay = document.getElementById("averageDisplay");

// function to add student
function addStudent() {
  // read input
  let name = studentName.value.trim();
  let grade = Number(studentGrade.value);

  //   validate input
  if (name === "") {
    alert("Please enter student name ");
    return;
  }
  // validate Grade
  if (grade < 0 || grade > 100) {
    alert("Grade must be between 0 & 100");
    return;
  }

  //   student object
  let newStudent = {
    id: nextId,
    name: name,
    grade: grade,
  };

  //   push into the earlier declared empty array
  students.push(newStudent);
  
  //   increase Id counter for the next student
  nextId++;

  //   clear student input
  studentName.value = "";
  studentGrade.value = "";

  // redraw table
  renderStudents();
}

// function to delete student
function deleteStudent(id) {
  // filter() keeps only students whose id does NOT match
  students = students.filter(function (student) {
    return student.id !== id;
  });

  // Redraw the table
  renderStudents();
}

// function to calculate student
function calculateAverage() {
  // if there is no student
  if (students.length === 0) {
    return 0;
  }

  //   add up all grades
  let total = 0;
  for (let i = 0; i < students.length; i++) {
    total = total + students[i].grade;
  }

  //   calculate for average
  let average = total / students.length;
  //   round to 2 decimal point
  return Math.round(average * 100) / 100;
}

// function to render student
function renderStudents() {
  // calculate current average
  let average = calculateAverage();

  //   clear the table body first
  studentBody.innerHTML = "";

  // update the average display
  if (studentGrade === 0) {
    averageDisplay.textContent = "N/A";
  } else {
    averageDisplay.textContent = average;
  }
  // Loop through every student and create a row
  for (let i = 0; i < students.length; i++) {
    let student = students[i];
    //   crearte new row for the table
    let row = document.createElement("tr");

    // highlight row if above average
    if (student.grade > average) {
      row.className = "above-average";
    }

    //   fill the row with the data got from the above calculation
    row.innerHTML =
      "<td>" +
      (i + 1) +
      "</td>" +
      "<td>" +
      student.name +
      "</td>" +
      "<td>" +
      student.grade +
      "</td>" +
      "<td><button class='delete-btn' onclick='deleteStudent(" +
      student.id +
      ")'>Delete</button></td>";

    // add row to the table body
    studentBody.appendChild(row);
  }

  // save to localStorage every time we render
  localStorage.setItem("students", JSON.stringify(students));
  localStorage.setItem("nextId", nextId);
}

// function to load from local storage
function loadFromStorage() {
  let savedStudents = localStorage.getItem("students");
  let savedId = localStorage.getItem("nextId");

  if (savedStudents) {
    students = JSON.parse(savedStudents);
  }

  if (savedId) {
    nextId = Number(savedId);
  }

  renderStudents();
}

// When Add Student button is clicked, run addStudent
addBtn.addEventListener("click", addStudent);

// When the page loads, load any saved data
loadFromStorage();
