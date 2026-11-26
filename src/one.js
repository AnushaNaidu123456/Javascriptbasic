console.log("Hello world");
document.write("<h1><i>this is anuu</i></h2>");
const a=10
console.log(a);
const b=20
console.log(b);
let c=3089089.0987;
console.log(typeof(c));
let d='jshjds';
console.log(typeof(d));
let e=true;
console.log(typeof(e));
let f=4<10;
f=null;
console.log(f,typeof(f));
let g=6782n;
console.log(typeof(g));
let h=d+c;
console.log(h,typeof(h));
let i=d-c;
console.log(i,typeof(i))


let array=[12,45,'anu',"abhii",887.90]
console.log(array);
document.write(array)
let person={
Name:"anu",
name:{
fname:'Anusha',
lname:'naidu',
address:{
location:'yelahanka',
pin:562
},
},
age:21,
branch:'cse'
}
console.log(person);
document.write(person);
console.log(person.Name)
console.log(person.name)
console.log(person["age"])
console.log(person.name.lname)
console.log(person.name.address.location)

//Object inside array
let arrays=[12,45,'anu',"abhii",887.90,{name:"Anusha ",age:21,address:{location:'Hosahalli',pincode:562157},}]
console.log(arrays)
console.log(arrays[5].address.location)

//arrays inside objects
let persons={
age:21,
branch:"Cse",
names:['Anu','naidu','Anusha'],
branch:['cse','ece','aiml']
}
console.log(persons)
console.log(persons.names)
console.log(persons.names[2])
console.log(persons.branch)

