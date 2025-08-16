/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
for(var year = 1; year <= experience; year++){
    startingSalary += startingSalary * 5 / 100;
}
console.log(startingSalary.toFixed(2));