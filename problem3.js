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

