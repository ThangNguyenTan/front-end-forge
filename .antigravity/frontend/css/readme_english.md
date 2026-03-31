# CSS Interview Questions

![](./assets/css.jpg)

## What is CSS?

CSS stands for Cascading Style Sheets; it is a language used to select and format the elements created by markup languages (HTML). In short, it is the language used to style web pages. You can simply understand that if HTML plays the role of creating elements on a website, such as creating paragraphs, headings, tables, etc., CSS helps us to add style to those HTML elements, such as changing the layout, page color, text color, font, or structure…

CSS was developed by W3C (World Wide Web Consortium) in 1996 because HTML was not designed to include tags specifically to format web pages.

The way CSS works is that it selects elements based on selectors. A selector can be the name of an HTML tag, the name of an ID, a class, or other types. Then it applies the properties that need to be changed to the selected elements.

CSS3 is the latest version of CSS, aimed at expanding "CSS2.1". CSS3 brings many new features like rounded corners, shadows, gradients, transitions, and animations, as well as new layouts such as multiple columns, flexbox, or grid layout.

## Table of Contents

[1. What is the box model in CSS? Which CSS properties are part of it?](#1-m%C3%B4-h%C3%ACnh-h%E1%BB%99p-trong-css-l%C3%A0-g%C3%AC-thu%E1%BB%99c-t%C3%ADnh-css-n%C3%A0o-l%C3%A0-m%E1%BB%99t-ph%E1%BA%A7n-c%E1%BB%A7a-n%C3%B3)

[2. Advantages of CSS?](#2-%C6%B0u-%C4%91i%E1%BB%83m-c%E1%BB%A7a-css)

[3. Limitations of CSS?](#3-h%E1%BA%A1n-ch%E1%BA%BF-c%E1%BB%A7a-css)

[4. How to Put CSS on a Website?](#4-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-%C4%91%E1%BB%83-%C4%91%C6%B0a-css-v%C3%A0o-page-web)

[5. What are the different types of selectors in CSS?](#5-c%C3%A1c-lo%E1%BA%A1i-selector-kh%C3%A1c-in-css)

[6. CSS What is a Preprocessor? SASS vs LESS vs Stylus?](#6-css-preprocessor-l%C3%A0-g%C3%AC-sass-vs-less-vs-stylus)

[7. What is VH/VM in CSS?](#7-vhvm-in-css-l%C3%A0-g%C3%AC)

[8. What is the difference between resetting and normalizing CSS?](#8-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-reset-v%C3%A0-normalize-css)

[9. What is the difference between inline, block, and inline-block?](#9-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-inline-block-v%C3%A0-inline-block)

[10. Is it important to test the site on different browsers?](#10-en%E1%BB%87c-ki%E1%BB%83m-tra-trang-web-tr%C3%AAn-c%C3%A1c-tr%C3%ACnh-duy%E1%BB%87t-kh%C3%A1c-nhau-c%C3%B3-quan-tr%E1%BB%8Dng-kh%C3%B4ng)

[11. What are Pseudo Elements and Pseudo Classes?](#11-ph%E1%BA%A7n-t%E1%BB%AD-pseudo-v%C3%A0-c%C3%A1c-l%E1%BB%9Bp-pseudo-l%C3%A0-g%C3%AC)

[12. How to specify units in CSS? What are the different ways to do that?](#12-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-%C4%91%E1%BB%83-ch%E1%BB%89-%C4%91%E1%BB%8Bnh-c%C3%A1c-%C4%91%C6%A1n-v%E1%BB%8B-in-css-nh%E1%BB%AFng-c%C3%A1ch-kh%C3%A1c-%C4%91%E1%BB%83-l%C3%A0m-%C4%91i%E1%BB%81u-%C4%91%C3%B3-l%C3%A0-g%C3%AC)

[13. Does margin-top or margin-bottom affect inline elements?](#13-li%E1%BB%87u-margin-top-ho%E1%BA%B7c-margin-bottom-c%C3%B3-%E1%BA%A3nh-h%C6%B0%E1%BB%9Fng-%C4%91%E1%BA%BFn-c%C3%A1c-ph%E1%BA%A7n-t%E1%BB%AD-inline-kh%C3%B4ng)

[14. Which property is used to change the font style?](#14-thu%E1%BB%99c-t%C3%ADnh-n%C3%A0o-%C4%91%C6%B0%E1%BB%A3c-s%E1%BB%AD-d%E1%BB%A5ng-%C4%91%E1%BB%83-thay-%C4%91%E1%BB%95i-d%E1%BA%A1ng-ph%C3%B4ng-ch%E1%BB%AF)

[15. What is the difference between adaptive design and responsive design?](#15-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-adaptive-design-v%C3%A0-responsive-design)

[16. How do CSS selectors correspond to browser elements?](#16-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-%C4%91%E1%BB%83-c%C3%A1c-css-selector-%E1%BB%A9ng-v%E1%BB%9Bi-c%C3%A1c-ph%E1%BA%A7n-t%E1%BB%AD-c%E1%BB%A7a-tr%C3%ACnh-duy%E1%BB%87t)

[17. How is border-box different from content-box?](#17-border-box-kh%C3%A1c-v%E1%BB%9Bi-content-box-nh%C6%B0-th%E1%BA%BF-n%C3%A0o)

[18. How is opacity specified in CSS3?](#18-opacity-%C4%91%C6%B0%E1%BB%A3c-quy-%C4%91%E1%BB%8Bnh-nh%C6%B0-th%E1%BA%BF-n%C3%A0o-trong-css3)

[19. Why should we use the float property in CSS?](#19-t%E1%BA%A1i-sao-ch%C3%BAng-ta-n%C3%AAn-s%E1%BB%AD-d%E1%BB%A5ng-thu%E1%BB%99c-t%C3%ADnh-float-trong-css)

[20. What is z-index? How does it work?](#20-z-index-l%C3%A0-g%C3%AC-n%C3%B3-ho%E1%BA%A1t-%C4%91%E1%BB%99ng-nh%C6%B0-th%E1%BA%BF-n%C3%A0o)

[21. What do the following CSS selectors mean?](#21-c%C3%A1c-css-selector-after-%C4%91%C3%A2y-c%C3%B3-ngh%C4%A9a-l%C3%A0-g%C3%AC)

[22. What are flexbox properties?](#22-thu%E1%BB%99c-t%C3%ADnh-flexbox-l%C3%A0-g%C3%AC)

[23. What is Cascading in CSS?](#23-x%E1%BA%BFp-t%E1%BA%A7ng-in-css-l%C3%A0-g%C3%AC)

[24. Explaining CSS position properties?](#24-gi%E1%BA%A3i-th%C3%ADch-thu%E1%BB%99c-t%C3%ADnh-position-css)

[25. When does the DOM reflow occur?](#25-when-n%C3%A0o-th%C3%AC-x%E1%BA%A3y-ra-dom-reflow)

[26. What is the difference between Box Sizing attributes?](#26-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-c%C3%A1c-thu%E1%BB%99c-t%C3%ADnh-box-sizing)

[27. How do I center one div in another?](#27-l%C3%A0m-sao-%C4%91%E1%BB%83-c%C4%83n-gi%E1%BB%AFa-m%E1%BB%99t-div-in-m%E1%BB%99t-div-kh%C3%A1c)

[28. Name the four types of attributes @media?](#28-k%E1%BB%83-t%C3%AAn-b%E1%BB%91n-lo%E1%BA%A1i-thu%E1%BB%99c-t%C3%ADnh-media)

[29. What is a grid system?](#29-h%E1%BB%87-th%E1%BB%91ng-grid-l%C3%A0-g%C3%AC)

[30. Ways to Hide Elements with CSS?](#30-c%C3%A1c-c%C3%A1ch-%C4%91%E1%BB%83-%E1%BA%A9n-ph%E1%BA%A7n-t%E1%BB%AD-v%E1%BB%9Bi-css)

[31. :What does root pseudo-class refer to?](#31-root-pseudo-class-%C4%91%E1%BB%81-c%E1%BA%ADp-t%E1%BB%9Bi-c%C3%A1i-g%C3%AC)

[32. What is a mobile-first strategy?](#32-chi%E1%BA%BFn-l%C6%B0%E1%BB%A3c-mobile-first-l%C3%A0-g%C3%AC)

[33. How do I restore the default value of the attribute?](#33-l%C3%A0m-th%E1%BA%BF-n%C3%A0o-%C4%91%E1%BB%83-kh%C3%B4i-ph%E1%BB%A5c-gi%C3%A1-tr%E1%BB%8B-m%E1%BA%B7c-%C4%91%E1%BB%8Bnh-c%E1%BB%A7a-thu%E1%BB%99c-t%C3%ADnh)

[34. What is the difference between CSS grid and flexbox?](#34-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-css-grid-v%C3%A0-flexbox)

[35. What is Calc used for?](#35-calc-d%C3%B9ng-%C4%91%E1%BB%83-l%C3%A0m-g%C3%AC)

[36. Custom Variable Attributes in CSS?](#36-tu%E1%BB%B3-ch%E1%BB%89nh-thu%E1%BB%99c-t%C3%ADnh-bi%E1%BA%BFn-in-css)

[37. What is the difference between CSS variables and preprocessor variables (SASS, LESS, Stylus)?](#37-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-c%E1%BB%A7a-bi%E1%BA%BFn-css-v%C3%A0-bi%E1%BA%BFn-preprocessor-sass-less-stylus)

[38. What is '* { box-sizing: border-box }'?](#38---box-sizing-border-box--l%C3%A0-g%C3%AC)

[39. What is !important in CSS?](#39-important-in-css-l%C3%A0-g%C3%AC)

[40. Specificity in CSS?](#40-t%C3%ADnh-%C4%91%E1%BA%B7c-hi%E1%BB%87u-in-css)

[41. What is Progressive rendering?](#41-progressive-rendering-l%C3%A0-g%C3%AC)

[42. Advantages of using translate() instead of position absolute?](#42-l%E1%BB%A3i-th%E1%BA%BF-c%E1%BB%A7a-d%C3%B9ng-translate-thay-v%C3%AC-position-absolute)

[43. Which style will be loaded and applied first in the following code?](#43-style-n%C3%A0o-s%E1%BA%BD-%C4%91%C6%B0%E1%BB%A3c-t%E1%BA%A3i-v%C3%A0-%C3%A1p-d%E1%BB%A5ng-tr%C6%B0%E1%BB%9Bc-in-code-after)

[44. How to know if the browser supports a specific feature?](#44-l%C3%A0m-sao-%C4%91%E1%BB%83-bi%E1%BA%BFt-tr%C3%ACnh-duy%E1%BB%87t-c%C3%B3-h%E1%BB%97-tr%E1%BB%A3-m%E1%BB%99t-t%C3%ADnh-n%C4%83ng-nh%E1%BA%A5t-%C4%91%E1%BB%8Bnh-kh%C3%B4ng)

[45. How does position absolute work?](#45-c%C3%A1ch-position-absolute-ho%E1%BA%A1t-%C4%91%E1%BB%99ng)

[46. What are the properties of overflow in CSS?](#46-c%C3%A1c-thu%E1%BB%99c-t%C3%ADnh-c%E1%BB%A7a-overflow-trong-css)

[47. Can you center the content of a `<p>` tag within a `<div>`?](#47-b%E1%BA%A1n-c%C3%B3-th%E1%BB%83-c%C4%83n-ch%E1%BB%89nh-n%E1%BB%99i-dung-c%E1%BB%A7a-th%E1%BA%BB-p-n%E1%BA%B1m-ngay-trung-t%C3%A2m-c%E1%BB%A7a-th%E1%BA%BB-div)

[48. How is Margin different from Padding?](#48-margin-kh%C3%A1c-padding-nh%C6%B0-th%E1%BA%BF-n%C3%A0o)

[49. How to automatically number the heading values of section and category?](#49-c%C3%A1ch-%C4%91%E1%BB%83-t%E1%BB%B1-%C4%91%E1%BB%99ng-%C4%91%C3%A1nh-s%E1%BB%91-gi%C3%A1-tr%E1%BB%8B-heading-c%E1%BB%A7a-section-v%C3%A0-category)

[50. Difference between nth-child() and nth-of-type()?](#50-s%E1%BB%B1-kh%C3%A1c-bi%E1%BB%87t-gi%E1%BB%AFa-nth-child-v%C3%A0-nth-of-type)

[51. What is a CSS Sprite?](#51-css-sprite-l%C3%A0-g%C3%AC)

[52. Tweening in CSS?](#52-tweening-trong-css)

[53. What is DOM and how does it link with CSS?](#53-dom-l%C3%A0-g%C3%AC-v%C3%A0-c%C3%A1ch-n%C3%B3-li%C3%AAn-k%E1%BA%BFt-v%E1%BB%9Bi-css)

[54. Details on how CSS works?](#54-chi-ti%E1%BA%BFt-c%C3%A1ch-css-ho%E1%BA%A1t-%C4%91%E1%BB%99ng)

## CSS Interview Questions for Freshers
### 1. What is the box model in CSS? Which CSS properties are part of it?

HTML elements can be considered as boxes. In CSS, the term "box model" is used to refer to designing and building layouts.

Basically, the CSS box model is a box surrounding an HTML element, including margin, border, padding, and the content inside. The image below shows the position and relationship between these components.

![](./assets/Box_Model_in_CSS.jpg)

* **Content** - the content inside the box, where text and images are displayed.
* **Padding** - the space around the content.
* **Border** - the border surrounding the content and padding.
* **Margin** - the outer space around the border.

### 2. Advantages of CSS?

+ Saves time and effort in web coding/interface building; easily controls unnecessary errors on the web. 
+ CSS provides more specific properties than HTML, allowing the creation of various styles and applicability to many types of websites.
+ CSS helps web pages load faster, is easy to maintain, and compatible with mobile devices.
+ CSS sets different font styles making your website more unique; automatically arranges text when inserting images (shape-outside property); positions content in different directions/changes writing mode as desired (writing-mode property); can create large first letters in a line (first-letter property)…

### 3. Limitations of CSS?

#### CSS behaves differently on different browsers

With initial changes to CSS on a website, it is very easy. However, once changes are implemented, we need to check the compatibility to ensure that CSS displays the effects similarly on each browser. This occurs because CSS behaves differently for each specific browser.

#### Quite difficult for beginners
Programming languages are diverse and extremely complex, especially challenging for beginners. Therefore, with the many levels of CSS, understanding and learning to use it becomes increasingly difficult.

#### The format of a web that may be at risk
CSS is an open-text-based system, so access is quite easy. This makes the entire format of the web completely vulnerable and subject to disruption if there is any action or accident with the file. At this time, it will require read or write access to the intended web in order to overwrite any changes.

### 4. How to add CSS to a web page?

There are many ways to add CSS to a web page.

#### Link from an external file

```html
<link rel="stylesheet" type="text/css" href="mystyles.css" />
```

#### Embed with the `<style>` tag

```html
<style type="text/css">

/*Add style rules here*/

</style>
```

#### Add directly to an HTML element using the `style` attribute

```html
<h2 style="color:red;background:black">Inline Style</h2>
```

### 5. Different types of selectors in CSS?

CSS Selector is like a path, indicating to CSS which HTML element you want to adjust or style.

**Universal Selector:** works like a wildcard for all elements on the page. In this example, the provided styles will be applied to all elements on the page.

```css
* {
    color: "green";
    font-size: 20px;
    line-height: 25px;
}
```

**Element Type Selector:** this type of selector corresponds to one or more HTML elements with the same name. In this example, the provided styles will be applied to all `ul` elements on the page.

```css
ul {
    line-style: none;
    border: solid 1px #ccc;
}
```

**ID Selector:** selector này ứng với bất kỳ phần tử HTML nào có thuộc tính ID có cùng giá trị với giá trị của selector. Trong ví dụ này, các style được cung cấp sẽ được áp dụng cho tất cả các phần tử có ID trùng trên trang.

```css
#container {
    width: 960px;
    margin: 0 auto;
}
```

```html
<div id="container"></div>
```

**Class Selector:** tương tự như ID Selector nhưng thay vì ứng với ID thì nó ứng với thuộc tính class. Trong ví dụ này, các style được cung cấp sẽ áp dụng cho tất cả phần tử có cùng tên lớp.

```css
.box {
    padding: 10px;
    margin: 10px;
    width: 240px;
}
```

```html
<div class="box"></div>
```

**Descendant Combinator:** giúp bạn kết hợp hai hoặc nhiều selector để có thể chỉ định phần tử cụ thể.

```css
#container .box {
	float: left;
	padding-bottom: 15px;
} 
```

```html
<div id="container">
	<div class="box"></div>
	
	<div class="box-2"></div>
</div>

<div class="box"></div>
```

Khối khai báo này sẽ áp dụng cho tất cả các phần tử có lớp `box` nằm bên trong phần tử có ID là `container`. Cần lưu ý rằng phần tử `.box` không nhất thiết phải là phần tử con, nó có thể có một phần tử khác bao bọc `.box` và các style vẫn sẽ áp dụng.

**Child Combinator:** selector sử dụng bộ child combinator tương tự như descendant combinator, ngoại trừ việc nó chỉ nhắm đến các phần tử con.

```css
#container> .box {
	float: left;
	padding-bottom: 15px;
}
```

```html
<div id="container">
	<div class="box"></div>
	
	<div>
		<div class="box"></div>
	</div>
</div>
```

Selector sẽ ứng với tất cả phần tử có lớp `box` và là phần tử con của phần tử có id là `container`. Điều đó có nghĩa là các phần tử lớp `box` không phải là phần tử con của `container` sẽ không được áp dụng.

**General Sibling Combinator:** selector này so với các phần tử có quan hệ anh chị em với phần tử tương ứng.

```css
h2 ~ p {
	margin-bottom: 20px;
}
```

```html
<h2>Title</h2>
<p>Paragraph example.</p>
<p>Paragraph example.</p>
<p>Paragraph example.</p>
<div class="box">
	<p>Paragraph example.</p>
</div>
```

Trong ví dụ này, tất cả các phần tử văn bản (`<p>`) sẽ được áp dụng style với các quy tắc đã chỉ định, nhưng chỉ khi chúng là anh chị em của các phần tử `<h2>`. Có thể có các phần tử khác ở giữa `<h2>` và `<p>` và các style sẽ vẫn áp dụng.

**Adjacent Sibling Combinator:**: selector sử dụng ký tự `+` và gần giống với General Sibling Combinator. Sự khác biệt là phần tử được nhắm phải là anh chị ruột thịt chứ không phải enh chị em chung chung.

```css
p + p {
	text-indent: 1.Sem;
	margin-bottom: 0;
}
```
```html
<h2>Title</h2>
<p>Paragraph example.</p>
<p>Paragraph example.</p>
<p>Paragraph example.</p>

<div class=”box”>
	<p>Paragraph example.</p>
	<p>Paragraph example.</p>
</div>
```

The example above will only apply the specified styles to text elements immediately following other text elements. This means that the first text element on a page will not receive these styles. Additionally, if another element appears between two paragraphs, the second paragraph of both will not have the style applied.

**Attribute Selector:** targets elements based on the presence and value of an HTML attribute. Declared using square brackets.

```css
input [type="text"] {
	background-color: #444;
	width: 200px;
}
```
```html
<input type="text">
```

### 6. What is a CSS Preprocessor? SASS vs LESS vs Stylus?

CSS Preprocessors are extended versions of the CSS language (CSS preprocessing languages) that are written and processed first, and then compiled into standard CSS code. The purpose of CSS Preprocessors is to help you add logic and structure to CSS code, bringing CSS closer to being a programming language. You can write CSS in a clear order, manage predefined variables, and automatically compress CSS files to save space. Currently, there are many CSS Preprocessors, but the most popular among them are SASS, LESS, and Stylus.

#### SASS

Stands for Syntactically Awesome Style Sheets. SASS can be written in two syntaxes: SASS and SCSS.

- SASS is based on indentation, whereas SCSS (Sassy CSS) is not.  
- SASS uses the .sass file extension, while SCSS uses the .scss extension.  
- SASS does not use braces or semicolons. SCSS uses them, just like CSS.  

SASS Syntax

```css
$font-color: #fff 
$bg-color: #00f

#box
	color: $font-color
	background: $bg-color
```

SCSS Syntax

```css
$font-color: #fff;
$bg-color: #00f;

#box{
	color: $font-color;
	background: $bg-color;
}
```

#### LESS

Stands for Leaner Stylesheets. LESS can be easily added to any JavaScript project by using NPM or the less.js file. It uses the `.less` extension.

LESS syntax is similar to SCSS with a few exceptions. LESS uses @ to define variables.

```css
@font-color: #fff;
@bg-color: #00f

#box{
	color: @font-color;
	background: @bg-color;
}
```

#### Stylus

Stylus provides a lot of flexibility in writing syntax, supports plain CSS, and also allows omitting braces, colons, and semicolons. It does not use @ or $ to define variables.

```css
/* STYLUS SYNTAX WRITTEN LIKE NATIVE CSS */
font-color= #fff;
bg-color = #00f;

#box {
	color: font-color;
	background: bg-color;
}

/* OR */

/* STYLUS SYNTAX WITHOUT CURLY BRACES */
font-color= #fff;
bg-color = #00f;

#box
	color: font-color;
	background: bg-color;
```

### 7. What are VH/VM in CSS?

This is a CSS unit used to measure height and width as a percentage of the viewport. It is primarily used in responsive design techniques. 1vh is equal to 1/100 of the viewport height. If the browser height is 1000px, then 1vh is 10px. Similarly, if the width is 1000px, then 1vw is 10px.

### 8. What is the difference between reset and normalize CSS?

**Reset CSS:** aims to remove all default style settings from the browser. For example, the margin, padding, and font-size of all elements are reset to be the same.

**Normalize CSS:** aims to make default styles consistent across browsers. It also fixes common browser bugs.

### 9. What is the difference between inline, block, and inline-block?

**Block**: Block elements always start on a new line. They also take up space across the entire row or width. Examples of block elements are `<div>`, `<p>`.

**Inline**: Inline elements do not start on a new line, but appear on the same line as surrounding elements. Examples of inline elements are `<span>`, `<strong>`, and `<img>`.

**Inline Block**: Inline-block elements are similar to inline, except that they can have padding and margin and accept height and width values.

### 10. Is testing a website across different browsers important?

The most important thing is to check a website in different browsers when you first design it or when making major changes. However, it is important to repeat these checks periodically, as browsers frequently have updates and changes.

### 11. What are Pseudo Elements and Pseudo Classes?

**Pseudo elements** allow us to create items that often do not exist in the DOM.

- ::before
- ::after
- ::first-letter
- ::first-line
- ::selection

In the example below, the color will appear on the first line of the paragraph:

```css
p::first-line {
	color: #ff0000;
	font-variant: small-caps;
}
```

**Pseudo classes** select regular elements but under certain conditions, such as when the user hovers over a link.

- :link
- :visited
- :hover
- :active
- :focus

In this example, the color appears when you hover over the link tag:

```css
/* mouse over link */
a:hover {
	color: #ff00ff;
}
```

### 12. How to Specify Units in CSS? What Are the Different Ways to Do That?

There are many different ways to specify units in CSS, such as `px`, `em`, `pt`, and percentage (`%`).

- Pixels (px) provide detailed control and maintain alignment because 1 or more pixels guarantee sharpness. px is not scalable.

- I maintain my relative size. You can have a reponse font. Em, will tie 1em with the current font size of the element or the default browser. If you leave the font-size to 16px, then 1em = 16px. A common practice is to set the default content font size to 62.5% (equal to 10px).

- pt (point) is commonly used in printing. 1pt = 1/72 inch and it is a fixed-size unit.

- % (percentage) sets the font size relative to the font size of the content. Therefore, you must set the font size of the content section to a reasonable size.

### 13. Does margin-top or margin-bottom affect inline elements?

No, it does not affect inline elements. Inline elements are on the same line as the content of the page.

### 14. What properties are used to change the font style?

We can use the 'font-family' attribute to do this. The font-family attribute is used to specify which fonts should be applied on the DOM element. It may contain several font names as part of a "fallback" mechanism in case the browser does not support fonts. For example, we can use:

'''CSS
p {
    font-family: "Times New Roman", Times, serif;
}
```

In the code above, we're applying the font-family attribute to the paragraph element.

- It instructs the browser to look for the "Times New Roman" font and apply it.  
- If the "Times New Roman" font is not installed or supported, it will instruct the browser to use the Times font.  
- If neither "Times New Roman" nor "Times" is supported, it will instruct the browser to use any supported generic serif font.  

If you do not want the `font-face` of the text element to be Times New Roman/Times/serif and want to use Arial/Helvetica/sans-serif, you can update the CSS property of the text element as:

```css
p {
    font-family: Arial, Helvetica, sans-serif;
}
```

### 15. The difference between adaptive design and responsive design?

| Adaptive Design | Responsive Design |
|-----------------|-------------------|
| Focuses on designing websites based on multiple fixed layout sizes | Focuses on displaying content based on the available browser space |
| When a website developed using adaptive design is opened on a desktop browser, the available space is first detected and then the most appropriate sized layout is selected and used to display the content. Resizing the browser window does not affect the design | When a website developed using responsive design is opened on a desktop browser, and when the browser window is resized, the content of the website is dynamically rearranged and optimized to fit the window |
| Typically, adaptive designs use six standard screen widths - 320px, 480px, 760px, 960px, 1200px, 1600px. These sizes are detected and the appropriate layouts are loaded | This design uses CSS queries to change styles depending on the properties of the target device to adapt to different screens |
| Initially takes a lot of time and effort to consider options and the reality of end users, then design the best possible adaptive solutions for them | In general, responsive design requires less work to build and design flexible websites that can accommodate content based on screen size |
| Provides more design control to develop websites for specific screens | Not much design control is provided here |

### 16. How do CSS Selectors match elements in the browser?

The order of selector matching goes from right to left in the selector expression. Elements in the DOM are filtered by the browser based on the selector keys and then passed to their parent elements to determine the matching results. The speed of element identification depends on the length of the selector chain. Consider the following example:

```css
p span{ 
    color: black;
}
```

![](./assets/CSS_selectors_matched_against_the_elements_by_the_browser.png)

Here, the browser first finds all `span` elements in the DOM and then moves to each of their parent elements to check whether they are `p` elements.

Once the browser finds all `span` tags that have `p` elements as parents and applies black color to the content, the comparison process will stop.

### 17. How does border-box differ from content-box?

`content-box` is the property that defines the default value for box dimensions. The width and height properties only include the content, excluding the border and padding. Consider the following example:

```css
div{
    width:300px;
    height:200px;
    padding:15px;
    border: 5px solid grey;
    margin:30px;
    -moz-box-sizing:content-box;
    -webkit-box-sizing:content-box;
    box-sizing:content-box;
}
```

Here, the box size for the div element is provided as `content-box`. This means that the height and width considered for the div content will exclude padding and border. We will get the full specified height and width for the content as shown in the image below.

![](./assets/content_box.png)

`border-box` is a property that includes content, padding, and border in the height and width attributes. Let's look at the following example:

```css
div{
    width:300px;
    height:200px;
    padding:15px;
    border: 5px solid grey;
    margin:30px;
    -moz-box-sizing:border-box;
    -webkit-box-sizing:border-box;
    box-sizing:border-box;
}
```

Here, the box size for the div element is provided as `border-box`. This means that the height and width considered for the div content will also include the border and padding. This means the actual height of the div content will be:

![](./assets/border_box.png)

### 18. How is Opacity defined in CSS3?

Opacity refers to the degree of transparency or opaqueness of the content. We can use the property called opacity which accepts values from 0 to 1. 0 indicates that the element is completely transparent, while 1 means the element is completely opaque. We can use the opacity property as follows:

```css
div { 
    opacity: 0.6;
}
```

In the above example, 60% opacity is applied to the div. The opacity property is not supported by Internet Explorer. To make it work there, we need to use the filter property as a polyfill, as shown in the example below.

```css
div { 
    opacity: 0.6;
    filter: alpha(opacity=60);
}
```

![](./assets/opacity_in_css3.png)

### 19. Why should we use the float property in CSS?

The float property is used to position HTML elements horizontally to the left or right of a container. For example,

```css
float-demo {
    float: right;
}
```

Here, the element to which the class is applied is positioned on the right side of the container. If you specify the float value to the left, the element will be placed on the left side of the container.

### 20. What is z-index? How does it work?

z-index is used to specify the stacking order along the depth for overlapping elements at the time they are positioned. It indicates the stacking order of positioned elements, helping to determine how elements are displayed in cases of overlap.

The default value of this property is 0 and it can be a positive or negative number. Besides 0, the values of z-index can be:

- Auto: Stacking order is the same as the parent element.
- Number: Can be positive or negative. It determines the stacking order.
- Initial: The default value is 0.
- Inherit: Inherits the value from the parent element.

Elements with smaller z-index values are stacked below elements with higher z-index values.

![](./assets/z-index.png)

Từ hình trên, chúng ta có thể thấy rằng khi giá trị của z-index tăng dọc theo trục z, thứ tự xếp chồng sẽ hướng về phía trên cùng của các phần tử khác dọc theo trục tung.

### 21. Các CSS selector sau đây có nghĩa là gì?

* div, p
* div p
* div ~ p
* div + p
* div > p

Ý nghĩa của chúng như sau:

* `div, p`: Selector này ngụ ý chọn tất cả các phần tử div và tất cả các phần tử p.

```html
<h1>Heading 1</h1>
<div>
	Division 1
	<p> paragraph 1</p> <!-- Will be selected -->
</div>
<p> paragraph 2</p> 
<p> paragraph 3</p> 
<div>
	Division 2
</div>
<span> Span 1 </span>
```

Ở đây, tất cả các phần tử div và phần tử p sẽ được trình duyệt chọn bất kể cha mẹ của chúng hay chúng được đặt ở đâu. Các thẻ còn lại như h1 và span bị bỏ qua.

* `div p`: Selector cho biết chọn tất cả các phần tử p nằm bên trong các phần tử div. Hãy xem xét một ví dụ dưới đây:

```html
<h1>Heading 1</h1>
<div>
    Division 1
    <p> paragraph 1</p> <!-- Will be selected -->
    <div>
        <p> Inner Div Paragraph </p> <!-- Will be selected -->
    </div>
</div>
<p> paragraph 2</p>
<p> paragraph 3</p>
<div>
    Division 2
</div>
<span> Span 1 </span>
```

Ở dây, `<p> paragraph 1</p>` và `<p> Inner Div Paragraph </p>` sẽ được chọn bởi trình duyệt và thuộc tính được áp dụng. Phần còn lại sẽ không được chọn.

* `div ~ p`: Selector này chọn tất cả các phần tử p có phần tử div đứng trước ở bất kỳ đâu.

```html
<h1>Heading 1</h1>
<div>
   Division 1
   <p> paragraph 1</p>
</div>
<p> paragraph 2</p> <!-- Will be selected -->
<p> paragraph 3</p> <!-- Will be selected -->
<div>
   Division 2
</div>
<span> Span 1 </span>
```

Ở đây, các phần tử của paragraph 2 và paragraph 3 sẽ được chọn như được đánh dấu trong đoạn code trên.

* `div + p`: Selector nàychọn tất cả các phần tử p được đặt ngay sau phần tử div.

```html
<h1>Heading 1</h1>
<div>
	Division 1
	<p> paragraph 1</p>
</div>
<p> paragraph 2</p> <!-- Will be selected -->
<p> paragraph 3</p> 
<div>
	Division 2
</div>
<span> Span 1 </span>
```

Trong trường hợp này, chúng ta có phần tử paragraph 2 ngay sau thẻ div. Do đó, chỉ phần tử đó sẽ được chọn.

* `div > p`: Selector này chọn tất cả các phần tử p có div là cha trực tiếp. Trong cùng một ví dụ dưới đây:

```html
<h1>Heading 1</h1>
<div>
	Division 1
	<p> paragraph 1</p> <!-- Will be selected -->
</div>
<p> paragraph 2</p> 
<p> paragraph 3</p> 
<div>
	Division 2
</div>
<span> Span 1 </span>
```

Chỉ `<p> paragraph 1</p>` được chọn trong trường hợp này vì nó có div là cha trực tiếp.

### 22. Thuộc tính flexbox là gì?

Flexbox Layout (hay còn gọi là Flexible Box) là một kiểu bố cục trang có khả năng tự cân đối kích thước, thay đổi chiều rộng/chiều cao và thứ tự phần tử bên trong để phù hợp với tất cả các loại thiết bị hiển thị và kích thước màn hình.

With a regular layout, you need to set the size of the element, set the display to block or inline, float it, whereas with Flexbox you only need to set the display direction horizontally or vertically, and then the elements inside can display as desired.

![](./assets/flex-terminology.png)

Flexbox properties:
- **flex-direction**: This property helps determine the direction in which the container will stack the items flexibly. The values of this property can be:
	+ row: arranges items horizontally from left to right within the flex container.
	+ column: arranges items vertically from top to bottom within the flex container.
	+ row-reverse: arranges items horizontally from right to left within the flex container.
	+ column-reverse: arranges items vertically from bottom to top within the flex container.
- **flex-wrap**: This property specifies whether the flex items should wrap. The values can be:
	+ wrap: the flex items should wrap.
	+ nowrap: this default value means items do not wrap.
	+ wrap-reverse: this specifies that items will wrap if needed but in reverse order.
- **flex-flow**: this property sets both flex-direction and flex-wrap in one line.
- **justify-content**: used for aligning items. The values can be:
	+ center: means the items are placed at the center of the container.
	+ flex-start: this is the default value, aligned from the start point of the container.
	+ flex-end: items are aligned from the end point of the container.
	+ space-around: items are aligned with space before, between, and around them.
	+ space-between: items are aligned with space between the items.
- **align-items**: used for aligning flex items.
- **align-content**: used for aligning flex lines.

### 23. What is layering in CSS?

Cascading, or layering, refers to the process of reviewing style declarations and determining the weight or importance of styling rules to help the browser choose which rule should be applied during conflicts. A conflict here refers to multiple rules that can apply to a specific HTML element. In such cases, we need to let the browser know which style should be applied to the element. This is done by layering the list of style declarations.

For example:

```css
p {
    color:white;
}
```

and we also have the following declaration below it or in another style sheet linked to the page:

```css
p {
    color:black;
}
```

Here, we have a conflict regarding the color property for paragraph elements. The browser simply needs to layer to determine which is the newest and most specific style and apply that style. Since we have `color:black;` as the most specific declaration, black is applied to the paragraph elements. Now, if you want to ensure that white is applied to the paragraph, we can assign a weight to that style by adding `!important` as shown below:

```css
p {
    color:white !important;
}
```

`!important` ensures that the property has the maximum weight when there are other conflicting properties.

## CSS Interview Questions for Experienced

### 24. Explain the CSS position property?

- **static**: default/static position of an element, and wherever you place it is where the element will be.  
- **relative**: the element's position will be relative to its static position, and the space around the element will be preserved.  
- **fixed**: the position will stay fixed in one spot; no matter what you do, the element will remain in a fixed position on the screen.  
- **absolute**: the element's position will be determined relative to the padding of its parent element.  
- **sticky**: the element's position will be fixed when the user scrolls.

![](./assets/CSS_Position_Property.jpg)

### 25. When does DOM reflow occur?

Reflow is the process in which the web browser recalculates the position and shape of elements in the document in order to re-render part or all of the document.

Reflow occurs when:

- Inserting, deleting, or updating an element in the DOM.  
- Modifying content on the page, for example: text inside an input box.  
- Moving a DOM element.  
- Animating a DOM element.  
- Measuring an element such as using `offsetHeight` or `getComputedStyle`.  
- Changing CSS styles.

### 26. What is the difference between Box Sizing properties?

The CSS box-sizing property specifies how to calculate the total width and height of an element.
- **Content-box:** The default width and height values only apply to the content of the element. Padding and border are outside the box.
- **Padding-box:** The default width and height values apply only to the content of the element and its padding. Border is outside the box. Currently, only Firefox supports padding-box.
- **Border-box:** The width and height values apply to content, padding, and border.

### 27. How to center a div inside another div?

We have:

```html
<div class="cn"><div class="inner">your content</div></div>
```

- Center using Table

```css
.cn {
	display: table-cell;
	width: 500px;
	height: 500px;
	vertical-align: middle;
	text-align: center;
}

.inner {
	display: inline-block;
	width: 200px; height: 200px;
}
```

- Center using Transform

```css
.cn {
	position: relative;
	width: 500px;
	height: 500px;
}

.inner {
	position: absolute;
	top: 50%; left: 50%;
	transform: translate(-50%,-50%);
	width: 200px;
	height: 200px;
}
```

- Center using Flexbox

```css
.cn {
	display: flex;
	justify-content: center;
	align-items: center;
}
```

- Center using Grid

```html
<div class="wrap_grid">
	<div id="container">vertical aligned text<br />some more text here
	</div>
</div>
```

```css
.wrap-grid {
	display: grid;
	place-content: center;
}
```

### 28. Name four types of @media properties?

1. All -> Default property used for all devices.
2. Screen -> Used for computer screens, phones.
3. Print -> Used for printers.
4. Speech -> Used for screen readers.

### 29. What is the grid system?

CSS Grid layout is a 2-dimensional (x,y) layout system used in UI design. According to Mozilla's definition, a grid is a combination of intersecting horizontal and vertical lines – one group defines the columns and the other defines the rows. Elements can be placed on the grid based on these row and column lines.

![](./assets/grid-term.jpg)

- Grid Item: The container that includes the grid items.
- Grid Line: Vertical and horizontal lines used to build the grid structure.
- Grid Cell: The smallest unit in the grid. It is the space between rows and columns.
- Rows: The horizontal lines in the grid.
- Columns: The vertical lines in the grid.
- Gutter: The width of the space between rows or columns in the grid.

### 30. Ways to hide elements with CSS?

- Use the `display: none` property. The element will not appear in the DOM.
- Use the `visibility: hidden` property. The element will be present in the DOM but will not be visible on the screen to the user.
- Use the `position: absolute` property. It can be positioned outside of the screen.

### 31. What does the :root pseudo-class refer to?

The :root selector allows you to target the highest parent element in the DOM, or document tree. It is defined in the CSS Selectors Level 3 specification.

### 32. What is the mobile-first strategy?

Making a website responsive means that elements will change size or function depending on the screen size of the device, usually by changing the width, through CSS media queries, such as reducing the font size on smaller devices.

```css
@media (min-width: 601px) {
  .my-class {
    font-size: 24px;
  }
}
@media (max-width: 600px) {
  .my-class {
    font-size: 12px;
  }
}
```

The mobile-first strategy is a responsive approach where we should define styles on mobile devices first and only change rules for other devices afterward. For example:

```css
.my-class {
  font-size: 12px;
}

@media (min-width: 600px) {
  .my-class {
    font-size: 24px;
  }
}
```

The mobile-first strategy has two advantages:
- It works more efficiently on mobile devices, as all rules that apply to them do not need to be validated based on any `media` query.
- It forces clearer code related to responsive CSS rules.

Example:

```html
<!DOCTYPE html>
<html>
  <head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CSS Media Query</title>
  <style>
    body {
        background-color: lightgreen;
    }

@media only screen and (max-width: 800px) {
        body {
            background-color: rgb(233, 50, 18);
        }
    }
  </style>
  </head>
<body>
    <h1>Resize the browser window</h1>
    <h2>When the width of this document is 800px or less, the background-color is "green", 
      otherwise it is "Red".</h2>
</body>
</html>
```

### 33. How to restore the default value of a property?

The keyword `initial` can be used to restore the default value.

### 34. Difference between CSS grid and flexbox?

1. CSS Grid is a 2-dimensional layout system, which means we can handle both columns and rows, unlike Flexbox which is a 1-dimensional layout system (handling either a row or a column).

2. The core difference between CSS Grid and Flexbox is: CSS Grid focuses on layout, while Flexbox focuses on content. If you clearly know the content you need to present, use Flexbox; otherwise, choose CSS Grid.

3. Flexbox is suitable for websites with simple layouts, while CSS Grid is suitable for websites with more complex layouts.

4. If you only need to set up a layout for a single row or column, Flexbox is more appropriate. On the contrary, if you want to define a grid and adjust content in two dimensions, CSS Grid is your choice.

![](./assets/flex.png)

![](./assets/grid.png)

Example

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Grid vs Flexbox Layout</title>
  </head>
  <style>
    /* Grid layout */
    .row {
        display: grid;
        grid-template-columns: auto auto auto;
        background-color: #2196f3;
        padding: 5px;
    }

    .col-item {
        background-color: rgba(255, 255, 255, 0.8);
        border: 1px solid rgba(0, 0, 0, 0.8);
        padding: 10px;
        font-size: 30px;
        text-align: center;
    }

    /* Flexbox layout */
    .wrapper {
        border: 2px solid #f76707;
        border-radius: 5px;
        background-color: #fff4e6;
    }

    .wrapper > div {
        border: 2px solid #ffa94d;
        border-radius: 5px;
        background-color: #ffd8a8;
        padding: 1em;
        color: #d9480f;
    }

    .wrapper {
        display: flex;
        width: 500px;
        flex-wrap: wrap;
    }

    .wrapper > div {
        flex: 1 1 150px;
    }
  </style>
  <body>
    <p><h1>Grid Layout Example<hr/></h1></p>
    <div class="row">
        <div class="col-item">Column - 1</div>
        <div class="col-item">Column - 2</div>
        <div class="col-item">Column - 3</div>
        <div class="col-item">Column - 1</div>
        <div class="col-item">Column - 2</div>
        <div class="col-item">Column - 3</div>
        <div class="col-item">Column - 1</div>
        <div class="col-item">Column - 2</div>
        <div class="col-item">Column - 3</div>
    </div>

<p><h1><br/>Flexbox Layout Example<hr/></h1></p>
    <div class="wrapper">
        <div>One</div>
        <div>Two</div>
        <div>Three</div>
        <div>Four</div>
        <div>Five</div>
    </div>
  </body>
</html>
```

### 35. What is `calc()` used for?

In CSS3, the `calc()` function allows us to perform calculations on property values. Instead of declaring a static **width** value directly, we can use `calc()` to specify the **width** by performing arithmetic on numerical values.

```css
.foo {
	width: calc(100px + 50px);
}
```

### 36. How to customize variable properties in CSS?

Custom properties (sometimes referred to as CSS variables) are defined by the user and include specific values to be reused throughout the document. The value is defined using the **--** notation and accessed with the `var()` function.

```css
:root {
	--main-bg-color: brown;
}

.one {
	color: white;
	background-color: var(--main-bg-color);
	margin: 10px;
	width: 50px;
	height: 50px;
	display: inline-block;
}
```

### 37. Difference between CSS variables and preprocessor variables (SASS, LESS, Stylus)?

- CSS variables can be used without a preprocessor and are supported by all browsers.
- CSS variables have cascading effects, while preprocessor variables do not.
- CSS variables can be accessed and managed in JavaScript.

### 38. What is `* { box-sizing: border-box }`?

- It adjusts all elements including padding and border within the element's space for total height and width.
- In `box-sizing: border-box`, the element's height is calculated as: height + vertical padding + vertical border width. The width is calculated as width + horizontal padding + horizontal border width.

### 39. What is !important in CSS?

Styles with the important keyword are given the highest priority and override conflicting properties.

```css
p {
 	color: red !important;
}
#thing {
 	color: green;
} 
<p id="thing">Will be RED.</p>
```

### 40. What is specificity in CSS?

Specificity, or priority, is how the browser decides which CSS property to apply to an element when multiple CSS rules target that element. 

Inline styles are prioritized over IDs, which are then prioritized over class values (pseudo-class or attribute selectors), while the universal selector **(*)** has no priority. ID selectors have higher priority than attribute selectors.

### 41. What is progressive rendering?

Progressive rendering is a technique used to improve website performance (specifically, to improve web loading time) by rendering content for the fastest possible display.

Progressive rendering can be implemented using lazy loading for images. We use the Intersection Observer API for lazy loading images. The API simplifies detecting when an element enters the viewport and performing an action when the element does so. When an image enters the viewport, we begin to load the image.

Example:

```html
<img class="lazy"
src="placeholder-image.jpg"
data-src="image-to-lazy-load-1x.jpg"
data-srcset="image-to-lazy-load-2x.jpg 2x, image-to-lazy-load-1x.jpg 1x"
alt="I'm an image!">
```

```js
document.addEventListener("DOMContentLoaded", function() {
	var lazyImages = [].slice.call(document.querySelectorAll("img.lazy"));

	if ("IntersectionObserver" in window) {
		let lazyImageObserver = new IntersectionObserver(function(entries, observer) {
			entries.forEach(function(entry) {
				if (entry.isIntersecting) {
				let lazyImage = entry.target;
				lazyImage.src = lazyImage.dataset.src;
				lazyImage.srcset = lazyImage.dataset.srcset;
				lazyImage.classList.remove("lazy");
				lazyImageObserver.unobserve(lazyImage);
				}
			});
		});

		lazyImages.forEach(function(lazyImage) {
			lazyImageObserver.observe(lazyImage);
		});
	} else {
		// Possibly fall back to event handlers here
	}
});
```

### 42. Lợi thế của dùng translate() thay vì position absolute?

Translate() không làm cho trình duyệt kích hoạt vẽ lại layout, mà chỉ thực hiện soạn thảo. Còn position: absolute làm trình duyệt phải vẽ lại các luồng DOM. Thế nền `translate()` đem về hiệu suất tốt hơn.

### 43. Style nào sẽ được tải và áp dụng trước trong code sau?

```html
<head>
	<link href="style1.css" rel=" stylesheet">
	<link href="style2.css" rel="stylesheet">
</head>
```

Style1.css sẽ được áp dụng trước vì CSS thực hiện theo thứ tự xuất hiện trong HTML.

### 44. How to know if a browser supports a specific feature?

Use `@supports` in CSS to check whether the browser supports a feature.

```css
@supports (display: grid) {
	dive {
		display: grid;
	}
}
```

### 45. How does absolute positioning work?

Absolute is a powerful positioning mechanism that allows users to place any element exactly at a specific position. CSS properties like `right`, `left`, `top`, `bottom` determine the precise position to place the element. When using absolute, consider the following points:
- Elements with absolute applied are removed from the normal flow of the HTML document.
- The HTML layout will not create any space for these elements in the page layout.
- Elements are positioned relative to the nearest parent (ancestor) element. If there is no parent element, they will be placed relative to the initial container.
- The final position of the element is determined based on the provided `top`, `left`, `right`, and `bottom` values.

### 46. What are the overflow properties in CSS?

The overflow property in CSS is used to handle content that exceeds the dimensions of its container.

Syntax:

```css
overflow: visible|hidden|scroll|auto|initial|inherit;
```

Attributes:
- visible: overflowing content will be displayed outside the element's box.
- hidden: overflowing content is hidden.
- scroll: overflowing content is clipped, but can be displayed when scrolling.
- auto: similar to scroll
- initial: sets the default value
- inherit: inherits the property from the parent element
- overflow-x: specifies the left/right overflow of content if it exceeds its container.
- overflow-y: specifies the top/bottom overflow of content if it exceeds its container.

Example:

```html
<!DOCTYPE html>
<html>
	<head>
		<title>CSS Overflow Property</title>
		<style>
		div {
			background-color: #eee;
			width: 200px;
			height: 100px;
			border: 1px dotted black;
			overflow: scroll;
			padding: 10px;
		}
		</style>
	</head>
	<body>
		<h2>CSS Overflow Property</h2>
		<p>Setting the overflow value to scroll, the overflow is clipped and a scrollbar
			is added to scroll inside the box.
		</p>

		<div>You can use the overflow property when you want to have better control of 
			the layout. The overflow property specifies what happens if content overflows 
			an element's box.
		</div>
	</body>
</html>
```

### 47. Can you align the content of the `<p>` tag exactly in the center of the `<div>` tag?

We can use the `text-align: center` property inside the parent div to align the content exactly at the horizontal center. But it does not center it vertically. To adjust it vertically, we need to set the parent element's position to `relative` and the child element's position to `absolute`. The child elements should have `top`, `bottom`, `left`, `right` values of 0 so that they are centered vertically. Then we set the margin to auto. This assumes that both the child and parent elements have height and width values.

Assume we have a div element with a height and width of 20% of the screen size. The text has a height of 1.2em and a width of 20%. If we want to center the text in the div, we do as follows:

```css
div {
    position : relative;  // Make position relative
    height : 20%;
    width : 20%;
    text-align : center; //Align to center horizontally
}
p {
    position : absolute; // Make position absolute
    top:0;                // Give values of top, bottom, left, right to 0
    bottom:0;
    left:0;
    right:0;
    margin : auto;        // Set margin as auto
    height : 1.2em;
    width : 20%;
}
```

### 48. How is Margin different from Padding?

The margin property is used to create space around an element. We can create space defined outside the border. We have the following properties for margin:

* margin-top
* margin-right
* margin-bottom
* margin-left

The possible values that the property can have:

* auto – The browser automatically calculates the margin when we use it.
* length – The value can be `px`, `pt`, `cm`, `em`,... values can be negative or positive.
* % – We can also provide a percentage value for the margin.
* inherit – uses the value from the parent element.

The padding property is used to create space around the content of an element and inside the border. Padding has the following sub-properties:

* padding-top
* padding-right
* padding-bottom
* padding-left

Note: padding cannot have negative values.

![](./assets/CSS_Margin_vs._Padding.png)

### 49. How to automatically number heading values of a section and category?

We can use the concept of a CSS counter. This allows us to adjust the appearance of content based on its position in the document. To use it, we first need to initialize the value with the `counter-reset` property, which defaults to 0. This property can also be used to change the value to any number we need. After initialization, the counter value can increase or decrease using the `counter-increment` property. The name of the counter must not be CSS keywords such as `none`, `initial`, `inherit`, etc. If CSS keywords are used, the declaration will be ignored.

Example:

```css
body {
  	counter-reset: header;   /* define counter named 'header' whose initial value is 0 by default */
```

h2::before {
	counter-increment: header;   /* The value of header counter by 1.*/
	content: "Header " counter(header) ": ";  /* To display word Header and the value of the counter with colon before it.*/
}
```

### 50. The difference between nth-child() and nth-of-type()?

Both are pseudo-classes.

`nth-child()` is used to match elements based on a number representing the position of an element among its siblings.

For example, in the code below, if we provide `nth-child(4)`, the 4th child element will be selected regardless of its type. 

```css
.example:nth-child(4) {   
    background: black; 
}
```

```html
<div class="example">
	<p>This is a paragraph.</p>
	<p>This is a paragraph.</p>
	<p>This is a paragraph.</p>
	<div>This is a div.</div> <!-- 4th Element to select and apply style-->
	<div>This is a div.</div> 
	<p>This is a paragraph.</p>
	<p>This is a paragraph.</p>
	<div>This is a div.</div>
</div>
```

`nth-of-type()` is similar but only matches sibling elements of the same type. The number in `nth-of-type()` can be a function or a keyword like odd or even.

For example: if we use `p:nth-of-type(even)` then the `<p>` tags with an even position will be applied.

```css
.example p:nth-of-type(even) { 
    background: black; 
}
```

```html
<div class="example">
	<p>This is a paragraph.</p> 
	<p>This is a paragraph.</p> <!-- Select this and apply style-->
	<p>This is a paragraph.</p> 
	<div>This is a div.</div>
	<div>This is a div.</div> 
	<p>This is a paragraph.</p> <!-- Select this and apply style-->
	<p>This is a paragraph.</p> 
	<div>This is a div.</div>
	<p>This is a paragraph.</p> <!-- Select this and apply style-->
	<div>This is a div.</div>
</div>
```

### 51. CSS Sprite là gì?

CSS Sprite dùng cho kết hợp nhiều hình ảnh thành một hình ảnh lớn. Nó thường dùng cho biểu diễn icons. Các ưu điểm của nó là:

- Giảm số lượng yêu cầu HTTP để lấy nhiều ảnh vì nó cho phép chỉ gửi một yêu cầu.
- Nó giúp tải trước các nội dung giúp hiển thị các icon hoặc hình ảnh khi di chuột và các pseudo-state khác.
- Khi có nhiều hình ảnh, trình duyệt sẽ thực hiện các lệnh gọi riêng biệt để lấy hình ảnh cho từng hình ảnh đó.

Sử dụng sprites, các hình ảnh được kết hợp thành một và chúng ta chỉ cần gọi hình ảnh đó bằng một lệnh gọi.

Hãy xem xét một ví dụ trong đó ứng dụng của chúng ta yêu cầu 3 hình ảnh như hình dưới đây (Không có Section Sprites). Nếu chúng ta đang cố gắng tải các hình ảnh một cách độc lập, chúng ta cần 3 yêu cầu HTTP khác nhau để lấy dữ liệu. Nhưng nếu chúng ta có CSS Sprites trong đó cả 3 hình ảnh được kết hợp thành 1 được phân tách bằng một số khoảng trắng, thì chúng ta chỉ yêu cầu 1 HTTP Request.

![](./assets/CSS_Sprites.png)

```html
<!DOCTYPE html>
<html>
	<head>
		<style>
			#home-icon {
				left: 0px;
				width: 46px;
				background: url('spriteFile.gif') 0 0;
			}

			#prev-icon {
				left: 63px;
				width: 43px;
				background: url('spriteFile.gif') -47px 0;
			}

			#next-icon {
				left: 129px;
				width: 43px;
				background: url('spriteFile.gif') -91px 0;
			}
		</style>
	</head>
	<body>

		<img id="home-icon" src="spriteFile.gif" width="1" height="1">    <!-- To display home icon here -->
		<img id="next-icon" src="spriteFile.gif" width="1" height="1">    <!-- To display next icon icon here -->
		<img id="prev-icon" src="spriteFile.gif" width="1" height="1">    <!-- To display previous icon icon here -->

	</body>
</html>
```

Trong đoạn code trên, chúng ta đang cố gắng truy cập từng phần tử - `home`, `previous` và `next` - từ file sprite bằng cách sử dụng thuộc tính left, width. Hình ảnh được hiển thị trong phần img nhờ thuộc tính `background`. Lưu ý rằng nguồn của hình ảnh (thuộc tính `src` của thẻ img) chỉ là một file là `spriteFile.gif` và tùy thuộc vào các quy tắc được chỉ định trong id selector, hình ảnh được tải tương ứng.

### 52. Tweening trong CSS?

Tweening is the process of filling in the gaps between key sequences, that is, between the keyframes that have been created. Keyframes are frames representing the starting point and the ending point of an animation action. Tweening involves creating keyframes between two images to give the impression that the first image has smoothly moved to the second image. For this purpose, we use properties such as transforms - matrix, translate, scale, rotate, etc.

In the code snippet below, we create intermediate frames for `<p>` elements to move from the start to the left side of the browser.

```css
p {
	animation-duration: 2s;
	animation-name: slidethrough;
}

@keyframes slidethrough {
	from {
		margin-left: 100%;
		width: 300%; 
	}

	to {
		margin-left: 0%;
		width: 100%;
	}
}
```

Here, the paragraph element specifies that the animation process will take 2 seconds from start to finish. This is done using the `animation-duration` property. The animation name of `@keyframes` is defined using the `animation-name` property. The intermediate keyframe is defined using the `@keyframes` rule.

In the example, we only have 2 keyframes. The first keyframe starts at `0%` and goes to a left margin of `100%`, which is the far right edge of the container element. The second keyframe starts at `100%` where the left margin is set to `0%` and the width is set to `100%`, resulting in the animation ending towards the left side of the container.

### 53. What is the DOM and how does it relate to CSS?

DOM (Document Object Model) is a programming interface for HTML and XML. It defines the structure of the document and how the document is displayed and managed. This document allows JavaScript to access and manage the elements and styles of the web. The model is built in an object tree structure and defines:
- HTML elements as objects
- Attributes of all HTML elements
- Methods to access all HTML elements
- Events for all HTML elements

![](./assets/DOM.png)

#### DOM Document

It owns all objects on the web. If you want to access any element, you must start with document. It also contains important properties and methods for accessing and editing the web page.

#### Searching for HTML Elements

| Method | Description |
|-|-|
| getElementById() | Used to get single elements by id |
| getElementsByClassName() | Used to get an array of elements by class name |
| getElementsByTagName() | Used to get single elements by tag name |
| querySelector()| Returns the first element that matches a specific Selector. It can get by id, class, tag, or any valid CSS selector |
| querySelectorAll() | Similar to querySelector() except it returns all elements that match the CSS Selector |

#### Modifying HTML Elements

The innerHTML property can be used to change the content of an HTML element. In this example, we get the element with the id of header and set its content to "Hello World"

```js
// Example: Using text
document.getElementById("#header").innerHTML = "Hello World!";

// Example: Using text with tag
document.getElementsByTagName("div").innerHTML = "<h1>Hello World!</h1>"
```

##### Thay đổi giá trị thuộc tính

Ta cũng có thể thay đổi giá trị thuộc tính như sau:

```js
document.getElementsByTag("img").src = "image.jpg";
```

##### Thay đổi style

Để đổi style cho một phần tử HTML ta cần thay đổi thuộc tính style của phần tử. Ta có thể viết như sau:

```js
document.getElementsByTag("h1").style.borderBottom = "solid 3px #000";
```

##### Thêm và xoá phần tử

**Thêm phần tử**: tạo một phần tử div sử dụng phương thức `createElement()`  để lấy tên tag như tham số và lưu nó vào biến. Sau đó ta thêm nội dung và chèn nó vào DOM

```js
var div = document.createElement("div");

var newContent = document.createTextNode("Hello World!"); 
div.appendChild(newContent);
document.body.insertBefore(div, currentDiv);
```

Ở đây ta dùng phương thức `createTextNode()` để lấy một chuỗi làm tham số sau đó chèn phần tử div mới trước một div đã tồn tại trong document.

**Xoá phần tử**: dùng phương thức `removeChild()`

```js
var elem = document.querySelector('#header');
elem.parentNode.removeChild(elem);
```

**Thay thế phần tử**

```js
var div = document.querySelector('#div');
var newDiv = document.createElement('div');

newDiv.innerHTML = "Hello World2";
div.parentNode.replaceChild(newDiv, div);
```

Here we use the `replaceChild()` method, which takes the first parameter as the new element and the second parameter as the element to be replaced.

#### Writing directly into the HTML output string

We can write HTML and JS expressions directly into the HTML output stream using the `write()` method. The `write()` method can accept multiple parameters that will appear in the document in their order.

```js
// HTML Content
document.write("<h1>Hello World!</h1><p>This is a paragraph!</p>");

// date object
document.write(Date());
```

#### Event handling

The HTML DOM allows JavaScript to respond to HTML events, such as page load, input field entry, mouse click, etc.

**Assigning events**

```js
document.getElementById("btn").onclick = changeText();
```

**Listening to events**

```js
document.getElementById("btn").addEventListener('click', runEvent);
```

#### Relationship between nodes

Nodes in the DOM have a hierarchical relationship with other nodes. This means that nodes are structured like a tree. We use the terms parent node, sibling node, and child node to describe their relationships.

The highest node is called the root and has no parent. The root in HTML is usually the `<tag>` element because it has no element above it.

To navigate between nodes, we can use the properties:

- parentNode
- childNodes
- firstChild
- lastChild
- nextSibling

For example:

```js
var parent = document.getElementById("heading").parentNode
```

### 54. Details on how CSS works?

The CSS language is designed to be used together with a "markup" language like HTML. CSS defines how HTML elements are formatted – controlling their layout, colors, fonts, etc. When the browser displays a document, it must combine the content of the document with its style information. It processes the document in several stages, which we have listed below.

1. The browser loads the HTML (for example, retrieving it from the network).
2. It converts the HTML into the DOM.
3. Then, the browser fetches most of the resources linked to the HTML document, such as embedded images and videos and linked CSS.
4. The browser parses the loaded CSS and organizes the different rules according to their selectors into different "groups," e.g., element, class, ID, etc. Based on the selectors it finds, it determines which rules should be applied to which nodes in the DOM and attaches styles to them as needed (this intermediate step is called the render tree).
5. The render tree is laid out in the structure in which it will appear after the rules have been applied to it.
6. The visual display of the page is rendered on the screen.

The following diagram also provides a simple view of the process:

![](./assets/css-dom.png)

#### DOM and CSSOM

The DOM has a tree-like structure. Each element, attribute, and text node in the markup language becomes a DOM node in the tree structure. Nodes are defined by their relationships with other DOM nodes. Some elements are parent nodes to child nodes, and child nodes have siblings. The browser goes through a process that includes conversion, tokenization, lexing, and parsing, which ultimately creates the DOM and CSSOM.

- **Conversion**: Reading the raw bytes of HTML and CSS from disk or network.
- **Tokenization**: Breaking the input into multiple segments (e.g., start tags, end tags, attribute names, attribute values), removing irrelevant characters like whitespace and line breaks.
- **Lexing**: Similar to tokenization, but it also determines the type of each token (a number, a string, or an equality operator).
- **Parsing**: Taking the token stream from the lexer, interpreting the tokens using a specific grammar, and transforming it into an abstract syntax tree.

Example:

```html
<p>
  Let's use:
  <span>Cascading</span>
  <span>Style</span>
  <span>Sheets</span>
</p>
```

In the DOM, the node corresponding to the `<p>` element is the parent. Its children are the text node and 3 nodes corresponding to the `<span>` elements. Its hierarchy is as follows:

```
P
├─ "Let's use:"
├─ SPAN
|  └─ "Cascading"
├─ SPAN
|  └─ "Style"
└─ SPAN
   └─ "Sheets"
```

Applying CSS to the DOM:

```css
span {
  border: 1px solid black;
  background-color: lime;
}
```

Once both tree structures are created, the rendering tool then attaches the data structures to what is called the render tree as part of the layout process. The render tree is a visual representation of the document that allows the content of the page to be drawn in the correct order.

The render tree is constructed in the following order:

- Start from the root of the DOM tree and traverse each display node.
- Skip nodes that are not displayed.
- For each display node, find the matching CSSOM rules and apply them.
- Emit the display nodes with their content and computed styles.
- Finally, output a render tree containing both the content and style information of all content displayed on the screen.