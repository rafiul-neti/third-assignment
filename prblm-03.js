/** Problem -03 ( Medicine Planner ) */
var lastDay = 31 ;
//write your code here
let day = 1;
while(day <= lastDay){
    
    if(day % 3 === 0){
        console.log(day + ' - '+'medicine')
    } else{
        console.log(day + ' - ' + 'rest')
    }
    day++
}