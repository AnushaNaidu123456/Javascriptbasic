/*let a=12;  //global scope
var b=34;
const c="anuu"
console.log(a)
console.log(b)
console.log(c)*/

function demo()   ///function scope
{
let a=34;     //variables inside the functions can be executed only indie tht function
let b="anuu"
var c=90;
console.log(a)  //can access global varibales inside and outside the functions
console.log(b)
console.log(c)
}
demo()

//function demo1()   ///function scope
//{
//let a=34;
//let b="anuu"
//var c=90;
//}
//console.log(a)  //variables can be accessed only inside the function ,so u get an error for this
//console.log(b)
//console.log(c)
//demo1()

function demoo()
{
if(true)
{
let j=89;
var p="mudduuu";
const u=90;
}
console.log(p);
}
demoo()