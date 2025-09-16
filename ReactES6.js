// What is ES6?
// ES6 stands for ECMAScript 6.

// ECMAScript was created to standardize JavaScript, and ES6 is the 6th version of ECMAScript, it was published in 2015, and is also known as ECMAScript 2015.




// Classes
// ES6 introduced classes.

// A class is a type of function, but instead of using the keyword function to initiate it, we use the keyword class, and the properties are assigned inside a constructor() 
// method.


class car{
    constructor(my_car)
    {
        this.carname = my_car;
    }
}
const mycar = new car("Ford");


// _______________________________________________________________________________


// Arrow Functions


// normal function   

function hello(){
    console.log("Hello World");
    
}


hello();


// insted of this we can use arrow function



const hello2 = () => {
    console.log("Hello World"); 
}

// _____________________________________________________________________________________________________

// Variables
// Before ES6 there was only one way of defining your variables: with the var keyword.
//  If you did not define them, they would be assigned to the global object.
//   Unless you were in strict mode, then you would get an error if your variable
//   s were undefined.

// Now, with ES6, there are three ways of defining your variables: var, let, and const.





// If you use var outside of a function, it belongs to the global scope.

// If you use var inside of a function, it belongs to that function.

// If you use var inside of a block, i.e. a for loop, the variable is still available outside of that block.



// ______________________________________________________________________________________________




// The map() Method
// The map() method creates a new array with the results of calling a function for every array element. 




const number = [4,6,,7,8,9];
const squarearray = number.map((num)=> num*num);
console.log(squarearray);



// ___________________________________________________________________________





// Destructuring in React
// Destructuring is a JavaScript feature that allows you to extract values from objects or arrays into distinct variables. In React, it's commonly used with props, hooks, and state management.

// Note: Destructuring makes React code cleaner an




const employee ={
    id:110,
    name:'prince',
    age:21
}

console.log(employee.name);
console.log(employee['name']);

// insted of this we can use destructuring

let  {id,name,age} = employee;

console.log('name');
console.log(age);



// __________________________________________________________________


// Spread Operator
// The JavaScript spread operator (...) allows us to quickly copy all or part of an existing array or object into another array or object.



const arr1=[1,3,5]
const arr2=[7,9,10]

const mergerdArray=[...arr1,...arr2]

console.log(mergerdArray);



// _____________________________________________________________________


// Ternary Operator
// The ternary operator is a simplified conditional operator like if / else.



// normal case

if (authenticated) {
  renderApp();
} else {
  renderLogin();
}

authenticated ? renderApp() : renderLogin();   // ternary operator case 


// normal case
n=4
if (n%2==0){
    console.log("even");        
}
else{
    console.log("odd");
}


console.log(num%2==0 ? 'Even' : 'Odd');    // ternary operator case





// ______________________________________________________________________________________________




// Template Strings
// Template strings allow you to write strings that span multiple lines and include embedded expressions:




name = "John"
console.log('Hi',name);
console.log(`Hi ${name}`);

