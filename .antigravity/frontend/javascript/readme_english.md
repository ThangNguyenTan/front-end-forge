# JavaScript Interview Questions

![](./assets/js.png)

Developed by Brendan Eich in 1995, JavaScript is one of the most popular programming languages among web developers.

It was created for developing dynamic web pages. A JS program is called a script, which can be attached to any HTML web page. Scripts run automatically when the page is loaded.

Currently, JavaScript can also run on servers or any device with a JavaScript Engine.

Below are some common JavaScript interview questions.

[Coding Questions](./CODING.md)

## Table of Contents

[1. What are the differences between data types in JavaScript?](#1-what-are-the-differences-between-data-types-in-javascript)

[2. Explain Hoisting in JavaScript.](#2-explain-hoisting-in-javascript)

[3. What is the difference between the "==" and "===" operators?](#3-what-is-the-difference-between-the--and---operators)

[4. Explain implicit type conversion in JavaScript.](#4-explain-implicit-type-conversion-in-javascript)

[5. Is JavaScript a statically typed or dynamically typed language?](#5-is-javascript-a-statically-typed-or-dynamically-typed-language)

[6. What is the NaN property in JavaScript?](#6-what-is-the-nan-property-in-javascript)

[7. Explain value assignment vs reference assignment.](#7-explain-value-assignment-vs-reference-assignment)

[8. What is an IIFE in JavaScript?](#8-what-is-an-iife-in-javascript)

[9. Explain about HOC (Higher Order Functions) in JavaScript?](#9-giải-thích-về-hochigher-order-functions-trong-javascript)

[10. Explain about "this"?](#10-giải-thích-về-this)

[11. Explain about the call(), apply() and bind() methods?](#11-giải-thích-về-phương-thức-call-aplly-và-bind)

[12. What is Currying in JavaScript?](#12-currying-trong-javascript-là-gì)

[13. Explain about Scope and Scope Chain?](#13-giải-thích-về-scope-và-scope-chain)

[14. Explain about Closures in JavaScript?](#14-giải-thích-về-closures-trong-javascript)

[15. What is Prototype?](#15-prototype-là-gì)

[16. What is a Callback?](#16-callback-là-gì)

[17. What is Memoization?](#17-memoization-là-gì)

[18. What is Recursion?](#18-đệ-quy-là-gì)

[19. Constructor function in JavaScript](#19-hàm-khởi-tạo-trong-javascript)

[20. What is DOM?](#20-dom-là-gì)

[21. What is an arrow function?](#21-hàm-arrow-là-gì)

[22. The difference between var, let and const variables](#22-sự-khác-biết-của-biến-dùng-var-let-và-const)

[23. What are rest parameters and the spread operator?](#23-tham-số-còn-lại-và-toán-tử-spread-là-gì)

[24. Using Promise in JavaScript](#24-sử-dụng-promise-trong-javascript)

[25. Classes in JavaScript?](#25-lớp-trong-javascript)

[26. What is a generator function?](#26-hàm-generator-là-gì)

[27. Explain WeakSet in JavaScript](#27-giải-thích-weakset-trong-javascript)

[28. Explain WeakMap in JavaScript](#28-giải-thích-weakmap-trong-javascript)

[29. What is object destructuring?](#29-cấu-trúc-đối-tượng-là-gì)

[30. What is the Temporal Dead Zone?](#30-temporal-dead-zone-là-gì)

## Questions for Freshers

### 1. What is the difference between data types in JavaScript?

In JavaScript, data types are divided into two categories: primitive types and objects. To determine the data type of a JavaScript variable, we can use **typeof**.

**Primitive types**

***String*** - represents an array of characters or a string. In JavaScript, a string type can use either double quotes or single quotes.

```js
 var str = "Vivek Singh Bisht"; // using double quotes
 var str2 = 'John Doe'; // using single quotes
```

***Number*** - represents both integers and floating-point numbers.

```js
var x = 3; // integer
var y = 3.6; // floating-point number
```

***BigInt*** - this data type is used to store numbers beyond the limits of the Number type. It can store large integers and is represented by adding “n” to an integer.

```js
var bigInteger =  234567890123456789012345678901234567890;
```

***Boolean*** - logical type, has two values: *true* and *false*. Usually used with conditions.

```js
var a = 2;
var b =  3;
var c =  2;
(a == b) // returns false
(a == c) // returns true
```

***undefined*** - when the value of a variable is not defined.

```js
var x; // x's value is undefined
var y = undefined; // we can also assign a variable to undefined
```

***null*** - represents a null value. Since JavaScript is case-sensitive, null is not the same as ` Null`, `NULL`, or any other variations.

```js
var z = null;
```

***Symbol*** - mới được giới thiệu trong ES6. Nó lưu trữ các giá trị duy nhất và ẩn danh.

```js
var symbol1 = Symbol('symbol');
```

Sử dụng `typeof` để tìm kiểu nguyên thuỷ:

```js
typeof "John Doe" // Returns "string"
typeof 3.14 // Returns "number"
typeof true // Returns "boolean"
typeof 234567890123456789012345678901234567890n // Returns bigint
typeof undefined // Returns "undefined"
typeof null // Returns "object" (đặc trưng của JavaScript)
typeof Symbol('symbol') // Returns Symbol
```

Trong JavaScript nếu dữ liệu không phải là kiểu nguyên thuỷ thì tất cả đều là object.

**Object** dùng để lưu trữ tập hợp dữ liệu

```js
// Tập hợp dữ liệu dạng key-value 

var obj1 = {
   x:  43,
   y:  "Hello world!",
   z: function(){
      return this.x;
   }
}
      
// Tập hợp dữ liệu dạng danh sách
      
var array1 = [5, "Hello", true, 4.1];  
```

### 2. Giải thích về Hoisting trong Javascript?

Hoisting là một hành vi mặc định trong Javascript, nó sẽ chuyển tất cả khai báo biến và hàm lên trên cùng.

![hoisting](./assets/hoisting-in-js.png)

Điều này có nghĩa là bất kể hàm và biến được khai báo ở đâu, chúng cũng sẽ đuọc chuyển lên đầu scope. Scope có thể là toàn cục hoặc cục bộ.

Ví dụ 1:

```js
hoistedVariable = 3;
console.log(hoistedVariable);
// output là 3 vì biến được khởi tạo trước khi khai báo.
var hoistedVariable;
```

Ví dụ 2:

```js
hoistedFunction();  
// Outputs " Hello world! " kể cả khi hàm được khai báo sau khi gọi.

function hoistedFunction(){ 
  console.log(" Hello world! ");
}
```

Example 3:

```js
// Hoisting takes place in the local scope as well
function doSomething(){
  x = 33;
  console.log(x);
  var x;
}
```

*Note*: Variable declarations are hoisted, but variable assignments are not.

```js
var x;
console.log(x); // Output will return "undefined" because the assignment is not hoisted
x = 23;
```

*Note*: To avoid hoisting, you can use "use strict"

```js
"use strict";
x = 23; // Error: x has not been declared
var x; 
```

### 3. What is the difference between the "==" and "===" operators?

Both are used for comparison, but "==" can be used with any data type while "===" is only for the same type.

Example:

```js
var x = 2;
var y = "2";
(x == y)  // Returns true because both have the same value

(x === y) // Returns false because typeof x is "number" and typeof y is "string"
```

### 4. Explanation of type coercion in JavaScript?

Type coercion in JavaScript is the automatic conversion of a value from one data type to another. It occurs when performing an expression with different data types.

**String coercion**

String coercion occurs when using the `+` operator. A number added to a string will be converted to a string.

Example:

```js
var x = 3;
var y = "3";
x + y // Returns "33" 
```

```js
var x = 24;
var y = "Hello";
x + y   // Returns "24Hello";
```

To understand the two examples when we add a number to a string, when JavaScript sees the expression `x+y` with two different types (a number and a string), it converts the number type into a string to perform the operation. After conversion, both variables are strings, and the `+` operation now becomes a string concatenation resulting in the strings "33" and "24Hello".

On the other hand, when performing the `-` operation, the string is implicitly coerced into a number. For example:

```js
var x = 3;
Var y = "3";
x - y    //Returns 0 since the variable y (string type) is converted to a number type
```

**Boolean Type Conversion**

Boolean type conversion occurs when using logical operators, if statements, or loop checks. To understand logical type conversion, we need to understand *truthy* and *falsy* values.

A *truthy* value is something that will be coerced to **true**. A *falsy* value will be coerced to **false**.

All values except `0`, `0n`, `-0`, `""`, `null`, `undefined`, and `NaN` are truthy.

If Statement:

```js
var x = 0;
var y = 23;
        
if(x) { console.log(x) }   // The code inside this block will not run since the value of x is 0 (Falsy)  
        
if(y) { console.log(y) }    // The code inside this block will run since the value of y is 23 (Truthy)
```

Logical Operators:

Logical operators in JavaScript are not like other programming languages, **they do not return true or false, but return an operand**.

OR ( || ) - If the first value is truthy, the first value will be returned; otherwise, it returns the second value.

AND ( && ) - If both values are truthy, the second value will be returned. If the first value is falsy, the first value will be returned, or if the second value is falsy, the second value will be returned.

Example:

```js
var x = 220;
var y = "Hello";
var z = undefined;
        
x || y    // Returns 220 since the first value is truthy
        
x || z   // Returns 220 since the first value is truthy
        
x && y    // Returns "Hello" since both the values are truthy
        
y && z   // Returns undefined since the second value is falsy
        
if (x && y) { 
  console.log("Code runs"); // This block runs because x && y returns "Hello" (Truthy)
}   
        
if (x || z) {
  console.log("Code runs");  // This block runs because x || y returns 220 (Truthy)
}
```

**Equality coercion**

Occurs when performing the "==" operation. Recall that **"==" is used to compare two values of different types**.

In practice, when using "==", an implicit coercion happens, converting all operands to the same type and then comparing them.

Example:

```js
var a = 12;
var b = "12";
a == b // Returns true because both 'a' and 'b' are converted to the same type and then compared. Hence the operands are equal.
```

Implicit coercion does not occur when using "===".

```js
var a = 226;
var b = "226";

a === b // Returns false because coercion does not take place and the operands are of different types. Hence they are not equal.
```

### 5. Is JavaScript a statically-typed or dynamically-typed language?

JavaScript is a dynamically typed language. In a dynamically typed language, the data type of a variable is checked while the program is running, as opposed to a statically typed language, where the data type of a variable is checked at compile time.

![](./assets/static_vs_dynamic_typing.png)

Since JavaScript is a dynamically typed language, a variable can hold any data type. For example:

```js
var a = 23;
var a = "Hello World!";
```

### 6. What is the NaN property in JavaScript?

The NaN property represents a **Not-a-Number** value. It indicates a value that is not a number.

The `typeof` of NaN returns `Number`. To check whether a value is NaN, you can use the `isNaN()` function.

For example:

```js
isNaN("Hello")  // Returns true
isNaN(345)   // Returns false
isNaN('1')  // Returns false, since '1' is converted to Number type which results in 1 (a number)
isNaN(true) // Returns false, since true converted to Number type results in 1 (a number)
isNaN(false) // Returns false
isNaN(undefined) // Returns true
```

### 7. Explanation of value assignment and reference assignment?

In JavaScript, primitive data types are assigned by value, while object types are assigned by reference.

First, we need to understand what happens when we create a variable and assign a value to it.

```js
var x = 2;
```

In the example above, we create a variable `x` and assign it the value "2". The `=` operator allocates some space in memory to store the value "2" and returns the location specified in memory. Therefore, the variable `x` above points to the memory location rather than directly pointing to the value 2.

Assignment behaves differently when working with primitive types and object types.

**Assignment with primitive types**

![](./assets/passed_by_value.png)

```js
var y = 234;
var z = y;
```

In this example, the first line assigns a value to `y` which is a primitive type, then in the second line, the value of `y` is assigned to `z`. The assignment allocates a new space in memory and returns its address. Therefore, the variable `z` does not point to the location of variable `y`; instead, it points to the new space in memory.

```js
var y = #8454; // y pointing to address of the value 234

var z = y; 
        
var z = #5411; // z pointing to a completely new address of the value 234
        
// Changing the value of y
y = 23;
console.log(z);  // Returns 234, since z points to a new address in the memory so changes in y will not affect z
```

From the example above, we can see that primitive data types when assigned to another variable are passed by value. Instead of just assigning the same address to another variable, the value is copied and a new memory space is created.

**Assignment with object types**

![](./assets/passed_by_reference.png)

```js
var obj = { name: "Vivek", surname: "Bisht" };

var obj2 = obj;
```

In the above example, the assignment directly transfers the position of the variable `obj` to the variable `obj2`. In other words, the reference of the variable `obj` is passed to the variable `obj2`.

```js
var obj = #8711;  // obj pointing to address of { name: "Vivek", surname: "Bisht" }

var obj2 = obj;
        
var obj2 = #8711; // obj2 pointing to the same address 
        
        
// changing the value of obj1
        
obj1.name = "Akki";
        
console.log(obj2);
        
// Returns {name:"Akki", surname:"Bisht"} since both the variables are pointing to the same address.
```

From the above example, we can see that when passing object data types, direct assignment transfers the address (reference).

Therefore, object data types are always passed by reference.

### 8. What is IIFE in JavaScript?

An Immediately Invoked Function (IIFE) is a function that runs immediately after it is defined.

The syntax of an IIFE:

```js
(function(){ 
  // Do something;
})();
```

To understand IIFE, first we need to understand the two parentheses added to create an IIFE.

The first parenthesis:

```js
(function (){
   //Do something;
})
```

When executing JavaScript code, whenever the compiler encounters the word "function" it assumes we are declaring a function. Therefore, if we do not use parentheses, the compiler will report an error because it thinks we are declaring a function and according to the syntax, functions are required to have a name.

To avoid errors, we add parentheses to let the compiler know that this is not a function declaration but a function expression.

The second set of parentheses:

```js
(function (){
  //Do something;
})();
```

From the definition of IIFE, we know that the code will run immediately as soon as it is declared. A function only runs when it is called. If we do not call it, we only get the function declaration.

Therefore, to call the function, we use the second set of parentheses.

### 9. Explain HOC (Higher Order Functions) in JavaScript?

Functions that operate on other functions by using them as parameters or return values are called Higher Order Functions - HOC. For example:

```js
function higherOrder(fn) {
  fn();
}
     
higherOrder(function() { console.log("Hello world") }); 
```

```js
function higherOrder2() {
  return function() {
    return "Do something";
  }
}
        
var x = higherOrder2();
x()   // Returns "Do something"
```

### 10. Explain "this"?

The keyword "this" in JavaScript refers to an object that has a function as a property.

The value of "this" depends on the object calling the function.

Suppose we have the following code:

```js
function doSomething() {
  console.log(this);
}
        
doSomething();
```

According to the definition, this refers to an object that has the function as a property. So in the code above, the function is a property of which object?

Because the function is called from the global context, **the function will be a property of the global object**. Therefore, if we run the code in a browser, the result will be the **window object**.

Example 2:

```js
var obj = {
    name:  "vivek",
    getName: function(){
    console.log(this.name);
  }
}
        
obj.getName();
```

In this code, the `getName` function is a property of `obj`. Therefore, **this** will reference the `obj` object, and the output will be "vivek".

Example 3:

```js
var obj = {
    name:  "vivek",
    getName: function(){
    console.log(this.name);
  }
        
}
        
var getName = obj.getName;
        
var obj2 = {name:"akshay", getName };
obj2.getName();
```

The output will be "akshay". Although the `getName` function was declared in the `obj` object, at the time of the call, `getName()` is a property of `obj2`, so "this" will reference `obj2`.

A simple way to understand "this" is, whenever a function is called, check the object before the dot. The value of `this` will always be the object before the dot.

If there is no object as in Example 1, the value will be the global object.

Example 4:

```js
var obj1 = {
    address : "Mumbai,India",
    getAddress: function(){
    console.log(this.address); 
  }
}
       
var getAddress = obj1.getAddress;
var obj2 = {name:"akshay"};
obj2.getAddress();   
```

The result will be an error because the this keyword references the `obj2` object, but `obj2` does not have the “address” property, so the `getAddress` function will throw an error.

### 11. Explanation of the call(), apply(), and bind() methods

#### call()

This is a predefined method in JavaScript.

This method calls a function by specifying the owning object.

Example 1:

```js
function sayHello(){
  return "Hello " + this.name;
}
        
var obj = {name: "Sandy"};
        
sayHello.call(obj);
        
// Returns "Hello Sandy"
```

The call() method allows one object to use a method of another object.

Example 2:

```js
var person = {
  age: 23,
  getAge: function(){
    return this.age;
  }
}
        
var person2 = {age:  54};
person.getAge.call(person2);
        
// Returns 54  
```

call() accepts parameters:

```js
function saySomething(message){
  return this.name + " is " + message;
}
        
var person4 = {name:  "John"};
        
saySomething.call(person4, "awesome");
// Returns "John is awesome"   
```

#### apply()

Similar to the call() method. The difference is that **call() accepts separate parameters, while apply() accepts parameters as an array**.

```js
function saySomething(message){
  return this.name + " is " + message;
}
        
var person4 = {name:  "John"};
        
saySomething.apply(person4, ["awesome"]);
```

#### bind()

This method returns a new function in which the value of "this" is bound to the owning object provided as a parameter.

Example:

```js
var bikeDetails = {
    displayDetails: function(registrationNumber,brandName){
    return this.name+ " , "+ "bike details: "+ registrationNumber + " , " + brandName;
  }
}
        
var person1 = {name:  "Vivek"};
        
var detailsOfPerson1 = bikeDetails.displayDetails.bind(person1, "TS0122", "Bullet");
        
// Binds the displayDetails function to the person1 object
        
        
detailsOfPerson1();
// Returns Vivek, bike details: TS0452, Thunderbird
```

### 12. Currying trong JavaScript là gì?

Currying là một kỹ thuật nâng cao để biến đổi một hàm với n tham số, thành n hàm với một tham số duy nhất.

Ví dụ:

```js
function add (a) {
  return function(b){
    return a + b;
  }
}

add(3)(4)
```

Trong ví dụ trên, ta có hàm `f(a,b)` sau khi currying ta đã biến đổi nó thành `f(a)(b)`.

Bằng cách sử dụng kỹ thuật currying, chúng ta không thay đổi chức năng của một hàm, mà chỉ thay đổi cách nó được gọi.

```js
function multiply(a,b){
  return a*b;
}

function currying(fn){
  return function(a){
    return function(b){
      return fn(a,b);
    }
  }
}

var curriedMultiply = currying(multiply);

multiply(4, 3); // Returns 12

curriedMultiply(4)(3); // Also returns 12
```

Như ta có thể thấy trong đoạn code trên, chúng ta đã chuyển đổi hàm `multiply(a, b)` thành một hàm `curriedMultiply`, nhận một tham số tại một thời điểm.

### 13. Giải thích về Scope và Scope Chain?

Scope in JS determines the accessibility of variables and functions in different parts of a piece of code.

In general, Scope indicates the range where our variables and functions can or cannot be accessed. There are 3 types of scope in JS:

- Global Scope
- Local or Function Scope
- Block Scope

#### Global Scope

Variables or functions declared in the global namespace have global scope, meaning that all variables and functions with global scope can be accessed from anywhere within the code.

```js
var globalVariable = "Hello world";

function sendMessage(){
  return globalVariable; // can access globalVariable since it's written in global space
}

function sendMessage2(){
  return sendMessage(); // Can access sendMessage function since it's written in global space
}

sendMessage2();  // Returns “Hello world”
```

#### Function Scope

Any variable or function declared inside a function has function scope, meaning that all variables and functions declared inside a function can be accessed from anywhere within the function but not outside it.

```js
function awesomeFunction(){
  var a = 2;

  var multiplyBy2 = function(){
    console.log(a*2); // Can access variable "a" since a and multiplyBy2 both are written inside the same function
  }
}
console.log(a); // Throws reference error since a is written in local scope and cannot be accessed outside

multiplyBy2(); // Throws reference error since multiplyBy2 is written in local scope
```

#### Block Scope

Block Scope is related to variables declared with let and const. Variables declared with var do not have block scope.

Block scope tells us that any variable declared inside a `{}` block can only be accessed inside that block and cannot be accessed outside of it.

```js
{
  let x = 45;
}

console.log(x); // Gives reference error since x cannot be accessed outside of the block

for(let i=0; i<2; i++){
  // do something
}

console.log(i); // Gives reference error since i cannot be accessed outside of the for loop block
```

#### Scope Chain

The JavaScript Engine also uses scope to find variables. For example:

```js
var y = 24;

function favFunction(){
  var x = 667;
  var anotherFavFunction = function(){
    console.log(x); // Does not find x inside anotherFavFunction, so looks for variable inside favFunction, outputs 667
  }

  var yetAnotherFavFunction = function(){
    console.log(y); // Does not find y inside yetAnotherFavFunction, so looks for variable inside favFunction and does not find it, so looks for variable in global scope, finds it and outputs 24
  }

  anotherFavFunction();
  yetAnotherFavFunction();
}

favFunction();
```

As you can see in the code above, if the JavaScript engine does not find a variable in the function scope, it will try to check the variable in the outer scope. If the variable does not exist in the outer scope, it will try to find the variable in the global scope.

If the variable is also not found in the global space, a reference error will be thrown.

### 14. Explanation of Closures in JavaScript?

Closures are the ability of a function to remember variables and functions declared outside of its scope.

```js
var Person = function(pName){
  var name = pName;

  this.getName = function(){
    return name;
  }
}

var person = new Person("Neelesh");
console.log(person.getName());
```

Understand closures through the following example:

```js
function randomFunc(){
  var obj1 = {name:"Vivian", age:45};

  return function(){
    console.log(obj1.name + " is "+ "awesome"); // Has access to obj1 even when the randomFunc function is executed

  }
}

var initialiseClosure = randomFunc(); // Returns a function

initialiseClosure(); 
```

In the code above:

The `randomFunc()` function is executed and returns a function when we perform the assignment:

```js
var initialiseClosure = randomFunc();
```

The returned function is executed when we call `initialiseClosure`:

```js
initialiseClosure();
```

The result will be "Vivian is awesome". This happens because of closure.

When the `randomFunc()` function runs, it sees that the returned function is using the variable `obj1` inside it:

```js
console.log(obj1.name + " is "+ "awesome");
```

Therefore, `randomFunc()`, instead of destroying the value of `obj1` after execution, will keep the value in memory for further reference. This is why the returned function can use variables declared outside its scope even after the function has been executed.

**This capability of a function to store a variable for further reference even after it has been executed is called a Closure.**

### 15. What is a Prototype?

All JavaScript objects inherit properties from a **prototype**.

For example:

The Date object inherits properties from the Date prototype.

The Math object inherits properties from the Math prototype.

The Array object inherits properties from the Array prototype.

At the top of the chain is `Object.prototype`. Every prototype inherits properties and methods from `Object.prototype`.

A prototype is a blueprint of an object. A prototype allows us to use properties and methods on an object even if those properties and methods do not exist on the current object.

![](./assets/object_prototype.png)

For example:

```js
var arr = [];
arr.push(2);

console.log(arr); // Outputs [2]
```

In the code above, you can see that we have not defined any property or method called push on the array `arr`, but the JavaScript engine does not throw an error.

The reason is the use of prototypes. As previously discussed, Array objects inherit properties from the Array prototype.

The JavaScript engine sees that the `push` method does not exist on the current array object, so it looks for the `push` method inside the Array prototype and it finds the method.

Whenever a property or method is not found on the current object, the JavaScript engine will always look in its prototype and if it still does not exist, it will look inside the prototype of the prototype, and so on.

### 16. What is a Callback?

A callback is a function that will be executed after another function has been executed.

In JavaScript, functions are considered **first-class citizens**, meaning they can be used as parameters of another function, can be returned by another function, and can be used as a property of an object.

Functions used as parameters for another function are called callback functions.

Example:

```js
function divideByHalf(sum){
  console.log(Math.floor(sum / 2));
}

function multiplyBy2(sum){
  console.log(sum * 2);
}

function operationOnSum(num1,num2,operation){
  var sum = num1 + num2;
  operation(sum);
}

operationOnSum(3, 3, divideByHalf); // Outputs 3

operationOnSum(5, 5, multiplyBy2); // Outputs 20
```

In the code above, we are performing operations on the sum of two numbers.

The `operationOnSum` function takes 3 parameters, `num1`, `num2`, and `operation` which will be applied to their sum (callback).

Both `divideByHalf` and `multiplyBy2` functions are used as callback functions in the code above.

These callback functions are only executed after the `operationOnSum` function has been executed.

Therefore, a callback is a function that will be executed after another function has been executed.

### 17. What is Memoization?

Memoization is a form of caching in which the return value of a function is stored in a cache based on its parameters. If the parameters of that function do not change, the cached version of the function will be returned.

We can understand memoization by converting a simple function into a memoized function:

```js
function addTo256(num){
  return num + 256;
}

addTo256(20); // Returns 276
addTo256(40); // Returns 296
addTo256(20); // Returns 276
```

In the code above, we wrote a function that adds a parameter to 256 and returns it.

When calling the `addTo256` function again with the same parameter ("20" in the example above), we are recalculating the result for the same parameter.

Calculating the result with the same parameter is not a big issue in the example above, but imagine if the function performs some heavy work. Recalculating the result repeatedly with the same parameter would lead to a waste of time.

This is where memoization comes in. By using memoization, we can store (cache) computed results based on parameters. If the same parameter is used again when calling the function, instead of recalculating the result, we directly return the stored value (cached).

Let's convert the `addTo256` function above into a memoized function:

```js
function memoizedAddTo256(){
  var cache = {};

  return function(num){
    if(num in cache){
      console.log("cached value");
      return cache[num]

}
    else{
      cache[num] = num + 256;
      return cache[num];
    }
  }
}

var memoizedFunc = memoizedAddTo256();

memoizedFunc(20); // Normal return
memoizedFunc(20); // Cached return
```

In the above code, if we run the `memoizedFunc` function with the same parameter, instead of recalculating the result, it will return the result stored in the cache.

*Note* Although using memoization saves time, it leads to higher memory consumption because we are storing all computed results.

### 18. What is recursion?

Recursion is a technique of repeatedly performing an operation by self-calling the function repeatedly until it reaches the result.

```js
function add(number) {
  if (number <= 0) {
    return 0;
  } else {
    return number + add(number - 1);
  }
}

add(3) => 3 + add(2)
          3 + 2 + add(1)
          3 + 2 + 1 + add(0)
          3 + 2 + 1 + 0 = 6  
```

Example of a recursive function:

The following function calculates the sum of all elements in an array using recursion:

```js
function computeSum(arr){
  if(arr.length === 1){
    return arr[0];
  }
  else{
    return arr.pop() + computeSum(arr);
  }
}

computeSum([7, 8, 9, 99]); // Returns 123
```

### 19. Constructor functions in JavaScript

Constructor functions are used to create objects in JavaScript.

When do we use constructor functions?

If we want to create multiple objects with the same properties and methods, constructor functions are used.

*Note* - The name of a constructor function must always be written in PascalCase: each word must start with a capital letter.

Example:

```js
function Person(name, age, gender){
  this.name = name;
  this.age = age;
  this.gender = gender;
}


var person1 = new Person("Vivek", 76, "male");
console.log(person1);

var person2 = new Person("Courtney", 34, "female");
console.log(person2);
```

In the code above, we created a constructor function named `Person`.

Whenever we want to create a new object of type `Person`,

We need to create it using the `new` keyword:

```js
var person3 = new Person("Lilly", 17, "female");
```

The line of code above will create a new object of type `Person`.

Constructor functions allow us to group similar objects together.

### 20. What is the DOM?

DOM stands for Document Object Model.

DOM is the programming interface for XML and HTML documents.

When the browser tries to display an HTML document, it creates an object based on the HTML document called the DOM. Using this DOM, we can manipulate or change different elements within the HTML document.

Example of how HTML code is converted into DOM:

![](./assets/dom.png)

## Questions for the Experiencer

### 21. What is an arrow function?

Arrow functions were introduced in ES6 version of JavaScript.

They provide a new and shorter syntax for function declarations. Arrow functions can be used as a function expression. We will compare regular function declarations with arrow functions.

```js
// Traditional Function Expression
var add = function(a,b){
  return a + b;
}

// Arrow Function Expression
var arrowAdd = (a,b) => a + b;
```

Hàm arrow khai báo mà không cần từ khoá `function`. Nếu nó chỉ trả về một biểu thức hàm thì ta không cần sử dụng từ khoá `return` như trong ví dụ trên. Ngoài ra, đối với các hàm chỉ có một dòng, có thể bỏ qua dấu ngoặc nhọn `{}`.

```js
// Traditional function expression
var multiplyBy2 = function(num){
  return num * 2;
}
// Arrow function expression
var arrowMultiplyBy2 = num => num * 2;
```

Nếu hàm chỉ nhận một tham số, ta có thể bỏ dấu ngoặc đơn xung quanh nó như ví dụ trên.

```js
var obj1 = {
  valueOfThis: function(){
    return this;
  }
}
var obj2 = {
  valueOfThis: ()=>{
    return this;
  }
}

obj1.valueOfThis(); // Will return the object obj1
obj2.valueOfThis(); // Will return window/global object
```

Sự khác biệt lớn nhất giữa nhất giữa hàm truyền thống với arrow, là ở từ khoá **this**.

Như định nghĩa, từ khoá this tham chiếu đến đối tượng chứa hàm được gọi.

Như bạn có thể thấy, `obj1.valueOfThis()` trả về `obj1`, vì từ khoá `this` tham chiếu đến đối tượng chứa hàm đang gọi.

Còn ở hàm arrow, không có ràng buộc nào của từ khóa this.

Từ khoá this trong hàm arrow, không tham chiếu đến đối tượng đang gọi nó. Nó kế thừa giá trị của nó từ phạm vi cha là `window object` trong trường hợp này. 

Do đó, trong đoạn code trên, `obj2.valueOfThis()` trả về window object.

### 22. Sự khác biết của biến dùng var, let và const

Since ES6, the keywords let and const have been added for declaring variables.

| keyword | const | let | var |
|---------|-------|-----|-----|
|global scope | no | no | yes |
|function scope | yes | yes | yes |
|block scope | yes | yes | no |
|can be reassigned | no | yes | yes | 

Let's look at some examples:

```js
var variable1 = 23;

let variable2 = 89;

function catchValues(){
  console.log(variable1);
  console.log(variable2);

// Both the variables can be accessed anywhere since they are declared in the global scope
}

window.variable1; // Returns the value 23

window.variable2; // Returns undefined   
```

Variables declared with the `let` keyword in the global scope will operate similarly to variables declared with the `var` keyword in the global scope.

Variables declared in the global scope with var and let can be accessed from anywhere in the code.

However, there is a difference!

Variables declared with var in the global scope are added to the window/global object. Therefore, they can be accessed using `window.variableName`.

Meanwhile, variables declared with let are not added to the global object, so trying to access those variables using `window.variableName` will result in an error.

**var and let in function scope**

```js
function varVsLetFunction(){
  let awesomeCar1 = "Audi";
  var awesomeCar2 = "Mercedes";
}

console.log(awesomeCar1); // Throws an error
console.log(awesomeCar2); // Throws an error
```

Variables declared in function scope using `var` and `let` work exactly the same way, meaning they cannot be accessed from outside the scope.

```js
{
  var variable3 = [1, 2, 3, 4];
}

console.log(variable3); // Outputs [1,2,3,4]

{
  let variable4 = [6, 55, -1, 2];
}

console.log(variable4); // Throws error

for(let i = 0; i < 2; i++){
  //Do something
}

console.log(i); // Throws error

for(var j = 0; j < 2; i++){
  // Do something
}

console.log(j) // Outputs 2
```

In JavaScript, a block means code written inside curly braces `{}`.

Variables declared with the var keyword do not have block scope. This means a variable declared inside a block scope `{}` using var is the same as declaring a variable in the global scope.

Variables declared with the let keyword inside a block scope cannot be accessed from outside the block.

#### const

Variables with the const keyword work exactly like a variable declared with let with one difference: any variable declared with const is a constant, meaning it cannot be reassigned.

```js
const x = {name:"Vivek"};

x = {address: "India"}; // Throws an error

x.name = "Nikhil"; // No error is thrown

const y = 23;

y = 44; // Throws an error
```

In the above code, although we can change the value of a property inside a variable declared with const, we cannot completely reassign the variable itself.

### 23. What are rest parameters and the spread operator?

Both were introduced in ES6

#### Rest parameters (...)

They provide an improved way to handle function parameters.

Using the *rest parameter* syntax, we can create functions that can accept a variable number of arguments.

Any number of arguments will be converted into an array using the *rest parameter*.

It also helps to unpack all or some parts of the arguments.

*Rest parameters* can be used by applying three dots (...) before the parameters.

```js
function extractingArgs(...args){
  return args[1];
}

// extractingArgs(8,9,1); // Returns 9

function addAllArgs(...args){
  let sumOfArgs = 0;
  let i = 0;
  while(i < args.length){
    sumOfArgs += args[i];
    i++;
  }
  return sumOfArgs;
}

addAllArgs(6, 5, 7, 99); // Returns 117
addAllArgs(1, 3, 4); // Returns 8
```

*Note* Rest parameters should be used as the last parameter of a function

```js
// Incorrect way to use rest parameter
function randomFunc(a,...args,c){
//Do something
}

// Correct way to use rest parameter
function randomFunc2(a,b,...args){
//Do something
}
```

#### Spread operator (...)

Although the syntax of the spread operator is the same as the rest parameter, the spread operator is used to expand elements of an iterable object. The spread operator is used in statements, expressions, or when calling a function.

```js
function addFourNumbers(num1,num2,num3,num4){
  return num1 + num2 + num3 + num4;
}`

let fourNumbers = [5, 6, 7, 8];


addFourNumbers(...fourNumbers);
// Spreads [5,6,7,8] as 5,6,7,8

let array1 = [3, 4, 5, 6];
let clonedArray1 = [...array1];
// Spreads the array into 3,4,5,6
console.log(clonedArray1); // Outputs [3,4,5,6]


let obj1 = {x:'Hello', y:'Bye'};
let clonedObj1 = {...obj1}; // Spreads and clones obj1
console.log(obj1);

let obj2 = {z:'Yes', a:'No'};
let mergedObj = {...obj1, ...obj2}; // Spreads both the objects and merges it
console.log(mergedObj);
// Outputs {x:'Hello', y:'Bye', z:'Yes', a:'No'};
```

*Note* the difference between rest parameters and the spread operator.
- Rest parameters are used to capture an indefinite number of parameters into an array, while the spread operator takes an array/object and spreads it.
- Rest parameters are used for function declarations while the spread operator is used for function calls.

### 24 Using Promise in JavaScript

**Promise is used for handling asynchronous operations in JavaScript**

Before promises, callbacks were used for asynchronous operations. But callbacks have their limits; if too many callbacks are used, the code becomes hard to manage.

A promise object has 4 states:

- **Pending**: the initial state, which means the promise is neither fulfilled nor rejected, it's pending.
- **Fulfilled**: this state means the asynchronous operation has completed successfully.
- **Rejected**: this state means the operation has failed for some reason.
- **Settled**: this state indicates the promise has either been rejected or fulfilled.

A promise is created using the Promise constructor method, which takes a callback function with two parameters, `resolve` and `reject`, respectively.

![](./assets/js_promise_resolve_reject.png)

- **resolve** is the function called when the asynchronous operation is successfully completed.
- **reject** is the function called when the operation fails due to some error.

Example:

Promises are used for asynchronous operations such as server requests. To make it easy to understand, let's take an example with an operation to calculate the sum of three elements.

```js
function sumOfThreeElements(...elements){
  return new Promise((resolve,reject)=>{
    if(elements.length > 3 ){
      reject("Only three elements or less are allowed");
    }
    else{
      let sum = 0;
      let i = 0;
      while(i < elements.length){
        sum += elements[i];
        i++;
      }
      resolve("Sum has been calculated: "+sum);
    }
  })
}
```

In the code above, we are calculating the sum of three elements. If the length of the element array is greater than 3, the promise will be rejected; otherwise, the promise will be resolved and the sum will be returned.

We can use any promise by attaching `then()` and `catch()` methods to the promise object.

![](./assets/js_promise_then_catch.png)

- **then()** is accessed when the promise result is *fulfilled*.
- **catch()** is accessed when the promise result is *rejected*.

Example:

```js
sumOfThreeElements(4, 5, 6)
.then(result=> console.log(result))
.catch(error=> console.log(error));
// In the code above, the promise is fulfilled so the then() method gets executed

sumOfThreeElements(7, 0, 33, 41)
.then(result => console.log(result))
.catch(error=> console.log(error));
// In the code above, the promise is rejected hence the catch() method gets executed
```

### 25. Lớp trong JavaScript?

Được thêm vào ở phiên bản ES6, các lớp không là gì ngoài các cú pháp tuyệt vời cho các hàm khởi tạo.

Chúng cung cấp một cách mới để khai báo các hàm khởi tạo trong javascript.

Dưới đây là các ví dụ về cách các lớp được khai báo và sử dụng:

```js
// Before ES6 version, using constructor functions
function Student(name,rollNumber,grade,section){
  this.name = name;
  this.rollNumber = rollNumber;
  this.grade = grade;
  this.section = section;
}

// Way to add methods to a constructor function
Student.prototype.getDetails = function(){
  return 'Name: ${this.name}, Roll no: ${this.rollNumber}, Grade: ${this.grade}, Section:${this.section}';
}


let student1 = new Student("Vivek", 354, "6th", "A");
student1.getDetails();
// Returns Name: Vivek, Roll no:354, Grade: 6th, Section:A

// ES6 version classes
class Student{
  constructor(name,rollNumber,grade,section){
    this.name = name;
    this.rollNumber = rollNumber;
    this.grade = grade;
    this.section = section;
  }

// Methods can be directly added inside the class
  getDetails(){
    return 'Name: ${this.name}, Roll no: ${this.rollNumber}, Grade:${this.grade}, Section:${this.section}';
  }
}

let student2 = new Student("Garry", 673, "7th", "C");
student2.getDetails();
// Returns Name: Garry, Roll no:673, Grade: 7th, Section:C
```

Things to remember about classes:
- Unlike functions, classes are not hoisted. They need to be declared before use.
- A class can inherit properties and methods from another class using the `extends` keyword.
- All syntax inside a class must follow strict mode (`use strict`). Errors will occur if the strict mode rules are not followed. 

### 26. What is a generator function?

Introduced in ES6, a generator function is a special type of function.

**It can be paused in the middle and then resumed from where it left off.**

A generator function is declared using the **function *** keyword:

```js
function* genFunc(){
  // Perform operation
}
```

In regular functions, we use `return` to return a value, and once the `return` statement is executed, the function execution stops.

```js
function normalFunc(){
  return 22;
  console.log(2); // This line of code does not get executed
}
```

But with generator functions, when called they do not execute the code immediately; instead, they return a **generator** object. This generator object handles the execution:

```js
function* genFunc(){
  yield 3;
  yield 4;
}
genFunc(); // Returns Object [Generator] {}
```

Đối tượng generator bao gồm một phương thức được gọi là `next()`, phương thức này khi được gọi sẽ thực thi code cho đến câu lệnh `yield` gần nhất và trả về giá trị `yield`.

Ví dụ: nếu ta chạy phương thức `next()` trên đoạn code trên:

```js
genFunc().next(); // Returns {value: 3, done:false}
```

Như ta có thể thấy phương thức `next()` trả về một đối tượng bao gồm thuộc tính `value` và `done`.

- Thuộc tính value đại diện cho giá trị thu được.
- Thuộc tính done cho ta biết code của hàm đã hoàn thành hay chưa. (Trả về true nếu kết thúc).

Các hàm generator được sử dụng để trả về các vòng lặp. Hãy xem một ví dụ trong đó một vòng lặp được trả về:

```js
function* iteratorFunc() {
  let count = 0;
  for (let i = 0; i < 2; i++) {
      count++;
      yield i;
  }
  return count;
}

let iterator = iteratorFunc();
console.log(iterator.next()); // {value:0,done:false}
console.log(iterator.next()); // {value:1,done:false}
console.log(iterator.next()); // {value:2,done:true}
```

Như bạn có thể thấy trong đoạn code trên, dòng cuối cùng trả về `done: true`, vì code này đạt đến cuối hàm.

### 27. Giải thích WeakSet trong JavaScript

Trong Javascript, Set là tập hợp các phần tử đơn nhất và có thứ tự.

Like Set, WeakSet is also a collection of unique and ordered elements. But there are a few differences:
- WeakSet only contains objects and no other types.
- An object inside a WeakSet has a weak reference. This means that if the object inside the WeakSet has no references, it will be garbage collected.
- Unlike Set, WeakSet only has three methods: add(), delete(), and has().

```js
const newSet = new Set([4, 5, 6, 7]);
console.log(newSet); // Outputs Set {4,5,6,7}

const newSet2 = new WeakSet([3, 4, 5]); //Throws an error

let obj1 = {message:"Hello world"};
const newSet3 = new WeakSet([obj1]);
console.log(newSet3.has(obj1)); // true
```

### 28. Explanation of WeakMap in JavaScript

In JS, Map is used to store key-value pairs. The key-value pairs can be primitive types or objects.

WeakMap is similar to Map with a few differences:
- Keys and values in WeakMap must be objects.
- If there is no reference to the object, the object will be garbage collected.

```js
const map1 = new Map();
map1.set('Value', 1);

const map2 = new WeakMap();
map2.set('Value', 2.3); // Throws an error

let obj = {name:"Vivek"};
const map3 = new WeakMap();
map3.set(obj, {age:23});
```

### 29. What is object destructuring?

Object destructuring is a new way to extract elements from an object or an array.

Before ES6:

```js
const classDetails = {
  strength: 78,
  benches: 39,
  blackBoard:1
}

const classStrength = classDetails.strength;
const classBenches = classDetails.benches;
const classBlackBoard = classDetails.blackBoard;
```

A similar example using object destructuring:

```js
const classDetails = {
  strength: 78,
  benches: 39,
  blackBoard: 1
}

const {strength: classStrength, benches: classBenches, blackBoard: classBlackBoard} = classDetails;

console.log(classStrength); // Outputs 78
console.log(classBenches); // Outputs 39
console.log(classBlackBoard); // Outputs 1
```

As everyone can see, by using object destructuring, we have extracted all elements inside an object in a single line of code.

If we want our new variable to have the same name as the property of an object, we can omit the colon:

```js
const {strength: strength} = classDetails;
// The above line of code can be written as:
const {strength} = classDetails;
```

#### Array Destructuring:

Before ES6:

```js
const arr = [1, 2, 3, 4];
const first = arr[0];
const second = arr[1];
const third = arr[2];
const fourth = arr[3];
```

After ES6:

```js
const arr = [1, 2, 3, 4];
const [first, second, third, fourth] = arr;

console.log(first); // Outputs 1
console.log(second); // Outputs 2
console.log(third); // Outputs 3
console.log(fourth); // Outputs 4
```

### 30. What is the Temporal Dead Zone?

The Temporal Dead Zone is a behavior that occurs with variable declarations using **let** or **const**.

It is the behavior that happens when we access a variable before it is initialized.

Example:

```js
x = 23; // Gives reference error

let x;


function anotherRandomFunc(){
  message = "Hello"; // Throws a reference error

  let message;
}
anotherRandomFunc();
```

Trong đoạn code trên, cả trong global scope và function scope, ta đang cố gắng truy cập các biến chưa được khai báo. Đây được gọi là Temporal Dead Zone.