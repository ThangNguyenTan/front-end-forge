# TypeScript Interview Questions

![](./assets/logo.png)

TypeScript is an open-source project developed by Microsoft. It can be considered an enhanced version of JavaScript by adding optional static types and object-oriented classes, which are not available in JavaScript. It can run on any browser, operating system, or platform. Anything that works with JavaScript can also work with TypeScript. 

## Why use TypeScript?

- **Easy to develop large projects:** By utilizing the latest techniques and object-oriented programming, TypeScript helps us develop large projects easily.
- **Many framework options:** Currently, JavaScript frameworks increasingly encourage using TypeScript for development, such as Angular and NestJs.
- **Supports the latest JavaScript features:** TypeScript always ensures the full use of the latest JavaScript techniques, for example, the current version is ECMAScript 2015 (ES6).
- **Open-source:** TypeScript is open-source, so you can use it free of charge, and it is also supported by the community.
- **TypeScript is JavaScript:** Essentially, TypeScript compiles into JavaScript code, so you can run it anywhere that supports JavaScript compilation. Additionally, you can mix JavaScript syntax within TypeScript, which makes it easier for developers to approach TypeScript.

![](./assets/Typescript_Compilation_Process.png)

TypeScript uses the `.ts` file extension, similar to `.js` in JavaScript files. Here is a program that adds two numbers in TypeScript.

```ts
function add(a: number, b: number): number {
    const sum = a + b;
    return sum;
}
```

When we compile the TypeScript file using the `tsc` command, the TypeScript compiler generates the corresponding JavaScript file.

```js
function add(a, b) {
    const sum = a + b;
    return sum;
}
```

![](./assets/Typescript.png)

TypeScript has all the features of JavaScript while also adding features like static typing, interfaces, classes, modules, and generics. TypeScript is entirely a compile-time tool. When compiled, the program will only be simple JavaScript. TypeScript is a language for developing large-scale JavaScript applications.

![](./assets/Typescript_Artboard_3.png)

## Table of Contents

[1. What are the primitive types in TypeScript?](#1-c%C3%A1c-ki%E1%BB%83u-nguy%C3%AAn-thu%E1%BB%B7-trong-typescript)

[2. Explain how arrays work in TypeScript?](#2-gi%E1%BA%A3i-th%C3%ADch-c%C3%A1ch-m%E1%BA%A3ng-l%C3%A0m-vi%E1%BB%87c-trong-typescript)

[3. What is the any type?](#3-ki%E1%BB%83u-any-l%C3%A0-g%C3%AC)

[4. What is the void type?](#4-ki%E1%BB%83u-void-l%C3%A0-g%C3%AC)

[5. What is the unknown type?](#5-ki%E1%BB%83u-unknown-l%C3%A0-g%C3%AC)

[6. Ways to declare variables in TypeScript?](#6-c%C3%A1c-c%C3%A1ch-khai-b%C3%A1o-bi%E1%BA%BFn-trong-typescript)

[7. Provide syntax for functions with type annotations?](#7-cung-c%E1%BA%A5p-c%C3%BA-ph%C3%A1p-cho-h%C3%A0m-v%E1%BB%9Bi-ch%C3%BA-th%C3%ADch-ki%E1%BB%83u)

[8. How to create objects in TypeScript?](#8-c%C3%A1ch-t%E1%BA%A1o-%C4%91%E1%BB%91i-t%C6%B0%E1%BB%A3ng-trong-typescript)

[9. Optional properties in TypeScript?](#9-tu%E1%BB%B3-ch%E1%BB%8Dn-thu%E1%BB%99c-t%C3%ADnh-trong-typescript)

[10. Explain the concept of null in TypeScript?](#10-gi%E1%BA%A3i-th%C3%ADch-kh%C3%A1i-ni%E1%BB%87m-null-trong-typescript)

[11. What is undefined in TypeScript?](#11-undefined-trong-typescript-l%C3%A0-g%C3%AC)

[12. Explain the never type in TypeScript?](#12-gi%E1%BA%A3i-th%C3%ADch-ki%E1%BB%83u-never-trong-typescript)

[13. How does enum work in TypeScript?](#13-c%C3%A1ch-enum-ho%E1%BA%A1t-%C4%91%E1%BB%99ng-trong-typescript)

[14. What is the typeof operator in TypeScript?](#14-to%C3%A1n-t%E1%BB%AD-typeof-trong-typescript-l%C3%A0-g%C3%AC)

[15. Rest parameters in TypeScript?](#15-tham-s%E1%BB%91-c%C3%B2n-l%E1%BA%A1i-trong-typescript)

[16. What are destructuring parameters?](#16-tham-s%E1%BB%91-destructuring-l%C3%A0-g%C3%AC)

[17. Explain the class syntax in TypeScript?](#17-gi%E1%BA%A3i-th%C3%ADch-v%E1%BB%81-c%C3%BA-ph%C3%A1p-class-trong-typescript)

[18. Explain the arrow function syntax in TypeScript?](#18-gi%E1%BA%A3i-th%C3%ADch-c%C3%BA-ph%C3%A1p-arrow-function-trong-typescript)

[19. Optional parameters in TypeScript?](#19-tham-s%E1%BB%91-tu%E1%BB%B3-ch%E1%BB%8Dn-trong-typescript)

[20. What is the purpose of the tsconfig.json file?](#20-m%C3%BBc-%C4%91%C3%ADch-c%E1%BB%A7a-file-tsconfigjson)

[21. List the types of loops in TypeScript?](#21-li%E1%BB%87t-k%C3%AA-c%C3%A1c-ki%E1%BB%83u-v%C3%B2ng-l%E1%BA%B7p-trong-typescript)

[22. Explain the symbol type in TypeScript?](#22-gi%E1%BA%A3i-th%C3%ADch-v%E1%BB%81-ki%E1%BB%83u-symbol-trong-typescript)

[23. How do optional chains work in TypeScript?](#23-chu%E1%BB%97i-tu%E1%BB%B3-ch%E1%BB%8Dn-trong-typescript-ho%E1%BA%A1t-%C4%91%E1%BB%99ng-th%E1%BA%BF-n%C3%A0o)

[24. Function overloading in TypeScript?](#24-n%E1%BA%A1p-ch%E1%BB%93ng-h%C3%A0m-trong-typescript)

[25. What is type inference?](#25-t%E1%BB%B1-suy-ki%E1%BB%83u-l%C3%A0-g%C3%AC)

[26. What is Contextual Typing?](#26-contextual-typing-l%C3%A0-g%C3%AC)

[27. What is noImplicitAny?](#27-noimplicitany-l%C3%A0-g%C3%AC)

[28. What is an Interface?](#28-interface-l%C3%A0-g%C3%AC)

[29. What are the access modifiers in TypeScript?](#29-c%C3%A1c-quy%E1%BB%81n-truy-c%E1%BA%ADp-trong-typescript)

[30. Does TypeScript support static classes?](#30-typescript-c%C3%B3-h%E1%BB%97-tr%E1%BB%A3-static-class-kh%C3%B4ng)

[31. What is an abstract class?](#31-l%E1%BB%9Bp-tr%E1%BB%ABu-t%C6%B0%E1%BB%A3ng-l%C3%A0-g%C3%AC)

[32. What is an anonymous function?](#32-h%C3%A0m-%E1%BA%A9n-danh-l%C3%A0-g%C3%AC)

[33. What is a union type in TypeScript?](#33-ki%E1%BB%83u-union-trong-typescript)

[34. What is an intersection type?](#34-ki%E1%BB%83u-intersection-l%C3%A0-g%C3%AC)

[35. What is an alias?](#35-alias-l%C3%A0-g%C3%AC)

[36. Tuple type in TypeScript?](#36-tuples-in-typescript)

[37. Explain how tuple destructuring works in TypeScript?](#37-explain-how-tuple-destructuring-works-in-typescript)

[38. What is type assertion in TypeScript?](#38-what-is-type-assertion-in-typescript)

[39. How to force null checking in TypeScript?](#39-how-to-force-null-checking-in-typescript)

[40. How to make object properties immutable in TypeScript?](#40-how-to-make-object-properties-immutable-in-typescript)

[41. What is a type declaration file?](#41-what-is-a-type-declaration-file)

[42. What are triple-slash directives?](#42-what-are-triple-slash-directives)

[43. Explain the ‘in’ operator?](#43-explain-the-in-operator)

[44. Explain the 'implement' keyword in TypeScript?](#44-explain-the-implement-keyword-in-typescript)

[45. What are string types?](#45-what-are-string-types)

[46. What are template literals?](#46-what-are-template-literals)

[47. Inheritance in TypeScript?](#47-inheritance-in-typescript)

[48. What is a conditional type?](#48-what-is-a-conditional-type)

[49. Function types in TypeScript](#49-ki%E1%BB%83u-h%C3%A0m-trong-typescript)

[50. List some utility types provided by TypeScript and explain how to use them](#50-li%E1%BB%87t-k%C3%AA-m%E1%BB%99t-s%E1%BB%91-ki%E1%BB%83u-ti%E1%BB%87n-%C3%ADch-%C4%91%C6%B0%E1%BB%A3c-cung-c%E1%BA%A5p-b%E1%BB%9Fi-typescript-v%C3%A0-gi%E1%BA%A3i-th%C3%ADch-c%C3%A1ch-s%E1%BB%AD-d%E1%BB%A5ng-c%E1%BB%A7a-ch%C3%BAng)

## TypeScript Interview Questions for Freshers

### 1. What are the primitive types in TypeScript?

In TypeScript, there are built-in data types and user-defined types.

* Built-in:
    - string
    - number
    - boolean
    - void
    - symbol
    - null & undefined
* User-defined:
    - arrays
    - enums
    - classes
    - interfaces

![](./assets/Typescript_Types.png)

### 2. Explain how arrays work in TypeScript?

We use arrays to store values of the same type. An array is a collection of values in order and indexed. The first element has an index of 0, the next is 1, and so on.

Syntax to declare and initialize arrays in TypeScript:

```ts
let values: number[] = [];
values[0] = 10;
values[1] = 20;
values[2] = 30;
```

We can create an array with simpler syntax:

```ts
let values: number[] = [15, 20, 25, 30];
```

Or use the Array keyword:

```ts
let values: Array<number> = [15, 20, 25, 30];
```

### 3. What is the 'any' type?

When you want to store a variable without knowing its type in advance. For example, a value from an API call or user input. The `any` type allows assigning any value to the variable.

```ts
let person: any = "Foo";
```

Example:

```ts
// json may come from a third-party API
const employeeData: string = `{"name": "John Doe", "salary": 60000}`;

// parse JSON to build employee object
const employee: any = JSON.parse(employeeData);

console.log(employee.name);
console.log(employee.salary);
```

### 4. What is the void type?

Void indicates the absence of a type in a variable. It works as the opposite of any type. It is useful for functions that do not return a value.

```ts
function notify(): void {
    alert("The user has been notified.");
}
```

### 5. What is the unknown type?

The unknown type is the counterpart of the any type. You can assign anything to an unknown type, but you cannot assign an unknown type to anything (unless the type is narrowed based on control flow). You cannot perform any operations on a variable of type unknown without first specifying its exact type.

Consider the following example. We create an unknown variable `foo` and assign a string value to it. If we try to assign the unknown variable to a string variable `bar`, the compiler will report an error.

```ts
let foo: unknown = "Akshay";
let bar: string = foo; // Type 'unknown' is not assignable to type 'string'.(2322)
```

You can narrow a variable of type `unknown` to a specific type by performing a type check, comparison check, or using a type guard. For example, we can remove the above error by

```ts
let foo: unknown = "Akshay";
let bar: string = foo as string;
```

### 6. What are the ways to declare variables in TypeScript?

**var** declares a local or global variable. You can assign a value when declaring. Its behavior and scope are similar to JavaScript. For example:

```ts
var foo = "bar";
```

**let** declares a local variable. Like `var`, you can assign a value when declaring. For example:

```ts
let a = 5;

if (true) {
    let a = 10;
    console.log(a);  // 10
}
console.log(a);  // 5
```

**const** declares a local constant that cannot be changed after initialization.

```ts
const a = 5;

if (true) {
    a = 10; // Error: Cannot assign to 'a' because it is a constant.(2588)
} 
```

### 7. How to provide syntax for a function with type annotations?

A function is a block of code to perform a specific task. Functions can optionally take one or more parameters, process them, and optionally return a value. In TypeScript, a function needs type annotation for the return type of the function.

```ts
function greet(name: string): string {
  return `Hello, ${name}`;
}

let greeting = greet("Anders");
console.log(greeting);  // "Hello, Anders"
```

### 8. How to create objects in TypeScript?

An object is a collection of key/value pairs. Keys are unique. It is similar to an array, so it is also called an associative array. However, arrays use numeric keys/indexes, while objects allow any data type as a key.

In TypeScript, the object type refers to any property. It can define a list of properties and their types. For example:

```ts
let pt: { x: number; y: number } = {
  x: 10,
  y: 20
};
```

### 9. Optional properties in TypeScript?

An object can have optional properties (may or may not be present) by adding `?` after the property name.

```ts
let pt: { x: number; y: number; z?: number } = {
  x: 10,
  y: 20
};
console.log(pt);
```

In the example above, the `z` property is optional; the compiler does not require us to provide it when initializing the object.

### 10. Explanation of the null concept in TypeScript?

In programming, the null value indicates the absence of a value. A null variable does not point to any object. Therefore, you cannot access any property on the variable or call a method on it.

In TypeScript, the null value is specified using the `null` keyword. For example:

```ts
function greet(name: string | null) {
    if (name === null) {
        console.log("Name is not provided");
    } else {
        console.log("Good morning, " + name.toUpperCase());
    }
}

var foo = null;
greet(foo); // "Name is not provided"

foo = "Anders";
greet(foo);  // "Good morning, ANDERS"
```

### 11. What is undefined in TypeScript?

When a variable is declared without assigning a value, it will be given the value undefined. 

```ts
console.log(null == null); // true
console.log(undefined == undefined); // true
console.log(null == undefined); // true, with type-conversion
console.log(null === undefined); // false, without type-conversion
console.log(0 == undefined); // false
console.log('' == undefined); // false
console.log(false == undefined); // false
```

### 12. Explain the never type in TypeScript?

The never type in TypeScript is a type that contains no values. Therefore, you cannot assign any value to a variable of type never.

```ts
function error(message: string): never {
    throw new Error(message);
}
```

The question arises: why do we need the `never` type when we already have `void`. Both are quite similar, but in fact, they represent two different concepts.

A function that does not return any value is implicitly considered to return undefined in JavaScript. Therefore, when we use `void` with a function, it still actually returns the type undefined. To ensure that a function never receives any value, the never type is used in such cases.

```ts
const test = (arg): void => {
    console.log(arg)
}

console.log(test('test'))

// "test"
// undefined
```

### 13. How do enums work in TypeScript?

Enums allow us to create named constants. This is a simple way to give more friendly names to constant values. An enum is defined by the keyword enum, followed by its name and its members.

For example:

```ts
enum Team {
    Alpha,
    Beta,
    Gamma,
    Delta
}

let t: Team = Team.Delta;
```

Mặc định, enum bắt đầu đánh số từ 0. Bạn có thể ghi đè lên giá trị mặc định bằng cách gán giá trị cho các thành viên của nó. Ví dụ:

```ts
enum Author {
  Anders = "Anders",
  Hejlsberg = "Hejlsberg"
};
```

### 14. Toán tử typeof trong TypeScript là gì?

Tương tự JavaScript, đây là toán tử trả về kiểu dữ liệu của toán hạng.

```ts
console.log(typeof 10);  // "number"

console.log(typeof 'foo');  // "string"

console.log(typeof false);  // "boolean"

console.log(typeof bar);  // "undefined"
```

### 15. Tham số còn lại trong TypeScript?

Tham số còn lại (`...`) cho phép một hàm nhận một lượng không giới hạn tham số như là một mảng. 

```ts
function add(...values: number[]) {
    let sum = 0;
    values.forEach(val => sum += val);
    
    return sum;
}

const sum = add(5, 10, 15, 20);
console.log(sum);  // 50
```

### 16. Tham số destructuring là gì?

Tham số destructuring cho phép một hàm tách một đối tượng được cung cấp dưới dạng đối số thành một hoặc nhiều biến cục bộ.

```ts
function multiply({ a, b, c }: { a: number; b: number; c: number }) {
    console.log(a * b * c);
}

multiply({ a: 1, b: 2, c: 3 });
```

Bạn có thể tối ưu code trên bằng cách dùng interface hoặc type:

```ts
type ABC = { a: number; b: number; c: number };

function multiply({ a, b, c }: ABC) {
    console.log(a * b * c);
}

multiply({ a: 1, b: 2, c: 3 });
```

### 17. Explanation of class syntax in TypeScript?

TypeScript fully supports classes. The TypeScript syntax for class declarations is similar to JavaScript, with support for declaring types for its properties.

Example of an Employee class:

```ts
class Employee {
    name: string;
    salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }
    promote() : void {
        this.salary += 10000;
    }
}
```

We can create an object of the class using the `new` keyword

```ts
// Create a new employee
let john = new Employee("John", 60000);

console.log(john.salary);  // 60000
john.promote();
console.log(john.salary);  // 70000
```

### 18. Explanation of arrow function syntax in TypeScript?

Arrow functions provide a shorter and more convenient syntax for declaring functions. They are also called lambdas in some other programming languages.

Regular function declaration syntax:

```ts
function add(x: number, y: number): number {
    let sum = x + y;
    return sum;
}
```

Using an arrow function:

```ts
let add = (x: number, y: number): number => {
    let sum = x + y;
    return sum;
}
```

You can simplify the syntax even further by omitting the `return` statement. This is allowed when the function body has only a single statement, for example:

```ts
let add = (x: number, y: number): number => x + y;
```

Arrow functions are often used for callback functions in TypeScript. See the code below for a loop through an array of numbers to filter and return multiples of 5.

```ts
let numbers = [3, 5, 9, 15, 34, 35];

let fiveMultiples = numbers.filter(num => (num % 5) == 0);

console.log(fiveMultiples);  // [5, 15, 35]
```

### 19. Tham số tuỳ chọn trong TypeScript?

Một hàm có thể có một hay nhiều tham số tuỳ chọn bằng cách thêm dấu `?` sau nó. Ví dụ:

```ts
function greet(name: string, greeting?: string) {
    if (!greeting)
        greeting = "Hello";

    console.log(`${greeting}, ${name}`);
}

greet("John", "Hi");  // Hi, John
greet("Mary", "Hola");  // Hola, Mary
greet("Jane");  // Hello, Jane
```

### 20. Mục đích của file tsconfig.json?

Một file tsconfig.json trong một thư mục đánh dấu thư mục đó là thư mục gốc của một dự án TypeScript. Nó cung cấp các tùy chọn trình biên dịch để biên dịch dự án.

```ts
{
    "compilerOptions": {
        "module": "system",
        "noImplicitAny": true,
        "removeComments": true,
        "outFile": "../../built/local/tsc.js",
        "sourceMap": true
    },
    "include": ["src/**/*"],
    "exclude": ["node_modules", "**/*.spec.ts"]
}
```

## Câu hỏi phỏng vấn TypeScript cho Experienced

### 21. Liệt kê các kiểu vòng lặp trong TypeScript?

TypeScript cung cấp 3 cách lặp qua tập hợp như sau:

- Vòng lặp **for**

```ts
let values = [10, "foo", true];

for(let i=0; i<values.length; i++) {
    console.log(values[i]);  // 10, "foo", true
}
```

- Hàm **forEach**

```ts
let values = [10, "foo", true];
values.forEach(val => {
    console.log(val);  // 10, "foo", true
})
```

- Câu lệnh **for..of**

```ts
let values = [10, "foo", true];
for (let val of values) {
    console.log(val); // 10, "foo", true
}
```

### 22. Giải thích về kiểu symbol trong TypeScript?

Symbol được giới thiệu ở ES6 và được hỗ trợ trong TypeScript. Tương tự như `number` hay `string`, `symbol` là một kiểu nguyên thuỷ. Được sử dụng để tạo thuộc tính duy nhất cho đối tượng.

Bạn có thể tạo giá trị symbol bằng hàm khởi tạo `Symbol()`, thường dùng một khoá chuỗi:

```ts
let foo = Symbol();
let bar = Symbol("bar");
```

Một khoá ký tự của symbol là duy nhất và bất biến.

```ts
let foo = Symbol("foo");
let newFoo = Symbol("foo");

let areEqual = foo === newFoo;
console.log(areEqual);  // false, symbols are unique
```

### 23. Chuỗi tuỳ chọn trong TypeScript hoạt động thế nào?

Chuỗi tuỳ chọn cho phép bạn truy cập thuộc tính và gọi phương thức trên một đối tượng dạng chuỗi. 

TypeScript dừng ngay lập tức các biểu thức nếu nó trả về giá trị `null` hay `undefined`.

Ví dụ, một biểu thức dài như sau:

```ts
let x = foo === null || foo === undefined ? undefined : foo.bar.baz();
```

có thể đơn giản thành:

```ts
let x = foo?.bar.baz();
```

### 24. Nạp chồng hàm trong TypeScript?

Nạp chồng hàm cho phép ta khai báo nhiều hàm cùng tên, nhưng số lượng tham số cho từng hàm phải khác nhau.

Ví dụ bên dưới khai báo hai hàm nạp chồng cho `builđate`. Hàm nạp chồng đầu tiên nhận về tham số kiểu *number*, trong khi tham số thứ hai nhận về 3 tham số kiểu *number*. 

```ts
function buildDate(timestamp: number): Date;
function buildDate(m: number, d: number, y: number): Date;
```

### 25. Tự suy kiểu là gì?

TypeScript có thể tự suy kiểu của biến nếu bạn không cung cấp kiểu cụ thể. Điều này gọi là tự suy kiểu. Nó thường dùng khi các biến hoặc tham số được khởi tạo khi khai báo.

Ví dụ, đoạn code dưới đây TypeScript sẽ mặc định biến `foo` là kiểu string

```ts
let foo = "this is a string";
console.log(typeof foo);  // "string"
```

### 26. Contextual Typing là gì?

Khi trình biên dịch TypeScript sử dụng vị trí (hoặc ngữ cảnh) của một biến để suy ra kiểu của nó, nó được gọi là nhập theo ngữ cảnh (Contextual Typing).

Trong ví dụ sau, TypeScript sử dụng thông tin kiểu hàm `window.onmousedown` để suy ra kiểu của biểu thức hàm ở phía bên phải của phép gán. Điều này cho phép nó suy ra kiểu của tham số `e`, tham số này có thuộc tính button nhưng không có thuộc tính có tên `foo`.

```ts
window.onmousedown = function (e) {
    console.log(e.button); //<- OK
    console.log(e.foo); //<- Error!
};
```

### 27. noImplicitAny là gì?

Thông thường, nếu ta không cung cấp kiểu cho biến, TypeScript sẽ giả sử rằng đó là kiểu any. Ví dụ, đoạn code sau, tham số `s` sẽ được xem như là kiểu any. Nó hoạt động cùng với chuỗi được truyền:

```ts
function parse(s) {
    console.log(s.split(' '));
}
parse("Hello world");  // ["Hello", "world"]
```

Tuy nhiên, code sẽ sinh lỗi ngay khi ta truyền một số hoặc kiểu khác chuỗi vào phương thức `split()`. Ví dụ:

```ts
function parse(s) {
    console.log(s.split(' '));  // [ERR]: s.split is not a function
}
parse(10); 
```

**noImplicitAny** là một trình biên dịch tuỳ chọn mà bạn thiết lập trong file tsconfig.json. Nó ép trình biên dịch TypeScript báo lỗi bất cứ khi nào nó đưa ra một biến kiểu any. Điều này ngăn việc vô tình tạo các lỗi tương tự:

```ts
// Parameter 's' implicitly has an 'any' type.(7006)
function parse(s) {
    console.log(s.split(' '));  // [ERR]: s.split is not a function
}
```

### 28. Interface là gì?

Interface trong typescript cho phép bạn định nghĩ thuộc tính và phương thức là gì mà đối tượng cần để được triển khai (implement). Nếu đối tượng tuân thủ đúng khuôn mẫu interface thì đối tượng đã triển khai interface ấy sẽ được thi hành đúng. Nếu interface không được thi hành đúng thì typescript sẽ phát sinh lỗi ngay lập tức.

```ts
interface Employee {
    name: string;
    salary: number;
}

function process(employee: Employee) {
    console.log(`${employee.name}'s salary = ${employee.salary}`);
}

let john: Employee = {
    name: "John Doe",
    salary: 150000
}

process(john);  // "John Doe's salary = 150000"
```

### 29. Các quyền truy cập trong TypeScript?

TypeScript cung cấp ba từ khoá cho điều khiển truy cập thành viên của lớp, như thuộc tính hay phương thức:

- **public**: can be accessed anywhere, including outside the class. All member classes are public by default.  
- **protected**: members can only be accessed by subclasses of the class that contains those members. Outside access to protected members is not allowed.  
- **private**: can only be accessed within that class.  

### 30. Does TypeScript support static classes?

TypeScript does not support static classes, unlike object-oriented programming languages like C# or Java.  

These languages need static classes because all code, meaning data and functions, must reside inside a class and cannot exist independently. Static classes provide a way to allow these functions without associating them with any object.  

In TypeScript, you can create any data and functions as simple objects without needing to create a containing class. Therefore, TypeScript does not require static classes. A singleton class is just a simple object in TypeScript.  

### 31. What is an abstract class?

Abstract classes are similar to interfaces in that they define a contract for objects and cannot be instantiated directly. However, unlike interfaces, an abstract class can provide implementation details for one or more of its members.  

An abstract class marks one or more of its members as abstract. Any class that inherits from an abstract class must provide an implementation for the abstract members of the parent class.

This is an example of an abstract class `Writer` with two member functions. The `write()` method is marked as abstract, while the `greet()` method is implemented. Both `FictionWriter` and `RomanceWriter` classes that inherit from `Writer` must provide their specific implementation for the `write` method.

```ts
abstract class Writer {
    abstract write(): void;

    greet(): void {
        console.log("Hello, there. I am a writer.");
    }
}

class FictionWriter extends Writer {
    write(): void {
        console.log("Writing a fiction.");
    }
}

class RomanceWriter extends Writer {
    write(): void {
        console.log("Writing a romance novel.");
    }
}

const john = new FictionWriter();
john.greet();  // "Hello, there. I am a writer."
john.write();  // "Writing a fiction."

const mary = new RomanceWriter();
mary.greet();  // "Hello, there. I am a writer."
mary.write();  // "Writing a romance novel."
```

### 32. What is an anonymous function?

An anonymous function is a function without a name. Anonymous functions are often used as callback functions, meaning they are passed to other functions and called by those functions at a later time. For example,

```ts
setTimeout(function () {
  console.log('Run after 2 seconds')
}, 2000);
```

You can also invoke an anonymous function immediately after it is created. This is called an IIFE, for example:

```ts
(function() {
  console.log('Invoked immediately after creation');
})();
```

### 33. Union types in TypeScript?

The union type is a special type structure in TypeScript that represents a value that can have multiple types, separated by the `|` symbol.

Consider the following example where the variable `value` has a union type consisting of a string and a number. The value is initialized to the string "Foo". Since it can only be a string or a number, we can change it to a number later, and the TypeScript compiler does not complain.

```ts
let value: string | number = "Foo";
value = 10;  // Okay
```

However, if we assign it a value of a type not included in the union type, it will report an error:

```ts
value = true;  // Type 'boolean' is not assignable to type 'string | number'.(2322)
```

### 34. What is an intersection type?

The intersection type allows you to combine the members of two or more types using the `&` operator. This lets you combine existing types to create a single type with all the features you need.

For example, we create a new type `Supervisor` from the members of the `Employee` and `Manager` types:

```ts
interface Employee {
    work: () => string;
}

interface Manager {
    manage: () => string;
}

type Supervisor = Employee & Manager;

// john can both work and manage
let john: Supervisor;
```

### 35. What is an alias?

An alias provides a new name for an existing type. It does not provide a new type but gives a new name to refer to that type.

For example, you can create an alias for a union type to avoid importing all types everywhere the value is used.

```ts
type alphanumeric = string | number;
let value: alphanumeric = "";
value = 10;
```

### 36. Kiểu tuple trong TypeScript?

Tuple là kiểu đặc biệt trong TypeScript. Chúng tương tự như mảng có một số phần tử cố định với một kiểu đã biết. Tuy nhiên, các kiểu không cần phải giống nhau.

```ts
// Declare a tuple type and initialize it
let values: [string, number] = ["Foo", 15];

// Type 'boolean' is not assignable to type 'string'.(2322)
// Type 'string' is not assignable to type 'number'.(2322)
let wrongValues: [string, number] = [true, "hello"]; // Error
```

Ở TypeScript 3.0, một tuple có thể chỉ định một hoặc nhiều kiểu tuỳ chọn sử dụng ? như bên dưới:

```ts
let values: [string, number, boolean?] = ["Foo", 15];
```

### 37. Giải thích cách hoạt động tuple destructuring trong TypeScript?

Bạn có thể destructuring phần tử tuple bằng cách dùng toán tử (=). Các biến destructuring nhận kiểu của phần tử tuple tương ứng.

```ts
let employeeRecord: [string, number] = ["John Doe", 50000];
let [emp_name, emp_salary] = employeeRecord;
console.log(`Name: ${emp_name}`);  // "Name: John Doe"
console.log(`Salary: ${emp_salary}`);  // "Salary: 50000"
```

Sau destructuring, bạn không thể gán giá trị kiểu khác cho biến bị destructuring. Ví dụ:

```ts
emp_name = true;  // Type 'boolean' is not assignable to type 'string'.(2322)
```

### 38. Xác nhận kiểu trong TypeScript là gì?

Sometimes, as a programmer, you may know more about the type of a variable than TypeScript can infer. Usually, this happens when you know the type of the object is more specific than its current type. In such cases, you can instruct the TypeScript compiler not to infer the type of the variable by using type assertions.

TypeScript provides two syntaxes for type assertions:

- Using `as`

```ts
let value: unknown = "Foo";
let len: number = (value as string).length;
```

- Using `<>`

```ts
let value: unknown = "Foo";
let len: number = (<string>value).length;
```

### 39. How to enforce null checks in TypeScript?

Null pointers are one of the common causes leading to "unexpected runtime error" in programming. TypeScript helps you avoid them to a high degree by performing strict null checks.

You can do this in two ways:
- provide the --strictNullChecks flag in the TypeScript compiler.
- set the strictNullChecks property to true in the tsconfig.json configuration.

When the flag is false, TypeScript ignores null and undefined values in the code. When it is true, null and undefined have separate types. The compiler throws an error if you try to use them in places where a specific value is expected.

### 40. How to make object properties immutable in TypeScript?

You can make object properties immutable by using the `readonly` keyword.

```ts
interface Coordinate {
    readonly x: number;
    readonly y: number;
}
```

Khi bạn đánh dấu một thuộc tính là readonly, nó chỉ có thể được đặt khi bạn khởi tạo đối tượng. Khi đối tượng được tạo, bạn không thể thay đổi nó.

```ts
let c: Coordinate = { x: 5, y: 15 };
c.x = 20; // Cannot assign to 'x' because it is a read-only property.(2540)
```

### 41. File khai báo kiểu là gì?

Một dự án TypeScript điển hình tham chiếu đến các thư viện TypeScript của bên thứ ba khác như jQuery để thực hiện các tác vụ thông thường. Có thông tin kiểu cho file thư viện giúp bạn mã hóa bằng cách cung cấp thông tin chi tiết về kiểu, đặc trưng phương thức, ... và cung cấp IntelliSense.

File khai báo kiểu là file văn bản kết thúc bằng phần mở rộng `.d.ts` cung cấp cách khai báo sự tồn tại của một số kiểu hoặc giá trị mà không thực sự cung cấp triển khai cho các giá trị đó. Nó chứa các khai báo kiểu nhưng không có bất kỳ code nguồn nào. Nó không tạo ra file `.js` sau khi biên dịch.

### 42. Các chỉ thị ba dấu gạch chéo là gì?

Chỉ thị ba dấu gạch chéo là các chú thích một dòng chứa một thẻ XML. TypeScript sử dụng thẻ XML này làm chỉ thị trình biên dịch.

Bạn chỉ có thể đặt ba dấu gạch chéo ở đầu file. Chỉ các comment đơn hoặc nhiều dòng mới có thể xuất hiện trước ba dấu gạch chéo. TypeScript coi chúng như những comment thông thường nếu nó xuất hiện ở giữa một khối code, sau một câu lệnh.

The main use of the triple-slash directive is to include other files during the compilation process. For example, the following command instructs the compiler to include a file specified by the path in the TypeScript file containing:

```ts
/// <reference path = "..." />
```

The triple-slash directive also arranges the output when using --out or --outFile. The output files are generated at the output file location in the same order as the input files.

### 43. Explain the 'in' operator?

The 'in' operator is used to check whether a property exists in the specified object. It returns true if the property belongs to the object. Otherwise, it returns false.

```ts
const car = { make: 'Hyundai', model: 'Elantra', year: 2017 };
console.log('model' in car);  // true
console.log('test' in car);  // false
```

### 44. Explain the 'implements' keyword in TypeScript?

An 'implements' is used to check whether a class satisfies the contract specified by an interface.

```ts
interface Runnable {
    run(): void;
}

class Job implements Runnable {
    run() {
        console.log("running the scheduled job!");
    }
}

// Class 'Task' incorrectly implements interface 'Runnable'.
// Property 'run' is missing in type 'Task' but required in type 'Runnable'.(2420)
class Task implements Runnable {
    perform() {
        console.log("pong!");
    }
}
```

A class can implement more than one interface. In this case, the class must specify all the contracts of those interfaces.

### 45. What are string literal types?

In TypeScript, you can specify a specific string or number as a type. 

```ts
let foo: "bar" = "bar";

// OK
foo = "bar";

// Error: Type '"baz"' is not assignable to type '"bar"'.(2322)
foo = "baz";
```

But string literal types are not that useful by themselves. However, you can combine them into a union. This allows you to specify all the string values a variable can take, effectively working like enums. This can be useful for function parameters.

```ts
function greet(name: string, greeting: "hi" | "hello" | "hola") {
// ...
}

greet("John", "hello");

// Error: Argument of type '"Howdy?"' is not assignable to parameter of type '"hi" | "hello" | "hola"'.(2345)
greet("Mary", "Howdy?");
```

### 46. What are template literals?

A feature taken from ES6, in TypeScript you can embed the value of a variable into a string using the `${}` syntax, and the string is wrapped in backticks (``).

```ts
type Point = "GraphPoint";

// type Shape = "Grid GraphPoint"
type Shape = `Grid ${Point}`;
```

We can extend them with unions. This helps create a set of all possible strings that a union member can represent.

```ts
type Color = "green" | "yellow";
type Quantity = "five" | "six";

// type ItemTwo = "five item" | "six item" | "green item" | "yellow item"
type ItemOne = `${Quantity | Color} item`;
```

### 47. Inheritance in TypeScript?

Inheritance allows a class to inherit another class, reusing and modifying behaviors defined in that class. The class that inherits from another class is called a derived class, and the class being inherited from is called the base class.

In TypeScript, a class can only inherit from one class. TypeScript uses the `extends` keyword to define the relationship between the base class and derived classes.

```ts
class Rectangle {
    length: number;
    breadth: number

    constructor(length: number, breadth: number) {
        this.length = length;
        this.breadth = breadth
    }

    area(): number {
        return this.length * this.breadth;
    }
}

class Square extends Rectangle {
    constructor(side: number) {
        super(side, side);
    }

    volume() {
        return "Square doesn't have a volume!"
    }
}

const sq = new Square(10);

console.log(sq.area());  // 100
console.log(sq.volume());  // "Square doesn't have a volume!"
```

In the example above, because the `Square` class inherits functionality from `Rectangle`, we can create a representation of a square and call both methods `area()` and `volume()`.

### 48. What is a conditional type?

Conditional types allow you to choose one of two types based on a condition. The condition is expressed as a type relationship check.

```ts
C extends B ? TypeX : TypeY
```

Where, if type C extends B, the resulting type is TypeX; otherwise, it is TypeY.

### 49. Function types in TypeScript?

Functions are a global type in TypeScript. They have properties such as bind, call, and apply, along with other properties present on all function values.

```ts
function perform(fn: Function) {
    fn(10);
}
```

You can call a value of function type, and it returns a value of type any.

### 50. List some utility types provided by TypeScript and explain how to use them?

TypeScript provides various utility types that make normal type transformations easy. These utility types are globally available. Below are some essential utility types available in TypeScript.

| Utility Type | Description |
|-|-|
| Partial<Type> | Creates a type with all properties of Type set to optional |
| Required<Type> | Creates a type including all properties of Type set to required |
| Readonly<Type> | Creates a type with all properties of Type set to readonly |
| Record<Keys, Type> | Creates an object type with property keys of type Keys and values of type Type |