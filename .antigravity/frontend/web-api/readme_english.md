# Web API Interview Questions

![](./assets/web-api.jpg)

## Introduction to Web API

- February 7, 2000: Web API was first introduced along with Salesforce. Salesforce officially used APIs at the IDG Demo 2000 conference.
- November 20, 2000: eBay launched their eBay API with the eBay Developers Program.
- July 16, 2002: Amazon launched the Amazon.com web service, allowing developers to integrate Amazon.com content and features into their websites.

Web APIs were initially introduced by e-commerce websites on the Internet. Over time, they have become increasingly popular and widely used by many organizations and businesses around the world.

## Table of Contents

[1. Why is Web API important?](#1-t%C3%A0i-sao-web-api-quan-tr%E1%BB%8Dng)

[2. Exactly what is Web API?](#2-ch%C3%ADnh-x%C3%A1c-th%C3%AC-web-api-l%C3%A0-g%C3%AC)

[3. Return types supported in Web API?](#3-ki%E1%BB%83u-tr%E1%BA%A3-v%E1%BB%81-%C4%91%C6%B0%E1%BB%A3c-h%E1%BB%97-tr%E1%BB%A3-trong-web-api)

[4. Difference between WCF and Web API?](#4-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-wcf-v%C3%A0-web-api)

[5. How is Web API better than WCF?](#5-web-api-t%E1%BB%91t-h%C6%A1n-wcf-%E1%BB%9F-%C4%91i%E1%BB%83m-n%C3%A0o)

[6. Difference between REST API and RESTful API?](#6-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-rest-api-v%C3%A0-restful-api)

[7. Advantages of using REST in Web API?](#7-%C6%B0u-%C4%91i%E1%BB%83m-c%E1%BB%A7a-s%E1%BB%AD-d%E1%BB%A5ng-rest-trong-web-api)

[8. What is the difference between REST and SOAP?](#8-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-rest-v%C3%A0-soap)

[9. Which protocols support Web API?](#9-giao-th%E1%BB%A9c-h%E1%BB%97-tr%E1%BB%A3-web-api)

[10. What are XML and JSON?](#10-xml-v%C3%A0-json-l%C3%A0-g%C3%AC)

[11. Who uses Web API?](#11-%C4%91%E1%BB%91i-t%C6%B0%E1%BB%A3ng-s%E1%BB%AD-d%E1%BB%A5ng-web-api)

[12. What is the difference between Web API and MVC?](#12-web-api-v%C3%A0-mvc-c%C3%B3-g%C3%AC-kh%C3%A1c)

[13. What is CORS?](#13-cors-l%C3%A0-g%C3%AC)

## Web API Interview Questions

### 1. Why is Web API important?

Web API is considered a basic service that provides information or data from the server. It is important for the following reasons:

- It is used to provide an interface for websites or applications to access data.
- It is also used to access or store data in databases.
- It supports multiple data formats such as XML, JSON,...
- It is compatible with various types of browsers and devices.
- It uses low bandwidth, making it suitable for devices with limited bandwidth, such as smartphones,...
- From a business perspective, Web API better supports UX/UI, increases traffic, and attracts attention to the company's products or services.

![](./assets/API_Application.png)

### 2. Exactly what is Web API?

Web API (Application Programming Interface) is an API used for access through the web via the HTTP protocol. It is considered the best platform to allow other services to access server data or services. It can be built using different technologies like Nodejs, Java, ASP.NET, etc.

![](./assets/WEB_API.png)

Web API is used:
- It contains additional classes that help standardize communication simply and provides different options for input and output formatting.
- If you want to create resource-oriented services, Web API services are considered the best.
- Supports developing both RESTful and SOAP.

### 3. Supported return types in Web API?

It does not have any specific data type. It can return any type of data depending on the business requirements. There are many HTTP methods like GET, POST, PUT, etc., that can return data in different formats depending on the use case.

### 4. Differences between WCF and Web API?

**WCF (Windows Communication Foundation):** is a framework for developing SOAP (Service-oriented applications). This framework is used for developing, configuring, and deploying distributed network services.

**Web API:** is an API for both web browsers and web servers.

| Web API | WCF |
|-|-|
| Used for developing both SOAP and RESTful | Only used for SOAP development |
| Supports MVC features like routing, binding, etc. | Does not support MVC |
| Only uses HTTP protocol | Uses multiple protocols such as HTTP, UDP, etc. |
| Best for developing RESTful services | Limited support for RESTful services |
| Supports UTF-8 format | Supports text, binary encoding, MTOM (Message Transmission Optimization Mechanism) |
| Used to expose information and data to browsers or mobile devices | Used to create services utilizing fast transport channels like TCP, UDP, etc. |

### 5. How is Web API better than WCF?

- Web API provides full HTTP features such as URI, headers, caching, versioning, etc.
- Web API uses different text formats like XML because it is faster than services.
- Web API supports MVC features.
- Web API provides better scalability.
- Web API uses security standards like token authentication to provide service security.
- Developers do not have to define or explain any additional configuration settings for different devices in the Web API.

### 6. The difference between REST API and RESTful API?

| REST API | RESTful API |
|-|-|
| It is an architectural style used in web services | Used for REST implementation |
| Data format based on HTTP | Data formats JSON, HTTP, and text |
| URL-based operation depending on request/response | RESTful operation based on REST application |
| It is more user-friendly and highly adaptable to all business and IT enterprises | It is very flexible |
| It requires developing an API that allows interaction between client and server | It simply follows the REST infrastructure providing interoperability between different systems over the network |

### 7. Advantages of using REST in Web API?

- It allows less data transfer between client and server.
- It is very easy to use and lightweight.
- It provides more flexibility.
- It also handles and controls different types of calls, returning various data formats.
- It is considered best to use in mobile applications because it transfers less data between client and server.
- It uses simple HTTP calls to communicate between machines instead of using more complex options like CORBA, COM+, SOAP, or RPC.

### 8. Differences between REST and SOAP?

**REST (Representational State Transfer):** describes a style of structuring network systems. It does not require high bandwidth when you send requests to the server. It contains messages in JSON format. For example

```js
{"city":"Mumbai","state":"Maharashtra"}
```

**SOAP (Simple Object Access Protocol):** It is a simple and lightweight protocol commonly used to exchange structured and typed information on the Web. It mainly works with HTTP and RPC. This protocol is primarily used for B2B applications where one can define a data contract with it. SOAP messages are heavier and therefore use more bandwidth.

```xml
<?xml version="1.0"?>
<SOAP-ENV:Envelope xmlns:SOAP-ENV="http://www.w3.org/2001/12/soap-envelope" SOAP-ENV:encodingStyle=" http://www.w3.org/2001/12/soap-encoding">
    <soap:Body>
        <Demo.guru99WebService xmlns="http://tempuri.org/">   
            <EmployeeID>int</EmployeeID>   
        </Demo.guru99WebService> 
    </soap:Body>
</SOAP-ENV:Envelope>
```

| SOAP | REST |
|-|-|
| A protocol for sending and receiving messages in XML format | A type of architecture that includes rules for interacting with the server |
| Uses WSDL for server-client communication | Uses XML or JSON to send and receive data |
| Calls services via RPC methods | Calls services via URL paths |
| Return results are not easy to read | Return results are easy to read because they are simply XML or JSON text |
| Can be transmitted over many different protocols such as HTTP, SMTP, FTP, … | Can only be transmitted over HTTP |
| JS can be used to call SOAP, but it is very difficult | Very simple if using JS |
| Performance is not as good as REST | Performance is better than SOAP, uses less CPU resources, and has shorter code |

### 9. Protocols supporting Web API?

Web API only supports the HTTP protocol

### 10. What are XML and JSON?

**XML (Extensible Markup Language):**

- Specifically designed to store and transmit data.
- Similar to HTML but more flexible, allowing users to create their own tags.
- Used for representing structured information such as data, documents, configuration, etc.

**JSON (JavaScript Object Notation):**

- A lightweight format designed to store and transmit data.
- A text format used for representing data structures based on JavaScript objects.
- It is fast and easy to use.

### 11. Who uses Web API?

A variety of client applications such as browsers, mobile devices, iPhones, etc., use web API. It is also used with native applications that require web services but do not support SOAP. It can also be used by any client application that supports HTTP actions such as GET, DELETE, POST, PUT.

### 12. What is the difference between Web API and MVC?

MVC (Model-View-Controller) is an application design model that includes three main parts: model, view, and controller. It allows coders to define different components of the application and update them more easily. It is mainly used for developing the user interface model. Its main purpose is to display patterns in the structure to keep the screen and data separated, allowing both to change without affecting each other.

| MVC | Web API |
|-|-|
| Used for building web applications based on data and views | Used for building HTTP services based solely on services |
| Returns data in JSON format | Returns various data formats XML, JSON |
| Supports self-hosting | Does not support self-hosting |
| Does not support RESTful services | Supports RESTful services |
| Returns views (HTML) | Returns HTTP responses |

![](./assets/MVC_vs_Web_API.png)

### 13. What is CORS?

CORS (Cross-Origin Resource Sharing) is a technique created to make interactions between client and server easier. It allows JavaScript on a web page to make HTTP requests to a REST API hosted on a different domain.

In the simplest case, the client side (web application running in that browser) will make GET, POST, PUT, HEAD, etc. requests to ask the server to do something. These requests will include a header named `Origin` to specify the origin of the client code (the value of this header is the domain of the web page).

The server will check the `Origin` to see if this source is valid. If valid, the server will return a response with the `Access-Control-Allow-Origin` header. This header will indicate whether the client is a valid source for the browser to continue processing the request.

In normal cases, `Access-Control-Allow-Origin` will have a value the same as `Origin`. In some cases, the value of `Access-Control-Allow-Origin` might look like a Regex or simply `*`. However, using `*` is generally considered unsafe, except in cases where your API is completely public and anyone can access it.

And so, if there is no `Access-Control-Allow-Origin` header or its value is invalid, the browser will reject us.

![](./assets/cors.png)