/** Problem 05 - ( PH Email Generator )  */
var student = { name: "mewo" , roll: 96 ,department: "cse"  };

//write your code here

var sName = student["name"];
var sRoll = student["roll"];
var sDepartment = student["department"];

var studentEmail = `${sName}${sRoll}.${sDepartment}@ph.ac.bd`;

console.log(studentEmail);


