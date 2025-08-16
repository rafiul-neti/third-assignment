/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var uniqueName = student.name;
var uniqueRoll = student.roll;
var uniqueDept = student.department;
var uniqueId = uniqueName + uniqueRoll + '.' + uniqueDept + '@' + 'ph' + '.' + 'ac' + '.' + 'bd';


console.log(uniqueId);