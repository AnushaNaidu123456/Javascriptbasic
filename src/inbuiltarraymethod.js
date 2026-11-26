let array=[73,587,98,65,32,45,6,20]
let arrays=[1,3,4,5,6,[76,67],6,4,3,[4,9,9]]
let b=["anuu","naiduu",23]
document.write(array +",<br>")
array.push(78)
document.write(array+"<br>")
array.unshift(28)
document.write(array+"<br>")
array.pop()
document.write(array+"<br>")
array.shift()
document.write(array+"<br>")
//document.write(array.join(" - ") +"<br>")
//document.write(typeof(array.join()) +"<br>")
//document.write(array.concat(b) +'<br>')
//document.write(array.slice(4,10) +'<br>')
array.splice(1,2,20)
document.write(array +'<br>')
document.write(array.reverse() +'<br>')
document.write(arrays.flat()+'<br>')
console.log(arrays.flat())
/*array.forEach(function(a)
{
console.log(a)
document.write(a +"<br>")
}
)
arrays.forEach((a)=>console.log(a))*/
//let a=array.filter(function(n)
//{
//return n%2==0;
//}
//)
//document.write(a +"<br")
let a=array.filter(n=>n%2==0)
document.write(a +"<br>")
let c=a.map(n=>n*2)
document.write(c +'<br>')

let d=c.reduce((a,b)=>a+b,0)
document.write(d +"<br>")

//let c=arrays.filter(n=>n%2==0)
//document.write(c +"<br>")
