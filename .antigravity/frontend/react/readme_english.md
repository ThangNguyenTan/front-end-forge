# React Interview Questions

![](./assets/react.png)

React is an open-source, flexible, and efficient JavaScript library that allows developers to create simple, fast, and scalable web applications. Jordan Walke, a software engineer working for Facebook, created React. It was first deployed on Facebook's news feed in 2011 and on Instagram in 2012. Developers from the JavaScript ecosystem can easily develop web applications with the help of React.

Currently, choosing the right technology for application or web development is becoming more challenging. React has been regarded as the fastest-growing frontend library/framework among all. The growth of JavaScript is rising and stabilizing in the market, and the demand for React recruitment is increasing exponentially. React is clearly an advantage for front-end developers because it has a fast learning curve, clear abstraction, and reusable components. At present, there is no sign of React slowing down as it continues to develop.

## Table of Contents

[1. What is React](#1-what-is-react)

[2. Benefits of using React?](#2-benefits-of-using-react)

[3. Limitations of React?](#3-limitations-of-react)

[4. What is useState() in React?](#4-what-is-usestate-in-react)

[5. Keys in React?](#5-keys-in-react)

[6. What is JSX?](#6-what-is-jsx)

[7. What is the difference between a class component and a function component?](#7-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-class-component-v%C3%A0-function-component)

[8. What is Virtual DOM?](#8-virtual-dom-l%C3%A0-g%C3%AC)

[9. What is the difference between a controlled component and an uncontrolled component?](#9-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-controlled-component-v%C3%A0-uncontrolled-component)

[10. What are Props in React?](#10-props-trong-react-l%C3%A0-g%C3%AC)

[11. Explain state and props?](#11-gi%E1%BA%A3i-th%C3%ADch-state-v%C3%A0-props)

[12. Types of side effects in React components?](#12-c%C3%A1c-ki%E1%BB%83u-side-effect-trong-react-component)

[13. What is Prop drilling in React?](#13-prop-drilling-trong-react)

[14. What is an error boundary?](#14-error-boundary-l%C3%A0-g%C3%AC)

[15. What are React Hooks?](#15-react-hooks-l%C3%A0-g%C3%AC)

[16. Why do we need React Hooks?](#16-t%E1%BA%A1i-sao-l%E1%BA%A1i-c%E1%BA%A7n-react-hook)

[17. Rules for using React Hooks?](#17-c%C3%A1c-quy-t%E1%BA%AFc-s%E1%BB%AD-d%E1%BB%A5ng-react-hooks)

[18. How to use useEffect?](#18-c%C3%A1ch-d%C3%B9ng-useeffect)

[19. Using refs with React Hooks?](#19-s%E1%BB%AD-d%E1%BB%A5ng-refs-v%E1%BB%9Bi-react-hooks)

[20. What is a custom Hook?](#20-hook-tu%E1%BB%B3-ch%E1%BB%89nh-l%C3%A0-g%C3%AC)

[21. What is Strict mode in React?](#21-strict-mode-trong-react-l%C3%A0-g%C3%AC)

[22. How to prevent re-render in React?](#22-ng%C4%83n-ch%E1%BA%B7n-re-render-trong-react)

[23. Different ways to style a component?](#23-cac-cach-khac-nhau-de-chinh-style-component)

[24. Techniques to optimize React application performance?](#24-cac-ky-thuat-toi-uu-hieu-suat-ung-dung-react)

[25. Passing data between components?](#25-truyen-du-lieu-giua-cac-component)

[26. What is a High-Order Component?](#26-high-order-component-la-gi)

[27. The stages in the component lifecycle?](#27-cac-giai-doan-trong-vong-doi-component)

[28. Methods in the component lifecycle?](#28-cac-phuong-thuc-trong-vong-doi-component)

[29. Do React hooks work with static typing?](#29-react-hook-co-lam-viec-voi-static-typing)

[30. Types of Hooks in React?](#30-cac-kieu-hooks-trong-react)

[31. Differences between class and React Hook?](#31-su-khac-biet-giua-lop-va-react-hook)

[32. Performance of React Hook compared to class?](#32-hieu-suat-cua-react-hook-so-voi-lop)

[33. Can hooks completely replace classes?](#33-cac-hook-co-thay-the-duoc-lop-hoan-toan)

[34. What is React Router?](#34-react-router-la-gi)

[35. Can React Hook replace Redux?](#35-react-hook-can-replace-redux)

[36. Conditional rendering in React?](#36-conditional-rendering-in-react)

[37. The difference between NavLink and Link?](#37-the-difference-between-navlink-and-link)

[38. What is withRouter in react-router-dom?](#38-withrouter-in-react-router-dom)

[39. How to display API data with Axios?](#39-how-to-display-api-data-with-axios)

[40. Caching in React?](#40-caching-in-react)



## React Interview Questions for Freshers

### 1. What is React?

React is an open-source JavaScript library and user interface tool, very useful for developing user interfaces specifically for SPA applications. It is helpful for building complex and reusable UI components for web and mobile applications because it follows a component-based model.

Features of React:
- Improves application performance with Virtual DOM.
- JSX makes code easy to read and write.
- Renders both on the client and server sides.
- Easy to integrate with other frameworks (Angular, BackboneJS) because it is just a UI library.
- Easy to write UI test cases and integrate with tools like JEST.

### 2. Benefits of using React?

- ReactJS makes writing JavaScript code easier because it uses a special syntax called JSX. Through JSX, it allows embedding HTML and JavaScript code.  
- ReactJS allows developers to break down complex UI structures into independent components. Developers no longer have to worry about the entire web application and can now easily divide complex UI/UX structures into simpler components.  
- Along with ReactJS comes many development tools that make debugging code easier.  
- Another advantage of ReactJS is its SEO friendliness. Most JS frameworks are not SEO-friendly, although improved significantly, but with the support of rendering data returned as web pages, SEO becomes more standard.  
- React, along with React Native, Redux, Electron, and many other useful tools, helps developers build a variety of applications suitable for many requirements.  

### 3. Limitations of React?

- React is not a complete framework but only a library.  
- Components in React can be numerous and take a long time to understand for complex websites.  
- Code can become complicated when using templates with JSX.  
- Quite challenging for beginners.  

### 4. What is useState() in React?

useState() is a built-in hook in React that allows you to manage the state variables of function components. It is used when there is something in the DOM that needs to be controlled/managed.

In the code below, `useState(0)` will return an array in which the first parameter is the current state of `counter` and the second parameter is the `setCounter` method that allows updating the counter state.

```jsx
...
const [count, setCounter] = useState(0);
const [otherStuffs, setOtherStuffs] = useState(...);
...
const setCount = () => {
   setCounter(count + 1);
   setOtherStuffs(...);
   ...
};
```

We can use the `setCounter()` method to update the count state anywhere. In this example, we use `setCounter()` in the `setCount` function. This is a great idea for managing state in function components and avoids using class components when not necessary.

### 5. Keys in React?

A key is a special string attribute used when working with a list of elements.

![](./assets/What_are_keys_in_React.png)

Example:

```js
const ids = [1,2,3,4,5];
const listElements = ids.map((id) => {
    return(
        <li key={id.toString()}>
            {id}
        </li>
    )
})
```

#### Meaning of keys

- Keys help React identify which elements are added, updated, or removed.
- Keys are provided by an array of elements to give a unique identifier for each element.
- Without keys, React cannot understand the order of elements.
- With keys, React can distinguish individual elements that are added, updated, or removed.
- Keys are used for displaying lists of data from APIs.

### 6. What is JSX?

JSX stands for JavaScript XML. It allows us to write HTML inside JavaScript and place it into the DOM without using `appendChild()` or `createElement()`.

According to the React homepage, JSX provides a better syntax than `React.createElement()`. For example:

- Without JSX:

```js
const text = React.createElement('p', {}, 'This is a text');
const container = React.createElement('div','{}',text );
ReactDOM.render(container,rootElement);
```

- With JSX:

```jsx
const container = (
<div>
    <p>This is a text</p>
</div>
);
ReactDOM.render(container,rootElement);
```

### 7. The difference between class components and function components?

Before introducing hooks in version 16, function components were called stateless components and were rarely used in React. After hooks were introduced, function components are now on equal footing with class components.

Although function components are currently trending, class components are still very important. Here are some basic comparisons:

- **Declaration**

Function components are like regular functions in JS; we can create them using arrow functions or regular functions:

```jsx
function card(props){
    return(
        <div className="main-container">
            <h2>Title of the card</h2>
        </div>
    )
}

const card = (props) => {
    return(
        <div className="main-container">
            <h2>Title of the card</h2>
        </div>
    )
}
```

Class components use the ES6 class syntax

```jsx
class Card extends React.Component{
    constructor(props){
        super(props);
    }
    render(){
        return(
            <div className="main-container">
                <h2>Title of the card</h2>
            </div>
        )
    }
}
```

- **Xử lý props**

Ta thử render component dưới đây theo cả hai cách:

```jsx
<Student Info name="Vivek" rollNumber="23" />
```

Trong function component, xử lý props rất thẳng thắn. Bất ký props nào cũng được xem như tham số của function component có thể xử lý trực tiếp:

```jsx
function StudentInfo(props){
    return(
        <div className="main">
            <h2>{props.name}</h2>
            <h4>{props.rollNumber}</h4>
        </div>
    )
}
```

Với class component, props được xử lý bằng `this`:

```jsx
class StudentInfo extends React.Component{
    constructor(props){
        super(props);
    }
    
    render(){
        return(
            <div className="main">
                <h2>{this.props.name}</h2>
                <h4>{this.props.rollNumber}</h4> 
            </div>
        )
    }
}
```

- **Xử lý state**

Function component sử dụng hook để quản lý state. Hook hữu ích nhất là `useState` cho thiết lập state trong component.

```jsx
function ClassRoom(props){
    let [studentsCount,setStudentsCount] = useState(0);
    
    const addStudent = () => {
        setStudentsCount(++studentsCount);
    }
        
    return(
        <div>
            <p>Number of students in class room: {studentsCount}</p>
            <button onClick={addStudent}>Add Student</button>
        </div>
    )
}
```

Ta không thể sử dụng hook bên trong class component, thế nên ta vẫn phải xử lý state bằng `this` trong class component.

```jsx
class ClassRoom extends React.Component{
    constructor(props){
        super(props);

        this.state = {studentsCount : 0};
        this.addStudent = this.addStudent.bind(this);
    }
    
    addStudent(){
        this.setState((prevState)=>{
            return {studentsCount: prevState.studentsCount++}
        });
    }
    
    render(){
        return(
            <div>
                <p>Number of students in class room: {this.state.studentsCount}</p>
                <button onClick={this.addStudent}>Add Student</button>
            </div>
        )
    }
}
```

### 8. Virtual DOM là gì?

Virtual DOM là một khái niệm trong đó biểu diễn ảo của DOM thực được lưu giữ bên trong bộ nhớ và được đồng bộ hóa với DOM thực bởi một thư viện như ReactDOM.

![](./assets/virtual_DOM.png)

#### Tại sao cần Virtual DOM

DOM manipulation is an essential part of any web application, but DOM manipulation is quite slow compared to other operations in JavaScript. The performance of an application is affected when certain DOM operations are being performed. Most JavaScript frameworks update the entire DOM even when only a small part of the DOM changes.

For example: consider a list being displayed inside the DOM. If one of the items in the list changes, the entire list will be re-rendered instead of only rendering the item that has changed/been updated. This is called inefficient updating.

To address the problem of inefficient updating, the React team introduced the concept of the virtual DOM.

![](./assets/virtual_DOM-how_does_it_work.png)

For each DOM object, there is a corresponding virtual DOM object (a copy) with the same properties. The main difference between the real DOM object and the virtual DOM object is that any changes in the virtual DOM object will not be reflected directly on the screen. Think of a virtual DOM object as a blueprint of the real DOM object. Whenever a JSX element is rendered, all virtual DOM objects are updated.

> Note - One might think that updating every virtual DOM object may not be efficient, but it is not. Updating the virtual DOM is much faster than updating the real DOM because we are only updating the blueprint of the real DOM.

React uses two virtual DOMs to render the user interface. One is used to store the current state of objects and the other to store the previous state of objects. Whenever the virtual DOM is updated, React compares the two virtual DOMs and determines which virtual DOM objects have been updated. After identifying the updated objects, React only renders those objects inside the real DOM instead of rendering the entire real DOM. In this way, by using the virtual DOM, React addresses the issue of inefficient updates.

### 9. The difference between controlled component and uncontrolled component?

| Feature | Uncontrolled | Controlled 
|-|-|-|
| Access value once (like on submit) | Yes | Yes |
| Submit validation | Yes | Yes |
| Field validation | No | Yes |
| Conditions for activating submit button | No | Yes |
| Input formatting | No | Yes |
| Providing multiple inputs for one data model | No | Yes |
| Dynamic input | No | Yes |

**Controlled component**

In a controlled component, the value of the input element is controlled by React. We store the state of the input element in the code and use a callback; any changes to the input are reflected similarly in the code.

When a user enters data into an input element in a controlled component, the `onChange` function is triggered, and in the code, we check whether the entered value is valid. If it is valid, we update the state and re-render the input element with the new value.

```jsx
function FormValidation(props) {
    let [inputValue, setInputValue] = useState("");
    let updateInput = e => {
        setInputValue(e.target.value);
    };
    return (
        <div>
            <form>
            <input type="text" value={inputValue} onChange={updateInput} />
            </form>
        </div>
    );
}
```

Như đoạn code trên, giá trị của phần tử input được xác định bởi biến `inputValue`. Bất kỳ thay đổi nào đến phần tử input sẽ được xử lý bởi hàm `updateInput`.

**Uncontrolled component**

Trong uncontrolled component, giá trị của phần tử input được xử lý bởi chính DOM. Các phần tử input này hoạt động giống như phần tử input HTML.

Trạng thái của phần tử input được xử lý bởi DOM. Nên khi giá trị input thay đổi, callback sẽ không được gọi. Hoặc có thể nói là React không thực hiện bất cứ hàng động nào khi xảy ra thay đổi.

Khi người dùng nhập dữ liệu vào trường input, dữ liệu cập nhật được hiển thị trực tiếp. Để truy cập giá trị phần tử input, ta có thể dùng **ref**.

```jsx
function FormValidation(props) {
    let inputValue = React.createRef();
    let handleSubmit = e => {
        alert(`Input value: ${inputValue.current.value}`);
        e.preventDefault();
    };
    return (
        <div>
            <form onSubmit={handleSubmit}>
            <input type="text" ref={inputValue} />
            <button type="submit">Submit</button>
            </form>
        </div>
    );
}
```

### 10. Props trong React là gì?

Props in React are data passed to components. They can be a single value or an object containing a set of values passed to the component throughout its lifecycle by passing parameters (similar to attributes in HTML). We can say that props are inherited data passed from parent components to child components.

Functions of props:
- Pass custom data to components.
- Trigger state changes.
- Used for rendering data.

### 11. Explain state and props?

| Props | State |
|-|-|
| Immutable | Can be changed |
| Better performance | Local scope |
| Can be passed to other components | Can be passed like props |
| | Has setState method to change values |
| | Asynchronous state changes |

**React State**

All components have a state object available, including all property values associated with that component. In other words, the state object controls the component's behavior. Any changes to the state object's property values will cause the component to re-render.

*Declaring a state object*

```jsx
class Car extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            brand: "BMW",
            color: "black"
        }
    }
}
```

*Using and updating the state object*

```jsx
class Car extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            brand: "BMW",
            color: "Black"
        };
    }
    changeColor() {
        this.setState(prevState => {
            return { color: "Red" };
        });
    }
    render() {
        return (
            <div>
                <button onClick={() => this.changeColor()}>Change Color</button>
                <p>{this.state.color}</p>
            </div>
        );
    }
}
```

**React Props**

Tất cả component đều nhận vào một đối thượng tham số gọi là props (viết tắt của properties). Props có thể được truyền đi component khác và các component này nhận props như một đối số.

*Truyền props cho component*

```jsx
<Car brand="Mercedes"/>
```

*Nhận props từ component khác*

Trong class:

```jsx
class Car extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            brand: this.props.brand,
            color: "Black"
        };
    }
}
```

Trong function:

```jsx
function Car(props) {
    let [brand, setBrand] = useState(props.brand);
}
```

### 12. Các kiểu side effect trong React component?

There are two types of side effects in React.
- **Effect without cleanup:** This side effect is used in `useEffect` without restricting the browser from updating the screen. It also improves the responsiveness of an application. Some common examples are network requests, logging, manual DOM manipulation, etc.
- **Effect with cleanup:** Some Hook effects require cleanup after updating the DOM. For example, if you want to set up an external data source subscription, it requires memory cleanup; otherwise, memory leaks may occur. It is a fact that React will perform memory cleanup when components unmount. But effects will run for each `render()` method rather than for any specific method. Therefore, we can say that before executing the time-based effects, React will also clean up effects from the previous render.

### 13. What is prop drilling in React?

Sometimes in developing React applications, it is necessary to pass data from a higher component in the hierarchy to a deeply nested component. To pass data between such components, we pass props from a source component and continue passing the supporting part to the next component in the hierarchy until we reach the nested component.

The limitation of using prop drilling is that accessing data becomes extremely complicated in large applications.

### 14. What is an error boundary?

Introduced in React v16, error boundaries provide a way to handle errors that occur during the render phase.

Any component that uses lifecycle methods is considered an error boundary. Locations where error boundaries can be detected:

1. Render phase
2. Within a lifecycle method
3. In the constructor

**Without using an error boundary**

```jsx
class CounterComponent extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            counterValue: 0
        }
        this.incrementCounter = this.incrementCounter.bind(this);
    }

    incrementCounter(){
        this.setState(prevState => counterValue = prevState+1);
    }
    render(){
        if(this.state.counter === 2){
            throw new Error('Crashed');
        }
        return(
            <div>
                <button onClick={this.incrementCounter}>Increment Value</button>
                <p>Value of counter: {this.state.counterValue}</p>
            </div>
        )
    }
}
```

In the code above, when `counterValue` equals 2, we have an error inside the render method.

Without using an error boundary, we will see a blank page instead of the error. Any error in the render method leads to unmounting the component. To display the error in this case, we use an error boundary.

**Using an error boundary**: An error boundary is a component that uses one or both of the following methods:

- `getDerivedStateFromError`
- `componentDidCatch`

Example:

```jsx
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError(error) {     
        return { hasError: true }; 
    }
    componentDidCatch(error, errorInfo) {       
        logErrorToMyService(error, errorInfo); 
    }
    render() {
        if (this.state.hasError) {     
            return <h4>Something went wrong</h4>     
        }
        return this.props.children;
    }
}
```

Trong đoạn code trên, hàm `getDerivedStateFromError` render một fallback UI interface khi phương thực render có lỗi.

`componentDidCatch` ghi lại thông tin lỗi vào một dịch vụ theo dõi lỗi.

Bây giờ với error boundary ta có thể render CounterComponent như sau:

```jsx
<ErrorBoundary>
    <CounterComponent />
</ErrorBoundary>
```

### 15. React Hooks là gì?

React Hooks là các hàm có sẵn cho phép các nhà phát triển sử dụng các phương thức trạng thái (state) và vòng đời (lifecycle) trong các component React. Đây là những tính năng mới được bổ sung có sẵn trong phiên bản React 16.8. Mỗi lifecycle của một component có 3 giai đoạn bao gồm mount, unmount và update. Cùng với đó, các component có state và props. Hooks sẽ cho phép các nhà phát triển sử dụng các phương pháp này để cải thiện việc tái sử dụng code với tính linh hoạt cao hơn trong việc điều hướng cây component.

Using Hooks, all features of React can be used without writing class components. For example, before React version 16.8, it required a class component to manage the state of a component. But now, by using the useState hook, we can keep state in a function component.

### 16. Why do we need React Hooks?

React Hooks were introduced in React version 16.8. Previously, function components were called stateless components. Only class components were used for state management methods and lifecycle methods. But class components are too heavy if you only need to change a few states or lifecycle methods. This led to the creation of React Hooks.

Example: using the useState hook

```jsx
function Person(props) {
  // We are declaring a state variable called name.
  // setName is a function to update/change the value of name
  let [name, setName] = useState('');
}
```

### 17. Rules for using React Hooks?

- Hooks can only be called in function components (cannot be used in classes).
- They can only be called at the top level, not inside functions, loops, or conditions.

### 18. How to use useEffect?

The React Hook useEffect is used to perform side effects in a function component. With useEffect, we inform React that your component needs to perform certain tasks after rendering the component or after a state change. The function passed will be remembered by React and called after the DOM update process is complete. Because of this, we can perform various operations such as fetching data, setting up subscriptions, directly managing the DOM, etc., without targeting an output value. The useEffect hook runs by default after the first render and every time the component updates. React ensures that the DOM will be updated at the time the effect runs.

useEffect accepts two parameters: `useEffect(callback[, dependencies]);`

The first parameter, callback, represents the function containing the side-effect logic and will execute immediately when we make changes to the DOM. The second parameter, dependencies, represents an array of dependencies. useEffect only executes if the dependencies have changed during the render.

Example:

```jsx
import { useEffect } from 'react';

function WelcomeGreetings({ name }) {
    const msg = `Hi, ${name}!`;     // Calculates output

    useEffect(() => {
        document.title = `Welcome to you ${name}`;    // Side-effect!
    }, [name]);

    return <div>{msg}</div>;         // Calculates output
}
```

The above code will update the document title, which is considered a side-effect because it does not directly compute an output. That is why updating the document title is placed inside a callback and provided to `useEffect()`.

Consider that you don’t want to update the document title every time the `WelcomeGreetings` component renders, and you only want it to execute when the `name` prop changes. In that case, you need to provide `name` as a dependency to `useEffect(callback, [name])`.

### 19. Using refs with React Hooks?

Previously, refs were limited to class components, but now they can also be accessed in function components through `useRef` in React Hooks.

Refs are used for:

- Managing focus, media playback, or text selection.
- Integrating with third-party DOM libraries.
- Triggering imperative animations.

### 20. What is a custom hook?

A custom hook is a function in JavaScript whose name starts with **use** and calls other hooks. It is part of the React v16.8 hook update and allows you to reuse stateful logic without restructuring the component hierarchy.

In most cases, custom hooks are considered sufficient to replace render props and HoCs (Higher-Order Components) and reduce the amount of necessary nesting. Custom hooks allow you to avoid many layers of abstraction or wrapper hell that may come with render props and HoCs.

The downside of custom hooks is that they cannot be used inside classes.

## React Interview Questions for Experienced Developers

### 21. What is Strict mode in React?

StrictMode is a tool added in React v16.3 to highlight potential problems in React. It performs additional checks on the application.

```jsx
function App() {
    return (
        <React.StrictMode>
            <div classname="App">
                <Header/>
                <div>
                    Page Content
                </div>
                <Footer/>
            </div>
        </React.StrictMode>
    );
}
```

To activate StrictMode, the `<React.StrictMode>` tag is added to the application:

```js
import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
const rootElement = document.getElementById("root");
ReactDOM.render(
<React.StrictMode>
  <App />
</React.StrictMode>,
rootElement
);
```

StrictMode helps address the following issues:

- **Identifying components with lifecycle methods**
    - Some lifecycle methods are unsafe when used asynchronously in a React application. With third-party libraries, it is difficult to ensure that certain lifecycle methods are not used.
    - StrictMode helps us by providing warnings for any class component that uses unsafe lifecycle methods.
- **Warning about using legacy API strings**
    - If using an older version of React, **callback refs** are recommended as a way to manage **refs** instead of using **string refs**. StrictMode gives a warning if string refs are used to manage refs.
- **Warning about using findDOMNode**
    - The `findDOMNode()` method is used to locate the DOM node tree. This method is no longer supported in React. Therefore, StrictMode gives a warning when this method is used.

### 22. Preventing re-render in React?

Causes of re-render:
    - Re-rendering a component and its children occurs when the component's props or state change
    - Re-rendering a component without updates can impact the application's performance

Ways to prevent re-render:

```jsx
class Parent extends React.Component {
    state = { messageDisplayed: false };
    
    componentDidMount() {
        this.setState({ messageDisplayed: true });
    }
    
    render() {
        console.log("Parent is getting rendered");
        return (
            <div className="App">
                <Message />
            </div>
        );
    }
}
    
class Message extends React.Component {
    constructor(props) {
        super(props);
        this.state = { message: "Hello, this is vivek" };
    }  
    
    render() {
        console.log("Message is getting rendered");
        return (
            <div>
                <p>{this.state.message}</p>
            </div>
        );
    }
}
```

Component `Parent` là cha của component `Message`. Bất kỳ thay đổi nào đến `Parent` sẽ dẫn đến re-render ở cả `Message`. Để ngăn chặn điều này, ta sử dụng phương thức `shouldComponentUpdate()`:

```jsx
class Message extends React.Component {
    constructor(props) {
        super(props);
        this.state = { message: "Hello, this is vivek" };
    }

    shouldComponentUpdate() {
        console.log("Does not get rendered");
        return false;
    }

    render() {
        console.log("Message is getting rendered");
        return (
            <div>
                <p>{this.state.message}</p>
            </div>
        );
    }
}
```

Như đã thấy, ta trả về false cho phương thức `shouldComponentUpdate()` ngăn chặn component con bị re-render.

### 23. Different ways to style a component?

**Inline Styling:** we can style elements directly by using the `style` attribute. Remember the value of `style` is always a JavaScript object:

```jsx
class RandomComponent extends React.Component {
    render() {
        return (
            <div>
            <h3 style={{ color: "Yellow" }}>This is a heading</h3>
            <p style={{ fontSize: "32px" }}>This is a paragraph</p>
            </div>
        );
    }
}
```

**JavaScript Object:** we can create a JavaScript object to describe style properties. These objects can be used as the value of the style attribute.

```jsx
class RandomComponent extends React.Component {
    paragraphStyles = {
        color: "Red",
        fontSize: "32px"
    };

    headingStyles = {
        color: "blue",
        fontSize: "48px"
    };

    render() {
        return (
            <div>
            <h3 style={this.headingStyles}>This is a heading</h3>
            <p style={this.paragraphStyles}>This is a paragraph</p>
            </div>
        );
    }
}
```

**CSS Stylesheet:** We can create a separate CSS file and write all styles for the component in that file. Then import it into the React file.

```jsx
import './RandomComponent.css';

class RandomComponent extends React.Component {
    render() {
        return (
            <div>
                <h3 className="heading">This is a heading</h3>
                <p className="paragraph">This is a paragraph</p>
            </div>
        );
    }
}
```

**CSS Module:** Similar to a CSS file, but we rename it as `.module.css`. With this method, class names will be encoded, and it supports syntax similar to Sass.

```css
.paragraph{
    color: "red";
    border: 1px solid black;
}
```

We can import the file into a component like this:

```jsx
import styles from './styles.module.css';

class RandomComponent extends React.Component {
    render() {
        return (
            <div>
                <h3 className="heading">This is a heading</h3>
                <p className={styles.paragraph}>This is a paragraph</p>
            </div>
        );
    }
}
```

### 24. Techniques to optimize React application performance?

- **useMemo()**
    - It is a hook used for CPU caching.
    - Sometimes in web applications, expensive functions (computationally heavy, memory-consuming) are called continuously due to re-renders, leading to slow rendering and poor performance.
    - useMemo() can be used to cache such functions. By using useMemo(), those functions are only called when necessary.
- **React.PureComponent**
    - It is a base class component used to check the state and props of a component to know when it should update.
    - Instead of using React.Component, we can use React.PureComponent to reduce unnecessary re-renders.
- **Maintaining state location**
    - This is the process of moving state to the place where it is most needed.
    - Occasionally, we have unnecessary states in a parent component that make it harder to read and maintain, and can even lead to unnecessary re-renders.
    - For better practice, we move meaningless states in the parent component to a separate component.
- **Lazy Loading**
    - This is a technique used to reduce the loading time of a React application. Lazy loading helps optimize web application performance by loading only when necessary.

### 25. Passing data between components?

![](./assets/How_to_pass_data_between_react_components.png)

**From parent component to child component (using props)**

We can do as follows:

```jsx
import ChildComponent from "./Child";

function ParentComponent(props) {
    let [counter, setCounter] = useState(0);
    let increment = () => setCounter(++counter);
   
    return (
        <div>
            <button onClick={increment}>Increment Counter</button>
            <ChildComponent counterValue={counter} />
        </div>
    );
}
```

As we can see in the code above, we are displaying a child component inside the parent component by providing a prop called `counterValue`. The value of `counter` is passed from the parent component to the child.

We can use the data passed to the child component as follows:

```jsx
function ChildComponent(props) {
    return (
        <div>
            <p>Value of counter: {props.counterValue}</p>
        </div>
    );
}
```

**From child to parent (using callback)**

We have the following steps:
- Create a callback in the parent component to receive the necessary data as a parameter.
- Pass this callback as a prop to the child component.
- Send data from the child component using the callback.

Example:

Create a callback and pass it as a prop to the child component:

```jsx
function ParentComponent(props) {
    let [counter, setCounter] = useState(0);
    let callback = valueFromChild => setCounter(valueFromChild);

    return (
        <div>
            <p>Value of counter: {counter}</p>
            <ChildComponent callbackFunc={callback} counterValue={counter} />
        </div>
    );
}
```

Then we pass data from the child component to the parent component:

```jsx
function ChildComponent(props) {
    let childCounterValue = props.counterValue;
    
    return (
        <div>
            <button onClick={() => props.callbackFunc(++childCounterValue)}>
                Increment Counter
            </button>
        </div>
    );
}
```

Bây giờ khi ta click vào button, ta sẽ tăng giá trị `childCounterValue` đến `props.callbackFunc`.

### 26. High-Order Component là gì?

High-Order Component (HOC) là một hàm nhận một component làm tham số và trả về một component mới.

![](./assets/Higher_Order_Components.png)

*Tại sao lại cần HOC*

Trong phát triển ứng dụng React, ta có thể phát triển component khá giống nhau với vài sự khác biệt nhỏ. Trong hầu hết trường hợp, việc phát triển các component tương tự không phải là vấn đề, nhưng khi ứng dụng lớn hơn, chúng ta cần giữ cho code mình DRY. Do đó, chúng ta muốn một sự trừu tượng cho phép chúng ta xác định logic này ở một nơi duy nhất và chia sẻ nó trên các component. HOC cho phép chúng ta tạo ra sự trừu tượng đó.

Ví dụ:

Component sau dùng để hiển thị danh sách bài viết:

```jsx
// "GlobalDataSource" is some global data source
class ArticlesList extends React.Component {
    constructor(props) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            articles: GlobalDataSource.getArticles(),
        };
    }
    componentDidMount() {
        // Listens to the changes added
        GlobalDataSource.addChangeListener(this.handleChange);
    }
    componentWillUnmount() {
        // Listens to the changes removed
        GlobalDataSource.removeChangeListener(this.handleChange);
    }
    handleChange() {
        // States gets Update whenver data source changes
        this.setState({
            articles: GlobalDataSource.getArticles(),
        });
    }
    render() {
        return (
            <div>
                {this.state.articles.map((article) => (
                    <ArticleData article={article} key={article.id} />
                ))}
            </div>
        );  
    }
}
```

Component sau dùng để hiển thị danh sách người dùng:

```jsx
// "GlobalDataSource" is some global data source
class UsersList extends React.Component {
    constructor(props) {
        super(props);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            users: GlobalDataSource.getUsers(),
        };
    }
    componentDidMount() {
        // Listens to the changes added
        GlobalDataSource.addChangeListener(this.handleChange);
    }
    componentWillUnmount() {
        // Listens to the changes removed
        GlobalDataSource.removeChangeListener(this.handleChange);
    }
    handleChange() {
        // States gets Update whenver data source changes
        this.setState({
            users: GlobalDataSource.getUsers(),
        });
    }
    render() {
        return (
            <div>
            {this.state.users.map((user) => (
                <UserData user={user} key={user.id} />
            ))}
            </div>
        );
    }
}
```

Bây giờ ta có hai component có chức năng giống nhau chỉ khác về API được gọi. Ta sẽ tạo một HOC dùng chung cho cả hai:

```jsx
// Higher Order Component which takes a component
// as input and returns another component
// "GlobalDataSource" is some global data source
function HOC(WrappedComponent, selectData) {
    return class extends React.Component {
        constructor(props) {
            super(props);
            this.handleChange = this.handleChange.bind(this);
            this.state = {
                data: selectData(GlobalDataSource, props),
            };
        }
        componentDidMount() {
            // Listens to the changes added
            GlobalDataSource.addChangeListener(this.handleChange);
        }
        componentWillUnmount() {
            // Listens to the changes removed
            GlobalDataSource.removeChangeListener(this.handleChange);
        }
        handleChange() {
            this.setState({
            data: selectData(GlobalDataSource, this.props),
            });
        }
        render() {
            // Rendering the wrapped component with the latest data data
            return <WrappedComponent data={this.state.data} {...this.props} />;
        }
    };
}
```

Trong đoạn code trên ta tạo HOC trả về một component và thực hiện vài hành động có thể dùng chung trên cả component `ArticleList` và `UsersList`.

Tham số thứ hai là hàm gọi cho phương thức trên API.

Ta đã giảm code trùng lặp giữa `componentDidUpdate` và `componentDidMount`. Bây giờ ta có component `ArticleList` và `UsersList` như sau:

```jsx
const ArticlesListWithHOC = HOC(ArticlesList, (GlobalDataSource) => GlobalDataSource.getArticles());
const UsersListWithHOC = HOC(UsersList, (GlobalDataSource) => GlobalDataSource.getUsers());
```

### 27. Các giai đoạn trong vòng đời component?

Có 3 giai đoạn trong vòng đời component React.
- **Mounting**: đề cập đến việc đưa phần tử vào DOM của trình duyệt. Vì React dùng virtual DOM, toàn bộ DOM của trình duyệt đã render sẽ không được làm mới. Bao gồm các phương thức trong giai đoạn này bao gồm: `constructor` và `componentDidMount`.
- **Updating**: Trong giai đoạn này, component sẽ được cập nhật khi có thay đổi state hoặc props của component. Các phương thức trong giai đoạn này: `getDerivedStateFromProps`, `shouldComponentUpdate`, `render`, và `componentDidUpdate`.
- **Unmounting**: Ở giai đoạn cuối, component sẽ bị xoá khỏi DOM. Giai đoạn này  sẽ có phương thức là `componentWillUnmount`.

![](./assets/different_phases_of_the_component_lifecycle.png)

### 28. Các phương thức trong vòng đời component?

Trong vòng đời của React sẽ có các phương thức sẽ được gọi tự động ở các giai đoạn khác nhau trong vòng đời của component và do đó nó cung cấp khả năng kiểm soát tốt những gì xảy ra tại điểm được gọi. Nó cung cấp năng lực để kiểm soát và thao tác hiệu quả những gì diễn ra trong suốt vòng đời của component.

For example, if you are developing a YouTube application, the app will use the network to buffer videos and it consumes battery (assuming there are only these two networks). After playing a video, if the user switches to any other application, you should ensure that resources such as network and battery are being used most efficiently. You can stop or pause video buffering, thereby stopping battery and network usage when the user switches to another application after watching a video.

Therefore, we can say that developers will be able to create a quality application with the help of lifecycle methods, and it also helps developers plan what to do and how to do it at the times of creation, development, or destruction of the user interface.

Lifecycle methods:
- `constructor()`: a method called when the component is created before performing any actions. It helps to create state and props.
- `getDerivedStateFromProps()`: it is called before the element is rendered into the DOM. It helps to set up the state object based on the initial props. The `getDerivedStateFromProps` method takes a state as an argument and returns an object to change the state. It will be the first method called during an update.
- `render()`: this method renders HTML from the DOM with the latest changes. The `render` method is called whenever there are changes to the component.
- `componentDidMount()`: this method is called after the component is rendered. We can run commands that require the component to be in the DOM.
- `shouldComponentUpdate()`: returns a boolean value to decide whether to render or not. By default, it is True.
- `getSnapshotBeforeUpdate()`: provides access to props as well as state before the update. It is used to check values before updating.
- `componentDidUpdate()`: is called after the component is updated in the DOM.
- `componentWillUnmount()`: this method is called when the component is removed from the DOM.

### 29. Do React hooks work with static typing?

Static typing refers to the process of checking code throughout compilation to ensure every variable is typed. A React Hook is a function designed to ensure all properties are statically typed. To enforce stricter static typing in code, we can use the React API with custom Hooks.

### 30. Types of Hooks in React?

**Built-in Hooks**: are hooks that are natively supported in React:  
- **Basic Hooks**:  
    + `useState()`: a component used to set up and modify state.  
    + `useEffect()`: allows performing side effects in a function component.  
    + `useContext()`: used to create shared data that can be accessed throughout the component hierarchy without passing data via props from top to bottom.  
- **Advanced Hooks**:  
    + `useReducer()`: used for complex state logic with multiple sub-values when updating state depends on the previous state. It helps optimize component performance when triggering deeper updates because it is passed down instead of a callback.  
    + `useMemo()`: used to recalculate a memoized value when one of the dependencies changes. This optimization helps avoid expensive calculations on every render.  
    + `useCallback()`: useful when passing a callback to an optimized child component that relies on reference equality to prevent unnecessary renders.  
    + `useImperativeHandle()`: allows modifying the instance value that is exposed to parent components when using `ref`.  
    + `useDebugValue()`: used to display labels or custom hooks in React DevTools.  
    + `useRef()`: allows creating a reference to a DOM element directly within a function component.  
    + `useLayoutEffect()`: used to read the layout from the DOM and re-render synchronously.

**Custom Hook**: is a JavaScript function. It works like a regular function with "use" in front so that React understands it as a custom hook and will describe special functions according to the rules of Hooks. Moreover, developing custom hooks allows you to extract component logic into reusable functions.

![](./assets/types_of_Hooks_in_React.png)

### 31. What is the difference between class and React Hook?

| React Hook | Class |
|-|-|
| Used for function components | Used for class components |
| Does not require declaring a constructor | Requires a constructor in class components |
| Does not require the this pointer for declaration or modification | Requires using this for state declaration (this.state) and modification (this.setState()) |
| Easy to use with useState | No specific function to access the state with the corresponding setState |
| Useful when implementing Redux and Context API | State setup is slow, so class state is not preferred |

### 32. Performance of React Hook compared to class?

- React Hooks avoid a lot of costs such as creating instances, binding events, etc., present in classes.
- Hooks in React lead to smaller component trees because they avoid nesting in HOCs and rendering props, which causes React to do less work.

### 33. Can hooks completely replace classes?

The purpose of Hooks is to replace the functions provided by classes. But there are methods that Hooks have not yet been able to replace in classes:
- `getSnapshotBeforeUpdate()`
- `getDerivedStateFromError()`
- `componentDidCatch()`

### 34. What is React Router?

React Router refers to the standard library used for routing in React. It allows us to build a web application in React with navigation without refreshing the page when users navigate. It also allows changing the browser URL and will keep the user interface in sync with the URL. React Router will use the component structure to call the components, using the appropriate information that can be displayed.

Install with npm:

```
npm install react-router-dom
```

### 35. Can React Hook replace Redux?

React Hook cannot be considered a replacement for Redux (It is an open-source JavaScript library, useful for managing application state) when it comes to managing the entire state in large complex applications, although React provides a `useReducer` hook to manage state transitions similarly to Redux. But Redux is useful at the lower levels of the component hierarchy to handle parts of the state that depend on each other, rather than declaring multiple `useState` hooks.

In larger commercial web applications, complexity will be high, so using only React Hook may not be sufficient. Some developers will try to address the challenge with the help of React Hooks, and others will combine React Hooks with Redux.

### 36. Conditional Rendering in React?

Conditional rendering refers to dynamically rendering the user interface based on a state condition. It works similarly to JavaScript conditions. Using conditional rendering, you can toggle specific application functions, fetch API data, hide or show elements, manage permissions, handle authentication, and more.

Different ways to implement conditional rendering in React:
- Use if-else suitable for medium and small applications.
- Use the ternary operator (`?:`) to reduce complex if-else statements.
- Use element variables, which is suitable for writing clean code.

### 37. The difference between NavLink and Link?

`<Link>` is used for navigating between different pages in a web application. `<NavLink>` is used to add attributes for navigation activity.

**Syntax**
- Link:

```jsx
<Link to="/">Home</Link>
```

- NavLink:

```jsx
<NavLink to="/" activeClassName="active">Home</NavLink>
```

**Example**

index.css

```css
.active {
  color: blue;
}
```

Routes.js

```jsx
import ReactDOM from 'react-dom'
import './index.css'
import { Route, NavLink, BrowserRouter as Router, Switch } from 'react-router-dom'
import App from './App'
import Users from './users'
import Contact from './contact'
import Notfound from './notfound'

const Routes = (
    <Router>
        <div>
            <ul>
                <li>
                <NavLink exact activeClassName="active" to="/">
                    Home
                </NavLink>
                </li>
                <li>
                <NavLink activeClassName="active" to="/users">
                    Users
                </NavLink>
                </li>
                <li>
                <NavLink activeClassName="active" to="/contact">
                    Contact
                </NavLink>
                </li>
            </ul>
            <hr />
            <Switch>
                <Route exact path="/" component={App} />
                <Route path="/users" component={Users} />
                <Route path="/contact" component={Contact} />
                <Route component={Notfound} />
            </Switch>
        </div>
    </Router>
)

ReactDOM.render(Routes, document.getElementById('root'))

### 38. What is withRouter in react-router-dom?

`withRouter()` is a HOC that allows access to the `history` object corresponding to the nearest `<Route>`. It passes `match`, `location`, and `history` as props to the wrapped component whenever it renders.

Example:

```jsx
import React from "react"
import PropTypes from "prop-types"
import { withRouter } from "react-router"

// A simple component that shows the pathname of the current location
class ShowTheLocation extends React.Component {
    static propTypes = {
        match: PropTypes.object.isRequired,
        location: PropTypes.object.isRequired,
        history: PropTypes.object.isRequired
    }

    render() {
        const { match, location, history } = this.props

        return <div>You are now at {location.pathname}</div>
    }
}

const ShowTheLocationWithRouter = withRouter(ShowTheLocation)
```

### 39. How to display API data with Axios?

Axios is an HTTP-based promise to make HTTP requests to the browser or web server.

**Features**
- **Interceptors**: Access request or response configuration (headers, data, etc.) as they are sent or received. These functions can act as gateways to check configuration or add data.
- **Instances**: Create reusable instances with pre-configured baseUrl, headers, and other settings.
- **Defaults**: Set common values for headers (like Authorization) for requests. This is useful when you need authentication to the server for every request.

**Installation**

```
npm install axios --save
```

Commonly used methods:

- `axios.request(config)`
- `axios.get(url[, config])`
- `axios.delete(url[, config])`
- `axios.head(url[, config])`
- `axios.options(url[, config])`
- `axios.post(url[, data[, config]])`
- `axios.put(url[, data[, config]])`
- `axios.patch(url[, data[, config]])`

POST example:

```js

axios.post('/url',{data: 'data'})
    .then((res)=>{
        //on success
    })
    .catch((error)=>{
        //on error
    })
```

Example GET:

```js
axios.get('/url')
    .then((res)=>{
        //on success
    })
    .catch((error)=>{
        //on error
    })
```

Handling multiple requests simultaneously:

```js
function getUserAccount() {
    return axios.get('/user/12345')
}

function getUserPermissions() {
    return axios.get('/user/12345/permissions')
}

axios.all([getUserAccount(), getUserPermissions()])
    .then(axios.spread(function (acct, perms) {
        // Both requests are now complete
    }))
```

POST in Component:

```jsx
import React from 'react'
import axios from 'axios'

export default class PersonList extends React.Component {
    state = {
        name: '',
    }

    handleChange = event => {
        this.setState({ name: event.target.value })
    }

    handleSubmit = event => {
        event.preventDefault()

        const user = {
        name: this.state.name
        }

        axios.post(`https://jsonplaceholder.typicode.com/users`, { user })
        .then(res => {
            console.log(res)
            console.log(res.data)
        })
    }


render() {
        return (
        <div>
            <form onSubmit={this.handleSubmit}>
            <label>
                Person Name:
                <input type="text" name="name" onChange={this.handleChange} />
            </label>
            <button type="submit">Add</button>
            </form>
        </div>
        )
    }
}
```

### 40. Caching in React?

We can cache data in React in many ways such as:
- Local Storage
- Redux Store
- Between mounting and unmounting data

Memoization is a technique that we use to ensure that we don't hit the API if we have already made some type of fetch request at an earlier stage. Storing the results of expensive calls saves loading time for the user, thereby improving overall performance.

Example:

```jsx
const cache = {}

const useFetch = (url) => {
    const [status, setStatus] = useState('idle')
    const [data, setData] = useState([])

    useEffect(() => {
        if (!url) return

        const fetchData = async () => {
            setStatus('fetching')

            if (cache[url]) {
                const data = cache[url]
                setData(data)
                setStatus('fetched')
            } else {
                const response = await fetch(url)
                const data = await response.json()
                cache[url] = data // set response in cache
                setData(data)
                setStatus('fetched')
            }
        

fetchData()
    }, [url])

    return { status, data }
}
```

Here we map the URL to our data. If we make a request to load existing data, we will get the data from our local cache. Otherwise, we proceed with the request and set the result in the cache. This ensures that we do not call the API again when we already have local data.

#### Using `useRef()`

With `useRef()`, we can easily set up and access mutable data and store values throughout the component's lifecycle.

```jsx
const useFetch = (url) => {
   const cache = useRef({})
    const [status, setStatus] = useState('idle')
    const [data, setData] = useState([])

    useEffect(() => {
        if (!url) return

        const fetchData = async () => {
            setStatus('fetching')

            if (cache.current[url]) {
                const data = cache.current[url]
                setData(data)
                setStatus('fetched')
            } else {
                const response = await fetch(url)
                const data = await response.json()
                cache.current[url] = data // set response in cache
                setData(data)
                setStatus('fetched')
            }
        }

        fetchData()
    }, [url])

    return { status, data }
    }
```

#### Using localStorage

```jsx
const InitialState = {
   someState: 'a'
}
class App extends Component {

    constructor(props) {
        super(props)

// Retrieve the last state
this.state = localStorage.getItem("appState") ? JSON.parse(localStorage.getItem("appState")) : InitialState

}

componentWillUnmount() {
    // Remember state for the next mount
    localStorage.setItem('appState', JSON.stringify(this.state))
}

render() {
    ...
}
}

export default App

#### Preserve data between mounting and unmounting

```jsx
import React, { Component } from 'react'

// Set initial state
let state = { counter: 5 }

class Counter extends Component {

    constructor(props) {
        super(props)

        // Retrieve the last state
        this.state = state

        this.onClick = this.onClick.bind(this)
    }

    componentWillUnmount() {
        // Remember state for the next mount
        state = this.state
    }

    onClick(e) {
        e.preventDefault()
        this.setState(prev => ({ counter: prev.counter + 1 }))
    }

    render() {
        return (
            <div>
                <span>{ this.state.counter }</span>
                <button onClick={this.onClick}>Increase</button>
            </div>
        )
    }
}

export default Counter