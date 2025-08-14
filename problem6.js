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
