# ES6 Interview Questions

![](./assets/es6.jpg)
## What is ES6?

ECMAScript, or ES6, was published in June 2015. It was later renamed to ECMAScript 2015. Full web browser support for the language is still not complete, although support for the main features is in place. Major web browsers support some features of ES6. However, software called transpilers can be used to convert ES6 code into ES5, as ES5 is better supported in most browsers.

## Table of Contents

[1. What are the key features of ES6?](#1-what-are-the-key-features-of-es6)

[2. How does ES6 support object-oriented programming?](#2-how-does-es6-support-object-oriented-programming)

[3. What is the difference between ES5 and ES6?](#3-what-is-the-difference-between-es5-and-es6)

[4. What is the difference between let and const?](#4-what-is-the-difference-between-let-and-const)

[5. Discuss arrow functions.](#5-discuss-arrow-functions)

[6. When should you not use arrow functions?](#6-when-should-you-not-use-arrow-functions)

[7. What is a generator function?](#7-what-is-a-generator-function)

[8. What is the spread operator in ES6?](#8-what-is-the-spread-operator-in-es6)

[9. Explain destructuring in ES6.](#9-explain-destructuring-in-es6)

[10. What is a Promise in ES6?](#10-promise-trong-es6-l%C3%A0-g%C3%AC)

[11. Explain about the Rest parameter in ES6?](#11-gi%E1%BA%A3i-th%C3%ADch-v%E1%BB%81-rest-parameter-trong-es6)

[12. Discuss template literal in ES6?](#12-th%E1%BA%A3o-lu%E1%BA%ADn-v%E1%BB%81-template-literal-trong-es6)

[13. Advantages of class in ES6?](#13-%C6%B0u-%C4%91i%E1%BB%83m-c%E1%BB%A7a-class-trong-es6)

[14. How to create a class in ES6](#14-c%C3%A1ch-t%E1%BA%A1o-class-trong-es6)

[15. What is a class expression?](#15-bi%E1%BB%83u-th%E1%BB%A9c-l%E1%BB%9Bp-l%C3%A0-g%C3%AC)

[16. What is a default parameter?](#16-tham-s%E1%BB%91-m%E1%BA%B7c-%C4%91%E1%BB%8Bnh-l%C3%A0-g%C3%AC)

[17. What do you understand about IIFE?](#17-b%E1%BA%A1n-hi%E1%BB%83u-g%C3%AC-v%E1%BB%81-iife)

[18. The states of a Promise in ES6?](#18-c%C3%A1c-tr%E1%BA%A1ng-th%C3%A1i-c%E1%BB%A7a-promise-trong-es6)

[19. Default Export and Named Export in ES6?](#19-export-default-v%C3%A0-name-export-trong-es6)

[20. Which keyword is used for inheritance in ES6?](#20-t%E1%BB%AB-kho%C3%A1-n%C3%A0o-d%C3%B9ng-cho-k%E1%BA%BF-th%E1%BB%ABa-trong-es6)

[21. What are Bubbling and Capturing?](#21-bubbling-v%C3%A0-capturing-l%C3%A0-g%C3%AC)

[22. The difference between for...of and for...in?](#22-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-forof-v%C3%A0-forin)

[23. What is Symbol in ES6?](#23-symbol-trong-es6-l%C3%A0-g%C3%AC)

[24. What is Babel?](#24-babel-l%C3%A0-g%C3%AC)

[25. Names of array methods in ES6](#25-t%C3%AAn-c%C3%A1c-ph%C6%B0%C6%A1ng-th%E1%BB%A9c-m%E1%BA%A3ng-c%C3%B3-trong-es6)

[26. Names of string functions in ES6?](#26-t%C3%AAn-c%C3%A1c-h%C3%A0m-chu%E1%BB%97i-c%C3%B3-trong-es6)

[27. Compare ES5 and ES6 code for creating and destructuring objects?](#27-so-s%C3%A1nh-code-es5-v%C3%A0-es6-cho-t%E1%BA%A1o-v%C3%A0-t%C3%A1ch-%C4%91%E1%BB%91i-t%C6%B0%E1%BB%A3ng)

[28. Swapping with Destructuring Assignment?](#28-ho%C3%A1n-v%E1%BB%8B-v%E1%BB%9Bi-destrucuring-assignment)

[29. Result of the spread operator in the code below?](#29-k%E1%BA%BFt-qu%E1%BA%A3-c%E1%BB%A7a-to%C3%A1n-t%E1%BB%AD-spread-%E1%BB%9F-code-b%C3%AAn-d%C6%B0%E1%BB%9Bi)

[30. Prototype Design Pattern with ES6?](#30-prototype-design-pattern-v%E1%BB%9Bi-es6)

[31. What is WeakMap in ES6? How is it different from Map?](#31-weakmap-trong-es6-l%C3%A0-g%C3%AC-n%C3%B3-kh%C3%A1c-map-nh%C6%B0-th%E1%BA%BF-n%C3%A0o)

[32. Advantages of constructor functions using arrow syntax?](#32-l%E1%BB%A3i-th%E1%BA%BF-c%E1%BB%A7a-h%C3%A0m-kh%E1%BB%9Fi-t%E1%BA%A1o-v%E1%BB%9Bi-c%C3%BA-ph%C3%A1p-arrow)

[33. What is the Temporal Dead Zone?](#33-temporal-dead-zone-l%C3%A0-g%C3%AC)

[34. Difference between Set and WeakSet in ES6?](#34-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-set-v%C3%A0-weakset-trong-es6)

[35. What is Proxy in ES6?](#35-proxy-trong-es6-l%C3%A0-g%C3%AC)

[36. Difference between const and Object.freeze()?](#36-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-const-v%C3%A0-objectfreeze)

[37. Why does this code snippet not work as an IIFE? What needs to be modified for it to be classified as an IIFE?](#37-t%E1%BA%A1i-sao-%C4%91o%E1%BA%A1n-code-n%C3%A0y-kh%C3%B4ng-ho%E1%BA%A1t-%C4%91%E1%BB%99ng-nh%C6%B0-m%E1%BB%99t-iife-%C4%91i%E1%BB%81u-g%C3%AC-c%E1%BA%A7n-%C4%91%C6%B0%E1%BB%A3c-s%E1%BB%ADa-%C4%91%E1%BB%95i-%C4%91%E1%BB%83-n%C3%B3-%C4%91%C6%B0%E1%BB%A3c-ph%C3%A2n-lo%E1%BA%A1i-l%C3%A0-iife)

[38. Explain Internationalization and Localization?](#38-gi%E1%BA%A3i-th%C3%ADch-v%E1%BB%81-internationalization-v%C3%A0-localization)

[39. What is Webpack?](#39-webpack-l%C3%A0-g%C3%AC)

## ES6 Interview Questions for Freshers

### 1. Key features of ES6

* Support for constant variables
* Block scope support for all variables, constants, and functions
* Introduction of arrow functions
* Handling of rest parameters
* Default parameters
* Extended characters and templates
* Promise
* Class
* Module
* Set
* Support for map/set

### 2. How does ES6 support object-oriented programming?

- **Classes** can create classes in ES6. Essentially, a class function constructs a template from which we can create objects. When a new instance of the class is created, the constructor method is called.

- **Methods** static methods can be found in classes. A static method is unlike an object in that it is a function associated with the class. A static method cannot be called from an instance of the class.

Let's go through getters and setters. Encapsulation is a basic concept in OOP. Data (attributes) cannot be accessed directly from the outside; this is an important aspect of encapsulation. A getter (access) or setter (modify) is a method of a defined entity to access or modify an attribute.

- **Inheritance**, classes can also inherit from each other. The parent class is the inheriting class and the child class is the one inherited from the parent class.

### 3. Differences between ES5 and ES6

| ES5 | ES6 |
|-----|-----|
| The 5th edition of ECMAScript introduced in 2009 | The 6th edition of ECMAScript introduced in 2015 |
| Primitive data types are string, boolean, number, null, and undefined | Introduces the symbol type |
| Can only declare variables with var | Can use var, and two new ways to declare variables are let and const |
| Uses function to declare functions | Introduces arrow functions |
| for loop | Introduces for...of |

### 4. The difference between let and const?

Both let and const have block scope. If you use these keywords to declare a variable, that variable will only exist within the block surrounding it. If you declare a variable with let inside a block (for example: inside a condition or a for loop), it can only be accessed within that block.

Variables declared with the let keyword are mutable, meaning their values can be changed. It is similar to the var keyword but with the added benefit of block scope. Variables declared with the const keyword are block scoped and immutable. When variables are declared with const, their values cannot be modified or reassigned.

### 5. Discussion on arrow functions

In ES6, arrow functions are a new syntax for function declaration. An arrow function consists of parameters followed by an arrow (=>) and the function body.

```js
const function_name = (arg_1, arg_2, arg_3, ...) => {  
    //body of the function  
}
```

Things to remember:
- It saves code size.
- For single-line functions, the return statement is not required.
- Lexical context binding.
- For functions with a single parameter, parentheses are not required.
- Does not work with `new`.

### 6. When not to use arrow functions?

Arrow functions should not be used in the following cases:

#### Function Hoisting, Named Functions:

An arrow function is anonymous, so we cannot use them when we want hoisting or when we need to use named functions (functions that explicitly specify the parameter data type).

#### Object methods:

```js
var a = {
    b: 7,
    func: () => {
        this.b--;
    }
}
```

The value of b does not decrease when you call `a.func` because it is not bound to anything and will inherit the value from its parent scope.

#### Callback functions with dynamic context

```js
var btn = document.gêtlementById('clickMe');
btn.addEventListener('click', () => {
    this.classList.toggle('on');
});
```

Ta sẽ nhận về lỗi `TypeError` khi click button. Vì sự thực là nó được liên kết đến scope cha thay vì button.

#### this/aguments:

Vì hàm arrow không có `this` của nó và nó phụ thuộc vào ngữ cảnh bên ngoài nên ta cũng không thể dùng chúng trong trường hợp ta cần dùng `this` trong hàm.

### 7. Hàm generator là gì?

Là tính năng mới được giới thiệu trong ES6. Hàm Generator trả về một đối tượng sau khi tạo nhiều giá trị theo thời gian. Ta có thể lặp qua đối tượng và trích xuất từng giá trị từ hàm một. Một hàm trả về một đối tượng được lặp đi lặp lại gọi là hàm generator. Trong ES6, cú pháp cho nó là `fuction*` cùng từ khoá `yield` bên trong nó.

```js
function *Numbers() {
    let num = 1;
    while(true) {
        yield num++;
    }
}
  
var gen = Numbers();
 
// Loop to print the first
// 5 Generated numbers
for (var i = 0; i < 5; i++) {
 
    // Generate the next number
    document.write(gen.next().value);
 
    // New Line
    document.write("<br>");
}
```

Kết quả:

```
1
2
3
4
5
```

Giá trị yield trở thành giá trị kế tiếp trong chuỗi tuần tự mỗi lần yield được gọi. Ngoài ra, hàm generator tính toán kết quả output của chúng theo yêu cầu, cho phép chúng biểu diễn một cách hiệu quả các chuỗi tuần tự dài hơn thậm chí là vô hạn.

### 8. Toán tử spread trong ES6?

The spread operator has syntax similar to rest parameters, but the two have different meanings. Rest parameters are used when declaring a function, whereas the spread operator is used in statements, expressions, or when calling a function.

ES6 introduces a new operator called the spread operator consisting of three dots (...). Spread allows you to expand the elements of an iterable object such as an array, map, or set.

```js
let arr1 = [4, 5, 6];
    
let arr2 = [1, 2, 3, ...arr1, 7, 8, 9, 10];
    
console.log(arr2);
```

Result:

```
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

### 9. Explanation of destructuring in ES6?

Destructuring, introduced in ES6, is a way to extract data from arrays or objects into individual variables. We can create smaller pieces from objects or arrays using this method. For example:

```js
let greeting = ["Good", "Morning"];
let [g1, g2] = greeting;
console.log(g1, g2);
```

Result:

```
Good Morning
```

### 10. What is a Promise in ES6?

Asynchronous programming is an important concept in JavaScript. Processes run independently of the main thread in asynchronous programming. A Promise is a convenient approach to handle asynchronous programming in ES6. Callback was mainly used for asynchronous tasks before ES6 introduced Promise.

However, since callbacks can easily lead to callback hell, the solution is to use promises as a replacement.

**Callback hell**

```js
f1(function(x){
    f2(x, function(y){
        f3(y, function(z){ 
            ...
        });
    });
}); 
```

**Cú pháp Promise**

```js
const promise = new Promise((resolve,reject) => {....}); 
```

Ví dụ:

```js
const myPromise = new Promise((resolve, reject) => {
    if (Math.random() > 0) {
        resolve('Hello, I am positive number!');
    }
    reject(new Error('I failed some times'));
})
```

### 11. Giải thích về Rest parameter trong ES6?

Rest Parameters dịch theo tiếng Anh chuyên ngành công nghệ thông tin có nghĩa là tham số còn lại, điều này có nghĩa là bạn có thể khai báo một hàm với số lượng tham số không xác định, đây là một tính năng mới trong ES6 khiến Javascript ngày càng trở nên mạnh mẽ hơn.

```js
function display(...args) {  
    let ans = 0;  
    for (let i of args) {  
        ans *= i;  
    }  
    console.log("Product = "+ans);  
}  
    
display(4, 2, 3);
```

Kết quả:

```
Product = 24
```

### 12. Thảo luận về template literal trong ES6?

Temaplate Literals là một cú pháp mới dùng để khai báo biến, được thêm vào trong phiên bản ES6. Khi sử dụng cú pháp này các bạn có thể:
- Khai báo biến nhiều dòng một cách hết sức đơn giản. (Nếu bạn sử dụng cách truyền thống thì sẽ không thể nào khai báo được một biến mà có sử dụng ký tự xuống dòng, nhưng với template thì có thể).
- Binding biến vào trong template một cách dễ dàng.

The `` character is used to open and close a template literal. The dollar sign and curly braces `${}` are used to insert a variable into a template literal.

```js
let s1 = "Good";  
  
let s2 = "Day";  
   
let s = `${s1} ${s2}`;  
console.log(s);
```

Result:

```
Good Day
```

### 13. Advantages of classes in ES6?

The advantages of classes in ES6:
- Simpler syntax with fewer errors.
- When building an inheritance hierarchy, ES6 combines old and new syntax, reducing errors and simplifying processes.
- ES6 classes prevent errors from the `new` operator. If an object is improperly instantiated, the class eliminates this issue by having the constructor return an error.
- Classes can also call a method from the prototype. With ES6 syntax, it is easier to use than previous versions.

### 14. How to create a class in ES6?

The `class` keyword is used to create a class in ES6. We can use either a class expression or a class declaration to create one. Only functions and constructors are allowed in a class. These elements are collectively called the data properties of the class.

The constructor in the class is responsible for memory allocation for the class object. Class functions are responsible for performing actions on the object.

ES5 syntax

```js
var varName = new className {
    // something
}
```

ES6 syntax

```js
class className {
    // Something
}
```

### 15. What is a class expression?

In ES6, another way to declare a class is using a class expression. Like a function expression, it may have a name or not. If it has a name, that name is unique within the body of the class.

```js
var Product = class {
    constructor (num1, num2) {
    this.num1 = num1;
    this.num2 = num2;
    }
    multiplication() {
    return this.num1 * this.num2;
    }
}
console.log(new Product(5,8).multiplication());
// expected output: 40
```

Cú pháp của một biểu thức lớp tương tự như cú pháp của một câu lệnh lớp (khai báo). Mặt khác, các biểu thức lớp cho phép bạn bỏ qua tên lớp ("định danh ràng buộc"), điều này không thể thực hiện được với các câu lệnh lớp. Ngoài ra, không giống như khai báo lớp, biểu thức lớp cho phép bạn khai báo lại các lớp mà không gây ra bất kỳ lỗi kiểu nào. Nó không bắt buộc phải sử dụng thuộc tính constructor. Loại lớp được tạo bằng từ khóa này sẽ luôn là "function".

### 16. Tham số mặc định là gì?

Nếu không có giá trị nào được truyền cho tham số, ta có thể dùng tham số mặc định để thiết lập giá trị mặc định cho tham số.

```js
var display = (x , y = 2) => {  
    console.log(x + " " + y);  
}  
display(1);
```

Kết quả:

```
1 2
```

### 17. Bạn hiểu gì về IIFE?

IIFE là hàm JavaScript chạy ngay khi được khai báo. Nó được chia thành hai phần chính là:
- Phần đầu tiên là một hàm ẩn danh lexical scope, được bao bọc bởi `()`.
- Phần thứ hai là dấu ngoặc `()` dùng để chạy hàm ngay sau khi khai báo.

```js
(function () {    
   console.log("Good Day");     
})();
```

### 18. Các trạng thái của Promise trong ES6?

Khi được khởi tạo thì Promise có một trong ba trạng thái sau:

- **Fulfilled**: action has been processed and succeeded  
- **Rejected**: action has been processed and failed  
- **Pending**: action is waiting to be processed or has been rejected  

Among them, the two states **Rejected** and **Fulfilled** are called **Settled**, meaning the action has been processed.  

### 19. Export Default and Named Export in ES6?

With the support of the import and export statements, now when we need to export functions, objects, and variables to other JavaScript modules, we have two ways:

- **Named Export** is used when exporting multiple values at the same time. The name of the imported module must match the exported module name.

```js
 //file rectangle.js
function perimeter(x, y) {
    return 2 * (x + y);
}
function area(x, y) {
    return x * y;
}
export { perimeter, area };
  
   
//while importing the functions in test.js
import { perimeter, area } from './rectangle';
console.log(perimeter(4, 6)) //20
console.log(area(4, 6)) //24
```

- **Default Export** is used when exporting a module as the default export. A function, class, object, or anything can be used for default export. In default export, the name can be arbitrary as long as the file is correct.

```js
// file module.js
var a = 6; 
export default a;
  
// test.js
// while importing a in test.js
import b from './module'; 
console.log(b);        
// output will be 6
```

- **Using both**, in the same file we can use both methods.

```js
 //index.js
var a = 3;
const b = 8;
function show() {
    return "This is a default export."
}
function product(a , b) {
    return a * b;
}
export { show as default, a, b, product };
```

```js
//test.js file
import any_other_name, { a, b, product} from './index.js';
console.log(any_other_name()); //This is a default export.
console.log(a); //3
```

### 20. Từ khoá nào dùng cho kế thừa trong ES6?

Từ khoá `extends` dùng cho triển khai kế thừa trong ES6.

```js
class Classroom {
    constructor(students) {
        this.students = students;
    }
    room() {
        console.log('This class has  ' + this.students + ' students');
    }
}
 
class sectionA extends Classroom {
    constructor(students) {
        super(students);
    }
    sec() {
        console.log('section A');
    }
}
  
let secA = new sectionA(40);
 
secA.room();
secA.sec();
```

### 21. Bubbling và Capturing là gì?

Khi một sự kiện xảy ra trong DOM, nó sẽ diễn ra hoàn toàn trên một phần tử. Sự kiện nổi lên (bubble) phần tử cha, hay tổ tiên của nó cho đến khi nó tới giai đoạn Bubbling. Trong khi đó, sự kiện bắt đầu từ ngoài window đến khi phần tử nhận sự kiện thì là giai đoạn Capturing.

### 22. Sự khác biệt giữa for...of và for..in?

- **for in** chạy trên các tên thuộc tính có thể liệt kê của một đối tượng.
- **for of** lấy một đối tượng cụ thể và lặp qua dữ liệu mà nó tạo ra.

Both `for..of` and `for..in` loops iterate over lists, but the results they return are different: `for..in` returns a list of keys on the object being iterated over, while `for..of` returns a list of the values of the object's properties.

```js
let arr = [3, 4, 5];

for (let i in arr) {
   console.log(i); // "0", "1", "2",
}

for (let i of arr) {
   console.log(i); // "3", "4", "5"
}
```

### 23. What is Symbol in ES6?

In ES6, a new data type called Symbol was introduced. It is a primitive data type that creates unique characters and does not return a string but is a kind of object, so you cannot see its actual value.

Symbols are generated to handle tasks that require uniqueness, each time you create a Symbol object, it will never duplicate another object. The syntax for creating a Symbol:

```js
let symbol = Symbol();
```

### 24. What is Babel?

Babel is a JavaScript code transformer or JavaScript transpiler, used with the purpose of converting JavaScript code written based on newer ECMAScript standards into older versions.

Babel ensures that developers' code is always compiled into versions compatible with different browsers without worrying about errors.

"The ECMAScript standard was created to reduce the differences between the various 'languages' of JavaScript defined by different browsers."

For example, the arrow function introduced in ES6 will be converted to traditional functions. It can also transform non-standard JS syntax like JSX. Babel can automatically insert core-js for JavaScript environments that are not available. For example, methods like `Array.from` or Promise are only available in ES6+, but they can still be used in earlier versions thanks to core-js.

### 25. What are the array methods available in ES6?

| Method | Description |
|--------|-------------|
| Array.from() | Creates a new `Array` object, copied from an array-like or iterable object |
| Array.of() | Creates a new `Array` object from a variable number of arguments, regardless of the number or type of arguments |
| Array.prototype.copyWithin() | Copies a sequence of array elements within the array |
| Array.prototype.find() | Returns an element in the array if an element satisfies the testing function, or `undefined` otherwise |
| Array.prototype.findIndex() | Returns the index in the array if an element satisfies the testing function, or `-1` otherwise |
| Array.prototype.entries() | Returns an array iterator including key/value pairs for each index in the array |
| Array.prototype.keys() | Returns a new array iterator including keys for each index in the array |
| Array.prototype.values() | Returns an iterator object including values for each index in the array |
| Array.prototype.fill() | Changes all elements to a static value, default starting at `0` and ending at the end of the array.

### 26. Names of string functions available in ES6?

| Method | Description |
|--------|------------|
| startsWith | It determines whether a string starts with the characters of a given string |
| endsWith | It determines whether a string ends with the characters of a given string |
| includes | It returns true if the argument is in the string |
| repeat | It creates and returns a new string containing a specified number of copies of the string on which this method is called, concatenated together |

### 27. Compare ES5 and ES6 code for creating and destructuring an object?

**Creating an object**

- ES5

```js
// ES5 code
var
    x = 1, y = 2, z = 3;
    ob = {
        x : a,
        y : b,
        z : z
    };

// ob.x = 1, ob.y = 2, ob.z = 3
```

- ES6

```js
// ES6 code
const
    x = 1, y = 2, z = 3;
    ob = {
        x,
        y,
        z
    };

// ob.x = 1, ob.y = 2, ob.z = 3
```

**Destructuring an object**

- ES5

```js
// ES5 code
var
    ob = getObject(),
    a = ob.a,
    b = ob.b,
    c = ob.c;
```

- ES6

```js
// ES6 code
const { a, b, c } = getObject();
```

### 28. Swapping with Destructuring Assignment?

```js
var a = 1, b = 2;

[a, b] = [b, a];
console.log(a); // 2
console.log(b); // 1
```

### 29. Result of the spread operator in the code below?

```js
[...'apple']
```

Result: [`a`, `p`, `p`, `l`, `e`]

Explanation: A string is an iterable type, and like an array, the spread operator converts each character into an element. As a result, each character of the string becomes an array element.

## ES6 Interview Questions for Experienced Developers

### 30. Prototype Design Pattern with ES6?

The Prototype Pattern creates new objects, but instead of returning uninitialized objects, it returns objects with values copied from a prototype object - or sample. It is also known as the Properties Pattern.

Initializing business objects with values that match the database's default settings is an example of the Prototype Pattern's use. The default values from the prototype object are copied into a newly created business object.

The Prototype Pattern is rarely used in traditional languages, but JavaScript uses it in the creation of new objects and prototypes.

### 31. What is WeakMap in ES6? How is it different from Map?

WeakMap is a collection of key/value pairs, similar to Map. The key of a WeakMap must be an object, while the value can be anything. The object references to keys are weakly held, meaning that if there are no other references to the object, it will be garbage collected. WeakMap, unlike Map, allows garbage collection to do its job. The array of keys will preserve references to key objects in a manually constructed map, preventing them from being collected. References to key objects in WeakMap are "weakly" held, meaning they do not prevent garbage collection if there are no other references to the object. The API of Map and the API of WeakMap are the same.

### 32. Advantages of constructor functions with arrow syntax?

The benefit of using arrow functions as methods in a constructor is that the value of **this** is set at the time the constructor is created and cannot be changed in the future. As a result, whenever the constructor is used to create a new object, **this** refers to that object.

```js
const Shape = function(shapeName) {
    this.shapeName = shapeName;
    this.showName1 = function() { console.log(this.shapeName); };
    this.showName2 = () => { console.log(this.shapeName); };
};

const circle = new Shape('Circle');
const square = new Shape('Square');

circle.showName1(); // Circle
circle.showName2(); // Circle

// The regular function can have its 'this' value changed, but the arrow function cannot
circle.showName1.call(square); // Square (because 'this' is now the square object)
circle.showName2.call(square); // Circle

circle.showName1.apply(square); // Square (because 'this' is now the square object)
circle.showName2.apply(square); // Circle

circle.showName1.bind(square)(); // Square (because 'this' is now the square object)
circle.showName2.bind(square)(); // Circle

var showNameFromPic1 = circle.showName1;
showNameFromPic1(); // undefined (because 'this' is now the pic object)

var showNameFromPic2 = circle.showName2;
showNameFromPic2(); // Circle
```

The main point here is that for a regular function, **this** can be modified, but for an arrow function, the context is always the same. You won’t have to worry about changing the context if you move the arrow function to other areas of your application.

### 33. What is the Temporal Dead Zone?

Variable hoisting does not apply to block bindings in ES6, so the declarations are not lifted to the top of the current execution context. A ReferenceError is thrown if a variable in the block is referenced before it is initialized (unlike a variable declared with var, which would just have an undefined value). From the beginning of the block until the initialization is completed, the variable is in the "Temporal Dead Zone".

```js
console.log(a); // undefined
console.log(b); // causes ReferenceError: aLet is not defined
var a = 1;
let b = 2;
```

### 34. What is the difference between Set and WeakSet in ES6?

**Set:** by using the `Set()` class, users can define an iterable object similar to an array. This object will include distinct values, and the elements should differ not only by value but also by type. That is, "2" and 2 will be considered different.

```js
var set1 = new Set([0, 1, 2]);

set1.add(3); // 0, 1, 2, 3
set1.add(2); // 0, 1, 2, 3
set1.add({x:1, y:2}); // 0, 1, 2, {x:1, y:2}
set1.add("Good"); // 0, 1, 2, {x:1, y:2}, 'Good'

set1.has("Hello"); // false
set1.has("Good");  // true
set1.delete("Good"); // 'Good' deleted
set1.has("Good"); // false

set1.size; // 4
set1.clear(); // Set Cleared
```

**WeakSet():** is a collection similar to Set because it retains unique values, but it can only contain objects. If an object in your WeakSet no longer has any other references, it will be automatically deleted.

```js
var weakSet1 = new WeakSet([{x:1}]);
var ob1 = {o:1};
var ob2 = {o:2};

weakSet1.has(ob1); //false
weakSet1.add(ob1); 
weakSet1.add(ob2); 
weakSet1.has(ob2); // true
delete ob1; // you can't delete objects in this way. Use scope to execute this.
myWeakSet.has(ob1); // false, because you deleted ob1, so WeakSet releases it automatically
myWeakSet.delete(ob2); // ob2 deleted from the set
myWeakSet.add(1); // ERROR, no primitive value
```

| Set | WeakSet |
|-----|---------|
| Includes various types of values | Only contains object type |
| Use `.size` to find the number of elements | Use `.length` to find the number of elements |
| `.forEach()` available for iteration | `.forEach` not available for iteration |
| Not self-destructing | An element object will be garbage collected if it has no other references |

### 35. What is Proxy in ES6?

Proxy objects are used to customize behavior for basic operations such as attribute lookup, assignment, enumeration, function calling, etc.

We need to identify three important terms:
- **handler** - the object that holds the trap
- **trap** – method that allows you to access a property
- **target** – object virtualized by proxy

'''js
const handle = {
    get: function(ob, prp) {
        return prp in ob ?
        ob[prp] :
        37;
    }
};

const x = new Proxy({}, handle);
x.a = 2;
x.b = undefined;

console.log(x.a, x.b); 
2, undefined

console.log('c' in x, x.c); 
Алена, 37
```

Proxies have a lot of real-world applications.
- Authentication.
- Correct the value.
- Extensions for attribute lookups.
- Access the property that is being tracked.
- References can be called.
- Implement the DOM in javascript.

### 36. What is the difference between const and Object.freeze()?

Const is an attribute that applies to constraints ("variables"). It creates an immutable bind, which means you can't change its value.

'''js
const a = {
    b: "apple"
};

let c = {
    D: "mango"
};

a = c; ERROR "a" is read-only
```

Object.freeze()** is a function that works with values, mainly object values. It makes an object immutable, that is, its properties cannot be changed.

**freeze()** returns the same object that was provided to it as a parameter. It does not create a frozen copy. If the parameter of this method is not an object (a primitive) in ES5, a TypeError will occur. A non-object argument in ES6 will be treated as if it were a regular object to be frozen and will be returned.

```js
let a = {
    b: "apple"
};
let c = {
    d: "mango"
};
Object.freeze(a);
a.b = "kiwi"; //TypeError: Cannot assign to read only property 'name' of object
console.log(a);
```

### 37. Why does this code not work as an IIFE? What needs to be modified for it to qualify as an IIFE?

```js
function f(){ }();
```

The JavaScript parser interprets `f(){}();` as the function `f(){}` and `();` where the former is a function declaration while the latter (a pair of parentheses) is an attempt to execute a function without specifying a name, leading to **Uncaught SyntaxError: Unexpected token**

`(function f(){})()` and `(function f(){}())` are two ways to fix the error by adding extra parentheses. These functions are not available in the global scope and you can even omit their names if you do not need to refer to them within the body.

You can also use the void operator: `void function f(){}();` However, there is a limitation to this strategy. Since the evaluation of a certain expression is always undefined, you cannot use an IIFE function if it returns anything. Consider the following situation:

```js
 // Don't add JS syntax to this code block to prevent Prettier from formatting it.
const f = void
function b() {
    return 'f';
}();

console.log(f); // undefined
```

### 38. Giải thích về Internationalization và Localization?

Đây là các API chuẩn JavaScript hỗ trợ các hoạt động như đối chiếu, định dạng số, định dạng tiền tệ và định dạng ngày và giờ.

* **Đối chiếu:** Đây là một phương pháp để tìm kiếm và sắp xếp các chuỗi trong một tập hợp. Nó có một đối số ngôn ngữ và nhận biết được Unicode.
* **Định dạng số:** Các dấu phân cách được bản địa hóa và nhóm chữ số có thể được sử dụng để định dạng số. Định dạng kiểu, hệ thống số, phần trăm và độ chính xác nằm trong số các mục khác.
* **Định dạng tiền tệ:** Các ký hiệu tiền tệ, dấu phân tách bản địa hóa và nhóm chữ số là những cách phổ biến nhất để định dạng số.
* **Định dạng ngày và giờ:** Các dấu phân cách và thứ tự được bản địa hóa được sử dụng để định dạng. Định dạng có thể ngắn hoặc dài và có thể bao gồm các đặc điểm khác như vị trí và múi giờ.

### 39. Webpack là gì?

Webpack là một công cụ để gói các file javascript để sử dụng trong các trình duyệt. Webpack phân tích ứng dụng và tạo các gói bằng cách tạo một biểu đồ phụ thuộc ánh xạ từng module của dự án được yêu cầu. Nó cho phép bạn thực thi môi trường được host bởi Babel. Webpack có lợi thế là kết hợp nhiều module và gói vào một file JavaScript duy nhất. Nó bao gồm một máy chủ nhà dev, hỗ trợ cập nhật code và quản lý assets.

Ví dụ

folder_name/index.js

```js
import bar from './func.js";
func();
```

folder_name/func.js
```js
export default function func() {
    // body of the function
}
```

webpack.config.js

```js
const path = require('path');

module.exports = {
    entry: './folder_name/index.js',
    output: {
        path: path.resolve(__dirname, 'dict'),
        filename: 'bundle.js',
    },
};
```

page.html

```html
<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8" />
        ...
    </head>
    <body>
        ...
        <script src="dict/bundle.js"></script>
    </body>
</html>
```