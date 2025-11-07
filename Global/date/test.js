
//hoisting() Function expressions: are treated like variable declarations. The variable holding the function expression is hoisted, but the function's value (the expression itself) is not assigned until that line of code is executed.



// hoisting()
var hoisting = function(){
    console.log("hello")
}

demo() // Function declarations: are fully hoisted, meaning both the function name and its body are moved to the top of the scope. This allows you to call the function before its declaration.


function demo(){
    console.log('just like function')
}
function demo1(){
    console.log(a)




    var a = 12
}
demo1()
// function demo2(){
//     console.log(a)
//     let a = 12
// }
// demo2()
function demo3(){
    const a = 12
    console.log(a)
}
demo3()


function Person(name , age){
    this.name = name;
    this.age= age;
  
}

const myName = new Person("avanish", 23)

console.log(myName.name)
console.log(myName.age)







class कार {
  
  constructor(ब्रांड, मॉडल) {
    
    this.ब्रांड = ब्रांड;
    this.मॉडल = मॉडल;
    this.किताबें = []; 
  }
}