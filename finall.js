/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here
var getAsset = area / 2;

console.log(getAsset);


/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here
if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle");
} else {
  console.log("Chocolate");
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 6;
//write your code here

for (var startingDate = 1; startingDate <= lastDay; startingDate += 1) {
  if (startingDate % 3 === 0) {
    var takeMedicine = startingDate + " - medicine";
    console.log(takeMedicine);
  } else {
    var takeRest = startingDate + " - rest";
    console.log(takeRest);
  }
}



/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if((fileName[0] === ("#")) || fileName.includes(".pdf") || (fileName.includes(".docx"))){
    console.log("Store")
}
else{
    console.log("Delete")
}


/** Problem 05 - ( PH Email Generator )  */
var student = { name: "mewo" , roll: 96 ,department: "cse"  };

//write your code here

var sName = student["name"];
var sRoll = student["roll"];
var sDepartment = student["department"];

var studentEmail = `${sName}${sRoll}.${sDepartment}@ph.ac.bd`;

console.log(studentEmail);



/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var currentYearTotal = startingSalary;

for (var year = 1; year <= experience; year++) {
  var interest = currentYearTotal * (5 / 100);
  currentYearTotal = currentYearTotal + interest;
}

presentSalary = currentYearTotal.toFixed(2);

console.log(presentSalary);
