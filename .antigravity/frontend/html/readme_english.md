# HTML Interview Questions

![](./assets/html.jpg)

Before starting with the series of HTML interview questions, let's talk about HTML.

HTML stands for HyperText Markup Language. It is the standard markup language for web development, released in 1993. HTML is an interpreted language in a browser; it tells the browser what to display and how to display it.

HTML is an important language for anyone who wants to learn web development. HTML alone is not enough for web developers because it only defines the data structure displayed on the browser for websites. To make websites more beautiful and dynamic, we need to use CSS and JavaScript as well.

The latest version of HTML is HTML5. It has two main components: tags and attributes. The image below describes the basic structure of HTML.

![](./assets/html-intro.png)

## Table of Contents

[1. Are HTML tags and elements the same?](#1-thẻ-html-và-phần-tử-là-một)

[2. What are tags and attributes in HTML?](#2-thẻ-và-thuộc-tính-trong-html-là-gì)

[3. What is a void element in HTML?](#3-phần-tử-void-trong-html-là-gì)

[4. What are the advantages of whitespace?](#4-ưu-điểm-của-khoảng-trắng)

[5. What are HTML Entities?](#5-html-entities-là-gì)

[6. What types of lists exist in HTML?](#6-các-kiểu-danh-sách-trong-html)

[7. What is the class attribute in HTML?](#7-thuộc-tính-class-trong-html-là-gì)

[8. What is the difference between the id and class attributes in HTML?](#8-s%E1%BB%B1-kh%C3%A1c-nhau-c%E1%BB%A7a-thu%E1%BB%99c-t%C3%ADnh-id-v%C3%A0-class-trong-ph%E1%BA%A7n-t%E1%BB%AD-html)

[9. What is multipart/form-data?](#9-multipartform-data-l%C3%A0-g%C3%AC)

[10. Describe the structure of HTML?](#10-m%C3%B4-t%E1%BA%A3-c%E1%BA%A5u-tr%C3%BAc-c%E1%BB%A7a-html)

[11. How to optimize website resource loading?](#11-c%C3%A1ch-%C4%91%E1%BB%83-t%E1%BB%91i-%C6%B0u-t%E1%BA%A3i-t%C3%A0i-nguy%C3%AAn-website)

[12. Different formatting tags in HTML](#12-th%E1%BA%BB-%C4%91%BB%8Bnh-d%E1%BA%A1ng-kh%C3%A1c-nhau-trong-html)

[13. Available Doctype types](#13-c%C3%A1c-th%E1%BB%83-lo%E1%BA%A1i-doctypes-kh%E1%BA%A3-d%E1%BB%A5ng)

[14. Explain how to display the character set being used in HTML?](#14-h%C3%A3y-gi%E1%BA%A3i-th%C3%ADch-c%C3%A1ch-hi%E1%BB%83n-th%E1%BB%8B-t%E1%BA%ADp-k%C3%BD-t%E1%BB%B1-%C4%91ang-%C4%91%C6%B0%E1%BB%A3c-s%E1%BB%AD-d%E1%BB%A5ng-trong-html)

[15. What is the difference between the `<strong>` and `<b>` tags, `<em>` and `<i>` tags?](#15-s%E1%BB%B1-kh%C3%A1c-nhau-gi%E1%BB%AFa-th%E1%BA%BB-strong-v%C3%A0-b-th%E1%BA%BB-em-v%C3%A0-i)

[16. Characteristics of the `<head>` and `<body>` tags in HTML?](#16-%C4%91%E1%BA%B7c-tr%C6%B0ng-c%E1%BB%A7a-th%E1%BA%BB-head-v%C3%A0-body-trong-html)

[17. Can we display a page inside a website or nest websites within each other?](#17-ch%C3%BAng-ta-c%C3%B3-th%E1%BB%83-hi%E1%BB%83n-th%E1%BB%8B-m%E1%BB%99t-trang-b%C3%AAn-trong-m%E1%BB%99t-trang-web-ho%E1%BA%B7c-l%E1%BB%93ng-c%C3%A1c-trang-web-v%C3%A0o-nhau-c%C3%B3-%C4%91%C6%B0%E1%BB%A3c-kh%C3%B4ng)

[18. How is Cell Padding different from Cell Spacing?](#18-cell-padding-kh%C3%A1c-v%E1%BB%9Bi-cell-spacing-nh%C6%B0-th%E1%BA%BF-n%C3%A0o)

[19. How can we merge two or more rows or columns into a single row or column in an HTML table?](#19-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-ch%C3%BAng-ta-c%C3%B3-th%E1%BB%83-gh%C3%A9p-hai-ho%E1%BA%B7c-nhi%E1%BB%81u-h%C3%A0ng-ho%E1%BA%B7c-nhi%E1%BB%81u-c%E1%BB%99t-th%C3%A0nh-m%E1%BB%99t-h%C3%A0ng-ho%E1%BA%B7c-c%E1%BB%99t-duy-nh%E1%BA%A5t-trong-m%E1%BB%99t-b%E1%BA%A3ng-html)

[20. Can an inline element be changed into a block element?](#20-c%C3%B3-th%E1%BB%83-thay-%C4%91%E1%BB%95i-m%E1%BB%99t-ph%E1%BA%A7n-t%E1%BB%AD-inline-th%C3%A0nh-m%E1%BB%99t-ph%E1%BA%A7n-t%E1%BB%AD-block-kh%C3%B4ng)

[21. How many ways can we position an HTML element?](#21-ch%C3%BAng-ta-c%C3%B3-th%E1%BB%83-%C4%91%E1%BB%8Bnh-v%E1%BB%8B-m%E1%BB%99t-ph%E1%BA%A7n-t%E1%BB%AD-html-b%E1%BA%B1ng-bao-nhi%C3%AAu-c%C3%A1ch)

[22. How many ways are there to display an HTML element?](#22-c%C3%B3-bao-nhi%C3%AAu-c%C3%A1ch-%C4%91%E1%BB%83-hi%E1%BB%83n-th%E1%BB%8B-ph%E1%BA%A7n-t%E1%BB%AD-html)

[23. What is the difference between 'dislay: none' and 'visibility: hidden'?](#23-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-dislay-none-v%C3%A0-visibility-hidden)

[24. How to specify links in HTML and explain the 'target' attribute?](#24-l%C3%A0m-sao-%C4%91%E1%BB%83-ch%E1%BB%89-%C4%91%E1%BB%8Bnh-li%C3%AAn-k%E1%BA%BFt-in-html-v%C3%A0-gi%E1%BA%A3i-th%C3%ADch-thu%E1%BB%99c-t%C3%ADnh-target)

[25. How many ways to use CSS along with HTML?](#25-c%C3%B3-bao-nhi%C3%AAu-c%C3%A1ch-%C4%91%E1%BB%83-d%C3%B9ng-css-c%C3%B9ng-v%E1%BB%9Bi-html)

[26. What is the difference between a '<link>' tag and a '<a>' tag?](#26-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-th%E1%BA%BB-link-v%C3%A0-th%E1%BA%BB-a)

[27. How to add javascript code to HTML?](#27-c%C3%A1ch-%C4%91%E1%BB%83-th%C3%AAm-code-javascript-v%C3%A0o-html)

[28. Script card used for head or body?](#28-th%E1%BA%BB-script-d%C3%B9ng-%E1%BB%9F-head-hay-body)

[29. What is a Form and How to Create a Form in HTML?](#29-form-l%C3%A0-g%C3%AC-v%C3%A0-c%C3%A1ch-t%E1%BA%A1o-form-in-html)

[30. Event Handling in HTML?](#30-x%E1%BB%AD-l%C3%BD-s%E1%BB%B1-ki%E1%BB%87n-in-html)

[31. What are the advantages of HTML5 compared to previous versions?](#31-c%C3%A1c-%C6%B0u-%C4%91i%E1%BB%83m-c%E1%BB%A7a-html5-so-v%E1%BB%9Bi-c%C3%A1c-phi%C3%AAn-b%E1%BA%A3n-tr%C6%B0%E1%BB%9Bc)

[32. How to add music and videos to the web?](#32-c%C3%A1ch-%C4%91%E1%BB%83-th%C3%AAm-nh%E1%BA%A1c-v%C3%A0-video-v%C3%A0o-web)

[33. Inline and block elements in HTML5?](#33-inline-and-block-elements-in-html5)

[34. The difference between the img tag and the figure tag?](#34-the-difference-between-the-img-tag-and-the-figure-tag)

[35. How to specify metadata in HTML5?](#35-how-to-specify-metadata-in-html5)

[36. Are the `<datalist>` and `<select>` tags the same?](#36-are-the-datalist-and-select-tags-the-same)

[37. What is an Image Map?](#37-what-is-an-image-map)

[38. What is a Semantic element?](#38-what-is-a-semantic-element)

[39. The difference between the `<meter>` tag and the `<process>` tag?](#39-the-difference-between-the-meter-tag-and-the-process-tag)

[40. Can you drag and drop in HTML5?](#40-can-you-drag-and-drop-in-html5)

[41. The difference between SVG and Canvas elements in HTML5?](#41-the-difference-between-svg-and-canvas-elements-in-html5)

[42. Audio file types that can be used in HTML5?](#42-audio-file-types-that-can-be-used-in-html5)

[43. What are specifications in HTML5?](#43-what-are-specifications-in-html5)

[44. Concepts of web storage in HTML5?](#44-concepts-of-web-storage-in-html5)

[45. What is Microdata?](#45-microdata-l%C3%A0-g%C3%AC)

[46. Which tag is used to display calculation results?](#46-th%E1%BA%BB-n%C3%A0o-%C4%91%C6%B0%E1%BB%A3c-d%C3%B9ng-%C4%91%E1%BB%83-bi%E1%BB%83u-di%E1%BB%85n-k%E1%BA%BFt-qu%E1%BA%A3-t%C3%ADnh-to%C3%A1n)

[47. What is the relationship between the `<h1>` and `<header>` tags in HTML5?](#47-m%E1%BB%91i-quan-h%E1%BB%87-gi%E1%BB%AFa-th%E1%BA%BB-h1-v%C3%A0-header-trong-html5)

[48. Explain graphics in HTML5?](#48-gi%E1%BA%A3i-th%C3%ADch-v%E1%BB%81-%C4%91%E1%BB%93-ho%E1%BA%A1-trong-html5)

[49. New input types in HTML5 forms?](#49-c%C3%A1c-ki%E1%BB%83u-input-m%E1%BB%9Bi-trong-html5-trong-form)

[50. New tags for media elements in HTML5?](#50-c%C3%A1c-th%E1%BA%BB-m%E1%BB%9Bi-cho-ph%E1%BA%A7n-t%E1%BB%AD-media-trong-html5)

[51. Why do you think adding drag and drop functionality in HTML5 is important? How would you create a draggable image in HTML5?](#51-t%E1%BA%A1i-sao-b%E1%BA%A1n-ngh%C4%A9-r%E1%BA%B1ng-vi%E1%BB%87c-b%E1%BB%95-sung-ch%E1%BB%A9c-n%C4%83ng-k%C3%A9o-v%C3%A0-th%E1%BA%A3-trong-html5-l%C3%A0-quan-tr%E1%BB%8Dng-b%E1%BA%A1n-s%E1%BA%BD-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-%C4%91%E1%BB%83-t%E1%BA%A1o-m%E1%BB%99t-h%C3%ACnh-%E1%BA%A3nh-c%C3%B3-th%E1%BB%83-k%C3%A9o-%C4%91%C6%B0%E1%BB%A3c-trong-html5)

[52. Why do we need the MathML element in HTML5?](#52-t%E1%BA%A1i-sao-ta-c%E1%BA%A7n-ph%E1%BA%A7n-t%E1%BB%AD-mathml-trong-html5)

[53. What are Server-sent events in HTML5?](#53-server-sent-events-trong-html5-l%C3%A0-g%C3%AC)

[54. What are Web workers?](#54-web-workers-l%C3%A0-g%C3%AC)

[55. What is the purpose of using the novalidate attribute for the form tag in HTML5?](#55-vi%E1%BB%87c-s%E1%BB%AD-d%E1%BB%A5ng-thu%E1%BB%99c-t%C3%ADnh-novalidate-cho-th%E1%BA%BB-form-trong-html5-%C4%91%E1%BB%83-l%C3%A0m-g%C3%AC)

[56. What are Vector and Raster in images?](#56-vector-v%C3%A0-raster-trong-%E1%BA%A3nh-l%C3%A0-g%C3%AC)

[57. How to support SVG on old browsers?](#57-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-%C4%91%E1%BB%83-h%E1%BB%97-tr%E1%BB%A3-svg-tr%C3%AAn-tr%C3%ACnh-duy%E1%BB%87t-c%C5%A9)

[59. What is a manifest file in HTML5?](#59-file-manifest-trong-html5-l%C3%A0-g%C3%AC)

[60. Geolocation API in HTML5?](#60-api-%C4%91%E1%BB%8Bnh-v%E1%BB%8B-%C4%91%E1%BB%8Ba-l%C3%BD-trong-html5)

[61. Write sample code for the Geolocation API?](#61-vi%E1%BA%BFt-code-minh-ho%E1%BA%A1-api-%C4%91%E1%BB%8Bnh-v%E1%BB%8B-%C4%91%E1%BB%8Ba-l%C3%BD)

[62. Explain Web Component?](#62-gi%E1%BA%A3i-th%C3%ADch-v%E1%BB%81-web-component)

## Interview questions for Freshers

### 1. Are HTML tags and elements the same?

No. An HTML element is defined by the starting tag, including all the content up to the closing tag. For example, `<h1>Heading</h1>` is an HTML element, whereas the tag is only `<h1>` and `</h1>`.

### 2. What are tags and attributes in HTML?

The tag is an important component in HTML that determines how content will be formatted, while an attribute accompanies the HTML tag to define the characteristics of an HTML element. For example: `<p align="center">HTML Question</p>`, then `align` is an attribute used to specify that the paragraph will be displayed in the center.

### 3. What is a void element in HTML?

In HTML, there are elements that do not require a closing tag. For example: `<br />`, `<img />`, `<hr />`,...

### 4. What are the advantages of whitespace?

In HTML, a string of whitespace characters is considered a single whitespace character. Because browsers collapse multiple spaces into a single space, this helps developers indent lines of text without worrying about multiple spaces and maintains the readability and understandability of the HTML code.

### 5. What are HTML Entities?

In HTML, some characters are reserved, such as `<`, `>`, `/`,... To use these characters on a webpage, we need to use special characters called HTML entities. Below is a mapping between reserved characters and their corresponding entity characters that will be used.

| Character | Entity Name | Entity Number |
|-----------|-------------|---------------|
| <         | `&lt;`        | `&#60;`         |
| >         | `&gt;`        | `&#62;`         |
| &         | `&amp;`        | `&#38;`         |

### 6. Types of lists in HTML?

![](./assets/Image_List.png)

### 7. What is the `class` attribute in HTML?

The class attribute is used to specify the class name for an HTML element. Multiple elements in HTML can have the same class value. Additionally, it is mainly used to link styles written in CSS.

### 8. What is the difference between the `id` and `class` attributes in an HTML element?

Multiple elements in HTML can have the same class value, while the id attribute value of one element cannot be linked to another HTML element.

### 9. What is multipart/form-data?

`multipart/form-data` is one of the values of the `enctype` attribute. It is used to send file data for server processing. Other valid values of the `enctype` attribute are `text/plain` and `application/x-www-form-urlencoded`.

### 10. Describe the structure of HTML

Each website has different components to display the intended content and a specific user interface. However, there are some globally accepted patterns to structure a website, such as:

- **`<header>`**: Stores initial information about the website.
- **`<footer>`**: Represents the final part of the page.
- **`<nav>`**: Navigation menu of the HTML page.
- **`<article>`**: It is a collection of information.
- **`<section>`**: It is used inside an `article` to define the basic structure of a page.
- **`<aside>`**: Vertical menu content of the page.

### 11. How to optimize website resource loading?

To optimize web loading time, we need to optimize the loading of resources:

- **CDN hosting** - A CDN, or Content Delivery Network, is a set of geographically distributed servers to help reduce latency.
- **File compression** - This is a method that helps reduce the size of content to lower data transmission.
- **File concatenation** - reduces the number of HTTP requests.
- **Minify scripts** - reduces the overall size of js and CSS files.
- **Parallel downloads** - Store content across multiple subdomains to bypass the download limit of 6 items per domain imposed by all current browsers. This can be configured, but most regular users never modify these settings.
- **Lazy Loading** - Instead of loading all content simultaneously, non-essential content is only loaded when needed.

### 12. Different formatting tags in HTML

HTML has various formatting tags:

* `<b>` - makes text bold
* `<i>` - makes text italic
* `<em>` - italicizes text but also adds semantic importance
* `<big>` - increases font size by one unit
* `<small>` - decreases font size by one unit
* `<sub>` - makes text subscript
* `<sup>` - makes text superscript
* `<del>` - displays text as deleted
* `<strong>` - marks text as important
* `<mark>` - highlights text
* `<ins>` - displays text as inserted

### 13. Available Doctype types

There are three available Doctype types:

- Strict Doctype
- Transitional Doctype
- Frameset Doctype

### 14. Explain how to display the character set being used in HTML?

The character set is defined by the `<meta>` tag within the `<head>` element.

```html
<!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        ...
        ...
    </head>
    ...
</html>
```

### 15. What is the difference between the `<strong>` and `<b>` tags, and the `<em>` and `<i>` tags?

The effect on a regular webpage of the `<strong>`, `<b>` and `<em>`, `<i>` tags is the same. The `<b>` and `<i>` tags are short for bold and italic. These two tags only apply font styles and the `<b>` bold tag only adds weight to the text; these tags do not convey any meaning about the content.

In contrast, the `<strong>` and `<em>` tags indicate that the text has higher importance and is emphasized more than the rest of the text. These tags have semantic meaning.

### 16. Characteristics of the `<head>` and `<body>` tags in HTML?

The `<head>` tag provides information about the document. It must always be placed within the `<html>` tag. This tag contains metadata about the webpage and the tags within the head such as `<link>`, `<meta>`, `<style>`, `<script>`, etc., are not displayed on the webpage. Additionally, there can only be one `<head>` tag in the entire HTML document and it will always precede the `<body>` tag.

The `<body>` tag defines the content section of an HTML document. It must always be placed inside the `<html>` tag. All content that needs to be displayed on the website such as images, text, audio, video, contents, using elements like `<p>`, `<img>`, `<audio>`, `<heading>`, `<video>`, `<div>`, etc., will always be inside the `<body>` tag. Additionally, there is only one body element in an HTML document and it will always come after the `<head>` tag.

### 17. Can we display a page inside a website or embed websites into each other?

Yes, we can display a website inside another HTML website. HTML provides the `<iframe>` tag to achieve this function.

```html
<iframe src="url of the web page to embed" />
```

### 18. How is Cell Padding different from Cell Spacing?

Cell Spacing is the space between two adjacent cells. Meanwhile, Cell Padding is the space between the text/content of a cell and the edge/border of the cell. See the image below.

![](./assets/cell-padding-vs-cell-spacing.png)

### 19. How can we merge two or more rows or columns into a single row or column in an HTML table?

HTML provides two table attributes, `rowspan` and `colspan`, to create a cell that extends over multiple rows and columns respectively.

### 20. Can an inline element be changed into a block element?

Yes, it is possible to use the `display` property with its value set to `block` to change an inline element into a block element.

### 21. How many ways can we position an HTML element?

There are 6 attribute values that can be used to position an HTML element:

- **static**: the element will appear in the default position according to the order of declaration; we cannot use the `top`, `right`, `bottom`, `left` properties to reset the position of the element.
- **absolute**: used to set the position of an element based on the position of the nearest parent element; if no parent element has the `position` property set with one of the three values (relative, fixed, absolute), the element's position will be determined based on the web page frame.
- **fixed**: used to place the element in a fixed position on the browser screen regardless of whether the user scrolls the page up and down or left and right.
- **relative**: similar to the static positioning method, the element will appear in the default position according to the order of declaration. However, with relative positioning, we can use the `top`, `right`, `bottom`, `left` properties to adjust the element's position.
- **initial**: resets the property value to the default value.
- **inherit**: inherits the value from the parent element.

### 22. How many ways are there to display an HTML element?

1. **inline**: we can display any block-level element as inline. The `height` and `width` property values will not have any effect. 
2. **block**: we can display any inline element as block. 
3. **inline-block**: This property is similar to inline, except that when displayed as inline-block, we can format the element using `height` and `width` values. 
4. **flex**: displays the container element flexibly. It follows the flexbox property. 
5. **inline-flex**: displays the container as an inline element while its content still follows the flexbox property. 
6. **grid**: displays the element's content as a grid container. 
7. **none**: Using this property we can hide the HTML element.

Some other display types, but rarely used, are:

* table
* inline-table
* table-cell
* table-column
* table-row
* inline-grid
* list-item
* inherit
* initial
* table-caption

### 23. The difference between `display: none` and `visibility: hidden`?

When using the `visibility: hidden` property on an HTML element, that element will be hidden from the webpage but still occupy space. Meanwhile, if using the `display: none` property on an HTML element, the element will be hidden and will not occupy any space on the webpage.

### 24. How to specify links in HTML and explain the `target` attribute?

HTML provides the `<a>` tag to define links on the web. The `href` attribute is used to specify the link, and the `target` attribute is used to specify how to open the link. The `target` attribute has the following values:

* **_self**: is the default value. Opens the link in the same tab or window as the web page.
* **_blank**: opens in a new tab.
* **_parent**: opens in the parent frame.
* **_top**: opens in the full window.

### 25. How many ways are there to use CSS with HTML?

There are 3 ways:
- **Inline:** use the `style` attribute in the HTML element.
- **Internal:** use the `<style>` tag within the `<head>` tag.
- **External:** use the `<link>` tag in the `<head>` to link to a CSS file in the HTML code.

![](./assets/css-styles-for-html5-element.png)

### 26. Difference between `<link>` tag and `<a>` tag?

The `<a>` tag is used to open a link to another web page or a part of the current web, so it can be clicked. Meanwhile, the `<link>` tag defines a link to an external resource and cannot be clicked.

### 27. How to add JavaScript code to HTML?

HTML provides the `<script>` tag to run JavaScript code to make the web page more dynamic.

```html
<!DOCTYPE html>
<html>
    <body>
        <h1>
            <span>This is a demo for </span>
            <u><span id="demo"></span></u>
        </h1>
    <script>
        document.getElementById("demo").innerHTML = "script Tag"
    </script>
    </body>
</html>
```

### 28. Should the script tag be used in head or body?

If scripts contain event-trigger functions or jQuery libraries, they should be placed in the head. If a script writes content or is not inside a function, it should be placed at the end of the body. In summary, there are 3 points to remember:
- Place libraries or event scripts in the head.
- Place regular scripts in the head until there is a performance issue.
- Place content-displaying scripts at the end of the body.

### 29. What is a form and how to create a form in HTML?

Forms are used for users to enter information. HTML provides the `<form>` tag to create a form. To get information from users, we can use the `<input>` tag inside the form to store user data and send it to the server for processing. The input tag supports different types such as button, checkbox, number, text, password, ...

```html
<form action="/submit_data.php">
   <label>Enter your name: </label>
   <input type="text" name="name" /> 
   <label>Enter Mobile number </label>
   <input type="number" name="mobile_no"/>
   <input type="submit" value="Submit">
</form>
```

### 30. Handling events in HTML?

HTML allows triggering events in the browser using JavaScript or jQuery. There are many events such as `onClick`, `onDrag`, `onChange`, etc.

```html
<!DOCTYPE html>
<html>
    <body style="padding-top:50px">
        <h3 id="event_demo">0</h3>
        <input type="button" onclick="myFunction()" value="Click Me" />
        <input type="reset" onclick="reset()" value="Reset" />
    </body>
    
    <script>
        function myFunction() {
            var value = document.getElementById("event_demo").innerHTML
            value = parseInt(value) + 1;
            document.getElementById("event_demo").innerHTML = value;
        }
        function reset() {
            document.getElementById("event_demo").innerHTML = 0;
        }
    </script>
</html>
```

### 31. Các ưu điểm của HTML5 so với các phiên bản trước?

- Hỗ trợ đa phương tiện.
- Nó có khả năng lưu trữ dữ liệu ngoại tuyến bằng cách sử dụng cơ sở dữ liệu SQL và bộ đệm ứng dụng.
- Javascript có thể được chạy ở chế độ nền.
- HTML5 cũng cho phép người dùng vẽ nhiều hình dạng khác nhau như hình chữ nhật, hình tròn, hình tam giác, v.v.
- Bao gồm các thẻ Sematic mới và các thẻ điều khiển biểu form.

### 32. Cách để thêm nhạc và video vào web?

HTML5 cung cấp hai thẻ là `<audio>` và `<video>` để ta thêm nhạc và video trực tiếp vào web.

### 33. Phần tử inline và block trong HTML5?

| Inline | Block |
|--------|-------|
| Inline elements only take up the space needed for their content and do not start on a new line | Block elements start on a new line and take up the full width of the available page |
| `<span>`, `<a>`, `<strong>`, `<img>`, `<button>`, `<em>`, `<select>`, `<abbr>`, `<label>`, `<sub>`, `<cite>`, `<abbr>`, `<script>`, `<label>`, `<i>`, `<input>`, `<output>`, `<q>`, ... | `<div>`, `<p>`, `<header>`, `<footer>`, `<h1>`...`<h6>`, `<form>`, `<table>`, `<canvas>`, `<video>`, `<blockquote>`, `<pre>`, `<ul>`, `<ol>`, `<figcaption>`, `<figure>`, `<hr>`, `<article>`, `<section>`, ... |

![](./assets/Inline_and_block_elements_in_HTML5.png)

### 34. What is the difference between the `<img>` tag and the `<figure>` tag?

The `<figure>` tag specifies content such as images, diagrams, code snippets, etc. The `<figure>` tag is used to organize content like images and image captions, while the `<img>` tag is used to embed an image into the HTML5 document.

### 35. How to specify metadata in HTML5?

To specify it, we can use the `<meta>` tag (which is a void tag, meaning it does not have a closing tag). Some attributes used with the meta tag include name, content, http-equiv, etc. The image below shows how to specify metadata.

![](./assets/How_to_specify_the_metadata_in_HTML5.png)

### 36. Are the `<datalist>` tag and the `<select>` tag the same?

No. The `<datalist>` tag and the `<select>` tag are different. In the `<select>` tag, users will choose from a list of options, while `<datalist>` is used to provide autocomplete functionality for `<input>` elements, allowing users to see a dropdown list of suggestions before they enter data.

![](./assets/is-datalist-and-select-tag-same.png)

### 37. What is an Image Map?

An image map can be understood as a special type of image, where certain areas on the image are defined, and each area is assigned a link.

```html
<img  src="image_url" ,  usemap="#workspace" />
<map  name="workspace">
    <area shape="rect"  coords="34, 44, 270, 350" ,  href="xyz.html" />
    <area shape="rect"  coords="10, 120, 250, 360" ,  href="xyz.html" />
</map>
```

### 38. What is a Semantic Element?

A semantic element describes a specific meaning for the browser and developers. Elements such as `<form>`, `<table>`, `<article>`, `<figure>`, ... are semantic elements.

### 39. What is the difference between the `<meter>` tag and the `<progress>` tag?

The `<progress>` tag is used when we want to display the completion progress of a task, while the `<meter>` tag defines a scalar measurement within a known range or a fractional value.

### 40. Can you drag and drop in HTML5?

Yes, in HTML5, we can drag and drop an element. This can be done by using drag-and-drop-related events applied to the element we want to drag and drop.

### 41. The difference between SVG and Canvas elements in HTML5?

| SVG | Canvas |
|-----|--------|
| SVG is vector-based, used to create shapes | Raster-based, meaning it consists of pixels |
| Works better with large surfaces | Works better with small surfaces |
| Can be edited with script and CSS | Can only be edited with script |
| Highly scalable. Can be printed in high resolution. | Low scalability |

### 42. What audio file types can be used in HTML5?

HTML5 supports the following audio formats:
1. Mp3
2. Wav
3. Ogg

### 43. What are specifications in HTML5?

Specifications in HTML5 aim to:
- Introduce new element tags for better page structure.
- Form a behavioral standard across multiple browsers and support different devices and platforms.
- Be backward compatible with older HTML websites.
- Introduce basic interactive elements without depending on plugins, such as the `<video>` tag instead of the flash plugin.

### 44. What are the concepts of web storage in HTML5?

This web storage helps store some static data in the browser's local storage to limit fetching data from the server too frequently. There is a size limit based on different browsers. This helps reduce loading time and provides a smoother user experience. There are two types of web storage used to store local data in HTML5:
* **Local Storage** - allows data to be stored even when the user closes the browser. It is stored for each web application across different browsers.
* **Session Storage** - only stores data during the session. If the user closes the browser, it will be deleted.

### 45. What is Microdata?

Microdata is a simple method to classify content on a website. Simply put, Microdata is used to add structured data to a website. Microdata defines attributes that can be placed in HTML to indicate the purpose of the web page.

```html
<div itemscope itemtype="http://schema.org/SoftwareApplication">
    <span itemprop="name">Interviewbit Games</span> -
    REQUIRES <span itemprop="operatingSystem">ANDROID</span><br>
    <link itemprop="applicationCategory" href="http://schema.org/GameApplication"/>
    <div itemprop="aggregateRating" itemscope itemtype="http://schema.org/AggregateRating">
        RATING:
        <span itemprop="ratingValue">4.6</span> (
        <span itemprop="ratingCount">8864</span> ratings )
    </div>
    <div itemprop="offers" itemscope itemtype="http://schema.org/Offer">
    Price: Rs.<span itemprop="price">1.00</span>
        <meta itemprop="priceCurrency" content="INR" />
    </div>
</div>
```

* **itemid** – Thuộc tính này là bộ nhận diện global cho item
* **itemprop** – Thuộc tính này định nghĩa một thuộc tính của item
* **itemref** – Thuộc tính này cung cấp một danh sách các phần tử bổ sung để tìm các cặp tên-giá trị của item.
* **itemscope** – Được sử dụng để tạo một item. Thuộc tính này là một thuộc tính logic mà nói rằng có Microdata trên trang này, và đây là nơi nó bắt đầu.
* **itemtype** – Thuộc tính này là một URL hợp lệ mà định nghĩa item và cung cấp ngữ cảnh cho các thuộc tính.

Ví dụ về microdata bởi Google:

![](./assets/Microdata_in_HTML5.png)

### 46. Thẻ nào được dùng để biểu diễn kết quả tính toán? 

The `<output>` tag is used to display the result of a calculation. It has the following attributes:
- **for** - It defines the relationship between the elements used in the calculation and the result.
- **form** - used to specify the form that the output element belongs to.
- **name** - The name of the output element

```html
<form oninput = "result.value=parseInt(n1.value)+parseInt(n2.value)">
    <input type = "number" name = "n1" value = "1" /> +
    <input type = "number" name = "n2" value = "2" /><br />
    The output is: <output name = "result"></output>
</form>
```

The result looks like:

![](./assets/html-output-tag.png)

### 47. The relationship between the `<h1>` and `<header>` tags in HTML5?

In HTML5, the `<header>` tag specifies the header section of a webpage. Unlike previous versions, which had a single `<h1>` element for the entire page, now each header can belong to a particular section like `<article>` or `<section>`. According to the HTML5 specification, each `<header>` element should contain at least one `<h1>` tag.

### 48. Explanation of graphics in HTML5?

HTML5 supports two types of graphics:

- **Canvas:** It is like drawing on a blank sheet of paper or a blank webpage. We can add various graphic designs to web pages using available methods to draw different geometric shapes.

```html
<!DOCTYPE HTML>
<html>
    <head>
    </head>
    <body>
        <canvas width="300" height="100" style="border:2px solid;"></canvas>  
    </body>
</html>
```

- **SVG:** Scalable Vector Graphics is mostly used for diagrams or icons. It follows the XML format.

```html
<!DOCTYPE html>
<html>
    <body>
    <svg width="400" height="110">
        <rect width="300" height="100" style="fill:#FFF;stroke-width:2;stroke:#000" />
    </svg>
    </body>
</html>
```

Both examples above produce this output; they are two different approaches provided by HTML5 to implement graphics on web pages.

![](./assets/Explain_HTML5_Graphics.png)

### 49. New input types in HTML5 forms?

- Date - Select a date using `type="date"`
- Week - Select a week using `type="week"`
- Time - Select a time using `type="time"`
- Month - Select a month using `type="month"`
- Datetime - Combine date and time using `type="datetime"`
- Datetime-local - Combine date and time and block timezone, using `type="datetime"`
- Color - Accept multiple colors using `type="color"`
- Email - Accept one or more emails using `type="email"`
- Number - Accept a numeric value with additional checks like min and max, using `type="number"`
- Search - Allow text search queries using `type="search"`
- Tel - Allow various phone numbers using `type="tel"`
- Placeholder - To display a short hint before entering a value using `type="placeholder"`
- Range - Accept numeric values within a specific range using `type="range"`
- URL - Accept a web address using `type="url"`

```html
<form>  
    <div>
        <label>Date:</label>
        <input type="date" id="date" />
        <br>
        <label>Week:</label>
        <input type="week" id="week" />
        <br>
        <label>Month:</label>
        <input type="month" id="month" />
        <br>
        <label>Time:</label>
        <input type="time" id="time" />
        <br>
        <label>Datetime:</label>
        <input type="datetime" id="datetime" />
        <br>
        <label>Datetime Local:</label>
        <input type="datetime-local" id="datetime-local" />
        <br>
        <label>Color:</label>
        <input type="color" id="color"/>
        <br>
        <label>Email:</label>
        <input type="email" id="email" placeholder="email address" />
        <br>
        <label>Number:</label>
        <input type="number" id="number" />
        <br>
        <label>Search:</label>
        <input type="search" id="search" />
        <br>
        <label>Phone:</label>
        <input type="tel" id="phone" placeholder="Phone Number" pattern="\d{10}$" />
        <br>
        <label>Range:</label>
        <input type="range" id="range" />
        <br>
        <label>URL:</label>
        <input type="url" id="url"/>
    </div>  
</form>
```

![](./assets/Artboard_1_2x.png)

### 50. Các thẻ mới cho phần tử media trong HTML5?

* '<audio>': Used for audio files, music, embedding audio content without plugins.
* '<video>': Used for embedding video content.
* '<source>': used for many media resources such as video, audio,...
* '<embed>': used for embedded content or extensions.
* 'track': subtitle for video or audio

'''html
<label>
       Video:
</label>
<video width="320" height="240" controls>
    <source src="video.mp4" type="video/mp4">
    <track src="subtitles.vtt" kind="subtitles" srclang="en" label="English">
</video>
<br>
<label>
    Embed:
</label>
<embed type="video/webm" src="https://www.youtube.com/embed/MpoE6s2psCw" width="400" height="300">
<br>
<label>
    Audio:
</label>
<audio controls>
    <source src="audio.mp3" type="audio/mpeg">
</audio>
```

! [](./assets/html5-new-tags-in-media-elements.png)

### 51. Why do you think it's important to add drag-and-drop functionality in HTML5? How would you create a draggable image in HTML5?

The drag-and-drop function is a very intuitive way to select local files. This is similar to the fact that most operating systems have a copy function, which makes it easy for users to work. Before drag-and-drop APIs, this was only possible by writing complex Javascript programming or external libraries like jQuery.

To enable this function, there is a draggable property in the '' tag, <img>and the **ondrop** and **ondragover** properties need to be set to an event-handler available in the script.

```html
<!DOCTYPE HTML>
<html>
    <head>
    <script>
        function allowDrop(ev) {
            ev.preventDefault();
        }
        function drop(ev) {
            ...
        }
    </script>
    </head>
    <body>
        ...
        <div id="div1" ondrop="drop(event)" ondragover="allowDrop(event)" style="border: 1px solid #aaaaaa; width:350px; height: 70px;"></div>
        <br>
        <img id="drag1" src="img_logo.gif" draggable="true" width="336" height="69">
            ...
    </body>
</html>
```

### 52. Tại sao ta cần phần tử MathML trong HTML5?

MathML là viết tắt của Mathematical Markup Language. Nó dùng cho hiển thị các biểu thức hàm số toán học trên web. Với thẻ `<math>`:

```html
<!DOCTYPE HTML>
<html>
    <head>
    </head>
    <body>
        <math>
            <mrow>
                <mrow>
                <msup>
                    <mi> a </mi>
                    <mn> 2 </mn>
                </msup>
                <mo> + </mo>
                <msup>
                    <mi> b </mi>
                    <mn> 2 </mn>
                </msup>
                <mo> + </mo>
                <mn> 2 </mn>
                <mn> a </mn>
                <mn> b </mn>
                </mrow>
                <mo> = </mo>
                <mn> 0 </mn>
            </mrow>
        </math>
    </body>
</html>
```

Kết quả là phương trình a2 + b2 +2ab = 0

### 53. Server-sent events trong HTML5 là gì? 

Server-Sent Events (SSE), also known as Event Source, is a Web API that allows real-time connections between the server and the client (browser). SSE creates a one-way connection from the server to the client using the traditional HTTP protocol with a simple data definition for the server side (event stream format) and a lightweight API for the client side.

Compared to the polling method from the client to the server to check data, SSE is much more efficient because the client only needs to create the HTTP connection to the server once, and the server keeps that connection to continuously send data to the client.

WebSockets are more complex and grand than SSE. However, WebSockets are a two-way connection while sometimes we do not need the client-to-server direction. Additionally, WebSockets are a completely different protocol and require the server to support it.

To use SSE, the `<eventsource>` element is used. The `src` attribute is used to specify the URL of the server sending the event data stream.

```html
<eventsource src = "/cgi-bin/myfile.cgi" />
```

### 54. What are Web workers?

Added to provide parallel and asynchronous execution capability. It runs in the background to perform computationally expensive tasks that the web page cannot handle. It does so by creating a separate thread for such tasks.
There are 3 main types of workers:
- **Dedicated Workers**: workers used by a single script
- **Shared Workers**: workers used by multiple scripts running in different windows, iframes, etc.
- **Service Workers**: these workers act like a proxy server between the web application, the browser, and the network. Mainly used for notifications and API synchronization.

```html
<p>Count numbers: <output id="result"></output></p>
<button onclick="startWorker()">Start Worker</button>
<button onclick="stopWorker()">Stop Worker</button>
<script>
var w;
function startWorker() {
    if(typeof(Worker) !== "undefined") {
        if(typeof(w) == "undefined") {
            w = new Worker("demo_workers.js");
        }
        w.onmessage = function(event) {
            document.getElementById("result").innerHTML = event.data;
        };
    }
}
function stopWorker() {
    w.terminate();
    w = undefined;
}
</script>
```

![](./assets/Artboard_2_2x.png)

### 55. What is the purpose of using the novalidate attribute on the form tag in HTML5?

Its value is a boolean indicating whether the data being submitted by the form is validated beforehand. If it is false, forms can be submitted without validation.

```html
<form action = "" method = "get" novalidate>
        Name:<br><input type="name" name="sname"><br>
       Doubt:<br><input type="number" name="doubt"><br>
        <input type="submit" value="Submit">
</form>
```

### 56. Vector và Raster trong ảnh là gì?

**Rasters**: xác định thứ tự của pixel trong grid với màu sắc chính xác của pixel đó. File định dạng raster như png, jpg, ...

**Vector**: xác định thuật toán với hình dạng và đường đi xác định để kết xuất ảnh trên màn hình. Vd như svg

### 57. Làm thế nào để hỗ trợ SVG trên trình duyệt cũ?

Để hỗ trợ các trình duyệt cũ thay vì xác định tài nguyên của svg trong thuộc tính *src* của thẻ `<img>`, thì nên xác định nó trong thuộc tính *srcset* và trong *src*, file png dự phòng phải được xác định.

```html
<img src="circle.png" alt="circle" srcset="circle.svg">
```

### 58. Progressive rendering là gì?

Progressive Rendering là một kỹ thuật render tuần tự các phần của trang web trong server và streaming đến client từng phần thay vì đợi render toàn bộ trang.

Nó ngụ ý rằng một tài quan trọng được tạo trên server, bạn có thể stream đến client mà không cần đợi những thứ không quan trọng hiển thị. Nó kết hợp cả SSR và CSR.

#### Server-side rendering (SSR)

Server side rendering hay SSR là cách thông thường cho việc render trang web ở trình duyệt. Như các bước mô tả bên dưới cách truyền thống để rendering nội dung web như các bước dưới đây :

1. The user sends a request to the website (usually through the browser)
2. The server checks and prepares the HTML content after it has gone through a round of scripts available on the webpage
3. The compiled HTML segments are sent to the user's browser for rendering
4. The browser downloads the HTML and makes the pages visible to the user
5. The browser then downloads JavaScript (JS) and executes the JS, making the webpage interactive

#### Client-side rendering

Client-side rendering is another approach to how a webpage is processed to display on the browser. In CSR, the burden of compiling content and generating HTML is shifted to the user's browser.

This approach is powered by JavaScript frameworks and libraries. The main flow of a webpage rendering in the case of client-side rendering is as follows:

1. The user sends a request to the website
2. Instead of a server, a CDN can be used to deliver HTML, CSS, and supporting files to the user
3. The browser downloads HTML and JS while displaying a loading icon
4. After the browser retrieves the JS, it will make API requests through Ajax and fetch dynamic content, processing it to render the final content
5. Once the server responds, the final content will be rendered using the DOM processing on the user's browser

![](./assets/progressive-rendering.png)

### 59. What is a manifest file in HTML5?

The manifest file is used to list resources that can be cached. The browser uses this information to make the website load faster the first time. There are 3 parts in the manifest:

* CACHE Manifest - Files that need to be cached
* Network - Files that are never cached, require a network connection.
* Fallback - Backup files in case the page is unreachable.

```text
CACHE MANIFEST
# 2012-06-16 v1.0.0
/style.css
/logo.gif
/main.js
NETWORK:
login.php
FALLBACK:
/html/ /offline.html
```

```html
<!DOCTYPE HTML>
<html manifest="tutorial.appcache">
...
...
</html>
```

### 60. Geolocation API in HTML5?

The Geolocation API is used to share the client's actual location with websites. This helps provide content based on language and unique experiences for users based on their location. It works with a new property of the global navigator object and most modern browsers support this.

```js
var geolocation = navigator.geolocation;
```

### 61. Write sample code illustrating the Geolocation API?

```html
<!DOCTYPE html>
<html>
    <body>
        <p>Click "try it" button to get your coordinates.</p>
        <button onclick="getLocation()">Try It</button>
        <p id="demo"></p>
        <script>
            var x = document.getElementById("demo");
            
            function getLocation() {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(showPosition);
                } else { 
                    x.innerHTML = "Geolocation functionality is not supported by this browser.";
                }
            }
                
            function showPosition(position) {
                x.innerHTML = "Latitude: " + position.coords.latitude + 
                "<br>Longitude: " + position.coords.longitude;
            }
        </script>
    </body>
</html>
```

Ví dụ trên yêu cầu người dùng cho phép truy cập dữ liệu vị trí thông qua API định vị địa lý và sau khi nhấp vào nút, tọa độ của vị trí thực của client sẽ được hiển thị.

![](./assets/Geolocation_API.png)

### 62. Giải thích về Web Component?

Chúng được sử dụng để tạo các phần tử tùy chỉnh có thể sử dụng lại, nó rất khó thực hiện trong HTML truyền thống. Nó bao gồm ba công nghệ:

**Custom elements** - Đây là các API JavaScript giúp xác định các phần tử tùy chỉnh và hành vi của chúng.
Shadow DOM -Đây là các API JavaScript gắn cây shadow DOM được đóng gói vào một phần tử để giữ các tính năng của phần tử đó riêng tư và không bị ảnh hưởng bởi các phần khác.

```html
<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <title>composed and composedPath demo</title>
        <script src="main.js" defer></script>
    </head>
    <body>
        <h1><code>composed</code> and <code>composedPath</code> demo</h1>
        <open-shadow text="I have an open shadow root"></open-shadow>
        <closed-shadow text="I have a closed shadow root"></closed-shadow>
    </body>
</html>
```

```js
customElements.define('open-shadow',
    class extends HTMLElement {
        constructor() {
            super();
            const pElem = document.createElement('p');
            pElem.textContent = this.getAttribute('text');
            const shadowRoot = this.attachShadow({mode: 'open'});
            shadowRoot.appendChild(pElem);
        }
    }
);
customElements.define('closed-shadow',
    class extends HTMLElement {
        constructor() {
            super();
            const pElem = document.createElement('p');
            pElem.textContent = this.getAttribute('text');
            const shadowRoot = this.attachShadow({mode: 'closed'});
            shadowRoot.appendChild(pElem);
        }
    }
);
document.querySelector('html').addEventListener('click', e => {
    console.log(e.composed);
    console.log(e.composedPath());
});
```

![](./assets/Explain_Web_Components_and_it’s_usage..png)

Here, 2 custom elements are defined as `<open-shadow>` and `<closed-shadow>` that take their text content and insert it into the shadow DOM as the content of a `<p>` element.

- **HTML Template** Markup templates written with `<template>` and `<slot>` elements can be reused multiple times as the basis for the structure of custom elements.

```html
<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <title>Simple template</title>
        <script src="main.js"></script>
    </head>
    <body>
        <h1>Simple template</h1>
        <template id="my-paragraph">
            <style>
            p {
                color: white;
                background-color: #666;
                padding: 5px;
            }
            </style>
            <p><slot name="my-text">My default text</slot></p>
        </template>
        <my-paragraph>
            <span slot="my-text">Let's have some different text!</span>
        </my-paragraph>
        <my-paragraph>
            <ul slot="my-text">
                <li>Let's have some different text!</li>
                <li>In a list!</li>
            </ul>
        </my-paragraph>
    </body>
</html>
```

```js
customElements.define('my-paragraph',
    class extends HTMLElement {
        constructor() {
            super();
            const template = document.getElementById('my-paragraph');
            const templateContent = template.content;
            this.attachShadow({mode: 'open'}).appendChild(
                templateContent.cloneNode(true)
            );
        }
    }
);
const slottedSpan = document.querySelector('my-paragraph span');
console.log(slottedSpan.assignedSlot);
console.log(slottedSpan.slot);
```

![](./assets/explain-web-components-and-its-usage.png)