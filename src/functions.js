function demo()
{
document.write("Hello babyy <br>")
}
function add(a,b)
{
document.write(a+b +'<br>')
}
function sub(a,b)
{
return a-b;
}
function mul(a,b)
{
document.write(a*b +"<br>")
}
demo()
add(56,89)
document.write(sub(56,35) +"<br>")
mul(23,56)


//function expression
let a=function name()
{
document.write("Anushaaa <br>")
}
a()
let b=function name(name)
{
document.write("hello "+name+'<br>')
}
let name=prompt('enter ur name:')
b(name)
let c=function name(name)
{
document.write("hello "+name +'<br>')
}
c("Anushaaa")
let d= function()
{
document.write("Heloooooo")
}
d()