// ==========================================
// CHAPTER 14 - 16: ARRAYS (COMPLETE FIXED CODE)
// ==========================================

// Question 1: Future student array (Literal notation)
var studentNamesLiteral = [];

// Question 2: Future student array (Object notation)
var studentNamesObject = new Array();

// Question 3: String Array
var fruits = ["Apple", "Mango", "Banana"];
console.log(fruits);

// Question 4: Numbers Array
// FIX: Numbers ko real numbers ki tarah bager quotes ke rakhna behtar hai
var numbers = [1, 2, 3];
console.log(numbers);

// Question 5: Boolean Array
var flags = [true, false, true];
console.log(flags); // FIX: 'onsole.log' ko sahi karke 'console.log' kiya

// Question 6: Mixed Array
var data = ["Ahmed", 25, true];
console.log(data);

// Question 7: Qualifications list
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h3>Qualifications:</h3>");
document.write("1) " + qualifications[0] + "<br>");
document.write("2) " + qualifications[1] + "<br>");
document.write("3) " + qualifications[2] + "<br>");
document.write("4) " + qualifications[3] + "<br>");
document.write("5) " + qualifications[4] + "<br>");
document.write("6) " + qualifications[5] + "<br>");
document.write("7) " + qualifications[6] + "<br>");
document.write("8) " + qualifications[7] + "<br>");
document.write("<br><hr>");

// Question 8: Student Scores & Percentages
var studentsList = ["Ali", "Ahmed", "Sara"];
var scoresList = [420, 380, 450];
var totalMarks = 500;

document.write("<h3>Student Scores & Percentages</h3>");
document.write(studentsList[0] + " scored " + scoresList[0] + " and percentage is " + (scoresList[0] / totalMarks) * 100 + "%<br>");
document.write(studentsList[1] + " scored " + scoresList[1] + " and percentage is " + (scoresList[1] / totalMarks) * 100 + "%<br>");
document.write(studentsList[2] + " scored " + scoresList[2] + " and percentage is " + (scoresList[2] / totalMarks) * 100 + "%<br>");
document.write("<br><hr>");

// Question 9: Color Array Methods (unshift, push, shift, pop, splice)
var colors = ["Red", "Green", "Blue"];
document.write("<h3>Original Colors</h3>");
document.write(colors + "<br><br>");

var addStart = prompt("Enter color to add at beginning:");
if (addStart) colors.unshift(addStart);
document.write("<b>After adding at beginning:</b> " + colors + "<br><br>");

var addEnd = prompt("Enter color to add at end:");
if (addEnd) colors.push(addEnd);
document.write("<b>After adding at end:</b> " + colors + "<br><br>");

colors.unshift("Yellow", "Orange");
document.write("<b>After adding 2 more colors at beginning:</b> " + colors + "<br><br>");

colors.shift();
document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

colors.pop();
document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

var index = prompt("Enter index where you want to add color:");
var colorName = prompt("Enter color name:");
if (index !== null && colorName) colors.splice(index, 0, colorName);
document.write("<b>After adding at custom index:</b> " + colors + "<br><br>");

var delIndex = prompt("Enter index to delete color(s):");
var delCount = prompt("How many colors you want to delete:");
if (delIndex !== null && delCount) colors.splice(delIndex, delCount);
document.write("<b>After deleting from custom index:</b> " + colors + "<br><hr>");

// Question 10: Array Sorting
var studentScores = [320, 230, 480, 120];
document.write("<h3>Array Sorting</h3>");
document.write("Original Scores: " + studentScores + "<br>");
studentScores.sort(function(a, b) {
  return a - b;
});
document.write("Sorted Scores (Ascending): " + studentScores + "<br><hr>");

// Question 11: Phone Manufacturers Dropdown
document.write("<h3>Question 11: Phone Manufacturers Dropdown</h3>");
var phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<label for='manufacturers'>Choose a manufacturer: </label>");
document.write("<select id='manufacturers'>");
document.write("<option value='" + phoneManufacturers[0] + "'>" + phoneManufacturers[0] + "</option>");
document.write("<option value='" + phoneManufacturers[1] + "'>" + phoneManufacturers[1] + "</option>");
document.write("<option value='" + phoneManufacturers[2] + "'>" + phoneManufacturers[2] + "</option>");
document.write("<option value='" + phoneManufacturers[3] + "'>" + phoneManufacturers[3] + "</option>");
document.write("<option value='" + phoneManufacturers[4] + "'>" + phoneManufacturers[4] + "</option>");
document.write("<option value='" + phoneManufacturers[5] + "'>" + phoneManufacturers[5] + "</option>");
document.write("</select>");
document.write("<br><br><hr>");

// Question 12: Multi-dimensional Array Initialization
document.write("<h3>Question 12: Multi-dimensional Array Initialization</h3>");
var multiArray = [[], [], []];
document.write("Multi-dimensional array initialized successfully.<br><br><hr>");

// Question 13: Matrix Layout Display
document.write("<h3>Question 13: Matrix Layout Display</h3>");
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
document.write(matrix[0].join(" ") + "<br>");
document.write(matrix[1].join(" ") + "<br>");
document.write(matrix[2].join(" ") + "<br>");
document.write("<br><hr>");

// Question 14: FIFO (First In First Out) Queue
document.write("<h3>Question 14: FIFO (First In First Out) Queue</h3>");
var fifoQueue = [];
fifoQueue.push("keyboard");
fifoQueue.push("mouse");
fifoQueue.push("printer");
fifoQueue.push("monitor");

document.write("<b>Devices in Queue:</b> " + fifoQueue.join(", ") + "<br><br>");
var firstOut = fifoQueue.shift();
document.write("Out:<br>" + firstOut + "<br>");
var secondOut = fifoQueue.shift();
document.write("Out:<br>" + secondOut + "<br>");
var thirdOut = fifoQueue.shift();
document.write("Out:<br>" + thirdOut + "<br>");
var fourthOut = fifoQueue.shift();
document.write("Out:<br>" + fourthOut + "<br>");
document.write("<br><hr>");

// Question 15: LIFO (Last In First Out) Stack
document.write("<h3>Question 15: LIFO (Last In First Out) Stack</h3>");
var lifoStack = [];
lifoStack.push("keyboard");
lifoStack.push("mouse");
lifoStack.push("printer");
lifoStack.push("monitor");

document.write("<b>Devices in Stack:</b> " + lifoStack.join(", ") + "<br><br>");
var lifo1 = lifoStack.pop();
document.write("Out:<br>" + lifo1 + "<br>");
var lifo2 = lifoStack.pop();
document.write("Out:<br>" + lifo2 + "<br>");
var lifo3 = lifoStack.pop();
document.write("Out:<br>" + lifo3 + "<br>");
var lifo4 = lifoStack.pop();
document.write("Out:<br>" + lifo4 + "<br>");
document.write("<br><br>");