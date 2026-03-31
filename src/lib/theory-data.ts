import { Challenge } from '../types';

export const CONTENT_THEORY: Challenge[] = [
  {
    "id": "css-1",
    "title": "Mô hình hộp trong CSS là gì? Thuộc tính CSS nào là một phần của nó?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Các phần tử trong HTML có thể được coi là những chiếc hộp. Trong CSS, thuật ngữ \"mô hình hộp\" được dùng để nói về việc thiết kế, xây dựng bố cục.\n\nVề cơ bản mô hình hộp CSS là một chiếc hộp bao xung quanh phần tử HTML, gồm margin, border, padding và nội dung bên trong. Hình ảnh dưới đây cho thấy vị trí và mối liên hệ giữa các thành phần này.\n\n![](/assets/Box_Model_in_CSS.jpg)\n\n* **Content** - nội dung trong hộp, nơi hiển thị văn bản và hình ảnh.\n* **Padding** - phần khoảng trắng xung quanh nội dung.\n* **Border** - đường viền xung quanh nội dung và padding.\n* **Margin** - phần lề bên ngoài đường viền.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-2",
    "title": "Ưu điểm của CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "+ Tiết kiệm thời gian, công sức trong việc code web/xây dựng giao diện; kiểm soát dễ dàng các lỗi không đáng có trên web\n+ CSS cung cấp nhiều thuộc tính cụ thể hơn HTML giúp tạo ra nhiều style khác nhau và có thể áp dụng được cho nhiều loại web.\n+ CSS giúp tốc độ tải trang web nhanh chóng hơn, dễ dàng bảo trì, tương thích với các thiết bị di động.\n+ CSS thiết lập nhiều kiểu chữ khác nhau giúp website của bạn trở nên khác biệt hơn; tự động sắp xếp chữ khi chèn hình ảnh (thuộc tính shape-outsite); đặt nội dung theo các chiều khác nhau/ thay đổi chế độ viết theo mong muốn của mình (thuộc tính write-mode); có thể tạo chữ lớn ở đầu dòng (thuộc tính first-letter)…",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-3",
    "title": "Hạn chế của CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "#### CSS hoạt động khác biệt cho từng trình duyệt\n\nVới những thay đổi ban đầu của CSS trên một website rất dễ dàng. Tuy nhiên, khi thay đổi đã được thực hiện đòi hỏi chúng ta phải xác nhận được tính tương thích khi CSS hiển thị hiệu ứng thay đổi tương tự cho từng trình duyệt. Điều này xuất hiện do CSS sẽ hoạt động khác biệt cho từng trình duyệt cụ thể.\n\n#### Khá khó khăn cho người mới\nNgôn ngữ lập trình phát triển đa dạng và vô cùng phúc tạp, đặc biệt là khó khăn với những người mới bắt đầu. Bởi thế, với nhiều cấp độ của CSS thì việc tìm hiểu, có thể nắm bắt để sử dụng càng trở nên khó khăn hơn.\n\n#### Định dạng của web có khả năng gặp rủi ro\nCSS là hệ thống dựa trên văn bản mở nên việc truy cập khá dễ dàng. Điều này khiến định dạng toàn bộ của web hoàn toàn có thể chịu tổn thương, gặp gián đoạn khi có hành động, hoặc tai nạn nào xảy ra với tệp. Lúc này nó sẽ yêu cầu truy cập đọc hoặc ghi vào web dự định để có thể ghi đè lên được các thay đổi.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-4",
    "title": "Làm thế nào để đưa CSS vào trang web?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Có nhiều cách để thêm CSS vào trang web.\n\n#### Dẫn link từ file bên ngoài\n\n```html\n<link rel=\"stylesheet\" type=\"text/css\" href=\"mystyles.css\" />\n```\n\n#### Nhúng với thẻ `<style>`\n\n```html\n<style type=\"text/css\">\n\n/*Add style rules here*/\n\n</style>\n```\n\n#### Thêm trực tiếp vào phần tử HTML nhờ thuộc tính `style`\n\n```html\n<h2 style=\"color:red;background:black\">Inline Style</h2>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-5",
    "title": "Các loại selector khác nhau trong CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "CSS Selector giống như là đường đẫn, chỉ định để cho CSS biết bạn đang muốn điều chỉnh, tạo kiểu cho phần tử HTML nào vậy.\n\n**Universal Selector:** hoạt động như một ký tự đại diện cho tất cả phần tử trong trang. Trong ví dụ này, các style được cung cấp sẽ được áp dụng cho tất cả các phần tử trên trang.\n\n```css\n* {\n    color: \"green\";\n    font-size: 20px;\n    line-height: 25px;\n}\n```\n\n**Element Type Selector:** selector loại này ứng với một hoặc nhiều phần tử HTML cùng tên. Trong ví dụ này, các style được cung cấp sẽ được áp dụng cho tất cả các phần tử ul trên trang.\n\n```css\nul {\n    line-style: none;\n    border: solid 1px #ccc;\n}\n```\n\n**ID Selector:** selector này ứng với bất kỳ phần tử HTML nào có thuộc tính ID có cùng giá trị với giá trị của selector. Trong ví dụ này, các style được cung cấp sẽ được áp dụng cho tất cả các phần tử có ID trùng trên trang.\n\n```css\n#container {\n    width: 960px;\n    margin: 0 auto;\n}\n```\n\n```html\n<div id=\"container\"></div>\n```\n\n**Class Selector:** tương tự như ID Selector nhưng thay vì ứng với ID thì nó ứng với thuộc tính class. Trong ví dụ này, các style được cung cấp sẽ áp dụng cho tất cả phần tử có cùng tên lớp.\n\n```css\n.box {\n    padding: 10px;\n    margin: 10px;\n    width: 240px;\n}\n```\n\n```html\n<div class=\"box\"></div>\n```\n\n**Descendant Combinator:** giúp bạn kết hợp hai hoặc nhiều selector để có thể chỉ định phần tử cụ thể.\n\n```css\n#container .box {\n\tfloat: left;\n\tpadding-bottom: 15px;\n} \n```\n\n```html\n<div id=\"container\">\n\t<div class=\"box\"></div>\n\t\n\t<div class=\"box-2\"></div>\n</div>\n\n<div class=\"box\"></div>\n```\n\nKhối khai báo này sẽ áp dụng cho tất cả các phần tử có lớp `box` nằm bên trong phần tử có ID là `container`. Cần lưu ý rằng phần tử `.box` không nhất thiết phải là phần tử con, nó có thể có một phần tử khác bao bọc `.box` và các style vẫn sẽ áp dụng.\n\n**Child Combinator:** selector sử dụng bộ child combinator tương tự như descendant combinator, ngoại trừ việc nó chỉ nhắm đến các phần tử con.\n\n```css\n#container> .box {\n\tfloat: left;\n\tpadding-bottom: 15px;\n}\n```\n\n```html\n<div id=\"container\">\n\t<div class=\"box\"></div>\n\t\n\t<div>\n\t\t<div class=\"box\"></div>\n\t</div>\n</div>\n```\n\nSelector sẽ ứng với tất cả phần tử có lớp `box` và là phần tử con của phần tử có id là `container`. Điều đó có nghĩa là các phần tử lớp `box` không phải là phần tử con của `container` sẽ không được áp dụng.\n\n**General Sibling Combinator:** selector này so với các phần tử có quan hệ anh chị em với phần tử tương ứng.\n\n```css\nh2 ~ p {\n\tmargin-bottom: 20px;\n}\n```\n\n```html\n<h2>Title</h2>\n<p>Paragraph example.</p>\n<p>Paragraph example.</p>\n<p>Paragraph example.</p>\n<div class=\"box\">\n\t<p>Paragraph example.</p>\n</div>\n```\n\nTrong ví dụ này, tất cả các phần tử văn bản (`<p>`) sẽ được áp dụng style với các quy tắc đã chỉ định, nhưng chỉ khi chúng là anh chị em của các phần tử `<h2>`. Có thể có các phần tử khác ở giữa `<h2>` và `<p>` và các style sẽ vẫn áp dụng.\n\n**Adjacent Sibling Combinator:**: selector sử dụng ký tự `+` và gần giống với General Sibling Combinator. Sự khác biệt là phần tử được nhắm phải là anh chị ruột thịt chứ không phải enh chị em chung chung.\n\n```css\np + p {\n\ttext-indent: 1.Sem;\n\tmargin-bottom: 0;\n}\n```\n```html\n<h2>Title</h2>\n<p>Paragraph example.</p>\n<p>Paragraph example.</p>\n<p>Paragraph example.</p>\n\n<div class=”box”>\n\t<p>Paragraph example.</p>\n\t<p>Paragraph example.</p>\n</div>\n```\n\nVí dụ trên sẽ chỉ áp dụng các style được chỉ định cho các phần tử văn bản ngay sau các phần tử văn bản khác. Điều này có nghĩa là phần tử văn bản đầu tiên trên một trang sẽ không nhận được các style này. Ngoài ra, nếu một phần tử khác xuất hiện giữa hai đoạn văn, thì đoạn thứ hai của cả hai sẽ không được áp dụng style.\n\n**Attribute Selector:** nhắm đến các phần tử dựa trên sự xuất hiện và giá trị của thuộc tính HTML. Được khai báo bằng dấu ngoặc vuông.\n\n```css\ninput [type=”text”] {\n\tbackground-color: #444;\n\twidth: 200px;\n}\n```\n```html\n<input type=\"text\">\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-6",
    "title": "CSS Preprocessor là gì? SASS vs LESS vs Stylus?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "CSS Preprocessor là các phiên bản mở rộng của ngôn ngữ CSS (ngôn ngữ tiền xử lý CSS) được viết xử lý trước sau đó sẽ biên dịch ra các đoạn mã CSS thông thường. Nhiệm vụ của các CSS Preprocessor là giúp bạn logic hóa và cấu trúc các đoạn mã CSS, từ đó đưa CSS trở nên gần hơn với 1 ngôn ngữ lập trình. Bạn có thể viết CSS theo thứ tự rõ ràng, quản lý các biến đã được định nghĩa sẵn, có thể tự động nén tập tin CSS lại để bạn tiết kiệm dung lượng. Hiện tại có thể có rất nhiều CSS Preprocessor nhưng có phỗ biến nhất trong số đó là SASS, LESS và Stylus.\n\n#### SASS\n\nLà viết tắt của Syntactically Awesome Style Sheets. SASS có thể được viết theo hai cú pháp là SASS và SCSS.\n\n- SASS dựa trên thụt lề còn SCSS (Sassy CSS) thì không.\n- SASS sử dụng phần mở rộng .sass trong khi SCSS sử dụng phần mở rộng .scss.\n- SASS không sử dụng dấu ngoặc nhọn hoặc dấu chấm phẩy. SCSS sử dụng nó, giống như CSS.\n\nCú pháp SASS\n\n```css\n$font-color: #fff \n$bg-color: #00f\n\n#box\n\tcolor: $font-color\n\tbackground: $bg-color\n```\n\nCú pháp SCSS\n\n```css\n$font-color: #fff;\n$bg-color: #00f;\n\n#box{\n\tcolor: $font-color;\n\tbackground: $bg-color;\n}\n```\n\n#### LESS\n\nLà viết tắt của Leaner Stylesheets. LESS có thể được thêm dễ dàng vào bất kỳ dự án javascript nào bằng cách sử dụng NPM hoặc file less.js. Nó sử dụng phần mở rộng `.less`.\n\nCú pháp LESS giống như SCSS với một số ngoại lệ. LESS sử dụng @ để xác định các biến.\n\n```css\n@font-color: #fff;\n@bg-color: #00f\n\n#box{\n\tcolor: @font-color;\n\tbackground: @bg-color;\n}\n```\n\n#### Stylus\n\nStylus cung cấp rất nhiều tính linh hoạt trong việc viết cú pháp, hỗ trợ CSS thuần cũng như cho phép bỏ qua dấu ngoặc, dấu hai chấm và dấu chấm phẩy. Nó không sử dụng @ hoặc $ để xác định các biến.\n\n```css\n/* STYLUS SYNTAX WRITTEN LIKE NATIVE CSS */\nfont-color= #fff;\nbg-color = #00f;\n\n#box {\n\tcolor: font-color;\n\tbackground: bg-color;\n}\n\n/* OR */\n\n/* STYLUS SYNTAX WITHOUT CURLY BRACES */\nfont-color= #fff;\nbg-color = #00f;\n\n#box\n\tcolor: font-color;\n\tbackground: bg-color;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-7",
    "title": "VH/VM trong CSS là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Đây là một đơn vị CSS được sử dụng để đo chiều cao và chiều rộng theo tỷ lệ phần trăm đối với viewport. Nó được sử dụng chủ yếu trong các kỹ thuật thiết kế reponsive. Số đo VH bằng 1/100 chiều cao của viewport. Nếu chiều cao của trình duyệt là 1000px, thì 1vh bằng 10px. Tương tự, nếu chiều rộng là 1000px, thì 1 vw bằng 10px.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-8",
    "title": "Sự khác biệt giữa reset và normalize CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "**Reset CSS:** nhằm mục đích xoá tất cả thiết lập style mặc định từ trình duyệt. Ví dụ như margin, padding, font-size của tất cả phần tử đó được reset lại giống nhau.\n\n**Normalize CSS:** nhằm mục đích làm cho các style mặc định nhất quán trên trình duyệt. Nó cũng sửa các lỗi phổ biến trên trình duyệt.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-9",
    "title": "Sự khác biệt giữa inline, block và inline-block?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "**Block**: Các phần tử block luôn bắt đầu trên một dòng mới. Chúng cũng sẽ chiếm không gian trên toàn bộ hàng hay chiều rộng. Danh sách các phần tử block là `<div>`, `<p>`.\n\n**Inline**: Các phần tử inline không bắt đầu trên dòng mới, mà nó xuất hiện cùng dòng với các thẻ bên cạnh chúng. Ví dụ các phần tử inline là `<span>`, `<strong>` và `<img>`.\n\n**Inline Block**: Các phần tử inline-block tương tự inline, ngoại trừ chúng có thể có phần padding và margin và đặt các giá trị height và width.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-10",
    "title": "Việc kiểm tra trang web trên các trình duyệt khác nhau có quan trọng không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Điều quan trọng nhất là kiểm tra một trang web trong các trình duyệt khác nhau khi bạn thiết kế lần đầu tiên hoặc khi thực hiện các thay đổi lớn. Tuy nhiên, điều quan trọng là phải lặp lại các kiểm tra này theo định kỳ, vì các trình duyệt thường xuyên có các bản cập nhật và thay đổi.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-11",
    "title": "Phần tử Pseudo và các lớp Pseudo là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "**Phần tử pseudo** cho phép ta tạo các mục thường không tồn tại trong DOM.\n\n- ::before\n- ::after\n- ::first-letter\n- ::first-line\n- ::selection\n\nTrong ví dụ bên dưới, màu sẽ xuất hiện ở dòng đầu tiên trong đoạn văn\n\n```css\np::first-line {\n\tcolor: #ffOOOO;\n\tfont-variant: small-caps;\n}\n```\n\n**Lớp pseudo**  chọn các phần tử thông thường nhưng trong các điều kiện nhất định như khi người dùng di chuột qua liên kết.\n\n- :link\n- :visited\n- :hover\n- :active\n- :focus\n\nTrong ví dụ này, màu xuất hiện khi bạn di chuyển chuột qua thẻ liên kết.\n\n```css\n/* mouse over link */\na:hover {\n\tcolor: #FFOOFF;\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-12",
    "title": "Làm thế nào để chỉ định các đơn vị trong CSS? Những cách khác nhau để làm điều đó là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Có nhiều cách khác nhau để chỉ định các đơn vị trong CSS như `px`, `em`, `pt`, phần trăm (`%`). \n\n- Pixel (px) cung cấp khả năng kiểm soát chi tiết và duy trì căn chỉnh vì 1 hoặc nhiều px được đảm bảo sự sắc nét. px không phân tầng.\n\n- em duy trì kích thước tương đối. Bạn có thể có phông chữ reponse. Em, sẽ xếp tầng 1em bằng kích thước phông chữ hiện tại của phần tử hoặc mặc định của trình duyệt. Nếu bạn để font-size thành 16px thì 1em = 16px. Thực tế phổ biến là đặt kích thước phông chữ nội dung mặc định thành 62,5% (bằng 10px).\n\n- pt (điểm) thường được sử dụng trong in ấn. 1pt = 1/72 inch và nó là một đơn vị có kích thước cố định.\n\n- % (phần trăm) đặt kích thước phông chữ so với kích thước phông của nội dung. Do đó, bạn phải đặt kích thước phông chữ của phần nội dung thành kích thước hợp lý.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-13",
    "title": "Liệu margin-top hoặc margin-bottom có ảnh hưởng đến các phần tử inline không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Không, nó không ảnh hưởng đến các phần tử inline. Các phần tử inline ở cùng dòng với nội dung của trang.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-14",
    "title": "Thuộc tính nào được sử dụng để thay đổi dạng phông chữ?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Chúng ta có thể sử dụng thuộc tính `font-family` để thực hiện được điều này. Thuộc tính font-family được sử dụng để chỉ định phông chữ nào cần được áp dụng trên phần tử DOM. Nó có thể chứa một số tên phông chữ như một phần của cơ chế “dự phòng” trong trường hợp trình duyệt không hỗ trợ phông chữ. Ví dụ, chúng ta có thể sử dụng:\n\n```css\np {\n    font-family: \"Times New Roman\", Times, serif;\n}\n```\n\nTrong đoạn code trên, ta đang áp dụng thuộc tính font-family cho phần tử đoạn văn.\n\n- Nó yêu cầu trình duyệt tìm kiếm phông chữ \"Times New Roman\" và áp dụng nó.\n- Nếu phông chữ \"Times New Roman\" không được cài đặt hoặc hỗ trợ, thì nó sẽ yêu cầu trình duyệt sử dụng phông chữ Times.\n- Nếu cả \"Times New Roman\" và \"Times\" đều không được hỗ trợ, thì nó sẽ yêu cầu trình duyệt sử dụng bất kỳ phông chữ chung nào được hỗ trợ thuộc serif.\n\nNếu bạn không muốn `font-face` của phần tử văn bản là phông chữ Times New Roman/ Times/serif và bạn muốn sử dụng phông chữ Arial/Helvetica/sans-serif, thì ta có thể cập nhật thuộc tính CSS của phần tử văn bản như:\n\n```css\np {\n    font-family: Arial, Helvetica, sans-serif;\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-15",
    "title": "Sự khác biệt giữa adaptive design và responsive design?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "| Adaptive Design | Responsive Design |\n|-----------------|-------------------|\n| Tập trung vào thiết kế trang web dựa trên nhiều kích thước bố cục cố định | Tập trung vào việc hiển trị nội dung trên cơ sở không gian trình duyệt có sẵn |\n| Khi một trang web được phát triển bằng cách sử dụng thiết kế adaptive được mở trên trình duyệt máy tính để bàn, trước tiên không gian có sẵn sẽ được phát hiện và sau đó bố cục có kích thước phù hợp nhất sẽ được chọn và sử dụng để hiển thị nội dung. Thay đổi kích thước của cửa sổ trình duyệt không ảnh hưởng đến thiết kế | Khi một trang web được phát triển bằng cách sử dụng thiết kế responsive được mở trên trình duyệt trên máy tính để bàn và khi ta thay đổi kích thước cửa sổ trình duyệt, nội dung của trang web được sắp xếp động và tối ưu để phù hợp với cửa sổ |\n| Thông thường, các thiết kế adaptive sử dụng sáu chiều rộng màn hình tiêu chuẩn - 320px, 480px, 760px, 960px, 1200px, 1600 . Các kích thước này được phát hiện và các bố cục thích hợp được tải | Thiết kế này sử dụng các truy vấn CSS để thay đổi kiểu tùy thuộc vào thuộc tính thiết bị mục tiêu để thích ứng với các màn hình khác nhau |\n| Đầu tiên phải mất rất nhiều thời gian và nỗ lực để xem xét các lựa chọn và thực tế của người dùng cuối, sau đó thiết kế các giải pháp thích ứng tốt nhất có thể cho họ | Nói chung, thiết kế responsive cần ít công việc hơn để xây dựng và thiết kế các trang web linh hoạt có thể chứa nội dung từ màn hình tùy thuộc vào kích thước màn hình |\n| Cung cấp nhiều quyền kiểm soát thiết kế để phát triển các trang web cho các màn hình cụ thể | Không có nhiều quyền kiểm soát thiết kế được cung cấp ở đây |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-16",
    "title": "Làm thế nào để các CSS Selector ứng với các phần tử của trình duyệt?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Thứ tự của các selector phù hợp đi từ phải sang trái của biểu thức selector. Các phần tử trong DOM được trình duyệt lọc dựa trên các khóa selector và sau đó được chuyển đến các phần tử mẹ để xác định các kết quả phù hợp. Tốc độ xác định các phần tử phụ thuộc vào độ dài của chuỗi các selector. Hãy xem xét một ví dụ:\n\n```css\np span{ \n    color: black;\n}\n```\n\n![](/assets/CSS_selectors_matched_against_the_elements_by_the_browser.png)\n\nỞ đây, trước tiên trình duyệt tìm tất cả các phần tử `span` trong DOM và sau đó nó chuyển đến từng phần tử cha của nó để kiểm tra xem chúng có phải là phần tử của đoạn `p` hay không.\n\nSau khi trình duyệt tìm thấy tất cả các thẻ `span` phù hợp có các phần tử `p` là cha và áp dụng màu đen cho nội dung, quá trình so sánh sẽ bị dừng lại.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-17",
    "title": "Border-box khác với content-box như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "`content-box` là thuộc tính xác định giá trị mặc định cho kích thước hộp. Thuộc tính width và height chỉ bao gồm nội dung bằng cách loại trừ border và padding. Hãy xem xét một ví dụ như sau:\n\n```css\ndiv{\n    width:300px;\n    height:200px;\n    padding:15px;\n    border: 5px solid grey;\n    margin:30px;\n    -moz-box-sizing:content-box;\n    -webkit-box-sizing:content-box;\n    box-sizing:content-box;\n}\n```\n\nỞ đây, kích thước hộp cho phần tử div được cung cấp dưới dạng `content-box`. Điều đó có nghĩa là height và width được xem xét cho nội dung div sẽ loại trừ padding và border. Chúng ta sẽ nhận được đầy đủ các thông số chiều cao và chiều rộng được chỉ định cho nội dung như trong hình bên dưới.\n\n![](/assets/content_box.png)\n\n`border-box` là thuộc tính bao gồm nội dung và padding, border trong thuộc tính height và width. Hãy xem ví dụ sau:\n\n```css\ndiv{\n    width:300px;\n    height:200px;\n    padding:15px;\n    border: 5px solid grey;\n    margin:30px;\n    -moz-box-sizing:border-box;\n    -webkit-box-sizing:border-box;\n    box-sizing:border-box;\n}\n```\n\nỞ đây, kích thước hộp cho phần tử div được cung cấp dưới dạng `border-box`. Điều đó có nghĩa là height và width được xem xét cho nội dung div cũng sẽ bao gồm phần border và padding. Điều này có nghĩa là chiều cao thực của nội dung div sẽ là:\n\n![](/assets/border_box.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-18",
    "title": "Opacity được quy định như thế nào trong CSS3?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Opacity ám chỉ mức độ nội dung trong suốt hoặc không trong suốt. Chúng ta có thể sử dụng thuộc tính có tên opacity nhận các giá trị từ 0 đến 1. 0 chỉ định rằng phần tử là hoàn toàn trong suốt, trong khi 1 có nghĩa là phần tử hoàn toàn không trong suốt. Chúng ta có thể sử dụng thuộc tính opacity như sau:\n\n```css\ndiv { \n    opacity: 0.6;\n}\n```\n\nTrong ví dụ trên, độ mờ 60% được áp dụng cho phần div. Thuộc tính opacity không được trình duyệt internet explorer hỗ trợ. Để làm cho nó hoạt động ở đó, chúng ta cần sử dụng thuộc tính filter là polyfill như ví dụ bên dưới.\n\n```css\ndiv { \n    opacity: 0.6;\n    filter: alpha(opacity=60);\n}\n```\n\n![](/assets/opacity_in_css3.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-19",
    "title": "Tại sao chúng ta nên sử dụng thuộc tính float trong CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Thuộc tính float được sử dụng để định vị các phần tử HTML theo chiều ngang về phía bên trái hoặc bên phải của container. Ví dụ,\n\n```css\nfloat-demo {\n\tfloat: right;\n}\n```\n\nỞ đây, phần tử mà lớp được áp dụng đảm bảo rằng phần tử được định vị ở bên phải của container. Nếu bạn chỉ định giá trị của float ở bên trái, thì phần tử sẽ được đặt ở bên trái của container.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-20",
    "title": "z-index là gì? Nó hoạt động như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "z-index được sử dụng để chỉ định cách xếp chồng theo chiều sâu của các phần tử chồng lên nhau xảy ra tại thời điểm định vị nó. Nó chỉ định thứ tự ngăn xếp theo chiều sâu của các phần tử được định vị giúp xác định cách hiển thị các phần tử diễn ra như thế nào trong trường hợp chồng chéo.\n\nGiá trị mặc định của thuộc tính này là 0 và có thể là số dương hoặc số âm. Ngoài 0, các giá trị của z-index có thể là:\n\n- Auto: Thứ tự ngăn xếp bằng với phần tử cha.\n- Number: Có thể là dương hoặc âm. Nó xác định thứ tự ngăn xếp.\n- Initial: Giá trị mặc định là 0.\n- Inherit: Kế thừa giá trị từ phần tử cha.\n\nCác phần tử có giá trị z-index nhỏ hơn được xếp chồng thấp hơn các phần tử có z-index cao hơn.\n\n![](/assets/z-index.png)\n\nTừ hình trên, chúng ta có thể thấy rằng khi giá trị của z-index tăng dọc theo trục z, thứ tự xếp chồng sẽ hướng về phía trên cùng của các phần tử khác dọc theo trục tung.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-21",
    "title": "Các CSS selector sau đây có nghĩa là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "* div, p\n* div p\n* div ~ p\n* div + p\n* div > p\n\nÝ nghĩa của chúng như sau:\n\n* `div, p`: Selector này ngụ ý chọn tất cả các phần tử div và tất cả các phần tử p.\n\n```html\n<h1>Heading 1</h1>\n<div>\n\tDivision 1\n\t<p> paragraph 1</p> <!-- Will be selected -->\n</div>\n<p> paragraph 2</p> \n<p> paragraph 3</p> \n<div>\n\tDivision 2\n</div>\n<span> Span 1 </span>\n```\n\nỞ đây, tất cả các phần tử div và phần tử p sẽ được trình duyệt chọn bất kể cha mẹ của chúng hay chúng được đặt ở đâu. Các thẻ còn lại như h1 và span bị bỏ qua.\n\n* `div p`: Selector cho biết chọn tất cả các phần tử p nằm bên trong các phần tử div. Hãy xem xét một ví dụ dưới đây:\n\n```html\n<h1>Heading 1</h1>\n<div>\n    Division 1\n    <p> paragraph 1</p> <!-- Will be selected -->\n    <div>\n        <p> Inner Div Paragraph </p> <!-- Will be selected -->\n    </div>\n</div>\n<p> paragraph 2</p>\n<p> paragraph 3</p>\n<div>\n    Division 2\n</div>\n<span> Span 1 </span>\n```\n\nỞ dây, `<p> paragraph 1</p>` và `<p> Inner Div Paragraph </p>` sẽ được chọn bởi trình duyệt và thuộc tính được áp dụng. Phần còn lại sẽ không được chọn.\n\n* `div ~ p`: Selector này chọn tất cả các phần tử p có phần tử div đứng trước ở bất kỳ đâu.\n\n```html\n<h1>Heading 1</h1>\n<div>\n   Division 1\n   <p> paragraph 1</p>\n</div>\n<p> paragraph 2</p> <!-- Will be selected -->\n<p> paragraph 3</p> <!-- Will be selected -->\n<div>\n   Division 2\n</div>\n<span> Span 1 </span>\n```\n\nỞ đây, các phần tử của paragraph 2 và paragraph 3 sẽ được chọn như được đánh dấu trong đoạn code trên.\n\n* `div + p`: Selector nàychọn tất cả các phần tử p được đặt ngay sau phần tử div.\n\n```html\n<h1>Heading 1</h1>\n<div>\n\tDivision 1\n\t<p> paragraph 1</p>\n</div>\n<p> paragraph 2</p> <!-- Will be selected -->\n<p> paragraph 3</p> \n<div>\n\tDivision 2\n</div>\n<span> Span 1 </span>\n```\n\nTrong trường hợp này, chúng ta có phần tử paragraph 2 ngay sau thẻ div. Do đó, chỉ phần tử đó sẽ được chọn.\n\n* `div > p`: Selector này chọn tất cả các phần tử p có div là cha trực tiếp. Trong cùng một ví dụ dưới đây:\n\n```html\n<h1>Heading 1</h1>\n<div>\n\tDivision 1\n\t<p> paragraph 1</p> <!-- Will be selected -->\n</div>\n<p> paragraph 2</p> \n<p> paragraph 3</p> \n<div>\n\tDivision 2\n</div>\n<span> Span 1 </span>\n```\n\nChỉ `<p> paragraph 1</p>` được chọn trong trường hợp này vì nó có div là cha trực tiếp.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-22",
    "title": "Thuộc tính flexbox là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Flexbox Layout (hay còn gọi là Flexible Box) là một kiểu bố cục trang có khả năng tự cân đối kích thước, thay đổi chiều rộng/chiều cao và thứ tự phần tử bên trong để phù hợp với tất cả các loại thiết bị hiển thị và kích thước màn hình.\n\nVới bố cục thông thường, bạn cần phải thiết lập kích thước của phần tử, thiết lập hiển thị dạng block hay inline, cho nó float, còn với Flexbox bạn chỉ cần thiết lập phần hiển thị theo chiều ngang hay chiều dọc, lúc đó các phần tử bên trong có thể hiển thị theo ý muốn.\n\n![](/assets/flex-terminology.png)\n\nCác thuộc tính flexbox:\n- **flex-direction**: Thuộc tính này giúp xác định hướng container sẽ xếp chồng các mục cho linh hoạt. Các giá trị của thuộc tính này có thể là:\n\t+ row: xếp các mục theo chiều ngang từ trái sang phải trong flex container.\n\t+ column: xếp các mục theo chiều dọc từ trước ra sau trong flex container.\n\t+ row-reverse: xếp các mục theo chiều ngang từ phải sang trái trong flex container.\n\t+ column-reverse: xếp các mục theo chiều dọc từ sau ra trước trong flex container.\n- **flex-wrap**: Thuộc tính này chỉ định các mục flex nên được bọc hay không. Giá trị có thể là:\n\t+ wrap: mục flex nên được bọc.\n\t+ nowrap: giá trị mặc định này là mục không được bọc.\n\t+ wrap-reverse: chỉ định này cho biết mục sẽ được bọc nếu cần nhưng theo thứ tự ngược.\n- **flex-flow**: thuộc tính này thiết lập cả flex-direction và flex-wrap trong một dòng.\n- **justify-content**: dùng cho căn chỉnh mục. Các giá trị có thể:\n\t+ center: có nghĩa là các mục hiện ở trung tâm của container.\n\t+ flex-start: đây là giá trị mặc định, sẽ được căn chỉnh từ điểm bắt đầu container.\n\t+ flex-end: các mục sẽ được căn chỉnh từ điểm cuối của container.\n\t+ space-around: các mục sẽ được căn chỉnh với khoảng trắng giữa, trước và xung quanh các mục.\n\t+ space-between: các mục sẽ được căn chỉnh với khoảng trắng giữa các mục.\n- **align-items**: sử dụng cho căn chỉnh mục flex.\n- **align-content**: sử dụng cho căn chỉnh dòng flex.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-23",
    "title": "Xếp tầng trong CSS là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Cascanding hay xếp tầng, đề cập đến quá trình xem xét các khai báo kiểu và xác định trọng lượng hoặc tầm quan trọng của các quy tắc tạo kiểu giúp trình duyệt chọn quy tắc nào phải được áp dụng trong thời gian xung đột. Xung đột ở đây đề cập đến nhiều quy tắc có thể áp dụng cho một phần tử HTML cụ thể. Trong những trường hợp như vậy, chúng ta cần cho trình duyệt biết phong cách nào cần được áp dụng cho phần tử. Điều này được thực hiện bằng cách xếp tầng danh sách các phần tử khai báo kiểu.\n\nVí dụ:\n\n```css\np {\n    color:white;\n}\n```\n\nvà chúng ta cũng có khai báo sau bên dưới nó hoặc trong một biểu định kiểu khác đã được liên kết với trang:\n\n```css\np {\n    color:black;\n}\n```\n\nỎ đây, chúng ta có xung đột về thuộc tính màu cho các phần tử của đoạn văn. Trình duyệt chỉ cần phân tầng để xác định đâu là kiểu mới nhất và cụ thể nhất và áp dụng kiểu đó. Vì ta có `color:black;` như một khai báo cụ thể nhất, màu đen được áp dụng cho các phần tử của đoạn văn. Bây giờ nếu bạn muốn đảm bảo màu trắng được áp dụng cho đoạn văn, chúng ta có thể xác định trọng số cho kiểu đó bằng cách thêm `!important` như hình dưới đây:\n\n```css\np {\n    color:white !important;\n}\n```\n\n`!important` đảm bảo rằng thuộc tính có trọng lượng tối đa khi có các thuộc tính xung đột khác.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-24",
    "title": "Giải thích thuộc tính position CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "- **static**: vị trí mặc định/tĩnh của phần tử và bạn đặt đâu phần tử sẽ nằm ở đó.\n- **relative**: vị trí của phần tử sẽ tương đối so với vị trí tĩnh bạn đặt và khoản không gian xung quanh phần tử sẽ được giữ nguyên.\n- **fixed**: vị trí sẽ nằm cố định một chỗ, dù bạn có làm gì, phần tử vẫn nằm cố định 1 vị trí trên màn hình.\n- **absolute**: vị trí của phần tử sẽ được xác định từ padding của phần tử cha.\n- **sticky**: vị trí của phần tử sẽ được định vị khi người dùng sử dụng thanh scroll.\n\n![](/assets/CSS_Position_Property.jpg)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-25",
    "title": "Khi nào thì xảy ra DOM reflow?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Reflow là tên của quá trình mà trình duyệt web tính toán lại vị trí và hình dạng của các phần tử trong document, nhằm mục đích hiển thị lại một phần hoặc toàn bộ document.\n\nReflow xảy ra khi:\n\n- Chèn, xóa hoặc cập nhật một phần tử trong DOM.\n- Sửa đổi nội dung trên trang, ví dụ: văn bản trong hộp nhập liệu.\n- Di chuyển một phần tử DOM.\n- Tạo hoạt ảnh cho một phần tử DOM.\n- Thực hiện các phép đo một phần tử như `offsetHeight` hoặc `getComputedStyle`.\n- Thay đổi kiểu CSS.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-26",
    "title": "Sự khác biệt giữa các thuộc tính Box Sizing?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Thuộc tính CSS box-sizing quy định cách tính tổng chiều rộng và chiều cao của một phần tử.\n- **Context-box:** Giá trị chiều rộng và chiều cao mặc định chỉ áp dụng cho nội dung của phần tử. Padding và border nằm ở bên ngoài hộp.\n- **Padding-box:** Giá trị chiều rộng và chiều cao mặc định chỉ áp dụng cho nội dung của phần tử và padding của nó. Border nằm ở bên ngoài hộp. Hiện tại chỉ có Firefox hỗ trợ padding-box.\n- **Border-box:**  Giá trị chiều rộng và chiều cao áp dụng cho nội dung, padding và border.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-27",
    "title": "Làm sao để căn giữa một div trong một div khác?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Ta có :\n\n```html\n<div class=\"cn\"><div class=\"inner\">your content</div></div>\n```\n\n- Căn giữa với Table\n\n```css\n.cn {\n\tdisplay: table-cell;\n\twidth: 500px;\n\theight: 500px;\n\tvertical-align: middle;\n\ttext-align: center;\n}\n\n.inner {\n\tdisplay: inline-block;\n\twidth: 200px; height: 200px;\n}\n```\n\n- Căn giữa với Transform\n\n```css\n.cn {\n\tposition: relative;\n\twidth: 500px;\n\theight: 500px;\n}\n\n.inner {\n\tposition: absolute;\n\ttop: 50%; left: 50%;\n\ttransform: translate(-50%,-50%);\n\twidth: 200px;\n\theight: 200px;\n}\n```\n\n- Căn giữa với Flexbox\n\n```css\n.cn {\n\tdisplay: flex;\n\tjustify-content: center;\n\talign-items: center;\n}\n```\n\n- Căn giữa với Grid\n\n```html\n<div class=\"wrap_grid\">\n\t<div id=\"container\">vertical aligned text<br />some more text here\n\t</div>\n</div>\n```\n\n```css\n.wrap-grid {\n\tdisplay: grid;\n\tplace-content: center;\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-28",
    "title": "Kể tên bốn loại thuộc tính @media?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "1. All -> Thuộc tính mặc định dùng cho tất cả thiết bị.\n2. Screen -> sử dụng màn hình máy tính, điện thoại.\n3. Print -> Sử dụng cho máy in.\n4. Speech -> Sử dụng cho màn hình người đọc.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-29",
    "title": "Hệ thống grid là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "CSS Grid layout là một hệ thống layout 2 chiều (x,y) được dùng trong thiết kế UI. Theo định nghĩa từ Mozilla, grid (lưới) là một tổ hợp của những đường ngang và dọc cắt nhau – một nhóm xác định các cột và nhóm kia xác định các hàng. Các phần tử có thể được đặt lên grid, dựa vào các đường hàng và cột này.\n\n![](/assets/grid-term.jpg)\n\n- Grid Item: Phần container bao gồm các grid items.\n- Grid Line: Đường thẳng theo chiều dọc và ngang để xây dựng cấu trúc grid.\n- Grid Cell: Đơn vị nhỏ nhất trong grid. Nó là không gian giữa các hàng và cột.\n- Rows: Là đường nằm ngang trong grid.\n- Columns: Là đường nằm dọc trong grid.\n- Gutter: Là độ rộng không gian của hàng hay cột trong grid.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-30",
    "title": "Các cách để ẩn phần tử với CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "- Sử dụng thuộc tính `display: none`. Phần tử sẽ không xuất hiện trong DOM. \n- Sử dụng thuộc tính `visibility: hidden`, phần tử có xuất hiện trong DOM, nhưng không hiển thị trên màn hình cho người dùng.\n- Sử dụng thuộc tính `position: absolute`. Khả dụng bên ngoài màn hình.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-31",
    "title": ":root pseudo-class đề cập tới cái gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": ":root selector cho phép bạn chỉ đến phần tử \"cha\" cao nhất trong DOM, hoặc cây document. Nó được xác định trong tài liệu đặc tả CSS Selectors Level 3.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-32",
    "title": "Chiến lược mobile-first là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Để reponsive một trang web có nghĩa là các phần tử sẽ thay đổi kích thước hoặc chức năng tuỳ theo kích thước màn hình của thiết bị, thường là thay đổi chiều rộng (width), thông qua các truy vấn media CSS, chẳng hạn như làm nhỏ kích thước phông chữ trên các thiết bị nhỏ hơn.\n\n```css\n@media (min-width: 601px) {\n  .my-class {\n    font-size: 24px;\n  }\n}\n@media (max-width: 600px) {\n  .my-class {\n    font-size: 12px;\n  }\n}\n```\n\nChiến lược mobile-first là một reponsive mà ta nên xác định các style trên thiết bị di động và chỉ thay đổi quy tắc cho các thiết bị khác sau. Ví dụ như:\n\n```css\n.my-class {\n  font-size: 12px;\n}\n\n@media (min-width: 600px) {\n  .my-class {\n    font-size: 24px;\n  }\n}\n```\n\nChiến lược mobile-first có hai ưu điểm:\n- Nó hoạt động hiệu quả hơn trên thiết bị di động, vì tất cả các quy tắc áp dụng cho chúng không cần phải được xác thực dựa trên bất kỳ truy vấn `media` nào.\n- Nó buộc phải viết code rõ ràng hơn liên quan đến các quy tắc CSS reponsive.\n\nVí dụ\n\n```html\n<!DOCTYPE html>\n<html>\n  <head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Media Query</title>\n  <style>\n    body {\n        background-color: lightgreen;\n    }\n\n    @media only screen and (max-width: 800px) {\n        body {\n            background-color: rgb(233, 50, 18);\n        }\n    }\n  </style>\n  </head>\n<body>\n    <h1>Resize the browser window</h1>\n    <h2>When the width of this document is 800px or less, the background-color is \"green\", \n      otherwise it is \"Red\".</h2>\n</body>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-33",
    "title": "Làm thế nào để khôi phục giá trị mặc định của thuộc tính?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Từ khoá `initial` có thể được dùng để khôi phục giá trị mặc định.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-34",
    "title": "Sự khác biệt giữa CSS grid và flexbox?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "1. CSS Grid là hệ thống dựng layout 2 chiều, có nghĩa là chúng ta có thể xử lý theo cột và hàng, không giống như Flexbox là hệ thống layout 1 chiều. ( xử lý theo 1 cột hoặc 1 hàng ).\n\n2. Điểm khác biệt cốt lõi giữa CSS Grid và Flexbox đó là: CSS Grid tiếp cận theo hướng bố cục (layout) dung còn Flexbox tiếp cận theo hướng nội dung. Nếu bạn biết được rõ trước nội dung mình cần trình bày hãy dùng CSS Flexbox ngược lại thì chọn CSS Grid.\n\n3. Flexbox phù hợp với các website có bố cục đơn giản, CSS Grid phù hợp với website có bố cục phức tạp hơn.\n\n4. Nếu bạn chỉ cần dựng layout theo 1 hàng hoặc 1 cột thì Flexbox sẽ phù hợp hơn. Ngược lại, nếu bạn muốn xác định grid và điều chỉnh nội dung theo 2 chiều - CSS Grid sẽ là lựa chọn của bạn.\n\n![](/assets/flex.png)\n\n![](/assets/grid.png)\n\nVí dụ\n\n```html\n<!DOCTYPE html>\n<html>\n  <head>\n    <title>Grid vs Flexbox Layout</title>\n  </head>\n  <style>\n    /* Grid layout */\n    .row {\n        display: grid;\n        grid-template-columns: auto auto auto;\n        background-color: #2196f3;\n        padding: 5px;\n    }\n\n    .col-item {\n        background-color: rgba(255, 255, 255, 0.8);\n        border: 1px solid rgba(0, 0, 0, 0.8);\n        padding: 10px;\n        font-size: 30px;\n        text-align: center;\n    }\n\n    /* Flexbox layout */\n    .wrapper {\n        border: 2px solid #f76707;\n        border-radius: 5px;\n        background-color: #fff4e6;\n    }\n\n    .wrapper > div {\n        border: 2px solid #ffa94d;\n        border-radius: 5px;\n        background-color: #ffd8a8;\n        padding: 1em;\n        color: #d9480f;\n    }\n\n    .wrapper {\n        display: flex;\n        width: 500px;\n        flex-wrap: wrap;\n    }\n\n    .wrapper > div {\n        flex: 1 1 150px;\n    }\n  </style>\n  <body>\n    <p><h1>Grid Layout Example<hr/></h1></p>\n    <div class=\"row\">\n        <div class=\"col-item\">Column - 1</div>\n        <div class=\"col-item\">Column - 2</div>\n        <div class=\"col-item\">Column - 3</div>\n        <div class=\"col-item\">Column - 1</div>\n        <div class=\"col-item\">Column - 2</div>\n        <div class=\"col-item\">Column - 3</div>\n        <div class=\"col-item\">Column - 1</div>\n        <div class=\"col-item\">Column - 2</div>\n        <div class=\"col-item\">Column - 3</div>\n    </div>\n\n    <p><h1><br/>Flexbox Layout Example<hr/></h1></p>\n    <div class=\"wrapper\">\n        <div>One</div>\n        <div>Two</div>\n        <div>Three</div>\n        <div>Four</div>\n        <div>Five</div>\n    </div>\n  </body>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-35",
    "title": "Calc dùng để làm gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Trong CSS3, hàm `calc()` cho phép ta thực hiện các phép tiến trên giá trị thuộc tính. Thay vì khai báo trực tiếp, với **width** là giá trị tĩnh ta có thể dùng `calc()` để chỉ định giá trị **width** bằng các phép tính trên các giá trị số.\n\n```css\n.foo {\n\twidth: calc(100px + 50px)\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-36",
    "title": "Tuỳ chỉnh thuộc tính biến trong CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Tuỳ chỉnh thuộc tính (thỉnh thoảng đề cập đến biến CSS) được định nghĩa bởi người dùng bao gồm giá trị cụ thể để sử dụng nhiều lần trong document. Giá trị là một tập hợp sử dụng ký hiệu **--**. Và giá trị được truy cập bằng hàm `var()`.\n\n```css\n:root {\n\t--main-bg-color: brown\n}\n\n.one {\n\tcolor: white;\n\tbackground-color· var (--main-bg-color);\n\tmargin: l0px,\n\twidth: 50px,\n\theight: 5Opx;\n\tdisplay: inline-block;\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-37",
    "title": "Sự khác biệt của biến CSS và biến preprocessor (SASS, LESS, Stylus)?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "- Biến CSS có thể dùng mà không cần preprocessor. Đồng thời, tất cả trình duyệt đều hỗ trợ biến CSS.\n- Biến CSS có tác động nối tiếp. Còn preprocessor không cần.\n- Biến CSS có thể truy cập và quản lý trong JavaScript",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-38",
    "title": "`* { box-sizing: border-box }` là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "- Nó điều chỉnh tất cả phần tử có bao gồm padding, border trong không gian phần tử cho tính toàn chiều dài và chiều rộng.\n- Trong `box-sizing: border-box`, chiều cao phần tử được tính toán với: height + padding dọc + độ dài border dọc. Còn chiều dài là width + padding ngang + độ dài border ngang.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-39",
    "title": "!important trong CSS là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Các style có từ khoá important sẽ được ưu tiên cao nhất và ghi đè lên các thuộc tính bị trùng.\n\n```css\np {\n \tcolor: red !important;\n}\n#thing {\n \tcolor: green;\n} \n<p id=\"thing\">Will be RED.</p>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-40",
    "title": "Tính đặc hiệu trong CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Tính đặc hiệu hay độ ưu tiên (specificity) là cách mà trình duyệt quyết định sẽ áp dụng thuộc tính css nào với một phần tử khi có nhiều quy tắc css cùng trỏ đến phần tử đó. \n\nInline style sẽ được ưu tiên so với ID rồi đến giá trị lớp (pseudo-class hoặc attribute selector), universal selector **(*)** sẽ không có độ ưu tiên. ID Selector có độ ưu tiên cao hơn attribute selector.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-41",
    "title": "Progressive rendering là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Progressive rendering là một kỹ thuật sử dụng để cải thiện hiệu suất trang web (cụ thể là cải thiện thời gian tải web) để render nội dung cho hiển thị nhanh nhất có thể.\n\nTa có thể triển khai progressive rendering bằng cách lazy loading với hình ảnh. Ta sử dụng Intersection Observer API cho lazy load ảnh. API giúp đơn giản hoá việc phát hiện một phần tử đi vào viewport và thực hiện hành động khi phần tử đó thực hiện hành động. Khi image vào viewport, ta mới bắt đầu tải ảnh. \n\nVí dụ:\n\n```html\n<img class=\"lazy\"\nsrc=\"placeholder-image.jpg\"\ndata-src=\"image-to-lazy-load-1x.jpg\"\ndata-srcset=\"image-to-lazy-load-2x.jpg 2x, image-to-lazy-load-1x.jpg 1x\"\nalt=\"I'm an image!\">\n```\n\n```js\ndocument.addEventListener(\"DOMContentLoaded\", function() {\n\tvar lazyImages = [].slice.call(document.querySelectorAll(\"img.lazy\"));\n\n\tif (\"IntersectionObserver\" in window) {\n\t\tlet lazyImageObserver = new IntersectionObserver(function(entries, observer) {\n\t\t\tentries.forEach(function(entry) {\n\t\t\t\tif (entry.isIntersecting) {\n\t\t\t\tlet lazyImage = entry.target;\n\t\t\t\tlazyImage.src = lazyImage.dataset.src;\n\t\t\t\tlazyImage.srcset = lazyImage.dataset.srcset;\n\t\t\t\tlazyImage.classList.remove(\"lazy\");\n\t\t\t\tlazyImageObserver.unobserve(lazyImage);\n\t\t\t\t}\n\t\t\t});\n\t\t});\n\n\t\tlazyImages.forEach(function(lazyImage) {\n\t\t\tlazyImageObserver.observe(lazyImage);\n\t\t});\n\t} else {\n\t\t// Possibly fall back to event handlers here\n\t}\n});\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-42",
    "title": "Lợi thế của dùng translate() thay vì position absolute?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Translate() không làm cho trình duyệt kích hoạt vẽ lại layout, mà chỉ thực hiện soạn thảo. Còn position: absolute làm trình duyệt phải vẽ lại các luồng DOM. Thế nền `translate()` đem về hiệu suất tốt hơn.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-43",
    "title": "Style nào sẽ được tải và áp dụng trước trong code sau?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "```html\n<head>\n\t<link href=\"style1.css\" rel=\" stylesheet\">\n\t<link href=\"style2.css\" rel=\"stylesheet\">\n</head>\n```\n\nStyle1.css sẽ được áp dụng trước vì CSS thực hiện theo thứ tự xuất hiện trong HTML.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-44",
    "title": "Làm sao để biết trình duyệt có hỗ trợ một tính năng nhất định không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Sử dụng `@supports` trong CSS để biết trình duyệt có hỗ trợ tính năng hay không.\n\n```css\n@supports (display: grid) {\n\tdiv {\n\t\tdisplay: grid;\n\t}\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-45",
    "title": "Cách position absolute hoạt động?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Absolute là một cơ chế định vị mạnh mẽ cho phép người dùng đặt bất kỳ phần tử ở đâu vào một vị trí chính xác. Thuộc tính CSS như `right`, `left`, `top`, `bottom` sẽ xác định vị trí chính xác cần đặt phần tử. Trong absolute cần xem xét các điểm sau:\n- Các phần tử được áp dụng absolute sẽ bị xoá khỏi luồng thông thường của HTML document.\n- Bố cục HTML sẽ không tạo bất kỳ không gian nào cho các phần tử này trong bố cục trang.\n- Các phần tử sẽ được định vị relative với phần tử cha (tổ tiên) gần nhất. Nếu không có phần tử cha nào nó sẽ được đặt tương ứng với container ban đầu.\n- Vị trí cuối cùng của phần tử được xác định dựa trên các giá trị `top`, `left`, `right` và `bottom` được cung cấp.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-46",
    "title": "Các thuộc tính của overflow trong CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Thuộc tính overflow trong CSS dùng để xử lý khi kích thước nội dụng vượt qua kích thước container.\n\nCú pháp:\n\n```css\noverflow: visible|hidden|scroll|auto|initial|inherit;\n```\n\nCác thuộc tính:\n- visible: phần nội dung tràn sẽ được hiển thị bên ngoài box phần tử.\n- hidden: phần nội dung tràn bị ẩn đi.\n- scroll: phần nội dung tràn được cắt, những sẽ được hiển thị khi scroll xuống.\n- auto: tương tự như scroll\n- initial: thiết lập giá trị mặc định\n- inherit: kế thừa thuộc tính của phần tử cha\n- overflow-x: chỉ định đỉnh trái/phải của nội dung nếu nội dung tràn khỏi phạm vi của nó.\n- overflow-y: chỉ định đỉnh trên/dưới của nội dung nếu nội dung tràn khỏi phạm vi của nó.\n\nVí dụ:\n\n```html\n<!DOCTYPE html>\n<html>\n\t<head>\n\t\t<title>CSS Overflow Property</title>\n\t\t<style>\n\t\tdiv {\n\t\t\tbackground-color: #eee;\n\t\t\twidth: 200px;\n\t\t\theight: 100px;\n\t\t\tborder: 1px dotted black;\n\t\t\toverflow: scroll;\n\t\t\tpadding: 10px;\n\t\t}\n\t\t</style>\n\t</head>\n\t<body>\n\t\t<h2>CSS Overflow Property</h2>\n\t\t<p>Setting the overflow value to scroll, the overflow is clipped and a scrollbar\n\t\t\tis added to scroll inside the box.\n\t\t</p>\n\n\t\t<div>You can use the overflow property when you want to have better control of \n\t\t\tthe layout. The overflow property specifies what happens if content overflows \n\t\t\tan element's box.\n\t\t</div>\n\t</body>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-47",
    "title": "Bạn có thể căn chỉnh nội dung của thẻ `<p>` nằm ngay trung tâm của thẻ `<div>`?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Ta có thể dùng thuộc tính `text-align: center` bên trong div cha, để căn chỉnh nội dung nằm ngay trung tâm theo chiều ngang. Nhưng không ngay trung tâm chiều dọc. Để chỉnh nó theo chiều dọc ta cần làm gán position của phần tử cha là `relative` và ở phần tử con là `absolute`. Các phần tử con có giá trị `top`, `bottom`, `left`, `right` là 0 để nó nằm ở giữa theo chiều dọc. Sau đó ta thiết lập margin là auto. Nó giả sử cả phần tử con và cha sẽ có giá trị height và width.\n\nXem như ta có height và width của phần tử div là 20% kích cỡ màn hình. Ta có height văn bản là 1.2em và width là 20%. Nếu muốn chỉnh văn bản nằm ở trung tâm div ta làm như sau:\n\n```css\ndiv {\n    position : relative;  // Make position relative\n    height : 20%;\n    width : 20%;\n    text-align : center; //Align to center horizontally\n}\np {\n    position : absolute; // Make position absolute\n    top:0;                // Give values of top, bottom,left, right to 0\n    bottom:0;\n    left:0;\n    right:0;\n    margin : auto;        // Set margin as auto\n    height : 1.2 em;\n    width : 20%;\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-48",
    "title": "Margin khác Padding như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Thuộc tính margin được dùng để tạo không gian xung quanh phần tử. Ta có thể tạo không gian được xác định ở bên ngoài border. Ta có các thuộc tính sau cho margin:\n\n* margin-top\n* margin-right\n* margin-bottom\n* margin-left\n\nCác giá trị mà thuộc tính có thể có:\n\n* auto – Trình duyệt tự động tính toán margin khi ta sử dụng.\n* length – Giá trị có thể là `px`, `pt`, `cm`, `em`,... các giá trị có thể âm hoặc dương.\n* % - Ta cũng có thể cung cấp giá trị phần trăm cho margin\n* inherit - sử dụng giá trị từ phần tử cha.\n\nThuộc tính padding dùng cho tạo không gian xung quanh nội dung phần tử và bên trong border. Padding có các thuộc tính con sau:\n\n* padding-top\n* padding-right\n* padding-bottom\n* padding-left\n\nLưu ý: padding không có giá trị âm.\n\n![](/assets/CSS_Margin_vs._Padding.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-49",
    "title": "Cách để tự động đánh số giá trị heading của section và category?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Ta có thể dùng khái niệm CSS counter (bộ đếm). Điều này cho phép chúng ta điều chỉnh hình thức của nội dung dựa trên vị trí trong document. Để sử dụng nó, trước tiên chúng ta cần khởi tạo giá trị của thuộc tính `counter-reset`, giá trị này là 0 theo mặc định. Thuộc tính tương tự cũng được sử dụng để thay đổi giá trị thành bất kỳ số nào mà chúng ta cần. Sau khi khởi tạo, giá trị của bộ đếm có thể tăng hoặc giảm bằng cách sử dụng thuộc tính `counter-increment`. Tên của bộ đếm không được là các từ khóa CSS như `none`, `initial`, `inherit`, v.v. Nếu các từ khóa CSS được sử dụng, thì khai báo sẽ bị bỏ qua.\n\nVí dụ:\n\n```css\nbody {\n  \tcounter-reset: header;   /* define counter named 'header' whose initial value is 0 by default */\n}\n\nh2::before {\n\tcounter-increment: header;   /* The value of header counter by 1.*/\n\tcontent: \"Header \" counter(header) \": \";  /* To display word Header and the value of the counter with colon before it.*/\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-50",
    "title": "Sự khác biệt giữa nth-child() và nth-of-type()?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Cả hai đều là pseudo-classes.\n\n`nth-child()` được dùng để so khớp các phần tử dựa trên số đại diện cho vị trí của một phần tử dựa trên các phần tử anh chị em.\n\nVí dụ, trong đoạn code dưới đây, ta cung cấp `nth-child(4)` thì phần tử con thứ 4 sẽ được chọn bất kể loại. \n\n```css\n.example:nth-child(4) {   \n    background: black; \n}\n```\n\n```html\n<div class=\"example\">\n\t<p>This is a paragraph.</p>\n\t<p>This is a paragraph.</p>\n\t<p>This is a paragraph.</p>\n\t<div>This is a div.</div> <!-- 4th Element to select and apply style-->\n\t<div>This is a div.</div> \n\t<p>This is a paragraph.</p>\n\t<p>This is a paragraph.</p>\n\t<div>This is a div.</div>\n</div>\n```\n\n`nth-of-type()` cũng tương tự nhưng chỉ so khớp với các phần tử anh chị em cùng loại. Số để xác định trong `nth-of-type()` có thể là một hàm hoặc từ khoá như odd hay even.\n\nVí dụ: nếu ta cấp `p:nth-of-type(even)` thì các thẻ `<p>` và số thứ tự chẵn được áp dụng. \n\n```css\n.example p:nth-of-type(even) { \n    background: black; \n}\n```\n\n```html\n<div class=\"example\">\n\t<p>This is a paragraph.</p> \n\t<p>This is a paragraph.</p> <!-- Select this and apply style-->\n\t<p>This is a paragraph.</p> \n\t<div>This is a div.</div>\n\t<div>This is a div.</div> \n\t<p>This is a paragraph.</p> <!-- Select this and apply style-->\n\t<p>This is a paragraph.</p> \n\t<div>This is a div.</div>\n\t<p>This is a paragraph.</p> <!-- Select this and apply style-->\n\t<div>This is a div.</div>\n</div>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-51",
    "title": "CSS Sprite là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "CSS Sprite dùng cho kết hợp nhiều hình ảnh thành một hình ảnh lớn. Nó thường dùng cho biểu diễn icons. Các ưu điểm của nó là:\n\n- Giảm số lượng yêu cầu HTTP để lấy nhiều ảnh vì nó cho phép chỉ gửi một yêu cầu.\n- Nó giúp tải trước các nội dung giúp hiển thị các icon hoặc hình ảnh khi di chuột và các pseudo-state khác.\n- Khi có nhiều hình ảnh, trình duyệt sẽ thực hiện các lệnh gọi riêng biệt để lấy hình ảnh cho từng hình ảnh đó.\n\nSử dụng sprites, các hình ảnh được kết hợp thành một và chúng ta chỉ cần gọi hình ảnh đó bằng một lệnh gọi.\n\nHãy xem xét một ví dụ trong đó ứng dụng của chúng ta yêu cầu 3 hình ảnh như hình dưới đây (Không có Section Sprites). Nếu chúng ta đang cố gắng tải các hình ảnh một cách độc lập, chúng ta cần 3 yêu cầu HTTP khác nhau để lấy dữ liệu. Nhưng nếu chúng ta có CSS Sprites trong đó cả 3 hình ảnh được kết hợp thành 1 được phân tách bằng một số khoảng trắng, thì chúng ta chỉ yêu cầu 1 HTTP Request.\n\n![](/assets/CSS_Sprites.png)\n\n```html\n<!DOCTYPE html>\n<html>\n\t<head>\n\t\t<style>\n\t\t\t#home-icon {\n\t\t\t\tleft: 0px;\n\t\t\t\twidth: 46px;\n\t\t\t\tbackground: url('spriteFile.gif') 0 0;\n\t\t\t}\n\n\t\t\t#prev-icon {\n\t\t\t\tleft: 63px;\n\t\t\t\twidth: 43px;\n\t\t\t\tbackground: url('spriteFile.gif') -47px 0;\n\t\t\t}\n\n\t\t\t#next-icon {\n\t\t\t\tleft: 129px;\n\t\t\t\twidth: 43px;\n\t\t\t\tbackground: url('spriteFile.gif') -91px 0;\n\t\t\t}\n\t\t</style>\n\t</head>\n\t<body>\n\n\t\t<img id=\"home-icon\" src=\"spriteFile.gif\" width=\"1\" height=\"1\">    <!-- To display home icon here -->\n\t\t<img id=\"next-icon\" src=\"spriteFile.gif\" width=\"1\" height=\"1\">    <!-- To display next icon icon here -->\n\t\t<img id=\"prev-icon\" src=\"spriteFile.gif\" width=\"1\" height=\"1\">    <!-- To display previous icon icon here -->\n\n\t</body>\n</html>\n```\n\nTrong đoạn code trên, chúng ta đang cố gắng truy cập từng phần tử - `home`, `previous` và `next` - từ file sprite bằng cách sử dụng thuộc tính left, width. Hình ảnh được hiển thị trong phần img nhờ thuộc tính `background`. Lưu ý rằng nguồn của hình ảnh (thuộc tính `src` của thẻ img) chỉ là một file là `spriteFile.gif` và tùy thuộc vào các quy tắc được chỉ định trong id selector, hình ảnh được tải tương ứng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-52",
    "title": "Tweening trong CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Tweening là quá trình lấp đầy khoảng trống giữa các chuỗi khóa, tức là giữa các keyframes đã được tạo. Keyframes là những frame đại diện cho điểm bắt đầu và điểm kết thúc của hành động hoạt ảnh. Tweening liên quan đến việc tạo keyframe giữa hai hình ảnh để tạo ấn tượng rằng hình ảnh đầu tiên đã di chuyển mượt mà sang hình ảnh thứ hai. Với mục đích này, chúng ta sử dụng các thuộc tính như transforms - matrix, translate, scale, rotate,...\n\nTrong đoạn code bên dưới, ta tạo frame trung gian của các phần tử `<p>` để chuyển từ đầu đến phía bên trái của trình duyệt.\n\n```css\np {\n\tanimation-duration: 2s;\n\tanimation-name: slidethrough;\n}\n\n@keyframes slidethrough {\n\tfrom {\n\t\tmargin-left: 100%;\n\t\twidth: 300%; \n\t}\n\n\tto {\n\t\tmargin-left: 0%;\n\t\twidth: 100%;\n\t}\n}\n```\n\nỞ đây, phần tử đoạn văn chỉ định rằng quá trình hoạt ảnh sẽ mất 2 giây để thực hiện từ đầu đến cuối. Điều này được thực hiện bằng cách sử dụng thuộc tính `animation-duration`. Tên hoạt ảnh của `@keyframes` được xác định bằng cách sử dụng thuộc tính `animation-name`. Keyframe trung gian được xác định bằng cách sử dụng quy tắc `@keyframes`. \n\nTrong ví dụ, chúng ta chỉ có 2 keyframe. Keyframe đầu tiên bắt đầu ở `0%` và chạy cho đến lề trái `100%`, là cạnh ngoài cùng bên phải của phần tử container. Keyframe thứ hai bắt đầu ở `100%` trong đó lề trái được đặt là `0%` và chiều rộng được đặt là `100%`, kết quả là kết thúc hoạt ảnh nghiêng về phía bên trái của container.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-53",
    "title": "DOM là gì và cách nó liên kết với CSS?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "DOM (Document Object Model) là một interface lập trình cho HTML và XML. Nó xác định cấu trsuc của document và cách mà document được hiển thị và quản lý. Document này cho phép javascript truy cập và quản lý phần tử và style của web. Mô hình được xây dựng theo cấu trúc cây đối tượng và xác định:\n- Các phần tử HTML là đối tượng\n- Thuộc tính của tất cả phần tử HTML\n- Phương thức truy cập đến tất cả phần tử HTML\n- Sự kiện với tất cả phần tử HTML\n\n![](/assets/DOM.png)\n\n#### DOM Document\n\nLà chủ sở hữu tất cả đối tượng trong web. Nếu bạn muốn truy cập đến bất kỳ phần tử nào đều phải bắt đầu với document. Nó còn chứa các thuộc tính và phương thức quan trọng cho truy cập và chỉnh sửa trang web.\n\n#### Tìm kiếm phần tử HTML\n\n| Phương thức | Mô tả |\n|-|-|\n| getElementById() | Dùng để lấy các phần tử đơn theo id |\n| getElementsByClassName() | Dùng để lấy mảng phần tử theo tên lớp |\n| getElementsByTagName() | Dùng để lấy phần tử đơn theo tên tag |\n| querySelector()| Trả về phần tử đầu tiến ứng với một Selector cụ thể. Nó có thể lấy theo id, lớp, tag hay bất cứ selector nào hợp lệ trong CSS |\n| querySelectorAll() | Giống với querySelector() ngoại trừ việc nó trả về tất cả phần tử phù hợp với CSS Selector |\n\n#### Thay đổi phần tử HTML\n\nThuộc tính innerHTML có thể dùng cho thay đổi nội dung của phần tử HTML. Trong ví dụ này ta lấy phần tử với id của header và thiết lập nội dung trong nó là \"Hello World\"\n\n```js\n// Example: Using text\ndocument.getElementById(\"#header\").innerHTML = \"Hello World!\";\n\n// Example: Using text with tag\ndocument.getElementsByTagName(\"div\").innerHTML = \"<h1>Hello World!</h1>\"\n```\n\n##### Thay đổi giá trị thuộc tính\n\nTa cũng có thể thay đổi giá trị thuộc tính như sau:\n\n```js\ndocument.getElementsByTag(\"img\").src = \"image.jpg\";\n```\n\n##### Thay đổi style\n\nĐể đổi style cho một phần tử HTML ta cần thay đổi thuộc tính style của phần tử. Ta có thể viết như sau:\n\n```js\ndocument.getElementsByTag(\"h1\").style.borderBottom = \"solid 3px #000\";\n```\n\n##### Thêm và xoá phần tử\n\n**Thêm phần tử**: tạo một phần tử div sử dụng phương thức `createElement()`  để lấy tên tag như tham số và lưu nó vào biến. Sau đó ta thêm nội dung và chèn nó vào DOM\n\n```js\nvar div = document.createElement(\"div\");\n\nvar newContent = document.createTextNode(\"Hello World!\"); \ndiv.appendChild(newContent);\ndocument.body.insertBefore(div, currentDiv);\n```\n\nỞ đây ta dùng phương thức `createTextNode()` để lấy một chuỗi làm tham số sau đó chèn phần tử div mới trước một div đã tồn tại trong document.\n\n**Xoá phần tử**: dùng phương thức `removeChild()`\n\n```js\nvar elem = document.querySelector('#header');\nelem.parentNode.removeChild(elem);\n```\n\n**Thay thế phần tử**\n\n```js\nvar div = document.querySelector('#div');\nvar newDiv = document.createElement('div');\n\nnewDiv.innerHTML = \"Hello World2\";\ndiv.parentNode.replaceChild(newDiv, div);\n```\n\nỞ đây ta dùng phương thức `replaceChild()` nhận tham số thứ nhất là phần tử mới và tham số thứ hai là phần tử cần thay thế.\n\n#### Viết trức tiếp vào HTML output string\n\nTa có thể viết biểu thức HTML và JS trức tiếp vào HTML output stream bằng cách phương thức `write()`. Phương thức `write()` có thế nhận nhiều tham số sẽ xuất hiện trong document theo thứ tự của chúng.\n\n```js\n// HTML Content\ndocument.write(\"<h1>Hello World!</h1><p>This is a paragraph!</p>\");\n\n// date object\ndocument.write(Date());\n```\n\n#### Xử lý sự kiện\n\nHTML DOM cho phép JavaScript phản ứng với sự kiện HTML, ví dụ tải trang, nhập trường input, click chuột,...\n\n**Gán sự kiện**\n\n```js\ndocument.getElementById(\"btn\").onclick = changeText();\n```\n\n**Lắng nghe sự kiện**\n\n```js\ndocument.getElementById(\"btn\").addEventListener('click', runEvent);\n```\n\n#### Quan hệ giữa các nút\n\nCác nút(node) trong DOM có hệ phân cấp quan hệ với các nút khác. Điều này có nghĩa là nút được cấu trúc như cây. Ta sử dụng thuật ngữ nút cha, nút anh và nút con để mô tả mối quan hệ giữa chúng.\n\nNút cao nhất được gọi là root và không có cha. Root trong HTML thường là thẻ `<tag>` vì nó không có thẻ nào trên nó.\n\nĐể di chuyển giữa các nút, ta có thể dùng các thuộc tính:\n\n- parentNode\n- childNodes\n- firstChild\n- lastChild\n- nextSibling\n\nVí dụ:\n\n```js\nvar parent = document.getElementById(\"heading\").parentNode\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "css-54",
    "title": "Chi tiết cách CSS hoạt động?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "css"
    ],
    "brief": "Ngôn ngữ CSS được thiết kế để sử dụng cùng với ngôn ngữ \"đánh dấu\" như HTML. CSS xác định cách các phần tử HTML được định dạng - kiểm soát bố cục, màu sắc, phông chữ của chúng, ... Khi trình duyệt hiển thị một document, nó phải kết hợp nội dung của document với thông tin style của nó. Nó xử lý document theo một số giai đoạn, mà chúng ta đã liệt kê bên dưới.\n\n1. Trình duyệt tải HTML (ví dụ: nhận nó từ mạng).\n2. Nó chuyển đổi HTML thành DOM.\n3. Sau đó, trình duyệt sẽ tìm nạp hầu hết các tài nguyên được liên kết với tài liệu HTML, chẳng hạn như hình ảnh và video được nhúng và CSS được liên kết.\n4. Trình duyệt phân tích cú pháp CSS đã nạp và sắp xếp các quy tắc khác nhau theo kiểu selector của chúng thành các \"nhóm\" khác nhau, ví dụ: phần tử, lớp, ID, ... Dựa trên các selector mà nó tìm thấy, nó sẽ tìm ra các quy tắc nên được áp dụng cho các nút nào trong DOM và đính kèm kiểu cho chúng theo yêu cầu (bước trung gian này được gọi là cây render).\n5. Cây render được bố trí trong cấu trúc mà nó sẽ xuất hiện sau khi các quy tắc đã được áp dụng cho nó.\n6. Hiển thị trực quan của trang được hiển thị trên màn hình.\n\nSơ đồ sau đây cũng cung cấp một cái nhìn đơn giản về quy trình:\n\n![](/assets/css-dom.png)\n\n#### DOM và CSSOM\n\nDOM có cấu trúc giống như cây. Mỗi phần tử, thuộc tính và đoạn văn bản trong ngôn ngữ đánh dấu sẽ trở thành một nút DOM trong cấu trúc cây. Các nút được xác định bởi mối quan hệ của chúng với các nút DOM khác. Một số phần tử là nút cha của các nút con và các nút con có anh chị em. Trình duyệt trải qua một quá trình bao gồm conversion, tokenization, lexing và parsing, cuối cùng tạo nên DOM và CSSOM.\n\n- **Conversion**: Đọc các byte raw của HTML và CSS trên đĩa hoặc mạng.\n- **Tokenization**: Chia nhỏ đầu vào thành nhiều đoạn (ví dụ: thẻ bắt đầu, thẻ kết thúc, tên thuộc tính, giá trị thuộc tính), loại bỏ các ký tự không liên quan như khoảng trắng và ngắt dòng.\n- **Lexing**: Giống như tokenizer, nhưng nó cũng xác định loại của mỗi mã thông báo (một số, một chuỗi ký tự hay một toán tử bình đẳng).\n- **Parsing**: Lấy dòng mã thông báo từ lexer, diễn giải mã thông báo bằng cách sử dụng một ngữ pháp cụ thể và biến nó thành một cây cú pháp trừu tượng.\n\nVí dụ:\n\n```html\n<p>\n  Let's use:\n  <span>Cascading</span>\n  <span>Style</span>\n  <span>Sheets</span>\n</p>\n```\n\nTrong DOM, nút tương ứng với phần tử `<p>` là cha. Các con của nó là nút text và 3 nút tương ứng là phần tử `<span>`. Quan hệ phân cấp của nó như sau:\n\n```\nP\n├─ \"Let's use:\"\n├─ SPAN\n|  └─ \"Cascading\"\n├─ SPAN\n|  └─ \"Style\"\n└─ SPAN\n   └─ \"Sheets\"\n```\n\nÁp dụng CSS vào DOM:\n\n```css\nspan {\n  border: 1px solid black;\n  background-color: lime;\n}\n```\n\nKhi cả hai cấu trúc cây được tạo, công cụ render sau đó sẽ gắn các cấu trúc dữ liệu vào cái được gọi là cây render như một phần của quá trình bố trí. Cây render là một biểu diễn trực quan của document cho phép vẽ nội dung của trang theo đúng thứ tự của chúng.\n\nCây render xây dựng theo thứ tự sau:\n\n- Bắt đầu từ gốc của cây DOM, đi qua từng nút hiển thị.\n- Bỏ qua các nút không hiển thị.\n- Đối với mỗi nút hiển thị, hãy tìm các quy tắc CSSOM phù hợp và áp dụng chúng.\n- Phát ra các nút hiển thị với nội dung và kiểu tính toán của chúng.\n- Cuối cùng, xuất một cây render chứa cả thông tin nội dung và style của tất cả nội dung hiển thị trên màn hình.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-55",
    "title": "Các tính năng nổi bật của ES6",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "* Hỗ trợ các biến hằng\n* Block scope hỗ trợ cho tất cả biến, hằng, và hàm\n* Giới thiệu hàm arrow\n* Xử lý tham số mở rộng\n* Tham số mặc định\n* Các ký tự mở rộng và mẫu\n* Promise\n* Class\n* Module\n* Tập hợp\n* Hỗ trợ map/set",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-56",
    "title": "Hỗ trợ hướng đối tượng trong ES6 như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "- **Classes** có thể tạo lớp trong ES6. Về cơ bản, hàm lớp xây dựng một khuôn mẫu mà từ đó ta có thể tạo các đối tượng. Khi tạo một thực thế mới của lớp, phương thức constructor sẽ được gọi.\n\n- **Methods** phương thức tĩnh có thể được tìm thấy trong các lớp. Một phương thức tĩnh không giống như một đối tượng mà nó là một hàm được liên kết với lớp. Một phương thức tĩnh không thể được gọi từ một thực thể của lớp.\n\nTa hãy xem qua getter và setter nhé.\nĐóng gói là một khái niệm căn bản trong OOP. Dữ liệu (thuộc tính) sẽ không được truy cập trực tiếp từ bên ngoài, đây là một khía cạnh quan trọng của đóng gói. Một getter (truy cập) hay setter (chỉnh sửa) là những phương thức của thực thể đã xác định để truy cập hay chỉnh sửa một thuộc tính.\n\n- **Tính kế thừa**, các lớp cũng có thể kế thừa từ nhau. Lớp cha là lớp kế thừa và con là lớp được kế thừa từ lớp cha.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-57",
    "title": "Sự khác biệt giữa ES5 và ES6",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "| ES5 | ES6 |\n|-----|-----|\n| Là chuẩn thứ 5 của ECMAScript được giới thiệu năm 2009 | Là chuẩn thứ 6 của ECMAScript được giới thiệu năm 2015 |\n| Kiểu dữ liệu nguyên thuỷ là string, boolean, number, null và undefined | Giới thiệu thêm kiểu symbol |\n| Chỉ có thể khai báo biến với var | Có thể dùng var, và hai cách khai báo biến mới là let và const |\n| Sử dụng function để khai báo hàm | Giới thiệu thêm hàm arrow |\n| for cho vòng lặp | Giới thiệu thêm for...of |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-58",
    "title": "Sự khác biệt giữa let và const? ",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Cả let và const đều có block scope. Nếu bạn sử dụng các từ khóa này để khai báo một biến, biến đó sẽ chỉ tồn tại trong block trong cùng bao quanh chúng. Nếu bạn khai báo một biến với let bên trong một block (ví dụ: nếu một điều kiện hoặc một vòng lặp for), thì nó chỉ có thể được truy cập trong block đó.\n\nCác biến được khai báo với từ khóa let có thể thay đổi, có nghĩa là giá trị của chúng có thể được thay đổi. Nó tương tự như từ khóa var, nhưng với lợi ích bổ sung là block scope. Các biến được khai báo với từ khóa const là block scope và bất biến. Khi các biến được khai báo với từ khóa const, giá trị của chúng không thể được sửa đổi hoặc gán lại.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-59",
    "title": "Thảo luận về hàm arrow",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Trong ES6, hàm arrow là một cú pháp mới cho khai báo hàm. hàm arrow bao gồm tham số theo sau mũi tên (=>) và thân hàm.\n\n```js\nconst function_name = (arg_1, arg_2, arg_3, ...) => {  \n    //body of the function  \n}\n```\n\nCác điều cần nhớ:\n- Nó tiết kiệm kích cỡ code.\n- Với hàm một dòng, lênh return là không bắt buộc.\n- Ràng buộc ngữ cảnh.\n- Với hàm một tham số, dấu ngoặc đơn là không bắt buộc.\n- Không hoạt động với `new`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-60",
    "title": "Khi nào không nên dùng hàm arrow?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Không nên sử dụng hàm arrow cho các trường hợp dưới đây:\n\n#### Function Hoisting, Named Functions:\n\nMột hàm arrow là ẩn danh, ta khong thể dùng chúng khi muốn hoisting hay khi cần dùng khi dùng named function (hàm có chỉ định rõ kiểu dữ liệu của tham số đầu vào)\n\n#### Phương thức đối tượng:\n\n```js\nvar a = {\n    b: 7,\n    func: () => {\n        this.b--;\n    }\n}\n```\n\nGiá trị của b không giảm khi bạn gọi `a.func`. Vì nó không được liên kết đến bất cứ cái gì và sẽ kế thừa giá trị từ scope cha của nó.\n\n#### Callback function với ngữ cảnh động\n\n```js\nvar btn = document.gêtlementById('clickMe');\nbtn.addEventListener('click', () => {\n    this.classList.toggle('on');\n});\n```\n\nTa sẽ nhận về lỗi `TypeError` khi click button. Vì sự thực là nó được liên kết đến scope cha thay vì button.\n\n#### this/aguments:\n\nVì hàm arrow không có `this` của nó và nó phụ thuộc vào ngữ cảnh bên ngoài nên ta cũng không thể dùng chúng trong trường hợp ta cần dùng `this` trong hàm.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-61",
    "title": "Hàm generator là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Là tính năng mới được giới thiệu trong ES6. Hàm Generator trả về một đối tượng sau khi tạo nhiều giá trị theo thời gian. Ta có thể lặp qua đối tượng và trích xuất từng giá trị từ hàm một. Một hàm trả về một đối tượng được lặp đi lặp lại gọi là hàm generator. Trong ES6, cú pháp cho nó là `fuction*` cùng từ khoá `yield` bên trong nó.\n\n```js\nfunction *Numbers() {\n    let num = 1;\n    while(true) {\n        yield num++;\n    }\n}\n  \nvar gen = Numbers();\n \n// Loop to print the first\n// 5 Generated numbers\nfor (var i = 0; i < 5; i++) {\n \n    // Generate the next number\n    document.write(gen.next().value);\n \n    // New Line\n    document.write(\"<br>\");\n}\n```\n\nKết quả:\n\n```\n1\n2\n3\n4\n5\n```\n\nGiá trị yield trở thành giá trị kế tiếp trong chuỗi tuần tự mỗi lần yield được gọi. Ngoài ra, hàm generator tính toán kết quả output của chúng theo yêu cầu, cho phép chúng biểu diễn một cách hiệu quả các chuỗi tuần tự dài hơn thậm chí là vô hạn.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-62",
    "title": "Toán tử spread trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Toán tử spread có cú pháp giống với rest parameters tuy nhiên cả hai có ý nghĩa khác nhau. Rest parameters được sử dụng khi khai báo hàm, ngược lại toán tử spread được sử dụng trong các câu lệnh, biểu thức hoặc khi gọi hàm.\n\nES6 cung cấp một toán tử mới gọi là toán tử spread bao gồm ba dấu chấm (...). Spread cho phép bạn trải ra các phần tử của một đối tượng có thể lặp lại chẳng hạn như một array, map hoặc set.\n\n```js\nlet arr1 = [4, 5, 6];  \n    \nlet arr2 = [1, 2, 3, ...arr1, 7, 8, 9, 10];  \n    \nconsole.log(arr2);\n```\n\nKết quả:\n\n```\n[ 1 2 3 4 5 6 7 8 9 10 ]\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-63",
    "title": "Giải thích về destructuring trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Destructuring được giới thiệu trong ES6 là một cách để trích xuất dữ liệu từ mảng hay đối tượng thành các biến duy nhất. Ta có thể tạo các đoạn nhỏ hơn từ đối tượng hay mảng bằng phương thức này. Ví dụ:\n\n```js\nlet greeting = [\"Good\", \"Morning\"];\nlet [g1, g2] = greeting;\nconsole.log(g1, g2);\n```\n\nKết quả:\n\n```\nGood Morning\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-64",
    "title": "Promise trong ES6 là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Lập trình bất đồng bộ là khái niệm quan trọng trong JavaScript. Các tiến trình chạy độc lập với luồng chính trong lập trình bất đồng bộ. Promise là cách tiếp cận tiện lợi để xử lý lập trình bất đồng bộ trong ES6. Callback được dùng để chủ yếu trong bất đồng bộ trước khi ES6 giới thiệu về Promise.\n\nTuy nhiên, vì callback dễ gây ra callback hell, nên hướng giải quyết cho nó là dùng promise thay thế.\n\n**Callback hell**\n\n```js\nf1(function(x){\n    f2(x, function(y){\n        f3(y, function(z){ \n            ...\n        });\n    });\n}); \n```\n\n**Cú pháp Promise**\n\n```js\nconst promise = new Promise((resolve,reject) => {....}); \n```\n\nVí dụ:\n\n```js\nconst myPromise = new Promise((resolve, reject) => {\n    if (Math.random() > 0) {\n        resolve('Hello, I am positive number!');\n    }\n    reject(new Error('I failed some times'));\n})\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-65",
    "title": "Giải thích về Rest parameter trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Rest Parameters dịch theo tiếng Anh chuyên ngành công nghệ thông tin có nghĩa là tham số còn lại, điều này có nghĩa là bạn có thể khai báo một hàm với số lượng tham số không xác định, đây là một tính năng mới trong ES6 khiến Javascript ngày càng trở nên mạnh mẽ hơn.\n\n```js\nfunction display(...args) {  \n    let ans = 0;  \n    for (let i of args) {  \n        ans *= i;  \n    }  \n    console.log(\"Product = \"+ans);  \n}  \n    \ndisplay(4, 2, 3);\n```\n\nKết quả:\n\n```\nProduct = 24\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-66",
    "title": "Thảo luận về template literal trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Temaplate Literals là một cú pháp mới dùng để khai báo biến, được thêm vào trong phiên bản ES6. Khi sử dụng cú pháp này các bạn có thể:\n- Khai báo biến nhiều dòng một cách hết sức đơn giản. (Nếu bạn sử dụng cách truyền thống thì sẽ không thể nào khai báo được một biến mà có sử dụng ký tự xuống dòng, nhưng với template thì có thể).\n- Binding biến vào trong template một cách dễ dàng.\n\nKý tự `` dùng để mở và đóng template literal. Ký hiệu dollar và dấu ngoặc nhọn \"${}\" được dùng để đặt một biến vào template literal.\n\n```js\nlet s1 = \"Good\";  \n  \nlet s2 = \"Day\";  \n   \nlet s = `${s1} ${s2}`;  \nconsole.log(s);\n```\n\nKết quả:\n\n```\nGood Day\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-67",
    "title": "Ưu điểm của class trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Các ưu điểm của class ở ES6:\n- Cú pháp đơn giản và ít lỗi hơn.\n- Khi xây dựng một hệ phân cấp kế thừa, ES6 kết hợp cú pháp cũ và mới, làm giảm lỗi và đơn giản hoá các quy trình.\n- Class trong ES6 ngăn chặn lỗi do toán tử `new`. Nếu một đối tượng không hợp lệ khởi tạo, class sẽ loại trừ vấn đề này bằng cách để constructor trả về lỗi.\n- Class còn gọi một phương thức từ prototype. Với cú pháp ES6, nó dễ dùng hơn các phiên bản trước.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-68",
    "title": "Cách tạo class trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Từ khoá `class` dùng cho tạo lớp trong ES6. Ta có thể dùng biểu thức lớp hoặc khai báo lớp để tạo. Chỉ có hàm và contrustor là được cho phép trong lớp. Các thành phần này gọi chung là thuộc tính dữ liệu của lớp.\n\nConstructor trong lớp có trách nhiệm cấp phát bộ nhớ cho đối tượng của lớp. Hàm của lớp chịu trách nhiệm thực hiện các hành động trên đối tượng.\n\nCú pháp ở ES5\n\n```js\nvar varName = new className {\n    // something\n}\n```\n\nCú pháp ở ES6\n\n```js\nclass className {\n    // Something\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-69",
    "title": "Biểu thức lớp là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Trong ES6, một cách khác để khai báo lớp là dùng biểu thức lớp. Giống như một biểu thức hàm, có thể có tên hoặc không. Nếu có tên, tên đó là duy nhất trong thân lớp. \n\n```js\nvar Product = class {\n    constructor (num1, num2) {\n    this.num1 = num1;\n    this.num2 = num2;\n    }\n    multiplication() {\n    return this.num1 * this.num2;\n    }\n}\nconsole.log(new Product(5,8).multiplication());\n// expected output: 40\n```\n\nCú pháp của một biểu thức lớp tương tự như cú pháp của một câu lệnh lớp (khai báo). Mặt khác, các biểu thức lớp cho phép bạn bỏ qua tên lớp (\"định danh ràng buộc\"), điều này không thể thực hiện được với các câu lệnh lớp. Ngoài ra, không giống như khai báo lớp, biểu thức lớp cho phép bạn khai báo lại các lớp mà không gây ra bất kỳ lỗi kiểu nào. Nó không bắt buộc phải sử dụng thuộc tính constructor. Loại lớp được tạo bằng từ khóa này sẽ luôn là \"function\".",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-70",
    "title": "Tham số mặc định là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Nếu không có giá trị nào được truyền cho tham số, ta có thể dùng tham số mặc định để thiết lập giá trị mặc định cho tham số.\n\n```js\nvar display = (x , y = 2) => {  \n    console.log(x + \" \" + y);  \n}  \ndisplay(1);\n```\n\nKết quả:\n\n```\n1 2\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-71",
    "title": "Bạn hiểu gì về IIFE?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "IIFE là hàm JavaScript chạy ngay khi được khai báo. Nó được chia thành hai phần chính là:\n- Phần đầu tiên là một hàm ẩn danh lexical scope, được bao bọc bởi `()`.\n- Phần thứ hai là dấu ngoặc `()` dùng để chạy hàm ngay sau khi khai báo.\n\n```js\n(function () {    \n   console.log(\"Good Day\");     \n})();\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-72",
    "title": "Các trạng thái của Promise trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Khi được khởi tạo thì Promise có một trong ba trạng thái sau:\n\n- **Fulfilled**: hành động xử lý xong và thành công\n- **Rejected**: hành động xử lý xong và thất bại\n- **Pending**: hành động đang chờ xử lý hoặc bị từ chối\n\nTrong đó hai trạng thái **Reject** và **Fulfilled** ta gọi là **Settled**, tức là đã xử lý xong.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-73",
    "title": "Export Default và Name Export trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Với sự hỗ trợ của lệnh import, export bây giờ khi ta cần xuất các hàm, đối tượng, và biến đến module JavaScript khác ta có hai cách sau:\n\n- **Named Export** dùng khi export nhiều giá trị cùng lúc. Tên của module được import phải trùng với tên module export.\n\n```js\n //file rectangle.js\nfunction perimeter(x, y) {\n    return 2 * (x + y);\n}\nfunction area(x, y) {\n    return x * y;\n}\nexport { perimeter, area };\n  \n   \n//while importing the functions in test.js\nimport { perimeter, area } from './rectangle;\nconsole.log(perimeter(4, 6)) //20\nconsole.log(area(4, 6)) //24\n```\n\n- **Default Export** dùng khi export một module thành export mặc định. Một hàm, lớp, đối tượng hay bất cứ thứ gì cũng có thể dùng cho default export. Trong default export, tên có thể tuỳ ý miễn sao đúng file.\n\n```js\n// file module.js\nvar a = 6; \nexport default a;\n  \n// test.js\n// while importing a in test.js\nimport b from './module'; \nconsole.log(b);        \n// output will be 6\n```\n\n- **Dùng cả hai**, trong cùng một file ta có thể dùng cả hai cách.\n\n```js\n //index.js\nvar a = 3;\nconst b = 8;\nfunction show() {\n    return \"This is a default export.\"\n}\nfunction product(a , b) {\n    return a * b;\n}\nexport { show as default, a, b, product };\n```\n\n```js\n//test.js file\nimport any_other_name, { a, b, product} from './index.js';\nconsole.log(any_other_name()); //This is a default export.\nconsole.log(a); //3\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-74",
    "title": "Từ khoá nào dùng cho kế thừa trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Từ khoá `extends` dùng cho triển khai kế thừa trong ES6.\n\n```js\nclass Classroom {\n    constructor(students) {\n        this.students = students;\n    }\n    room() {\n        console.log('This class has  ' + this.students + ' students');\n    }\n}\n \nclass sectionA extends Classroom {\n    constructor(students) {\n        super(students);\n    }\n    sec() {\n        console.log('section A');\n    }\n}\n  \nlet secA = new sectionA(40);\n \nsecA.room();\nsecA.sec();\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-75",
    "title": "Bubbling và Capturing là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Khi một sự kiện xảy ra trong DOM, nó sẽ diễn ra hoàn toàn trên một phần tử. Sự kiện nổi lên (bubble) phần tử cha, hay tổ tiên của nó cho đến khi nó tới giai đoạn Bubbling. Trong khi đó, sự kiện bắt đầu từ ngoài window đến khi phần tử nhận sự kiện thì là giai đoạn Capturing.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-76",
    "title": "Sự khác biệt giữa for...of và for..in?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "- **for in** chạy trên các tên thuộc tính có thể liệt kê của một đối tượng.\n- **for of** lấy một đối tượng cụ thể và lặp qua dữ liệu mà nó tạo ra.\n\nCả lệnh `for..of` và `for..in` đều lặp lại qua các danh sách, nhưng kết quả chúng trả về là khác nhau: `for..in` trả về danh sách các khóa trên đối tượng đang được lặp lại, trong khi `for..of` trả về danh sách các giá trị của thuộc tính của đối tượng.\n\n```js\nlet arr = [3, 4, 5];\n\nfor (let i in arr) {\n   console.log(i); // \"0\", \"1\", \"2\",\n}\n\nfor (let i of arr) {\n   console.log(i); // \"3\", \"4\", \"5\"\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-77",
    "title": "Symbol trong ES6 là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Trong ES6 xuất hiện thêm một kiểu dữ liệu đó là Symbol, đây là kiểu dữ liệu nguyên thuỷ, nó sẽ tạo ra các ký tự duy nhất (unique) và không trả về một chuỗi mà nó chỉ là một dạng đối tượng, vì vậy bạn sẽ không thể thấy được giá trị thực của nó.\n\nSymbol được sinh ra dùng để xử lý cho bài toán mang tính duy nhất (unique), mỗi khi bạn tạo một đối tượng Symboy thì đối tượng đó sẽ không bao giờ trùng lặp với một đối tượng khác. Cú pháp khởi tạo của Symbol.\n\n```js\nlet symbol = Symbol();\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-78",
    "title": "Babel là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Babel là một công cụ chuyển đổi mã lệnh JavaScript hay JavaScript transpiler, được dùng với mục đích chuyển đổi mã lệnh JavaScript được viết dựa trên tiêu chuẩn ECMAScript phiên bản mới về phiên bản cũ hơn trước đó.\n\nBabel đảm bảo code của các lập trình viên luôn được biên dịch thành phiên bản tương thích các trình duyệt khác nhau mà không lo bị lỗi.\n\n\"Chuẩn ECMAScript được ra đời để hạn chế sự khác biệt giữa các \"ngôn ngữ\" JavaScript khác nhau được định nghĩa bởi các trình duyệt khác nhau\".\n\nVí dụ, arrow function được giới thiệu ở ES6 sẽ được chuyển đổi về các function truyền thống. Nó cũng có thể chuyển đổi các cú pháp JS không chuẩn như JSX. Babel có thể tự động chèn các core-js cho các môi trường javascript không khả dụng. Ví dụ như phương thức `Array.from` hay Promise chỉ khả dụng trong ES6+, nhưng nó vẫn có thể sử dụng ở các phiên bản trước nhờ core-js.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-79",
    "title": "Tên các phương thức mảng có trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "| Phương thức | Mô tả |\n|-------------|-------|\n| Array.from() | Tạo một đối tượng `Array` mới, được sao chép từ một đối tượng giống mảng hoặc có thể lặp lại |\n| Array.of() | Tạo một đối tượng `Array` mới từ một lượng biến đối số, bất kể số lượng hoặc kiểu của đối số |\n| Array.prototype.copyWithin() | Sao chép một chuỗi tuần tự phần tử mảng bên trong mảng |\n| Array.prototype.find() | Trả về phần tử trong mảng, nếu một phần tử trong mảng hàm kiểm trả hoặc trả về `undefined` nếu ngược lại |\n| Array.prototype.findIndex() | Trả về chỉ mục trong mảng, nếu một phần tử trong mảng thoả mãn hàm kiểm tra hoặc `-1` nếu ngược lại |\n| Array.prototype.entries() | Trả về một lần lặp mảng bao gồm cặp key/value cho từng chỉ mục trong mảng |\n| Array.prototype.keys() | Trả về lần lặp mảng mới bao gồm khoá cho từng chỉ mục trong mảng |\n| Array.prototype.values() | Trả về đối tượng lặp bao gồm giá trị cho từng chỉ mục trong mảng |\n| Array.prototype.fill() | Thay đổi tất cả phần tử với giá trị tĩnh, mặc định bắt đầu từ `0` và kết thúc ở cuối mảng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-80",
    "title": "Tên các hàm chuỗi có trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "| Phương thức | Mô tả |\n|-------------|-------|\n| startsWith | Nó xác định xem một chuỗi có bắt đầu bằng các ký tự của một chuỗi đã cho hay không |\n| endsWith | Nó xác định xem một chuỗi có kết thúc bằng các ký tự của một chuỗi đã cho hay không |\n| includes | Nó sẽ trả về true nếu đối số có trong chuỗi |\n| repeat | Nó tạo và trả về một chuỗi mới chứa số lượng bản sao nhất định của chuỗi mà phương thức này được gọi, được nối với nhau |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-81",
    "title": "So sánh code ES5 và ES6 cho tạo và tách đối tượng?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "**Tạo đối tượng** \n\n- ES5\n\n```js\n// ES5 code\nvar\n    x = 1, y = 2, z = 3;\n    ob = {\n        x : a,\n        y : b,\n        z : z\n    };\n\n// ob.x = 1, ob.y = 2, ob.z = 3\n```\n\n- ES6\n\n```js\n// ES6 code\nconst\n    x = 1, y = 2, z = 3;\n    ob = {\n        x\n        y\n        z\n    };\n\n// ob.x = 1, ob.y = 2, ob.z = 3\n```\n\n**Phân tích đối tượng**\n\n- ES5\n\n```js\n// ES5 code\nvar\n    ob = getObject(),\n    a = ob.a,\n    b = ob.b,\n    c = ob.c;\n```\n\n- ES6\n\n```js\n// ES6 code\nconst { a , b , c } = getObject();\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-82",
    "title": "Hoán vị với Destrucuring Assignment?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "```js\nvar a = 1, b = 2;\n\n[a, b] = [b, a];\nconsole.log(a); // 2\nconsole.log(b); // 1\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-83",
    "title": "Kết quả của toán tử spread ở code bên dưới?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "```js\n[...'apple']\n```\n\nKết quả: [`a`, `p`, `p`, `l`, `e`]\n\nGiải thích: Một chuỗi là một kiểu có thể lặp, và như mảng toán tử spread chuyển đổi từng ký tự thành một phần tử. Kết quả mỗi ký tự của chuỗi trở thành một phần tử mảng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-84",
    "title": "Prototype Design Pattern với ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Prototype Pattern tạo ra các đối tượng mới, nhưng thay vì trả về các đối tượng chưa được khởi tạo, nó trả về các đối tượng có giá trị được sao chép từ một đối tượng prototype - hoặc sample. Nó còn được gọi là Properties Pattern.\n\nViệc khởi tạo các đối tượng nghiệp vụ với các giá trị phù hợp với cài đặt mặc định của cơ sở dữ liệu là một ví dụ về công dụng của Prototype Pattern. Các giá trị mặc định từ đối tượng prototype được sao chép thành một đối tượng nghiệp vụ mới được tạo.\n\nMẫu Prototype hiếm khi được sử dụng trong các ngôn ngữ truyền thống, nhưng JavaScript, sử dụng nó trong việc tạo ra các đối tượng và prototype mới.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-85",
    "title": "WeakMap trong ES6 là gì? Nó khác Map như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "WeakMap là một tập hợp các key/value, gần giống như Map. Key của WeakMap phải là đối tượng, trong khi value có thể là bất kỳ thứ gì. Các tham chiếu đối tượng đến key được tổ chức rất yếu, có nghĩa là nếu không có tham chiếu nào khác đến đối tượng, nó sẽ bị bộ dọn rác dọn dẹp. WeakMap, không giống như Map, cho phép bộ gọn rác hoàn thành nhiệm vụ của nó. Mảng key sẽ bảo toàn các tham chiếu đến đối tượng key trong map được xây dựng thủ công, cấm chúng bị dọn dẹp. Các tham chiếu đến đối tượng key trong WeakMap được tổ chức \"yếu\", có nghĩa là chúng không cản trở việc dọn rác nếu không có tham chiếu nào khác đến đối tượng. API Map và API WeakMap là giống nhau.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-86",
    "title": "Lợi thế của hàm khởi tạo với cú pháp arrow?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Lợi ích của việc dùng hàm arrow như phương thức trong constructor là giá trị của **this** là tập hợp ở thời điểm hàm tạo và không thể thay đổi trong tương lai. Kết quả, bất cứ khi nào constructor dùng cho tạo đối tượng mới, **this** đề cập đến đối tượng này.\n\n```js\nconst Shape = function(shapeName) {\n    this.shapeName = shapeName;\n    this.showName1 = function() { console.log(this.shapeName); };\n    this.showName2 = () => { console.log(this.shapeName); };\n};\n\nconst circle = new Shape('Circle');\nconst square = new Shape('Square');\n\ncircle.showName1(); // Circle\ncircle.showName2(); // Square\n\n// The regular function can have its 'this' value changed, but the arrow function cannot\ncircle.showName1.call(square); // Square (because \"this\" is now the square object)\ncircle.showName2.call(square); // Circle\n\ncircle.showName1.apply(square); // Square (because 'this' is now the square object)\ncircle.showName2.apply(square); // Circle\n\ncircle.showName1.bind(square)(); // Square (because 'this' is now the square object)\ncircle.showName2.bind(square)(); // Circle\n\nvar showNameFromPic1 = circle.showName1;\nsayNameFromPic1(); // undefined (because 'this' is now the pic object)\n\nvar showNameFromPic2 = circle.showName2;\nshowNameFromPic2(); // Circle\n```\n\nĐiểm chính ở đây là đối với một hàm bình thường, **this** có thể được sửa đổi, nhưng đối với một hàm arrow, ngữ cảnh luôn giống nhau. Bạn sẽ không phải lo lắng về việc thay đổi ngữ cảnh nếu bạn chuyển hàm arrow sang các khu vực khác trong ứng dụng của mình.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-87",
    "title": "Temporal Dead Zone là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Variable Hoisting không áp dụng cho phép ràng buộc trong ES6, do đó, cho phép các khai báo không đưa lên đầu ngữ cảnh thực thi hiện tại. Một ReferenceError được ném ra nếu biến trong block được tham chiếu trước khi nó được khởi tạo (không giống như một biến được khai báo bằng var, sẽ chỉ sở hữu giá trị không xác định). Từ đầu block cho đến khi quá trình khởi tạo được thực hiện, biến nằm trong \"Temporal Dead Zone\".\n\n```js\nconsole.log(a); // undefined\nconsole.log(b); // causes ReferenceError: aLet is not defined\nvar a = 1;\nlet b = 2;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-88",
    "title": "Sự khác biệt giữa Set và WeakSet trong ES6?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "**Set:** bằng cách dùng lớp `Set()`, người dùng có thể định nghĩa một đối tượng có thể lặp lai không đồng nhất giống như mảng. Đối tượng này sẽ bao gồm các giá trị riêng biệt, các phần tử không nên chỉ khác biệt theo giá trị mà còn theo kiểu. tức là \"2\" và 2 sẽ được coi là khác nhau.\n\n```js\nvar set1= new Set([0, 1, 2]);\n\nset1.add(3); // 0, 1, 2, 3\nset1.add(2); // 0, 1, 2, 3\nset1.add({x:1, y:2}); // 0, 1, 2, {x:1, y:2}\nset1.add(\"Good\"); // 0, 1, 2, {x:1, y:2}, 'Good'\n \nset1.has(\"Hello\"); // false\nset1.has(\"Good\");  // true\nset1.delete(\"Good\"); // 'Good' deleted\nset1.has(\"Good\"); // false\n \nset1.size; // 4\nset1.clear(); // Set Cleared\n```\n\n**WeakSet():** là một tập hợp tương tự Set vì nó giữ lại các giá trị duy nhất, nhưng nó chỉ có thể chứa các đối tượng. Nếu một đối tượng trong WeakSet của bạn không còn biến tham chiếu nào khác, nó sẽ tự động bị xóa\n\n```js\nvar weakSet1 = new WeakSet([{x:1}]);\nvar ob1 = {o:1};\nvar ob2 = {o:2};\n\nweakSet1.has(ob1); //false\nweakSet1.add(ob1); \nweakSet1.add(ob2); \nweakSet1.has(ob2); // true\ndelete ob1; // you can't delete objects in this way. Use scope to execute this.\nmyWeakSet.has(ob1); // false, because you deleted ob1, so WeakSet releases it automatically\nmyWeakSet.delete(ob2); // ob2 deleted from the set\nmyWeakSet.add(1); // ERROR, no primitive value\n```\n\n| Set | WeakSet |\n|-----|---------|\n| Bao gồm nhiều kiểu giá trị | Chỉ chứa kiểu đối tượng |\n| Dùng `.size` để tìm số lượng phần tử | Dùng `.length` để tìm số lượng phần tử |\n| `.forEach()` khả dụng cho vòng lặp | `.forEach` không khả dụng cho vòng lặp |\n| Không tự huỷ | Một đối tượng phần tử sẽ được bị bộ thu gom rác dọn dẹp nếu nó không còn tham chiếu nào khác |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-89",
    "title": "Proxy trong ES6 là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Các đối tượng proxy được sử dụng để tùy chỉnh hành vi cho các hoạt động cơ bản như tra cứu thuộc tính, gán, liệt kê, gọi hàm, ...\n\nChúng ta cần xác định ba thuật ngữ quan trọng:\n- **handler** - đối tượng giữ cho cho trap\n- **trap** - phương thức cho phép bạn truy cập một thuộc tính\n- **target** - đối tượng được ảo hoá bởi proxy\n\n```js\nconst handle = {\n    get: function(ob, prp) {\n        return prp in ob ?\n        ob[prp] :\n        37;\n    }\n};\n\nconst x = new Proxy({}, handle);\nx.a = 2;\nx.b = undefined;\n\nconsole.log(x.a, x.b); \n//  2, undefined\n\nconsole.log('c' in x, x.c); \n//  false, 37\n```\n\nProxy có rất nhiều ứng dụng trong thế giới thực.\n- Xác thực.\n- Sửa chữa giá trị.\n- Tiện ích mở rộng cho tra cứu thuộc tính.\n- Truy cập thuộc tính đang được theo dõi.\n- Tham chiếu có thể được gọi.\n- Triển khai DOM trong javascript.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-90",
    "title": "Sự khác biệt giữa const và Object.freeze()?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Const là một thuộc tính áp dụng cho các ràng buộc (\"biến\"). Nó tạo ra một ràng buộc bất biến, có nghĩa là bạn không thể thay đổi giá trị của nó.\n\n```js\nconst a = {\n    b: \"apple\"\n};\n\nlet c = {\n    d: \"mango\"\n};\n\na = c; // ERROR \"a\" is read-only\n```\n\n**Object.freeze()** là một hàm hoạt động với các giá trị, chủ yếu là các giá trị đối tượng. Nó làm cho một đối tượng trở nên bất biến, nghĩa là không thể thay đổi các thuộc tính của nó.\n\n**freeze()** trả về cùng một đối tượng đã được cung cấp cho nó dưới dạng một tham số. Nó không tạo ra một bản sao freeze. Nếu tham số của phương thức này không phải là một đối tượng (một nguyên thủy) trong ES5, một TypeError sẽ xảy ra. Một đối số không phải đối tượng trong ES6 sẽ được xử lý như thể nó là một đối tượng thông thường được đóng băng và sẽ được trả về.\n\n```js\nlet a = {\n    b: \"apple\"\n};\nlet c = {\n    d: \"mango\"\n};\nObject.freeze(a);\na.b = \"kiwi\"; //TypeError: Cannot assign to read only property 'name' of object\nconsole.log(a);\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-91",
    "title": "Tại sao đoạn code này không hoạt động như một IIFE? Điều gì cần được sửa đổi để nó được phân loại là IIFE?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "```js\nfunction f(){ }();\n```\n\nTrình phân tích cú pháp JavaScript thông dịch hàm `f(){}();` như hàm `f(){}` và `();` trong đó cái trước là khai báo hàm trong khi cái sau (một cặp dấu ngoặc đơn) là nỗ lực thực thi một hàm mà không chỉ định tên, dẫn đến **Uncaught SyntaxError: Unexpected token**\n\n`(function f(){})()` và `(function f(){}())` là hai cách để sửa lỗi liên quan đến việc thêm nhiều dấu ngoặc hơn. Các hàm này không khả dụng trong phạm vi toàn cục và bạn thậm chí có thể bỏ qua tên của chúng nếu bạn không cần tham chiếu đến chúng trong nội dung.\n\nBạn cũng có thể sử dụng toán tử void: `void function f(){}();` Tuy nhiên, có một điểm hạn chế trong chiến lược này. Bởi vì đánh giá của một biểu thức nhất định luôn không được xác định, bạn không thể sử dụng hàm IIFE nếu nó trả về bất kỳ thứ gì. Hãy xem xét tình huống sau:\n\n```js\n // Don't add JS syntax to this code block to prevent Prettier from formatting it.\nconst f = void\nfunction b() {\n    return 'f';\n}();\n\nconsole.log(f); // undefined\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-92",
    "title": "Giải thích về Internationalization và Localization?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Đây là các API chuẩn JavaScript hỗ trợ các hoạt động như đối chiếu, định dạng số, định dạng tiền tệ và định dạng ngày và giờ.\n\n* **Đối chiếu:** Đây là một phương pháp để tìm kiếm và sắp xếp các chuỗi trong một tập hợp. Nó có một đối số ngôn ngữ và nhận biết được Unicode.\n* **Định dạng số:** Các dấu phân cách được bản địa hóa và nhóm chữ số có thể được sử dụng để định dạng số. Định dạng kiểu, hệ thống số, phần trăm và độ chính xác nằm trong số các mục khác.\n* **Định dạng tiền tệ:** Các ký hiệu tiền tệ, dấu phân tách bản địa hóa và nhóm chữ số là những cách phổ biến nhất để định dạng số.\n* **Định dạng ngày và giờ:** Các dấu phân cách và thứ tự được bản địa hóa được sử dụng để định dạng. Định dạng có thể ngắn hoặc dài và có thể bao gồm các đặc điểm khác như vị trí và múi giờ.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "es6-93",
    "title": "Webpack là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "es6"
    ],
    "brief": "Webpack là một công cụ để gói các file javascript để sử dụng trong các trình duyệt. Webpack phân tích ứng dụng và tạo các gói bằng cách tạo một biểu đồ phụ thuộc ánh xạ từng module của dự án được yêu cầu. Nó cho phép bạn thực thi môi trường được host bởi Babel. Webpack có lợi thế là kết hợp nhiều module và gói vào một file JavaScript duy nhất. Nó bao gồm một máy chủ nhà dev, hỗ trợ cập nhật code và quản lý assets.\n\nVí dụ\n\nfolder_name/index.js\n\n```js\nimport bar from './func.js\";\nfunc();\n```\n\nfolder_name/func.js\n```js\nexport default function func() {\n    // body of the function\n}\n```\n\nwebpack.config.js\n\n```js\nconst path = require('path');\n\nmodule.exports = {\n    entry: './folder_name/index.js',\n    output: {\n        path: path.resolve(__dirname, 'dict'),\n        filename: 'bundle.js',\n    },\n};\n```\n\npage.html\n\n```html\n<!DOCTYPE html>\n<html>\n    <head>\n        <meta charset=\"utf-8\" />\n        ...\n    </head>\n    <body>\n        ...\n        <script src=\"dict/bundle.js\"></script>\n    </body>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-94",
    "title": "Thẻ HTML và phần tử là một?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Không. Phần tử (element) HTML được xác định bằng cách bắt đầu thẻ, bao gồm tất cả nội dung cho đến khi đóng thẻ. Ví dụ, `<h1>Heading</h1>` là một phần tử HTML, còn tag chỉ là `<h1>` và `</h1>`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-95",
    "title": "Thẻ và thuộc tính trong HTML là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thẻ là thành phần quan trọng trong HTML xác định cách nội dung sẽ được định dạng, trong khi thuộc tính đi cùng với thẻ HTML để xác định đặc trưng của phần tử HTML. Ví dụ: `<p align=\"center\">HTML Question</p>`, thì `algin` là thuộc tính để xác định đoạn văn bản sẽ hiển thị ở giữa.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-96",
    "title": "Phần tử void trong HTML là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Trong HTML sẽ có các phần tử không cần thẻ đóng. Ví dụ: `<br />`, `<img />`, `<hr />`,...",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-97",
    "title": "Ưu điểm của khoảng trắng?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Trong HTML, một chuỗi ký tự khoảng trắng được coi là một ký tự khoảng trắng. Vì trình duyệt thu gọn nhiều khoảng trắng thành một ký tự khoảng trắng duy nhất và điều này giúp dev thụt lề các dòng văn bản mà không phải lo lắng về nhiều khoảng trắng và duy trì tính dễ đọc và dễ hiểu của code HTML.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-98",
    "title": "HTML Entities là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Trong HTML một vài ký tự dành riêng như `<`, `>`, `/`,... Để sử dụng các ký tự trong trang web, ta cần dùng các ký tự đặc biệt gọi là HTML entities. Dưới đây là một số ánh xạ giữa ký tự dành riêng và ký tự entities tương ứng sẽ được sử dụng. \n\n| Character | Entity Name | Entity Number |\n|-----------|-------------|---------------|\n| <         | `&lt;`        | `&#60;`         |\n| >         | `&gt;`        | `&#62;`         |\n| &         | `&amp;`        | `&#38;`         |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-99",
    "title": "Các kiểu danh sách trong HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "![](/assets/Image_List.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-100",
    "title": "Thuộc tính `class` trong HTML là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thuộc tính class được sử dụng để chỉ định tên lớp cho một phần tử HTML. Nhiều phần tử trong HTML có thể có cùng giá trị lớp. Ngoài ra, nó chủ yếu được sử dụng để liên kết các style được viết trong CSS.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-101",
    "title": "Sự khác nhau của thuộc tính `id` và `class` trong phần tử HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Nhiều phần tử trong HTML có thể có cùng giá trị lớp, trong khi giá trị thuộc tính id của một phần tử này không thể được liên kết với phần tử HTML khác.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-102",
    "title": "multipart/form-data là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "`multipart/form-data` là một trong những giá trị của thuộc tính `enctype`. Nó được sử dụng để gửi dữ liệu file cho phía server xử lý. Các giá trị hợp lệ khác của thuộc tính `enctype` là `text/plain` and `application/x-www-form-urlencoded`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-103",
    "title": "Mô tả cấu trúc của HTML",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Mỗi trang web đều có các thành phần khác nhau để hiển thị nội dung dự định và một giao diện người dùng cụ thể. Tuy nhiên, có một số kiểu mẫu được chấp nhận trên toàn cầu để cấu trúc trang web, chẳng hạn như:\n\n- **`<header>`**: Lưu trữ thông tin bắt đầu về trang web.\n- **`<footer>`**: Biểu diễn phần cuối cùng của trang.\n- **`<nav>`**: Menu điều hướng của trang HTML.\n- **`<article>`**: Nó là một tập hợp thông tin.\n- **`<section>`**: Nó được sử dụng bên trong `article` để xác định cấu trúc cơ bản của một trang.\n- **`<aside>`**: Nội dung menu dọc của trang.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-104",
    "title": "Cách để tối ưu tải tài nguyên website?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Để tối ưu thời gian tải web ta cần tối ưu việc tải các tài nguyên:\n\n- **CDN hosting** - CDN hoặc mạng phân phối nội dung là các server được phân phối theo địa lý để giúp giảm độ trễ.\n- **File compression** - Đây là một phương pháp giúp giảm kích thước của nội dung để giảm việc truyền dữ liệu.\n- **File concatenation** - làm giảm số lượng cuộc gọi HTTP.\n- **Minify scripts** - làm giảm kích thước tổng thể của file js và CSS\n- **Parallel downloads** - Lưu trữ nội dung trong nhiều miền phụ để vượt qua giới hạn tải xuống là 6 nội dung trên mỗi miền của tất cả các trình duyệt hiện nay. Điều này có thể được cấu hình nhưng hầu hết người dùng thông thường không bao giờ sửa đổi các cài đặt này.\n- **Lazy Loading** - Thay vì tải tất cả các nội dung cùng một lúc, các nội dung không quan trọng chỉ được tải trên khi cần thiết.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-105",
    "title": "Thẻ định dạng khác nhau trong HTML",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML có các thẻ định dạng khác nhau:\n\n* `<b>` - in đậm văn bản\n* `<i>` - in nghiêng văn bản\n* `<em>` - làm cho văn bản nghiêng nhưng có thêm tầm quan trọng về ngữ nghĩa\n* `<big>` - tăng kích cỡ chữ lên một đơn vị \n* `<small>`- giảm kích cỡ chữ lên một đơn vị \n* `<sub>` - biến văn bản thành chỉ số dưới\n* `<sup>` - biến văn bản thành chỉ số trên\n* `<del>` - hiển thị dưới dạng văn bản gạch bỏ\n* `<strong>` - đánh dấu văn bản là quan trọng\n* `<mark>` - highlights văn bản\n* `<ins>` - hiển thị dưới dạng văn bản đã thêm",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-106",
    "title": "Các thể loại Doctypes khả dụng ",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Có ba thể loại Doctypes khả dung:\n\n- Strict Doctype \n- Transitional Doctype\n- Frameset Doctype",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-107",
    "title": "Hãy giải thích cách hiển thị tập ký tự đang được sử dụng trong HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Tập ký tự được xác định bởi thẻ `<meta>` trong phần tử `<head>`\n\n```html\n<!DOCTYPE html>\n<html>\n    <head>\n        <meta charset=\"UTF-8\">\n        ...\n        ...\n    </head>\n    ...\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-108",
    "title": "Sự khác nhau giữa thẻ `<strong>` và `<b>`, thẻ `<em>` và `<i>`?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Hiệu ứng trên trang web bình thường của các thẻ `<strong>`, `<b>` và `<em>`, `<i>` là như nhau. Thẻ `<b>` và `<i>` là viết tắt của chữ in đậm và chữ nghiêng. Hai thẻ này chỉ áp dụng font chữ và thẻ in đậm `<b>`, chỉ thêm mực vào chữ, các thẻ này không nói lên điều gì về văn bản.\n\nTrong khi đó, các thẻ `<strong>` và `<em>` thể hiện rằng đoạn văn bản có tầm quan trọng cao và nhấn mạnh hơn so với phần còn lại của văn bản. Các thẻ này có ý nghĩa ngữ nghĩa.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-109",
    "title": "Đặc trưng của thẻ `<head>` và `<body>` trong HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thẻ `<head>` cung cấp thông tin về tài liệu. Nó phải luôn được đặt trong thẻ `<html>`. Thẻ này chứa siêu dữ liệu (metadata) về trang web và các thẻ nằm trong thẻ head như` <link>`, `<meta>`, `<style>`, `<script>` v.v. không được hiển thị trên trang web. Ngoài ra, chỉ có thể có 1 thẻ `<head>` trong toàn bộ tài liệu html và sẽ luôn ở trước thẻ `<body>`.\n\nThẻ `<body>` xác định phần nội dung của tài liệu HTML. Nó phải luôn được đặt trong thẻ `<html>`. Tất cả nội dung cần được hiển thị trên trang web như hình ảnh, văn bản, âm thanh, video, nội dung, sử dụng các phần tử như `<p>`, `<img>`, `<audio>`, `<heading>`, `<video>`, `<div>`, v.v ... sẽ luôn nằm trong thẻ `<body>`. Ngoài ra, chỉ có 1 phần tử body trong tài liệu HTML và sẽ luôn ở sau thẻ `<head>`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-110",
    "title": "Chúng ta có thể hiển thị một trang bên trong một trang web hoặc lồng các trang web vào nhau có được không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Có, chúng tôi có thể hiển thị một trang web bên trong một trang web HTML khác. HTML cung cấp thẻ `<iframe>` để có thể thực hiện chức năng này.\n\n```html\n<iframe src=\"url of the web page to embed\" />\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-111",
    "title": "Cell Padding khác với Cell Spacing như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Cell Spacing là khoảng trống giữa hai ô liên tiếp. Trong khi, Cell Padding là khoảng trống giữa văn bản/nội dung của ô và cạnh/đường viền của ô. Xem hình bên dưới.\n\n![](/assets/cell-padding-vs-cell-spacing.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-112",
    "title": "Làm thế nào chúng ta có thể ghép hai hoặc nhiều hàng hoặc nhiều cột thành một hàng hoặc cột duy nhất trong một bảng HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML cung cấp hai thuộc tính cho bảng là `rowspan` và `colspan` để tạo một ô kéo dài tới nhiều hàng và cột tương ứng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-113",
    "title": "Có thể thay đổi một phần tử inline thành một phần tử block không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Có, có thể sử dụng thuộc tính `display` với giá trị của nó là `block`, để thay đổi phần tử inline thành phần tử block.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-114",
    "title": "Chúng ta có thể định vị một phần tử HTML bằng bao nhiêu cách?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Có 6 giá trị thuộc tính có thể dùng cho định vị phần tử HTML\n\n- **static**: phần tử sẽ xuất hiện ở vị trí mặc định dựa theo thứ tự khai báo, ta không thể sử dụng các thuộc tính `top`, `right`, `bottom`, `left` để thiết lập lại vị trí cho phần tử.\n- **absolute**: dùng để thiết lập vị trí cho một phần tử dựa theo vị trí của phần tử cha nằm gần với nó nhất, nếu không có phần tử cha nào được thiết lập thuộc tính `position` với một trong ba giá trị (relative, fixed, absolute) thì vị trí của phần tử sẽ được xác định dựa theo khung trang web.\n- **fixed**: dùng để thiết lập phần tử nằm tại một vị trí cố định trên màn hình trình duyệt mặc cho người dùng có scroll trang lên xuống hay trái phải.\n- **relative**: cũng gần giống với phương thức định vị static, đó chính là phần tử sẽ xuất hiện ở vị trí mặc định dựa theo thứ tự khai báo. Tuy nhiên, đối với phương thức định vị relative thì chúng ta có thể sử dụng các thuộc tính top, right, bottom, left để thiết lập lại vị trí cho phần tử.\n- **initial**: Reset giá trị thuộc tính về giá trị mặc định.\n- **inherit**: Kế thừa giá trị từ phần tử cha.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-115",
    "title": "Có bao nhiêu cách để hiển thị phần tử HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "1. **inline**: ta có thể hiển thị bất kỳ phần tử dạng block nào thành dạng inline. Giá trị thuộc tính `height` và `width` sẽ không ảnh hưởng.\n2. **block**: ta có thể hiển thị bất kỳ phần tử dạng inline nào thành dạng block.\n3. **inline-block**: Thuộc tính này tương tự như inline, ngoại trừ việc hiển thị dưới dạng inline-block, chúng ta có thể định dạng phần tử bằng cách sử dụng các giá trị `height` và `width`.\n4. **flex**: hiển thị phần tử container một cách linh hoạt. Nó theo sau thuộc tính `flexbox`.\n5. **inline-flex**: hiển thị container như một phần tử inline trong khi nội dung của nó vẫn tuân theo thuộc tính `flexbox`.\n6. **grid**: hiển thị nội dung phần tử như một grid container.\n7. **none**: Using this property we can hide the HTML element.\n\nMột vài kiểu hiển thị khác nhưng ít khi dùng là:\n\n* table\n* inline-table\n* table-cell\n* table-column\n* table-row\n* inline-grid\n* list-item\n* inherit\n* initial\n* table-caption",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-116",
    "title": "Sự khác biệt giữa `dislay: none` và `visibility: hidden`?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Khi sử dụng thuộc tính `visibility: hidden` cho một phần tử HTML thì phần tử đó sẽ bị ẩn khỏi trang web nhưng vẫn chiếm không gian. Trong khi đó, nếu sử dụng thuộc tính `display: none` cho một phần tử HTML thì phần tử đó sẽ bị ẩn và không chiếm bất kỳ không gian nào trên trang web.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-117",
    "title": "Làm sao để chỉ định liên kết trong HTML và giải thích thuộc tính `target`?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML cung cấp thẻ `<a>` để chỉ định liên kết trên web. Thuộc tính `href` được dùng để chỉ định liên kết và thuộc tính `target` được dùng để chỉ định cách mở liên kết. Thuộc tính `target` có các giá trị sau:\n\n* **_self**: là giá trị mặc định. Mở liên kết cùng tab hay cửa sổ với trang web.\n* **_blank**: mở ở tab mới.\n* **_parent**: mở ở frame cha.\n* **_top**: mở ở toàn cửa sổ.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-118",
    "title": "Có bao nhiêu cách để dùng CSS cùng với HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Có 3 cách là:\n- **Inline:** sử dụng thuộc tính `style` trong phần tử HTML.\n- **Internal:** sử dụng thẻ `<style>` trong thẻ `<head>`. \n- **External:** sử dụng thẻ `<link>` trong thẻ `<head>` để liên kết đến file CSS vào code HTML. \n\n![](/assets/css-styles-for-html5-element.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-119",
    "title": "Sự khác biệt giữa thẻ `<link>` và thẻ `<a>`?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thẻ `<a>` được dùng để mở liên kết đến trang web khác hay một phần nào đó ở web hiện tại nên nó có thể click vào. Trong khi thẻ `<link>` xác định một liên kết đến một nguồn tài nguyên bên ngoài, nó không thể click.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-120",
    "title": "Cách để thêm code javascript vào HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML cung cấp thẻ `<script>` để chạy code javascript cho trang web thêm sinh động.\n\n```html\n<!DOCTYPE html>\n<html>\n    <body>\n        <h1>\n            <span>This is a demo for </span>\n            <u><span id=\"demo\"></span></u>\n        </h1>\n    <script>\n        document.getElementById(\"demo\").innerHTML = \"script Tag\"\n    </script>\n    </body>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-121",
    "title": "Thẻ script dùng ở head hay body?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Nếu các script chứa các hàm event-trigger hoặc thư viện jquery thì nên đặt ở head. Nếu script viết nội dung hoặc không nằm trong hàm thì nên đặt ở cuối body. Nói tóm lại có 3 điểm cần nhớ sau:\n- Đặt thư viện hoặc sự kiện script ở head.\n- Đặt script thông thường ở head cho đến khi có vấn đề gì đó về hiệu suất.\n- Đặt script hiển thị nội dung ở cuối body.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-122",
    "title": "Form là gì và cách tạo form trong HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Form được dùng cho người dùng nhập thông tin. HTML cung cấp thẻ `<form>` cho tạo form. Để lấy thông tin từ người dùng ta có thể dùng thẻ `<input>` trong form để lưu lại dữ liệu người dùng và gửi về server xử lý. Thẻ input hỗ trợ các kiểu khác nhau như button, checkbox, number, text, password,...\n\n```html\n<form action=\"/submit_data.php\">\n   <label>Enter your name: </label>\n   <input type=\"text\" name=\"name\" /> \n   <label>Enter Mobile number </label>\n   <input type=\"number\" name=\"mobile_no\"/>\n   <input type=\"submit\" value=\"Submit\">\n</form>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-123",
    "title": "Xử lý sự kiện trong HTML?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML cho phép thực hiện kích hoạt sự kiện trong trình duyệt sử dụng javascript hoặc JQuery. Có rất nhiều sự kiện như `onClick`, `onDrag`, `onChange`, v.v. \n\n```html\n<!DOCTYPE html>\n<html>\n    <body style=\"padding-top:50px\">\n        <h3 id=\"event_demo\">0</h3>\n        <input type=\"button\" onclick=\"myFunction()\" value=\"Click Me\" />\n        <input type=\"reset\" onclick=\"reset()\" value=\"Reset\" />\n    </body>\n    \n    <script>\n        function myFunction() {\n            var value = document.getElementById(\"event_demo\").innerHTML\n            value = parseInt(value) + 1;\n            document.getElementById(\"event_demo\").innerHTML = value;\n        }\n        function reset() {\n            document.getElementById(\"event_demo\").innerHTML = 0;\n        }\n    </script>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-124",
    "title": "Các ưu điểm của HTML5 so với các phiên bản trước?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "- Hỗ trợ đa phương tiện.\n- Nó có khả năng lưu trữ dữ liệu ngoại tuyến bằng cách sử dụng cơ sở dữ liệu SQL và bộ đệm ứng dụng.\n- Javascript có thể được chạy ở chế độ nền.\n- HTML5 cũng cho phép người dùng vẽ nhiều hình dạng khác nhau như hình chữ nhật, hình tròn, hình tam giác, v.v.\n- Bao gồm các thẻ Sematic mới và các thẻ điều khiển biểu form.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-125",
    "title": "Cách để thêm nhạc và video vào web?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML5 cung cấp hai thẻ là `<audio>` và `<video>` để ta thêm nhạc và video trực tiếp vào web.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-126",
    "title": "Phần tử inline và block trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "| Inline | Block |\n|--------|-------|\n| Các phần tử inline chỉ chiếm không gian cần thiết cho nội dung và không bắt đầu một dòng mới | Các phần tử block bắt đầu trên một dòng mới và chiếm toàn bộ chiều rộng của trang có sẵn |\n| `<span>`, `<a>`, `<strong>`, `<img>`, `<button>`, `<em>`, `<select>`, `<abbr>`, `<label>`, `<sub>`, `<cite>`, `<abbr>`, `<script>`, `<label>`, `<i>`, `<input>`, `<output>`, `<q>,` ... | `<div>`, `<p>`, `<header>`, `<footer>`, `<h1>`...`<h6>`, `<form>`, `<table>`, `<canvas>`, `<video>`, `<blockquote>`, `<pre>`, `<ul>`, `<ol>`, `<figcaption>`, `<figure>`, `<hr>`, `<article>`, `<section>` ... |\n\n![](/assets/Inline_and_block_elements_in_HTML5.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-127",
    "title": "Sự khác biệt giữa thẻ img và thẻ figure?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thẻ `<figure>` chỉ định nội dung như ảnh, sơ đồ, code snippets,... Thẻ `<figure>` được dùng để tổ chức các nội dung như ảnh, tiêu đề ảnh trong khi thẻ `<img>` dùng để nhúng một ảnh vào tài liệu HTML5.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-128",
    "title": "Làm thế nào để chỉ định metadata trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Để chỉ định, ta có thể sử dụng thẻ `<meta>` (là một thẻ void, tức là nó không có thẻ đóng). Một số thuộc tính được sử dụng với thẻ meta là name, content, http-equiv, v.v. Hình ảnh dưới đây cho biết cách chỉ định metadata.\n\n![](/assets/How_to_specify_the_metadata_in_HTML5.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-129",
    "title": "Thẻ `<datalist>` và thẻ `<select>` là giống nhau?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Không. Thẻ `<datalist>` và thẻ `<select>` là khác nhau. Trong thẻ `<select>`, người dùng sẽ chọn từ một danh sách tuỳ chọn (options), trong khi `<datalist>` được sử dụng để cung cấp chức năng \"autocomplete\" cho các phần tử `<input>`, người dùng sẽ thấy một danh sách thả xuống các tùy chọn trước khi họ nhập dữ liệu.\n\n![](/assets/is-datalist-and-select-tag-same.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-130",
    "title": "Image Map là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Bản đồ ảnh (image map) có thể tạm hiểu là một loại hình ảnh đặc biệt, trên tấm hình sẽ có các vùng được xác định, mỗi vùng đó được gán với một cái liên kết.\n\n```html\n<img  src=”image_url” ,  usemap=”#workspace” />\n<map  name=”workspace”>\n    <area shape=”rect”  coords=”34, 44, 270, 350” ,  href=”xyz.html” />\n    <area shape=”rect”  coords=”10, 120, 250, 360” ,  href=”xyz.html” />\n</map>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-131",
    "title": "Phần tử Sematic là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Phần tử semantic mô tả ý nghĩa cụ thể đối với trình duyệt và nhà phát triển. Các phần tử như `<form>`, `<table>`, `<article>`, `<figure>`, ... là phần tử semantic.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-132",
    "title": "Sự khác biệt giữa thẻ `<meter>` và thẻ `<process>`?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thẻ `<progress>` được sử dụng khi ta muốn hiển thị tiến độ hoàn thành của một nhiệm vụ, trong khi thẻ `<meter>` xác định một phép đo vô hướng trong một phạm vi biết trước hoặc một giá trị phân số.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-133",
    "title": "Có thể kéo và thả trong HTML5 không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Có, trong HTML5, chúng ta có thể kéo và thả một phần tử. Điều này có thể thực hiện bằng cách sử dụng các sự kiện liên quan đến kéo và thả được sử dụng với phần tử mà chúng ta muốn kéo và thả.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-134",
    "title": "Sự khác biệt giữa phần tử SVG và Canvas trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "| SVG | Canvas |\n|-----|--------|\n| SVG là dựa trên vector, để tạo hình dạng | Dựa trên Raster, tức là bao gồm pixel |\n| Hoạt động tốt hơn với surface lớn | Hoạt động tốt hơn với surface nhỏ |\n| Có thể chỉnh sửa với script và css | Chỉ có thể chỉnh sửa với script |\n| Khả năng mở rộng cao. Có thể in ở độ phân giải cao. | Khả năng mở rộng thấp |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-135",
    "title": "Các kiểu file audio có thể dùng trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML5 hỗ trợ các định dạng audio như sau:\n1. Mp3\n2. Wav\n3. Ogg",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-136",
    "title": "Thông số kỹ thuật trong HTML5 là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thông số kỹ thuật trong HTML5 nhằm mục đích là:\n- Giới thiệu thẻ phần tử mới để cấu trúc trang tốt hơn.\n- Hình thành một tiêu chuẩn hành vi trên nhiều trình duyệt và hỗ trợ cho các thiết bị và nền tảng khác nhau.\n- Tương thích ngược với các trang web HTML phiên bản cũ hơn.\n- Giới thiệu các phần tử tương tác cơ bản mà không phụ thuộc vào các plugin, chẳng hạn như thẻ `<video>` thay vì plugin flash.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-137",
    "title": "Các khái niệm về web storage trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Web storage này giúp lưu trữ một số dữ liệu tĩnh trong bộ local storage của trình duyệt để hạn chế việc tìm nạp dữ liệu từ máy chủ quá thường xuyên. Có giới hạn kích thước dựa trên các trình duyệt khác nhau. Điều này giúp giảm thời gian tải và trải nghiệm người dùng mượt mà. Có hai loại web storage được sử dụng để lưu trữ dữ liệu cục bộ trong HTML5:\n* **Local Storage** - giúp dữ liệu được lưu trữ ngay cả khi người dùng đóng trình duyệt. Nó được lưu trữ cho từng ứng dựng web trên các trình duyệt khác nhau.\n* **Session Storage** - chỉ lưu trữ trong phiên làm việc. Nếu người dùng đóng trình duyệt nó sẽ bị xoá.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-138",
    "title": "Microdata là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Microdata là một phương thức đơn giản để phân loại các nội dung trong website. Microdata hiểu một cách đơn giản là để thêm dữ liệu có cấu trúc vào website. Microdata nó định nghĩa thuộc tính, có thể đặt vào trong HTML để cho biết trang web đó viết về mục đích gì.\n\n```html\n<div itemscope itemtype=\"http://schema.org/SoftwareApplication\">\n    <span itemprop=\"name\">Interviewbit Games</span> -\n    REQUIRES <span itemprop=\"operatingSystem\">ANDROID</span><br>\n    <link itemprop=\"applicationCategory\" href=\"http://schema.org/GameApplication\"/>\n    <div itemprop=\"aggregateRating\" itemscope itemtype=\"http://schema.org/AggregateRating\">\n        RATING:\n        <span itemprop=\"ratingValue\">4.6</span> (\n        <span itemprop=\"ratingCount\">8864</span> ratings )\n    </div>\n    <div itemprop=\"offers\" itemscope itemtype=\"http://schema.org/Offer\">\n    Price: Rs.<span itemprop=\"price\">1.00</span>\n        <meta itemprop=\"priceCurrency\" content=\"INR\" />\n    </div>\n</div>\n```\n\n* **itemid** – Thuộc tính này là bộ nhận diện global cho item\n* **itemprop** – Thuộc tính này định nghĩa một thuộc tính của item\n* **itemref** – Thuộc tính này cung cấp một danh sách các phần tử bổ sung để tìm các cặp tên-giá trị của item.\n* **itemscope** – Được sử dụng để tạo một item. Thuộc tính này là một thuộc tính logic mà nói rằng có Microdata trên trang này, và đây là nơi nó bắt đầu.\n* **itemtype** – Thuộc tính này là một URL hợp lệ mà định nghĩa item và cung cấp ngữ cảnh cho các thuộc tính.\n\nVí dụ về microdata bởi Google:\n\n![](/assets/Microdata_in_HTML5.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-139",
    "title": "Thẻ nào được dùng để biểu diễn kết quả tính toán? ",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Thẻ `<output>` được dùng để biểu diễn kết quả tính toán. Nó có các thuộc tính sau:\n- **for** - Nó xác định mối quan hệ giữa các phần tử được sử dụng trong tính toán và kết quả.\n- **form** - được sử dụng để xác định hình thức mà phần tử đầu ra thuộc về.\n- **name** - Tên của phần tử output\n\n```html\n<form oninput = \"result.value=parseInt(n1.value)+parseInt(n2.value)\">\n    <input type = \"number\" name = \"n1\" value = \"1\" /> +\n    <input type = \"number\" name = \"n2\" value = \"2\" /><br />\n    The output is: <output name = \"result\"></output>\n</form>\n```\n\nKết quả trông như:\n\n![](/assets/html-output-tag.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-140",
    "title": "Mối quan hệ giữa thẻ `<h1>` và `<header>` trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Trong HTML5 thẻ `<header>` chỉ định phần tiêu đề của trang web. Không giống như các phiên bản trước có một phần tử `<h1>` cho toàn bộ trang web, bây giờ đây chỉ có header cho một phần như `<article>` hoặc `<section>`. Theo đặc tả HTML5, mỗi phần tử `<header>` phải có ít nhất một thẻ `<h1>`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-141",
    "title": "Giải thích về đồ hoạ trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "HTML 5 hỗ trợ hai loại đồ hoạ:\n\n- **Canvas:** Nó giống như vẽ trên một tờ giấy trắng hoặc một trang web trống. Ta có thể thêm các thiết kế đồ họa khác nhau trên các trang web với các phương pháp có sẵn để vẽ các hình dạng hình học khác nhau.\n\n```html\n<!DOCTYPE HTML>\n<html>\n    <head>\n    </head>\n    <body>\n        <canvas width=\"300\" height=\"100\" style=\"border:2px solid;\"></canvas>  \n    </body>\n</html>\n```\n\n- **SVG:** Scalable Vector Graphics được sử dụng hầu hết cho các sơ đồ hoặc biểu tượng. Nó tuân theo định dạng XML.\n\n```html\n<!DOCTYPE html>\n<html>\n    <body>\n    <svg width=\"400\" height=\"110\">\n        <rect width=\"300\" height=\"100\" style=\"fill:#FFF;stroke-width:2;stroke:#000\" />\n    </svg>\n    </body>\n</html>\n```\n\nCả hai ví dụ trên đều tạo output này, chúng là hai cách tiếp cận khác nhau do HTML5 cung cấp để triển khai đồ hoạ trên trang web.\n\n![](/assets/Explain_HTML5_Graphics.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-142",
    "title": "Các kiểu input mới trong HTML5 trong form?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "- Date - Chọn ngày bằng cách dùng `type=\"date\"`\n- Week - Chọn tuần bằng cách dùng `type=\"week\"`\n- Time - Chọn thời gian bằng cách dùng `type=\"time\"`\n- Month - Chọn tháng bằng cách dùng `type=\"month\"`\n- Datetime - Kết hợp ngày và thời gian dùng `type=\"datetime\"`\n- Datetime-local - Kết hợp ngày và thời gian và chặn timezone,dùng `type=\"datetime\"`\n- Color - Chấp nhận nhiều màu dùng `type=\"color\"`\n- Email - Chấp nhận một hay nhiều email dùng `type=\"email\"` \n- Number - Chấp nhận một giá trị số với các kiểm tra bổ sung như min và max, sử dụng `type=\"number\"`\n- Search - Cho phép truy vấn tìm kiếm văn bản dùng `type=\"search\"`\n- Tel - Cho phép các số điện thoại khác nhau dùng `type=\"tel\"`\n- Placeholder - Để hiển thị một gợi ý ngắn trước khi nhập giá trị bằng cách sử dụng `type=\"placeholder\"`\n- Range - Chấp nhận giá trị số trong một phạm vi cụ thể dùng `type=\"range\"`\n- Url - Chập nhận địa chỉ trang web dùng `type=\"url\"`\n\n```html\n<form>  \n    <div>\n        <label>Date:</label>\n        <input type=\"date\" id=\"date\" />\n        <br>\n        <label>Week:</label>\n        <input type=\"week\" id=\"week\" />\n        <br>\n        <label>Month:</label>\n        <input type=\"month\" id=\"month\" />\n        <br>\n        <label>Time:</label>\n        <input type=\"time\" id=\"time\" />\n        <br>\n        <label>Datetime:</label>\n        <input type=\"datetime\" id=\"datetime\" />\n        <br>\n        <label>Datetime Local:</label>\n        <input type=\"datetime-local\" id=\"datetime-local\" />\n        <br>\n        <label>Color:</label>\n        <input type=\"color\" id=\"color\"/>\n        <br>\n        <label>Email:</label>\n        <input type=\"email\" id=\"email\" placeholder=\"email address\" />\n        <br>\n        <label>Number:</label>\n        <input type=\"number\" id=\"number\" />\n        <br>\n        <label>Search:</label>\n        <input type=\"search\" id=\"search\" />\n        <br>\n        <label>Phone:</label>\n        <input type=\"tel\" id=\"phone\" placeholder=\"Phone Number\" pattern=\"\\d{10}$\" />\n        <br>\n        <label>Range:</label>\n        <input type=\"range\" id=\"range\" />\n        <br>\n        <label>URL:</label>\n        <input type=\"url\" id=\"url\"/>\n    </div>  \n</form>\n```\n\n![](/assets/Artboard_1_2x.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-143",
    "title": "Các thẻ mới cho phần tử media trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "* `<audio>`: dùng cho các file âm thanh, nhạc, nhúng nội dung audio mà không cần plugin.\n* `<video>`: dùng cho nhúng nội dung video.\n* `<source>`: dùng cho nhiều tài nguyên media như video, audio,...\n* `<embed>`: dùng cho nội dung nhúng hay ứng dụng mở rộng.\n* `track`: tiêu đề con cho video hay audio\n\n```html\n<label>\n       Video:\n</label>\n<video width=\"320\" height=\"240\" controls>\n    <source src=\"video.mp4\" type=\"video/mp4\">\n    <track src=\"subtitles.vtt\" kind=\"subtitles\" srclang=\"en\" label=\"English\">\n</video>\n<br>\n<label>\n    Embed:\n</label>\n<embed type=\"video/webm\" src=\"https://www.youtube.com/embed/MpoE6s2psCw\" width=\"400\" height=\"300\">\n<br>\n<label>\n    Audio:\n</label>\n<audio controls>\n    <source src=\"audio.mp3\" type=\"audio/mpeg\">\n</audio>\n```\n\n![](/assets/html5-new-tags-in-media-elements.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-144",
    "title": "Tại sao bạn nghĩ rằng việc bổ sung chức năng kéo và thả trong HTML5 là quan trọng? Bạn sẽ làm thế nào để tạo một hình ảnh có thể kéo được trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Chức năng kéo và thả là một cách rất trực quan để chọn các file cục bộ. Điều này tương tự như việc hầu hết các hệ điều hành có chức năng sao chép, nó giúp cho người dùng làm việc dễ dàng. Trước khi có API kéo và thả, điều này chỉ có thể thực được bằng cách viết lập trình Javascript phức tạp hoặc các thư viện bên ngoài như jQuery.\n\nĐể bật chức năng này, có một thuộc tính có thể kéo trong thẻ `<img>` và cần đặt thuộc tính **ondrop** và **ondragover** thành một event-handler có sẵn trong script.\n\n```html\n<!DOCTYPE HTML>\n<html>\n    <head>\n    <script>\n        function allowDrop(ev) {\n            ev.preventDefault();\n        }\n        function drop(ev) {\n            ...\n        }\n    </script>\n    </head>\n    <body>\n        ...\n        <div id=\"div1\" ondrop=\"drop(event)\" ondragover=\"allowDrop(event)\" style=\"border: 1px solid #aaaaaa; width:350px; height: 70px;\"></div>\n        <br>\n        <img id=\"drag1\" src=\"img_logo.gif\" draggable=\"true\" width=\"336\" height=\"69\">\n            ...\n    </body>\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-145",
    "title": "Tại sao ta cần phần tử MathML trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "MathML là viết tắt của Mathematical Markup Language. Nó dùng cho hiển thị các biểu thức hàm số toán học trên web. Với thẻ `<math>`:\n\n```html\n<!DOCTYPE HTML>\n<html>\n    <head>\n    </head>\n    <body>\n        <math>\n            <mrow>\n                <mrow>\n                <msup>\n                    <mi> a </mi>\n                    <mn> 2 </mn>\n                </msup>\n                <mo> + </mo>\n                <msup>\n                    <mi> b </mi>\n                    <mn> 2 </mn>\n                </msup>\n                <mo> + </mo>\n                <mn> 2 </mn>\n                <mn> a </mn>\n                <mn> b </mn>\n                </mrow>\n                <mo> = </mo>\n                <mn> 0 </mn>\n            </mrow>\n        </math>\n    </body>\n</html>\n```\n\nKết quả là phương trình a2 + b2 +2ab = 0",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-146",
    "title": "Server-sent events trong HTML5 là gì? ",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Server-Sent Events (SSE) hay còn được biết đến với tên gọi Event Source là một Web Api cho phép kết nối thời gian thực giữa server và client (browser). SSE tạo ra kết nối một chiều từ server đến client sử dụng giao thức HTTP truyền thống với định nghĩa dữ liệu đơn giản cho phía server (event stream format) và API gọn nhẹ phía client.\n\nSo với phương pháp polling từ client lên server để kiểm tra dữ liệu thì SSE hiệu quả hơn rất nhiều do client chỉ cần tạo kết nối HTTP lên server một lần, và server giữ kết nối đó để liên tục gửi data cho client.\n\nWebSockets thì phức tạp và hoành tráng hơn hẳn SSE. Tuy nhiên WebSockets là kết nối hai chiều mà đôi khi ta lại không cần chiều từ client lên server. Ngoài ra WebSockets là một giao thức hoàn toàn khác và đòi hỏi server phải hỗ trợ.\n\nĐể dùng SSE, phần tử `<eventsource>` được dùng. Thuộc tính `src` dùng để chỉ định URL của server gửi luồng dữ liệu cho các sự kiện.\n\n```html\n<eventsource src = \"/cgi-bin/myfile.cgi\" />\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-147",
    "title": "Web workers là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Được thêm vào để mang lại khả năng thực thi song song và bất đồng bộ. Nó chạy nền để thực hiện các tác vụ tính toán tốn kém mà trang web không có khả năng đáp ứng. Nó thực hiện bằng cách tạo một luồng riêng cho các tác vụ như vậy. \nCó 3 loại worker chính:\n- **Dedicated Workers**: là worker được dùng bởi một script duy nhất\n- **Shared Workers** là những worker được dùng bởi nhiều script chạy trong các cửa sổ, iframe khác nhau,...\n- **Service workers** những worker này hoạt động như một proxy server giữa ứng dụng web, trình duyệt và mạng. Chủ yếu được dùng để thông báo và đồng bộ hoá API.\n\n```html\n<p>Count numbers: <output id=\"result\"></output></p>\n<button onclick=\"startWorker()\">Start Worker</button>\n<button onclick=\"stopWorker()\">Stop Worker</button>\n<script>\nvar w;\nfunction startWorker() {\n    if(typeof(Worker) !== \"undefined\") {\n        if(typeof(w) == \"undefined\") {\n            w = new Worker(\"demo_workers.js\");\n        }\n        w.onmessage = function(event) {\n            document.getElementById(\"result\").innerHTML = event.data;\n        };\n    }\n}\nfunction stopWorker() {\n    w.terminate();\n    w = undefined;\n}\n</script>\n```\n\n![](/assets/Artboard_2_2x.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-148",
    "title": "Việc sử dụng thuộc tính novalidate cho thẻ form trong HTML5 để làm gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Giá trị của nó là kiểu boolean cho biết liệu dữ liệu đang được form gửi có được xác thực trước hay không. Nếu nó là false, các form có thể được gửi mà không cần xác thực.\n\n```html\n<form action = \"\" method = \"get\" novalidate>\n        Name:<br><input type=\"name\" name=\"sname\"><br>\n       Doubt:<br><input type=\"number\" name=\"doubt\"><br>\n        <input type=\"submit\" value=\"Submit\">\n</form>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-149",
    "title": "Vector và Raster trong ảnh là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "**Rasters**: xác định thứ tự của pixel trong grid với màu sắc chính xác của pixel đó. File định dạng raster như png, jpg, ...\n\n**Vector**: xác định thuật toán với hình dạng và đường đi xác định để kết xuất ảnh trên màn hình. Vd như svg",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-150",
    "title": "Làm thế nào để hỗ trợ SVG trên trình duyệt cũ?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Để hỗ trợ các trình duyệt cũ thay vì xác định tài nguyên của svg trong thuộc tính *src* của thẻ `<img>`, thì nên xác định nó trong thuộc tính *srcset* và trong *src*, file png dự phòng phải được xác định.\n\n```html\n<img src=\"circle.png\" alt=\"circle\" srcset=\"circle.svg\">\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-151",
    "title": "Progressive rendering là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Progressive Rendering là một kỹ thuật render tuần tự các phần của trang web trong server và streaming đến client từng phần thay vì đợi render toàn bộ trang.\n\nNó ngụ ý rằng một tài quan trọng được tạo trên server, bạn có thể stream đến client mà không cần đợi những thứ không quan trọng hiển thị. Nó kết hợp cả SSR và CSR.\n\n#### Server-side rendering (SSR)\n\nServer side rendering hay SSR là cách thông thường cho việc render trang web ở trình duyệt. Như các bước mô tả bên dưới cách truyền thống để rendering nội dung web như các bước dưới đây :\n\n1. Người dùng gửi một yêu cầu tới website( Thông thường thông qua trình duyeejt)\n2. Phía server kiểm tra và chuẩn bị nội dung HTML sau khi đã đi qua một lượt các script có trong trang web\n3. Các đoạn HTML đã được biên dịch được gửi tới trình duyệt của người dùng cho việc render.\n4. Trình duyệt tải về HTML và làm các trang có thể nhìn thấy với người dùng\n5. Trình duyệt sau đó tải về Javasciprt(JS) và tiến hành thực thi JS, nó làm cho trang web có thể tương tác\n\n#### Client-side rendering \n\nClient side rendering là một cách tiếp cận khác về việc làm thế nào một trang web được xử lí để hiển thị trên trình duyệt. Ở CSR, gánh nặng về việc biên dịch nội dung, sinh ra HTML được chuyển tới phía trình duyệt người dùng.\n\nCách tiếp cận này được tiếp sức mạnh từ các framework Javascript và các thư viện. Luồng chính của một trang web render trong trường hợp Client-side rendering như sau:\n\n1. Người dùng gửi request tới webiste\n2. Thay vì một server, một con CDN có thể được sử dụng để gửi HTML, CSS và các file hỗ trợ cho người dùng.\n3. Trình duyệt tải HTML và JS trong khi nhìn thấy một biểu tượng loading\n4. Sau khi trình duyệt lấy JS về, nó sẽ tạo các yêu cầu API thông qua Ajax và lấy về các nội dung động và xử lí chúng để render ra nội dung cuối cùng.\n5. Sau khi server phản hồi, nội dung cuối cùng sẽ được render sử dụng quá trình xử lí DOM trên trình duyệt người dùng.\n\n![](/assets/progressive-rendering.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-152",
    "title": "File manifest trong HTML5 là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "File manifest được sử dụng để liệt kê các tài nguyên có thể được lưu vào bộ nhớ đệm. Trình duyệt sử dụng thông tin này để làm cho trang web tải nhanh hơn lần đầu tiên. Có 3 phần trong mainfest:\n\n* CACHE Manifest - File cần lưu vào bộ đệm\n* Network - File không bao giờ lưu vào bộ đệm, cần kết nối mạng.\n* Fallback - File dự phòng trong trường hợp trang không tiếp cận được.\n\n```text\nCACHE MANIFEST\n# 2012-06-16 v1.0.0\n/style.css\n/logo.gif\n/main.js\nNETWORK:\nlogin.php\nFALLBACK:\n/html/ /offline.html\n```\n\n```html\n<!DOCTYPE HTML>\n<html manifest=\"tutorial.appcache\">\n...\n...\n</html>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-153",
    "title": "API định vị địa lý trong HTML5?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "API định vị địa lý được sử dụng để chia sẻ vị trí thực của máy khách với các trang web. Điều này giúp cung cấp nội dung dựa trên ngôn ngữ và trải nghiệm độc đáo cho người dùng, dựa trên vị trí của họ. Nó hoạt động với một thuộc tính mới của đối tượng điều hướng toàn cầu và hầu hết các trình duyệt hiện đại đều hỗ trợ điều này.\n\n```js\nvar geolocation = navigator.geolocation;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-154",
    "title": "Viết code minh hoạ API định vị địa lý?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "```html\n<!DOCTYPE html>\n<html>\n    <body>\n        <p>Click \"try it\" button to get your coordinates.</p>\n        <button onclick=\"getLocation()\">Try It</button>\n        <p id=\"demo\"></p>\n        <script>\n            var x = document.getElementById(\"demo\");\n            \n            function getLocation() {\n                if (navigator.geolocation) {\n                    navigator.geolocation.getCurrentPosition(showPosition);\n                } else { \n                    x.innerHTML = \"Geolocation functionality is not supported by this browser.\";\n                }\n            }\n                \n            function showPosition(position) {\n                x.innerHTML = \"Latitude: \" + position.coords.latitude + \n                \"<br>Longitude: \" + position.coords.longitude;\n            }\n        </script>\n    </body>\n</html>\n```\n\nVí dụ trên yêu cầu người dùng cho phép truy cập dữ liệu vị trí thông qua API định vị địa lý và sau khi nhấp vào nút, tọa độ của vị trí thực của client sẽ được hiển thị.\n\n![](/assets/Geolocation_API.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "html-155",
    "title": "Giải thích về Web Component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "html"
    ],
    "brief": "Chúng được sử dụng để tạo các phần tử tùy chỉnh có thể sử dụng lại, nó rất khó thực hiện trong HTML truyền thống. Nó bao gồm ba công nghệ:\n\n**Custom elements** - Đây là các API JavaScript giúp xác định các phần tử tùy chỉnh và hành vi của chúng.\nShadow DOM -Đây là các API JavaScript gắn cây shadow DOM được đóng gói vào một phần tử để giữ các tính năng của phần tử đó riêng tư và không bị ảnh hưởng bởi các phần khác.\n\n```html\n<!DOCTYPE html>\n<html>\n    <head>\n        <meta charset=\"utf-8\">\n        <title>composed and composedPath demo</title>\n        <script src=\"main.js\" defer></script>\n    </head>\n    <body>\n        <h1><code>composed</code> and <code>composedPath</code> demo</h1>\n        <open-shadow text=\"I have an open shadow root\"></open-shadow>\n        <closed-shadow text=\"I have a closed shadow root\"></closed-shadow>\n    </body>\n</html>\n```\n\n```js\ncustomElements.define('open-shadow',\n    class extends HTMLElement {\n        constructor() {\n            super();\n            const pElem = document.createElement('p');\n            pElem.textContent = this.getAttribute('text');\n            const shadowRoot = this.attachShadow({mode: 'open'});\n            shadowRoot.appendChild(pElem);\n        }\n    }\n);\ncustomElements.define('closed-shadow',\n    class extends HTMLElement {\n        constructor() {\n            super();\n            const pElem = document.createElement('p');\n            pElem.textContent = this.getAttribute('text');\n            const shadowRoot = this.attachShadow({mode: 'closed'});\n            shadowRoot.appendChild(pElem);\n        }\n    }\n);\ndocument.querySelector('html').addEventListener('click', e => {\n    console.log(e.composed);\n    console.log(e.composedPath());\n});\n```\n\n![](/assets/Explain_Web_Components_and_it’s_usage..png)\n\nỞ đây 2 phần tử tùy chỉnh được xác định là `<open-shadow>` và `<closed-shadow>` lấy nội dung văn bản của chúng và chèn chúng vào DOM bóng như nội dung của phần tử `<p>`.\n\n- **HTML Template** Các template đánh dấu được viết bằng các phần tử `<template>` và `<slot>` có thể được sử dụng lại nhiều lần làm cơ sở cho cấu trúc của phần tử tùy chỉnh. \n\n```html\n<!DOCTYPE html>\n<html>\n    <head>\n        <meta charset=\"utf-8\">\n        <title>Simple template</title>\n        <script src=\"main.js\"></script>\n    </head>\n    <body>\n        <h1>Simple template</h1>\n        <template id=\"my-paragraph\">\n            <style>\n            p {\n                color: white;\n                background-color: #666;\n                padding: 5px;\n            }\n            </style>\n            <p><slot name=\"my-text\">My default text</slot></p>\n        </template>\n        <my-paragraph>\n            <span slot=\"my-text\">Let's have some different text!</span>\n        </my-paragraph>\n        <my-paragraph>\n            <ul slot=\"my-text\">\n                <li>Let's have some different text!</li>\n                <li>In a list!</li>\n            </ul>\n        </my-paragraph>\n    </body>\n</html>\n```\n\n```js\ncustomElements.define('my-paragraph',\n    class extends HTMLElement {\n        constructor() {\n            super();\n            const template = document.getElementById('my-paragraph');\n            const templateContent = template.content;\n            this.attachShadow({mode: 'open'}).appendChild(\n                templateContent.cloneNode(true)\n            );\n        }\n    }\n);\nconst slottedSpan = document.querySelector('my-paragraph span');\nconsole.log(slottedSpan.assignedSlot);\nconsole.log(slottedSpan.slot);\n```\n\n![](/assets/explain-web-components-and-its-usage.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-156",
    "title": "Sự khác biệt giữa các kiểu dữ liệu trong JavaScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Trong JavaScript các kiểu dữ liệu được chia làm hai loại là kiểu nguyên thuỷ và đối tượng. Để biết kiểu dữ liệu của các biến JavaScript, ta có thể sử dụng **typeof**.\n\n**Kiểu nguyên thuỷ**\n\n***String*** - biểu diễn một mảng ký tự hay một chuỗi. Kiểu chuỗi trong javascript có thể sử dụng một cặp dấu ngoặc kép hoặc dấu ngoặc kép đơn.\n\n```js\n var str = \"Vivek Singh Bisht\"; //sử dụng dấu ngoặc kép\n var str2 = 'John Doe'; // sử dụng dấu ngoặc đơn\n```\n\n***Number*** - biểu diễn cả số nguyên và số thực.\n\n```js\nvar x = 3; // số nguyên\nvar y = 3.6; // số thực\n```\n\n***BigInt*** - kiểu dữ liệu này được sử dụng để lưu trữ các số vượt quá giới hạn của kiểu dữ liệu Number. Nó có thể lưu trữ các số nguyên lớn và được biểu diễn bằng cách thêm “n” vào một chữ số nguyên.\n\n```js\nvar bigInteger =  234567890123456789012345678901234567890;\n```\n\n***Boolean*** - kiểu luận lý, có hai giá trị là *true* và *false*. Thường được dùng với điều kiện.\n\n```js\nvar a = 2;\nvar b =  3;\nvar c =  2;\n(a == b) // trả về false\n(a == c) // trả về true\n```\n\n***undefined*** - khi giá trị của một biến là không xác định.\n\n```js\nvar x; // giá trị của x là undefined\nvar y = undefined; // ta cũng có thể gán một biến là undefined\n```\n\n***null*** - biểu diễn giá trị null. Vì JavaScript là case-sensitive, null sẽ không giống với` Null`, `NULL`, hoặc bất kỳ biến thể khác.\n\n```js\nvar z = null;\n```\n\n***Symbol*** - mới được giới thiệu trong ES6. Nó lưu trữ các giá trị duy nhất và ẩn danh.\n\n```js\nvar symbol1 = Symbol('symbol');\n```\n\nSử dụng `typeof` để tìm kiểu nguyên thuỷ:\n\n```js\ntypeof \"John Doe\" // Returns \"string\"\ntypeof 3.14 // Returns \"number\"\ntypeof true // Returns \"boolean\"\ntypeof 234567890123456789012345678901234567890n // Returns bigint\ntypeof undefined // Returns \"undefined\"\ntypeof null // Returns \"object\" (đặc trưng của JavaScript)\ntypeof Symbol('symbol') // Returns Symbol\n```\n\nTrong JavaScript nếu dữ liệu không phải là kiểu nguyên thuỷ thì tất cả đều là object.\n\n**Object** dùng để lưu trữ tập hợp dữ liệu\n\n```js\n// Tập hợp dữ liệu dạng key-value \n\nvar obj1 = {\n   x:  43,\n   y:  \"Hello world!\",\n   z: function(){\n      return this.x;\n   }\n}\n      \n// Tập hợp dữ liệu dạng danh sách\n      \nvar array1 = [5, \"Hello\", true, 4.1];  \n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-157",
    "title": "Giải thích về Hoisting trong Javascript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Hoisting là một hành vi mặc định trong Javascript, nó sẽ chuyển tất cả khai báo biến và hàm lên trên cùng.\n\n![hoisting](/assets/hoisting-in-js.png)\n\nĐiều này có nghĩa là bất kể hàm và biến được khai báo ở đâu, chúng cũng sẽ đuọc chuyển lên đầu scope. Scope có thể là toàn cục hoặc cục bộ.\n\nVí dụ 1:\n\n```js\nhoistedVariable = 3;\nconsole.log(hoistedVariable);\n// output là 3 vì biến được khởi tạo trước khi khai báo.\nvar hoistedVariable;\n```\n\nVí dụ 2:\n\n```js\nhoistedFunction();  \n// Outputs \" Hello world! \" kể cả khi hàm được khai báo sau khi gọi.\n\nfunction hoistedFunction(){ \n  console.log(\" Hello world! \");\n}\n```\n\nVí dụ 3:\n\n```js\n// Hoisting takes place in the local scope as well\nfunction doSomething(){\n  x = 33;\n  console.log(x);\n  var x;\n}\n```\n\n*Lưu ý*: Khai báo biến được hoisting chứ phép gán biến thì không.\n\n```js\nvar x;\nconsole.log(x); // Output sẽ trả về \"undefined\" vì phép gán không được hoisting\nx = 23;\n```\n\n*Lưu ý*: Để tránh hoisting bạn có thể dùng \"use strict\"\n\n```js\n\"use strict\";\nx = 23; // Báo lỗi x  chưa được khai báo\nvar x; \n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-158",
    "title": "Sự khác biệt giữa toán tử \"==\" và \"===\" là như thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Cả hai đều dùng để so sánh, nhưng \"==\" có thể dùng với bất kỳ kiểu dữ liệu nào còn \"===\" chỉ dành cho cùng kiểu.\n\nVí dụ:\n\n```js\nvar x = 2;\nvar y = \"2\";\n(x == y)  // Trả về true vì cả hai cùng giá trị\n\n(x === y) // Trả về false vì typeof x là \"number\" còn typeof y là \"string\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-159",
    "title": "Giải thích về ép kiểu ngầm trong JavaScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Ép kiểu ngầm trong javascript là sự chuyển đổi tự động của giá trị từ kiểu dữ liệu này sang kiểu khác. Nó xảy ra khi thực hiện một biểu thức với các kiểu dữ liệu khác nhau.\n\n**Ép kiểu String**\n\nÉp kiểu string xảy ra khi dùng toán tử `+`. Một số cộng với một chuỗi, kiểu số sẽ bị ép thành kiểu chuỗi.\n\nVí dụ:\n\n```js\nvar x = 3;\nvar y = \"3\";\nx + y // Returns \"33\" \n```\n\n```js\nvar x = 24;\nvar y = \"Hello\";\nx + y   // Returns \"24Hello\";\n```\n\nĐể hiểu về hai ví dụ khi ta cộng một số vào chuỗi, thì khi JavaScript thấy biểu thức `x+y` với hai kiểu khác nhau (một số và một chuỗi), nó chuyển đổi kiểu số thành chuỗi để thực hiện hành động. Sau khi chuyển đổi, cả hai biến đều là kiểu chuỗi, thao tác `+` lúc này sẽ thành phép nối chuỗi kết quả là ra chuỗi \"33\" và \"24Hello\".\n\nNgược lại, khi thực hiện phép toán `-`, thì chuỗi lại bị ép kiểu ngầm thành số. Ví dụ:\n\n```js\nvar x = 3;\nVar y = \"3\";\nx - y    //Returns 0 since the variable y (string type) is converted to a number type\n```\n\n**Ép kiểu Boolean**\n\nÉp kiểu boolean xảy ra khi sử dụng các toán tử logic, lệnh if hay kiểm tra vòng lặp. Để hiểu về ép kiểu logic, ta cần hiểu về giá trị *truthy* và *falsy*.\n\nGiá trị *truthy* là cái sẽ được ép kiểu thành **true**. Còn *falsy* sẽ được ép kiểu thành **false**.\n\nTất cả các giá trị ngoại trừ `0`, `0n`, `-0`, `\"\"`, `null`, `undefined`, và `NaN` thì đều là truthy.\n\nCâu lệnh If:\n\n```js\nvar x = 0;\nvar y = 23;\n        \nif(x) { console.log(x) }   // The code inside this block will not run since the value of x is 0(Falsy)  \n        \nif(y) { console.log(y) }    // The code inside this block will run since the value of y is 23 (Truthy)\n```\n\nToán tử Logic:\n\nToán tử logic trong javascript không giống các ngôn ngữ lập trình khác, **nó không trả về true hay false, mà nó trả về một toán hạng**.\n\nOR ( || ) - Nếu giá trị đầu tiên là truthy, giá trị đầu tiên sẽ được trả về, ngược lại thì nó trả về giá trị thứ hai.\n\nAND ( && ) - Nếu hai giá trị đều là truthy, giá trị thứ hai sẽ được trả về. Nếu giá trị đầu là falsy sẽ trả về giá trị đầu hoặc giá trị hai là falsy sẽ trả về giá trị hai.\n\nVí dụ:\n\n```js\nvar x = 220;\nvar y = \"Hello\";\nvar z = undefined;\n        \nx | | y    // Returns 220 since the first value is truthy\n        \nx | | z   // Returns 220 since the first value is truthy\n        \nx && y    // Returns \"Hello\" since both the values are truthy\n        \ny && z   // Returns undefined since the second value is falsy\n        \nif( x && y ){ \n  console.log(\"Code runs\" ); // This block runs because x && y returns \"Hello\" (Truthy)\n}   \n        \nif( x || z ){\n  console.log(\"Code runs\");  // This block runs because x || y returns 220(Truthy)\n}\n```\n\n**Ép kiểu dấu bằng**\n\nXảy ra khi thực hiện phép \"==\". Nhớ lại thì phép **\"==\" được dùng để so sánh hai giá trị khác kiểu**.\n\nThực tế khi sử dụng \"==\" một ép kiểu ngầm đã xảy ra, chuyển đổi tất cả toán hạng về cùng kiểu và so sánh chúng.\n\nVí dụ:\n\n```js\nvar a = 12;\nvar b = \"12\";\na == b // Returns true because both 'a' and 'b' are converted to the same type and then compared. Hence the operands are equal.\n```\n\nÉp kiểu ngầm không xảy ra khi dùng \"===\". \n\n```js\nvar a = 226;\nvar b = \"226\";\n\na === b // Returns false because coercion does not take place and the  operands are of different types. Hence they are not equal.\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-160",
    "title": "JavaScript là ngôn ngữ kiểu tĩnh hay kiểu động?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "JavaScript là ngôn ngữ kiểu động. Trong ngôn ngữ kiểu động, kiểu dữ liệu của biến được kiểm tra trong khi đang chạy chương trình ngược lại với kiểu tĩnh, nơi kiểu dữ liệu của biến được kiểm tra khi biên dịch.\n\n![](/assets/static_vs_dynamic_typing.png)\n\nVì Javascript là ngôn ngữ kiểu động, nên một biến có thể giữ bất kỳ kiểu dữ liệu nào. Ví dụ:\n\n```js\nvar a = 23;\nvar a = \"Hello World!\";\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-161",
    "title": "Thuộc tính NaN trong JavaScript là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Thuộc tính NaN biểu diễn một giá trị **Not-a-Number**. Nó biểu thị một giá trị không phải là số.\n\n`typeof` của NaN trả về `Number`. Muốn kiểm tra một giá trị có phải NaN không, có thể dùng hàm `isNaN()`.\n\nVí dụ:\n\n```js\nisNaN(\"Hello\")  // Returns true\nisNaN(345)   // Returns false\nisNaN('1')  // Returns false, since '1' is converted to Number type which results in 0 ( a number) \nisNaN(true) // Returns false, since true converted to Number type results in 1 ( a number)\nisNaN(false) // Returns false\nisNaN(undefined) // Returns true\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-162",
    "title": "Giải thích về phép gán quá giá trị và phép gán qua tham chiếu?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Trong JavaScript, kiểu dữ liệu nguyên thuỷ được gán với giá trị, còn kiểu đối tượng được gán bằng tham chiếu.\n\nTrước tiên, ta cần hiểu về điều gì xảy ra khi ta tạo một biến và gán giá trị cho nó.\n\n```js\nvar x = 2;\n```\n\nTrong ví dụ trên, ta tạo một biến `x` và gán nó giá trị là \"2\". Phép \"=\" chỉ định một vài không gian trong bộ nhớ, để lưu trữ giá trị là \"2\" và trả về vị trí được chỉ định trong bộ nhớ. Do đó, biến `x` ở trên trỏ đến vị trí trong bộ nhớ thay vì trỏ trực tiếp đến giá trị 2.\n\nPhép gán thực hiện hành vi khác nhau khi làm việc với kiểu nguyên thuỷ và kiểu đối tượng.\n\n**Phép gán với kiểu nguyên thuỷ**\n\n![](/assets/passed_by_value.png)\n\n```js\nvar y = 234;\nvar z = y;\n```\n\nỞ ví dụ này, dòng đầu phép gán giá trị cho `y` là kiểu nguyên thuỷ, sau đó ở dòng thứ hai, giá trị của `y` được gán cho `z`. Phép gán chỉ định một vùng không gian mới trong bộ nhớ và trả về địa chỉ của nó. Do đó, biến `z` không chỉ đến vị trí của biến `y` thay vào đó nó chỉ đến vùng không gian mới trong bộ nhớ.\n\n```js\nvar y = #8454; // y pointing to address of the value 234\n\nvar z = y; \n        \nvar z = #5411; // z pointing to a completely new address of the value 234\n        \n// Changing the value of y\ny = 23;\nconsole.log(z);  // Returns 234, since z points to a new address in the memory so changes in y will not effect z\n```\n\nTừ ví dụ trên, ta có thể thấy rằng các kiểu dữ liệu nguyên thủy khi được truyền cho một biến khác sẽ được truyền theo giá trị. Thay vì chỉ gán cùng một địa chỉ cho một biến khác, giá trị sẽ được gán và không gian bộ nhớ mới được tạo ra.\n\n**Phép gán với kiểu đối tượng**\n\n![](/assets/passed_by_reference.png)\n\n```js\nvar obj = { name: \"Vivek\", surname: \"Bisht\" };\n\nvar obj2 = obj;\n```\n\nTrong ví dụ trên, phép gán truyền trực tiếp vị trí của biến `obj` đến biến `obj2`. Nói cách khác, tham chiếu của biến `obj` được chuyển cho biến `obj2`.\n\n```js\nvar obj = #8711;  // obj pointing to address of { name: \"Vivek\", surname: \"Bisht\" }\n\nvar obj2 = obj;\n        \nvar obj2 = #8711; // obj2 pointing to the same address \n        \n        \n// changing the value of obj1\n        \nobj1.name = \"Akki\";\n        \nconsole.log(obj2);\n        \n// Returns {name:\"Akki\", surname:\"Bisht\"} since both the variables are pointing to the same address.\n```\n\nTừ ví dụ trên, ta có thể thấy rằng trong khi truyền các kiểu dữ liệu đối tượng, phép gán trực tiếp truyền địa chỉ (tham chiếu).\n\nDo đó, các kiểu dữ liệu đối tượng luôn được truyền bằng tham chiếu.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-163",
    "title": "IIFE là gì trong JavaScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Immediately Invoked Function (IIFE) là một hàm được chạy ngay sau khi nó được định nghĩa.\n\nCú pháp của IIFE:\n\n```js\n(function(){ \n  // Do something;\n})();\n```\n\nĐể hiểu về IIFE, trước hết cần hiểu về hai dấu ngoặc đơn được thêm vào để tạo IIFE.\n\nDấu ngoặc đơn đầu tiên:\n\n```js\n(function (){\n   //Do something;\n})\n```\n\nKhi thực thi code javascript, bất cứ khi nào trình biên dịch bắt gặp từ \"function\" nó cũng sẽ cho rằng ta đang khai báo một function. Do đó, nếu ta không dùng dấu ngoặc đơn, trình biên dịch sẽ báo lỗi vì nó nghĩa ta đang khái báo một function và theo cú pháp thì các function buộc phải có tên.\n\nĐể tránh lỗi ta thêm dấu ngoặc đơn vào để trình biên dịch biết đây không phải là khai báo function mà là một biểu thức function.\n\nDấu ngoặc đơn thứ hai:\n\n```js\n(function (){\n  //Do something;\n})();\n```\n\nTừ định nghĩa IIFE, ta biết rằng code sẽ chạy ngay sai khi khai báo. Một function chỉ chạy khi nó được gọi. Nếu ta không gọi, thì chúng ta chỉ nhận về được khai báo hàm.\n\nDo đó để gọi function ta sử dụng dấu ngoặc đơn thứ hai.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-164",
    "title": "Giải thích về HOC(Higher Order Functions) trong JavaScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Các hàm hoạt động trên các hàm khác bằng cách sử dụng chúng làm tham số hoặc kết quả trả về thì được gọi là Higher Order Functions - HOC. Ví dụ:\n\n```js\nfunction higherOrder(fn) {\n  fn();\n}\n     \nhigherOrder(function() { console.log(\"Hello world\") }); \n```\n\n```js\nfunction higherOrder2() {\n  return function() {\n    return \"Do something\";\n  }\n}\n        \nvar x = higherOrder2();\nx()   // Returns \"Do something\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-165",
    "title": "Giải thích về \"this\"?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Từ khoá \"this\" trong javascript tham chiếu đến một đối tượng có thuộc tính là một hàm.\n\nGiá trị của \"this\" phụ thuộc vào đối tượng đang gọi hàm.\n\nGiả sử ta có code sau:\n\n```js\nfunction doSomething() {\n  console.log(this);\n}\n        \ndoSomething();\n```\n\nNhư vậy theo định nghĩa, this tham chiếu đến một đối tượng có hàm là thuộc tính. Vậy trong đoạn code trên hàm là thuộc tính của đối tượng nào?\n\nVì hàm được gọi từ ngữ cảnh tổng thể, nên **hàm sẽ là thuộc tính của đối tượng toàn cục**. Do đó, nếu ta chạy đoạn code trên trình duyệt kết quả sẽ là **window object**.\n\nVí dụ 2:\n\n```js\nvar obj = {\n    name:  \"vivek\",\n    getName: function(){\n    console.log(this.name);\n  }\n}\n        \nobj.getName();\n```\n\nTrong đoạn code này, hàm `getName` là thuộc tính của `obj`. Do đó, **this** sẽ tham chiếu đến đối tượng `obj`, và output sẽ là \"vivek\".\n\nVí dụ 3:\n\n```js\nvar obj = {\n    name:  \"vivek\",\n    getName: function(){\n    console.log(this.name);\n  }\n        \n}\n        \nvar getName = obj.getName;\n        \nvar obj2 = {name:\"akshay\", getName };\nobj2.getName();\n```\n\nOutput sẽ là \"akshay\". Mặc dù hàm `getName` được khai báo trong đối tượng `obj`, nhưng ở thời điểm gọi thì `getName()` lại là thuộc tính của `obj2`, do đó \"this\" sẽ tham chiếu đến `obj2`. \n\nCách ngớ ngẩn để hiểu \"this\" là, bất cứ khi nào hàm được gọi, hãy kiểm tra đối tượng trước dấu chấm. Giá trị của this sẽ luôn là đối tượng trước dấu chấm.\n\nNếu không có đối tượng nào như ở ví dụ 1, giá trị sẽ là đối tượng toàn cục.\n\nVí dụ 4:\n\n```js\nvar obj1 = {\n    address : \"Mumbai,India\",\n    getAddress: function(){\n    console.log(this.address); \n  }\n}\n       \nvar getAddress = obj1.getAddress;\nvar obj2 = {name:\"akshay\"};\nobj2.getAddress();   \n```\n\nKết quả sẽ là lỗi, vì từ khóa this tham chiếu đến đối tượng `obj2`, nhưng `obj2` không có thuộc tính “address” ‘, do đó hàm `getAddress` sẽ xảy ra lỗi.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-166",
    "title": "Giải thích về phương thức call(), aplly() và bind()?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "#### call()\n\nĐó là một phương thức được xác định trước trong javascript.\n\nPhương thức này gọi một phương thức (hàm) bằng cách chỉ định đối tượng sở hữu.\n\nVí dụ 1:\n\n```js\nfunction sayHello(){\n  return \"Hello \" + this.name;\n}\n        \nvar obj = {name: \"Sandy\"};\n        \nsayHello.call(obj);\n        \n// Returns \"Hello Sandy\"\n```\n\nPhương thức call() cho phép một đối tượng sử dụng phương thức của đối tượng khác\n\nVí dụ 2:\n\n```js\nvar person = {\n  age: 23,\n  getAge: function(){\n    return this.age;\n  }\n}\n        \nvar person2 = {age:  54};\nperson.getAge.call(person2);\n        \n// Returns 54  \n```\n\ncall() chấp nhận tham số:\n\n```js\nfunction saySomething(message){\n  return this.name + \" is \" + message;\n}\n        \nvar person4 = {name:  \"John\"};\n        \nsaySomething.call(person4, \"awesome\");\n// Returns \"John is awesome\"   \n```\n\n#### apply()\n\nTương tự như phương thức call(). Nhưng khác ở điểm **phương thức call() nhận các tham số riêng biệt, trong khi apply() nhận tham số là một mảng**.\n\n```js\nfunction saySomething(message){\n  return this.name + \" is \" + message;\n}\n        \nvar person4 = {name:  \"John\"};\n        \nsaySomething.apply(person4, [\"awesome\"]);\n```\n\n#### bind()\n\nPhương thức này trả về một hàm mới, trong đó giá trị của \"this\" sẽ được liên kết với đối tượng sở hữu, được cung cấp dưới dạng một tham số.\n\nVí dụ:\n\n```js\nvar bikeDetails = {\n    displayDetails: function(registrationNumber,brandName){\n    return this.name+ \" , \"+ \"bike details: \"+ registrationNumber + \" , \" + brandName;\n  }\n}\n        \nvar person1 = {name:  \"Vivek\"};\n        \nvar detailsOfPerson1 = bikeDetails.displayDetails.bind(person1, \"TS0122\", \"Bullet\");\n        \n// Binds the displayDetails function to the person1 object\n        \n        \ndetailsOfPerson1();\n// Returns Vivek, bike details: TS0452, Thunderbird\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-167",
    "title": "Currying trong JavaScript là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Currying là một kỹ thuật nâng cao để biến đổi một hàm với n tham số, thành n hàm với một tham số duy nhất.\n\nVí dụ:\n\n```js\nfunction add (a) {\n  return function(b){\n    return a + b;\n  }\n}\n\nadd(3)(4)\n```\n\nTrong ví dụ trên, ta có hàm `f(a,b)` sau khi currying ta đã biến đổi nó thành `f(a)(b)`.\n\nBằng cách sử dụng kỹ thuật currying, chúng ta không thay đổi chức năng của một hàm, mà chỉ thay đổi cách nó được gọi.\n\n```js\nfunction multiply(a,b){\n  return a*b;\n}\n\nfunction currying(fn){\n  return function(a){\n    return function(b){\n      return fn(a,b);\n    }\n  }\n}\n\nvar curriedMultiply = currying(multiply);\n\nmultiply(4, 3); // Returns 12\n\ncurriedMultiply(4)(3); // Also returns 12\n```\n\nNhư ta có thể thấy trong đoạn code trên, chúng ta đã chuyển đổi hàm `multiply(a, b)` thành một hàm `curriedMultiply`, nhận một tham số tại một thời điểm.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-168",
    "title": "Giải thích về Scope và Scope Chain?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Scope trong JS, xác định khả năng truy cập của các biến, hàm ở các phần khác nhau trong một đoạn code.\n\nNói chung, Scope cho biết phạm vi mà biến và hàm của ta có thể hay không thể truy cập. Có 3 loại scope trong JS:\n\n- Global Scope\n- Local hay Function Scope\n- Block Scope\n\n#### Global Scope\n\nCác biến hoặc hàm được khai báo trong namespace global đều có global scope, có nghĩa là tất cả các biến và hàm có global scope có thể được truy cập từ bất kỳ đâu bên trong code.\n\n```js\nvar globalVariable = \"Hello world\";\n\nfunction sendMessage(){\n  return globalVariable; // can access globalVariable since it's written in global space\n}\n\nfunction sendMessage2(){\n  return sendMessage(); // Can access sendMessage function since it's written in global space\n}\n\nsendMessage2();  // Returns “Hello world”\n```\n\n#### Function Scope\n\nBất kỳ biến hoặc hàm nào được khai báo bên trong một hàm đều có function scope, có nghĩa là tất cả các biến và hàm được khai báo bên trong một hàm, có thể được truy cập từ bất cứ đâu bên trong hàm chứ không phải bên ngoài nó.\n\n```js\nfunction awesomeFunction(){\n  var a = 2;\n\n  var multiplyBy2 = function(){\n    console.log(a*2); // Can access variable \"a\" since a and multiplyBy2 both are written inside the same function\n  }\n}\nconsole.log(a); // Throws reference error since a is written in local scope and cannot be accessed outside\n\nmultiplyBy2(); // Throws reference error since multiplyBy2 is written in local scope\n```\n\n#### Block Scope\n\nBlock Scope liên quan đến các biến được khai báo bằng let và const. Các biến được khai báo với var không có block scope.\n\nBlock scope cho chúng ta biết rằng bất kỳ biến nào được khai báo bên trong một khối `{}`, chỉ có thể được truy cập bên trong khối đó và không thể được truy cập bên ngoài khối đó.\n\n```js\n{\n  let x = 45;\n}\n\nconsole.log(x); // Gives reference error since x cannot be accessed outside of the block\n\nfor(let i=0; i<2; i++){\n  // do something\n}\n\nconsole.log(i); // Gives reference error since i cannot be accessed outside of the for loop block\n```\n\n#### Scope Chain\n\nJavaScript Engine cũng sử dụng scope để tìm biến. Ví dụ:\n\n```js\nvar y = 24;\n\nfunction favFunction(){\n  var x = 667;\n  var anotherFavFunction = function(){\n    console.log(x); // Does not find x inside anotherFavFunction, so looks for variable inside favFunction, outputs 667\n  }\n\n  var yetAnotherFavFunction = function(){\n    console.log(y); // Does not find y inside yetAnotherFavFunction, so looks for variable inside favFunction and does not find it, so looks for variable in global scope, finds it and outputs 24\n  }\n\n  anotherFavFunction();\n  yetAnotherFavFunction();\n}\n\n\nfavFunction();\n```\n\nNhư bạn có thể thấy trong đoạn code trên, nếu javascript engine không tìm thấy biến trong function scope, nó sẽ cố gắng kiểm tra biến ở phạm vi bên ngoài. Nếu biến không tồn tại trong phạm vi bên ngoài, nó sẽ cố gắng tìm biến trong global scope.\n\nNếu biến cũng không được tìm thấy trong không gian chung, thì lỗi tham chiếu sẽ được đưa ra.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-169",
    "title": "Giải thích về Closures trong JavaScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Closures là khả năng của một hàm ghi nhớ các biến và hàm được khai báo bên ngoài phạm vi của nó.\n\n```js\nvar Person = function(pName){\n  var name = pName;\n\n  this.getName = function(){\n    return name;\n  }\n}\n\nvar person = new Person(\"Neelesh\");\nconsole.log(person.getName());\n```\n\nHiểu closure qua ví dụ sau:\n\n```js\nfunction randomFunc(){\n  var obj1 = {name:\"Vivian\", age:45};\n\n  return function(){\n    console.log(obj1.name + \" is \"+ \"awesome\"); // Has access to obj1 even when the randomFunc function is executed\n\n  }\n}\n\nvar initialiseClosure = randomFunc(); // Returns a function\n\ninitialiseClosure(); \n```\n\nTrong đoạn code trên:\n\nHàm `randomFunc()` được thực thi và trả về một hàm khi ta thực hiện phép gán:\n\n```js\nvar initialiseClosure = randomFunc();\n```\n\nHàm được trả về được thực thi khi ta gọi `initialiseClosure`:\n\n```js\ninitialiseClosure();\n```\n\nKết quả sẽ là \"Vivian is awesome\" điều này xảy ra là do closure.\n\nKhi hàm `randomFunc()` chạy, nó sẽ thấy rằng hàm trả về đang sử dụng biến `obj1` bên trong nó: \n\n```js\nconsole.log(obj1.name + \" is \"+ \"awesome\");\n```\n\nDo đó, `randomFunc()`, thay vì hủy giá trị của `obj1` sau khi thực thi, sẽ lưu giá trị lại vào trong bộ nhớ để tham khảo thêm. Đây là lý do tại sao hàm trả về có thể sử dụng biến được khai báo bên ngoài phạm vi ngay cả sau khi hàm đã được thực thi.\n\n**Khả năng này của một hàm nhằm lưu trữ một biến để tham khảo thêm ngay cả sau khi nó được thực thi, được gọi là Closure.**",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-170",
    "title": "Prototype là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Tất cả các đối tượng javascript đều kế thừa các thuộc tính từ một **prototype**.\n\nVí dụ:\n\nĐối tượng Date kế thừa các thuộc tính từ prototype Date.\n\nĐối tượng Math kế thừa các thuộc tính từ prototype Math.\n\nĐối tượng Array kế thừa các thuộc tính từ prototype Array.\n\nTrên đầu chuỗi là `Object.prototype`. Mọi prototype đều kế thừa các thuộc tính và phương thức từ `Object.prototype`.\n\nPrototype là một bản thiết kế của một đối tượng. Prototype cho phép chúng ta sử dụng các thuộc tính và phương thức trên một đối tượng ngay cả khi các thuộc tính và phương thức không tồn tại trên đối tượng hiện tại.\n\n![](/assets/object_prototype.png)\n\nVí dụ:\n\n```js\nvar arr = [];\narr.push(2);\n\nconsole.log(arr); // Outputs [2]\n```\n\nTrong đoạn code trên, có thể thấy ta chưa xác định bất kỳ thuộc tính hoặc phương thức nào được gọi là push trên mảng `arr` nhưng javascript engine không đưa ra lỗi.\n\nLý do là việc sử dụng các prototype. Như đã thảo luận trước đây, các đối tượng Array kế thừa các thuộc tính từ prototype Array.\n\nJavascript engine thấy rằng phương thức `push` không tồn tại trên đối tượng mảng hiện tại, do đó nó tìm kiếm phương thức push bên trong prototype Array và nó tìm thấy phương thức.\n\nBất cứ khi nào thuộc tính hoặc phương thức không được tìm thấy trên đối tượng hiện tại, javascript engine sẽ luôn tìm kiếm trong prototype của nó và nếu nó vẫn không tồn tại, nó sẽ tìm bên trong prototype của prototype, v.v.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-171",
    "title": "Callback là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Callback là một hàm sẽ được thực thi sau khi một hàm khác được thực thi.\n\nTrong javascript, các hàm được coi như là **first-class citizens**, chúng có thể được sử dụng như một tham số của một hàm khác, có thể được trả về bởi một hàm khác và có thể được sử dụng như một thuộc tính của một đối tượng.\n\nCác hàm được sử dụng làm tham số cho một hàm khác được gọi là hàm callback.\n\nVí dụ:\n\n```js\nfunction divideByHalf(sum){\n  console.log(Math.floor(sum / 2));\n}\n\nfunction multiplyBy2(sum){\n  console.log(sum * 2);\n}\n\nfunction operationOnSum(num1,num2,operation){\n  var sum = num1 + num2;\n  operation(sum);\n}\n\noperationOnSum(3, 3, divideByHalf); // Outputs 3\n\noperationOnSum(5, 5, multiplyBy2); // Outputs 20\n```\n\nTrong đoạn code trên, ta đang thực hiện các phép toán cộng hai số.\n\nHàm `operationOnSum` nhận 3 tham số, `num1`, `num2` và `operator` sẽ được thực hiện trên tổng của chúng (callback).\n\nCả hai hàm `splitByHalf` và `MultiBy2` đều được sử dụng làm hàm callback trong đoạn code trên.\n\nCác hàm callback này chỉ được thực thi sau khi thực thi hàm `operationOnSum`.\n\nDo đó, callback là một hàm sẽ được thực thi sau khi một hàm khác được thực thi.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-172",
    "title": "Memoization là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Memoization là một dạng bộ nhớ đệm trong đó giá trị trả về của một hàm được lưu vào bộ đệm dựa trên các tham số của nó. Nếu tham số của hàm đó không được thay đổi, phiên bản được lưu trong bộ nhớ cache của hàm sẽ được trả về.\n\nChúng ta có thể hiểu memoization, bằng cách chuyển đổi một hàm đơn giản thành một hàm được ghi nhớ:\n\n```js\nfunction addTo256(num){\n  return num + 256;\n}\n\naddTo256(20); // Returns 276\naddTo256(40); // Returns 296\naddTo256(20); // Returns 276\n```\n\nTrong đoạn code trên, chúng ta đã viết một hàm thêm tham số vào 256 và trả về nó.\n\nKhi gọi lại hàm `addTo256` với cùng một tham số (“20” trong trường hợp trên), ta đang tính toán lại kết quả cho cùng một tham số.\n\nTính toán kết quả với cùng một tham số không phải là vấn đề lớn trong trường hợp trên, nhưng hãy tưởng tượng nếu hàm thực hiện một số công việc nặng nhọc, thì việc tính toán kết quả lặp đi lặp lại với cùng một tham số sẽ dẫn đến lãng phí thời gian.\n\nĐây là lúc memoization xuất hiện, bằng cách sử dụng memoization, chúng ta có thể lưu trữ (bộ nhớ đệm) các kết quả được tính toán dựa trên các tham số. Nếu cùng một tham số được sử dụng lại trong khi gọi hàm, thay vì tính toán kết quả, chúng tôi trực tiếp trả về giá trị đã lưu trữ (đã lưu trong bộ nhớ cache).\n\nHãy chuyển đổi hàm `addTo256` ở trên, thành một hàm được ghi nhớ:\n\n```js\nfunction memoizedAddTo256(){\n  var cache = {};\n\n  return function(num){\n    if(num in cache){\n      console.log(\"cached value\");\n      return cache[num]\n\n    }\n    else{\n      cache[num] = num + 256;\n      return cache[num];\n    }\n  }\n}\n\nvar memoizedFunc = memoizedAddTo256();\n\nmemoizedFunc(20); // Normal return\nmemoizedFunc(20); // Cached return\n```\n\nTrong đoạn code trên, nếu ta chạy hàm `memoizedFunc` với cùng một tham số, thay vì tính toán lại kết quả, nó sẽ trả về kết quả được lưu trong bộ nhớ cache.\n\n*Lưu ý* Mặc dù sử dụng memoization tiết kiệm thời gian, nhưng nó dẫn đến tiêu thụ bộ nhớ lớn hơn vì ta đang lưu trữ tất cả các kết quả được tính toán.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-173",
    "title": "Đệ quy là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Đệ quy là một kỹ thuật lặp đi lặp lại một hoạt động bằng cách tự gọi hàm lặp đi lặp lại cho đến khi nó đi đến kết quả.\n\n```js\nfunction add(number) {\n  if (number <= 0) {\n    return 0;\n  } else {\n    return number + add(number - 1);\n  }\n}\n\nadd(3) => 3 + add(2)\n          3 + 2 + add(1)\n          3 + 2 + 1 + add(0)\n          3 + 2 + 1 + 0 = 6  \n```\n\nVí dụ về một hàm đệ quy:\n\nHàm sau đây tính tổng của tất cả các phần tử trong một mảng bằng cách sử dụng đệ quy:\n\n```js\nfunction computeSum(arr){\n  if(arr.length === 1){\n    return arr[0];\n  }\n  else{\n    return arr.pop() + computeSum(arr);\n  }\n}\n\ncomputeSum([7, 8, 9, 99]); // Returns 123\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-174",
    "title": "Hàm khởi tạo trong JavaScript",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Các hàm khởi tạo được sử dụng để tạo các đối tượng trong javascript.\n\nKhi nào chúng ta sử dụng các hàm khởi tạo?\n\nNếu chúng ta muốn tạo nhiều đối tượng có các thuộc tính và phương thức giống nhau, các hàm khởi tạo được sử dụng.\n\n*Lưu ý* - Tên của một hàm khởi tạo phải luôn được viết bằng Ký hiệu Pascal: mọi từ phải bắt đầu bằng một chữ cái viết hoa.\n\nVí dụ:\n\n```js\nfunction Person(name,age,gender){\n  this.name = name;\n  this.age = age;\n  this.gender = gender;\n}\n\n\nvar person1 = new Person(\"Vivek\", 76, \"male\");\nconsole.log(person1);\n\nvar person2 = new Person(\"Courtney\", 34, \"female\");\nconsole.log(person2);\n```\n\nTrong đoạn code trên, ta đã tạo một hàm khởi tạo có tên là Person.\n\nBất cứ khi nào chúng ta muốn tạo một đối tượng mới kiểu Person,\n\nChúng tôi cần tạo nó bằng cách sử dụng từ khóa mới:\n\n```js\nvar person3 = new Person(\"Lilly\", 17, \"female\");\n```\n\nDòng code trên sẽ tạo một đối tượng mới kiểu Person.\n\nCác hàm khởi tạo cho phép chúng ta nhóm các đối tượng tương tự nhau.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-175",
    "title": "DOM là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "DOM là viết tắt của Document Object Model.\n\nDOM là interface lập trình của tài liệu XML và HTML.\n\nKhi trình duyệt cố gắng hiển thị một tài liệu HTML, nó sẽ tạo một đối tượng dựa trên tài liệu HTML được gọi là DOM. Sử dụng DOM này, chúng ta có thể thao tác hoặc thay đổi các phần tử khác nhau bên trong tài liệu HTML.\n\nVí dụ về cách code HTML được chuyển đổi thành DOM:\n\n![](/assets/dom.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-176",
    "title": "Hàm arrow là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Arrow function được giới thiệu từ phiên bản ES6 của javascript.\n\nNó cung cấp một cú pháp mới và ngắn hơn cho khai báo hàm. Hàm arrow có thể xử dụng như là một biểu thức hàm. Ta sẽ so sánh khai báo hàm thông thường với hàm arrow.\n\n```js\n// Traditional Function Expression\nvar add = function(a,b){\n  return a + b;\n}\n\n// Arrow Function Expression\nvar arrowAdd = (a,b) => a + b;\n```\n\nHàm arrow khai báo mà không cần từ khoá `function`. Nếu nó chỉ trả về một biểu thức hàm thì ta không cần sử dụng từ khoá `return` như trong ví dụ trên. Ngoài ra, đối với các hàm chỉ có một dòng, có thể bỏ qua dấu ngoặc nhọn `{}`.\n\n```js\n// Traditional function expression\nvar multiplyBy2 = function(num){\n  return num * 2;\n}\n// Arrow function expression\nvar arrowMultiplyBy2 = num => num * 2;\n```\n\nNếu hàm chỉ nhận một tham số, ta có thể bỏ dấu ngoặc đơn xung quanh nó như ví dụ trên.\n\n```js\nvar obj1 = {\n  valueOfThis: function(){\n    return this;\n  }\n}\nvar obj2 = {\n  valueOfThis: ()=>{\n    return this;\n  }\n}\n\nobj1.valueOfThis(); // Will return the object obj1\nobj2.valueOfThis(); // Will return window/global object\n```\n\nSự khác biệt lớn nhất giữa nhất giữa hàm truyền thống với arrow, là ở từ khoá **this**.\n\nNhư định nghĩa, từ khoá this tham chiếu đến đối tượng chứa hàm được gọi.\n\nNhư bạn có thể thấy, `obj1.valueOfThis()` trả về `obj1`, vì từ khoá `this` tham chiếu đến đối tượng chứa hàm đang gọi.\n\nCòn ở hàm arrow, không có ràng buộc nào của từ khóa this.\n\nTừ khoá this trong hàm arrow, không tham chiếu đến đối tượng đang gọi nó. Nó kế thừa giá trị của nó từ phạm vi cha là `window object` trong trường hợp này. \n\nDo đó, trong đoạn code trên, `obj2.valueOfThis()` trả về window object.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-177",
    "title": "Sự khác biết của biến dùng var, let và const",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Từ phiên bản ES6, từ khoá let và const được thêm vào cho khai báo biến.\n\n| keyword | const | let | var |\n|---------|-------|-----|-----|\n|global scope | no | no | yes |\n|function scope | yes | yes | yes |\n|block scope | yes | yes | no |\n|can be reassigned | no | yes | yes | \n\nTa thử xem các ví dụ:\n\n```js\nvar variable1 = 23;\n\nlet variable2 = 89;\n\nfunction catchValues(){\n  console.log(variable1);\n  console.log(variable2);\n\n// Both the variables can be accessed anywhere since they are declared in the global scope\n}\n\nwindow.variable1; // Returns the value 23\n\nwindow.variable2; // Returns undefined   \n```\n\nCác biến được khai báo với từ khóa `let` trong global scope sẽ hoạt động giống như biến được khai báo với từ khóa `var` trong global scope.\n\nCác biến được khai báo trong global scope với từ khóa var và let có thể được truy cập từ bất kỳ đâu trong code.\n\nNhưng, có một sự khác biệt!\n\nCác biến được khai báo với từ khóa var trong global scope được thêm vào đối tượng window/global. Do đó, chúng có thể được truy cập bằng `window.variableName`.\n\nTrong khi đó, các biến được khai báo với từ khóa let không được thêm vào đối tượng toàn cục, do đó, việc cố gắng truy cập các biến đó bằng cách sử dụng `window.variableName` sẽ dẫn đến lỗi.\n\n**var và let ở function scope**\n\n```js\nfunction varVsLetFunction(){\n  let awesomeCar1 = \"Audi\";\n  var awesomeCar2 = \"Mercedes\";\n}\n\nconsole.log(awesomeCar1); // Throws an error\nconsole.log(awesomeCar2); // Throws an error\n```\n\nCác biến được khai báo trong function scope bằng cách sử dụng `var` và `let` hoạt động hoàn toàn giống nhau, nghĩa là chúng không thể được truy cập từ bên ngoài phạm vi.\n\n```js\n{\n  var variable3 = [1, 2, 3, 4];\n}\n\nconsole.log(variable3); // Outputs [1,2,3,4]\n\n{\n  let variable4 = [6, 55, -1, 2];\n}\n\nconsole.log(variable4); // Throws error\n\nfor(let i = 0; i < 2; i++){\n  //Do something\n}\n\nconsole.log(i); // Throws error\n\nfor(var j = 0; j < 2; i++){\n  // Do something\n}\n\nconsole.log(j) // Outputs 2\n```\n\nTrong javascript, một khối có nghĩa là code được viết bên trong dấu ngoặc nhọn `{}`.\n\nCác biến được khai báo với từ khóa var không có block scope. Nó có nghĩa là một biến được khai báo trong block scope `{}` với từ khóa var cũng giống như khai báo biến trong global scope.\n\nCác biến được khai báo với từ khóa let bên trong block scope không thể được truy cập từ bên ngoài khối.\n\n#### const\n\nCác biến với từ khóa const hoạt động chính xác như một biến được khai báo với từ khóa let chỉ có một điểm khác biệt, bất kỳ biến nào được khai báo với từ khóa const đều là hằng số, tức là không thể được gán lại.\n\n```js\nconst x = {name:\"Vivek\"};\n\nx = {address: \"India\"}; // Throws an error\n\nx.name = \"Nikhil\"; // No error is thrown\n\nconst y = 23;\n\ny = 44; // Throws an error\n```\n\nTrong đoạn code trên, mặc dù chúng ta có thể thay đổi giá trị của một thuộc tính bên trong biến được khai báo với từ khóa const, nhưng chúng ta không thể gán lại hoàn toàn chính biến đó.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-178",
    "title": "Tham số còn lại và toán tử spread là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Cả hai đều được giới thiệu ở phiên bản ES6\n\n#### Tham số còn lại (...)\n\nNó cung cấp một cách cải tiến để xử lý các tham số của một hàm.\n\nSử dụng cú pháp *tham số còn lại*, chúng ta có thể tạo ra hàm có thể nhận một số đối số thay đổi.\n\nBất kỳ số lượng đối số nào sẽ được chuyển đổi thành một mảng bằng cách sử dụng *tham số còn lại*.\n\nNó cũng giúp giải nén tất cả hoặc một số phần của các tham số.\n\n*Tham số còn lại* có thể được sử dụng bằng cách áp dụng ba dấu chấm (...) trước các tham số.\n\n```js\nfunction extractingArgs(...args){\n  return args[1];\n}\n\n// extractingArgs(8,9,1); // Returns 9\n\nfunction addAllArgs(...args){\n  let sumOfArgs = 0;\n  let i = 0;\n  while(i < args.length){\n    sumOfArgs += args[i];\n    i++;\n  }\n  return sumOfArgs;\n}\n\naddAllArgs(6, 5, 7, 99); // Returns 117\naddAllArgs(1, 3, 4); // Returns 8\n```\n\n*Lưu ý* Tham số còn lại nên được dùng như là tham số cuối cùng của hàm\n\n```js\n// Incorrect way to use rest parameter\nfunction randomFunc(a,...args,c){\n//Do something\n}\n\n// Correct way to use rest parameter\nfunction randomFunc2(a,b,...args){\n//Do something\n}\n```\n\n#### Toán tử spread (...)\n\nMặc dù cú pháp của toán tử spread hoàn toàn giống với tham số còn lại, nhưng toán tử spread được sử dụng để trải ra các phần tử của một đối tượng có thể lặp lại. Toán tử spread được sử dụng trong các câu lệnh, biểu thức hoặc khi gọi hàm.\n\n```js\nfunction addFourNumbers(num1,num2,num3,num4){\n  return num1 + num2 + num3 + num4;\n}\n\nlet fourNumbers = [5, 6, 7, 8];\n\n\naddFourNumbers(...fourNumbers);\n// Spreads [5,6,7,8] as 5,6,7,8\n\nlet array1 = [3, 4, 5, 6];\nlet clonedArray1 = [...array1];\n// Spreads the array into 3,4,5,6\nconsole.log(clonedArray1); // Outputs [3,4,5,6]\n\n\nlet obj1 = {x:'Hello', y:'Bye'};\nlet clonedObj1 = {...obj1}; // Spreads and clones obj1\nconsole.log(obj1);\n\nlet obj2 = {z:'Yes', a:'No'};\nlet mergedObj = {...obj1, ...obj2}; // Spreads both the objects and merges it\nconsole.log(mergedObj);\n// Outputs {x:'Hello', y:'Bye',z:'Yes',a:'No'};\n```\n\n*Lưu ý* sự khác biệt giữa tham số còn lại và toán tử spread.\n- Tham số còn lại được dùng để nhận một lượng tham số có thể thay đổi và chuyển nó thành mảng, trong khi toán tử spread lấy một mảng/đối tượng và trải nó.\n- Tham số còn lại dùng cho khai báo hàm còn toán tử spread dùng cho gọi hàm\n\n### 24 Sử dụng Promise trong JavaScript\n\n**Promise dùng cho xử lý bất đồng bộ trong JavaScript**\n\nTrước promise, callback được dùng cho các thao tác bất đồng bộ. Nhưng callback có giới hạn của nó, nếu sử dụng quá nhiều callback code sẽ trở nên khó quản lý.\n\nĐối tượng promise có 4 trạng thái:\n\n- **Pending**: trạng thái bắt đầu, biểu diễn promise không phải là fulfilled, cũng không phải là rejected mà đang ở trạng thái pending.\n- **Fulfilled**: trạng thái này có nghĩa là thao tác bất đồng bộ đã hoàn tất.\n- **Rejected**: trạng này này có nghĩa là thao tác đã thất bại vì một vài lý do nào đó.\n- **Settked**: trạng thái này thể hiện promise đã rejected hoặc fulfilled.\n\nMột promise được tạo bằng cách sử dụng phương thức khởi tạo Promise, hàm này nhận một hàm callback với hai tham số, `resolve` và `reject` tương ứng.\n\n![](/assets/js_promise_resolve_reject.png)\n\n- **resolve** hàm được gọi, khi thao tác bất đồng bộ thực hiện thành công.\n- **reject** hàm được gọi, khi thao tác thất bại bởi một vài lỗi nào đó.\n\nVí dụ:\n\nPromise được dùng cho các thao tác bất đồng bộ như yêu cầu của server, để dễ hiểu ta lấy ví dụ với một phép toán để tính tổng của ba phần tử.\n\n```js\nfunction sumOfThreeElements(...elements){\n  return new Promise((resolve,reject)=>{\n    if(elements.length > 3 ){\n      reject(\"Only three elements or less are allowed\");\n    }\n    else{\n      let sum = 0;\n      let i = 0;\n      while(i < elements.length){\n        sum += elements[i];\n        i++;\n      }\n      resolve(\"Sum has been calculated: \"+sum);\n    }\n  })\n}\n```\n\nTrong đoạn code trên, ta đang tính tổng của ba phần tử, nếu độ dài của mảng phần tử lớn hơn 3, thì promise sẽ bị rejected, ngược lại thì promise sẽ được resolved và tổng được trả về.\n\nChúng ta có thể sử dụng bất kỳ promise nào bằng cách gắn các phương thức `then()` và `catch()` vào đối tượng sử dụng.\n\n![](/assets/js_promise_then_catch.png)\n\n- **then()** phương này được truy cập khi kết quả của promise là *fulfilled*.\n- **catch()** phương này được truy cập khi kết quả của promise là *rejected*.\n\nVí dụ:\n\n```js\nsumOfThreeElements(4, 5, 6)\n.then(result=> console.log(result))\n.catch(error=> console.log(error));\n// In the code above, the promise is fulfilled so the then() method gets executed\n\nsumOfThreeElements(7, 0, 33, 41)\n.then(result => console.log(result))\n.catch(error=> console.log(error));\n// In the code above, the promise is rejected hence the catch() method gets executed\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-179",
    "title": "Lớp trong JavaScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Được thêm vào ở phiên bản ES6, các lớp không là gì ngoài các cú pháp tuyệt vời cho các hàm khởi tạo.\n\nChúng cung cấp một cách mới để khai báo các hàm khởi tạo trong javascript.\n\nDưới đây là các ví dụ về cách các lớp được khai báo và sử dụng:\n\n```js\n// Before ES6 version, using constructor functions\nfunction Student(name,rollNumber,grade,section){\n  this.name = name;\n  this.rollNumber = rollNumber;\n  this.grade = grade;\n  this.section = section;\n}\n\n// Way to add methods to a constructor function\nStudent.prototype.getDetails = function(){\n  return 'Name: ${this.name}, Roll no: ${this.rollNumber}, Grade: ${this.grade}, Section:${this.section}';\n}\n\n\nlet student1 = new Student(\"Vivek\", 354, \"6th\", \"A\");\nstudent1.getDetails();\n// Returns Name: Vivek, Roll no:354, Grade: 6th, Section:A\n\n// ES6 version classes\nclass Student{\n  constructor(name,rollNumber,grade,section){\n    this.name = name;\n    this.rollNumber = rollNumber;\n    this.grade = grade;\n    this.section = section;\n  }\n\n  // Methods can be directly added inside the class\n  getDetails(){\n    return 'Name: ${this.name}, Roll no: ${this.rollNumber}, Grade:${this.grade}, Section:${this.section}';\n  }\n}\n\nlet student2 = new Student(\"Garry\", 673, \"7th\", \"C\");\nstudent2.getDetails();\n// Returns Name: Garry, Roll no:673, Grade: 7th, Section:C\n```\n\nCác điều cần nhớ về lớp:\n- Không như function, các lớp không được hoisting. Chúng cần khai báo trước khi sử dụng.\n- Một lớp có thể kế thừa thuộc tính và phương thức từ lớp khác bằng từ khoá `extends`.\n- Tất cả cú pháp trong lớp phải theo tuần thủ chế độ strict (`use strict`). Lỗi sẽ xuất hiện nếu các quy tắc trong chế độ strict không được tuân thủ.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-180",
    "title": "Hàm generator là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Được giới thiệu ở phiên bản ES6, generator function là một lớp đặc biệt của hàm.\n\n**Chúng có thể được dừng lại giữa chừng và sau đó tiếp tục từ nơi nó đã dừng lại.**\n\nHàm generator được khai báo với từ khoá **function ***:\n\n```js\nfunction* genFunc(){\n  // Perform operation\n}\n```\n\nTrong các hàm thông thường, ta sử dụng `return` để trả về giá trị, và ngay sau khi khi lệnh `return` được thực thi, việc thực thi hàm sẽ dừng lại.\n\n```js\nfunction normalFunc(){\n  return 22;\n  console.log(2); // This line of code does not get executed\n}\n```\n\nCòn với các hàm generator, khi được gọi nó sẽ không thực thi code thay vào đó nó trả về một đối tượng **generator**. Đối tượng generator này xử lý việc thực thi:\n\n```js\nfunction* genFunc(){\n  yield 3;\n  yield 4;\n}\ngenFunc(); // Returns Object [Generator] {}\n```\n\nĐối tượng generator bao gồm một phương thức được gọi là `next()`, phương thức này khi được gọi sẽ thực thi code cho đến câu lệnh `yield` gần nhất và trả về giá trị `yield`.\n\nVí dụ: nếu ta chạy phương thức `next()` trên đoạn code trên:\n\n```js\ngenFunc().next(); // Returns {value: 3, done:false}\n```\n\nNhư ta có thể thấy phương thức `next()` trả về một đối tượng bao gồm thuộc tính `value` và `done`.\n\n- Thuộc tính value đại diện cho giá trị thu được.\n- Thuộc tính done cho ta biết code của hàm đã hoàn thành hay chưa. (Trả về true nếu kết thúc).\n\nCác hàm generator được sử dụng để trả về các vòng lặp. Hãy xem một ví dụ trong đó một vòng lặp được trả về:\n\n```js\nfunction* iteratorFunc() {\n  let count = 0;\n  for (let i = 0; i < 2; i++) {\n      count++;\n      yield i;\n  }\n  return count;\n}\n\nlet iterator = iteratorFunc();\nconsole.log(iterator.next()); // {value:0,done:false}\nconsole.log(iterator.next()); // {value:1,done:false}\nconsole.log(iterator.next()); // {value:2,done:true}\n```\n\nNhư bạn có thể thấy trong đoạn code trên, dòng cuối cùng trả về `done: true`, vì code này đạt đến cuối hàm.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-181",
    "title": "Giải thích WeakSet trong JavaScript",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Trong Javascript, Set là tập hợp các phần tử đơn nhất và có thứ tự.\n\nGiống như Set, WeakSet cũng là tập hợp các phần tử đơn nhất và có thứ tự. Nhưng có vài điểm khác:\n- Weakset chỉ chứa các đối tượng và không có loại nào khác.\n- Một đối tượng bên trong weakset có tham chiếu yếu. Điều này có nghĩa là, nếu đối tượng bên trong weakset không có tham chiếu, nó sẽ được bộ dọn dẹp thu gom.\n- Không giống như Set, WeakSet chỉ có ba phương thức, add(), delete() và has().\n\n```js\nconst newSet = new Set([4, 5, 6, 7]);\nconsole.log(newSet);// Outputs Set {4,5,6,7}\n\nconst newSet2 = new WeakSet([3, 4, 5]); //Throws an error\n\n\nlet obj1 = {message:\"Hello world\"};\nconst newSet3 = new WeakSet([obj1]);\nconsole.log(newSet3.has(obj1)); // true\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-182",
    "title": "Giải thích về WeakMap trong JavaScript",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Trong JS, Map được dùng để lưu các cặp key-value. Các cặp key-value có thể là kiểu nguyên thuỷ hoặc đối tượng.\n\nWeakMap gần giống Map với vài điểm khác biệt:\n- Key và value trong weakmap phải là kiểu đối tượng.\n- Nếu không có tham chiếu đến đối tượng, đối tượng sẽ bị dọn dep.\n\n```js\nconst map1 = new Map();\nmap1.set('Value', 1);\n\nconst map2 = new WeakMap();\nmap2.set('Value', 2.3); // Throws an error\n\nlet obj = {name:\"Vivek\"};\nconst map3 = new WeakMap();\nmap3.set(obj, {age:23});\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-183",
    "title": "Cấu trúc đối tượng là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Cấu trúc đối tượng là một cách mới để trích xuất các phần tử từ một đối tượng hoặc một mảng.\n\nTrước ES6:\n\n```js\nconst classDetails = {\n  strength: 78,\n  benches: 39,\n  blackBoard:1\n}\n\nconst classStrength = classDetails.strength;\nconst classBenches = classDetails.benches;\nconst classBlackBoard = classDetails.blackBoard;\n```\n\nVí dụ tương tự sử dụng cấu trúc đối tượng:\n\n```js\nconst classDetails = {\n  strength: 78,\n  benches: 39,\n  blackBoard:1\n}\n\nconst {strength:classStrength, benches:classBenches,blackBoard:classBlackBoard} = classDetails;\n\nconsole.log(classStrength); // Outputs 78\nconsole.log(classBenches); // Outputs 39\nconsole.log(classBlackBoard); // Outputs 1\n```\n\nNhư mọi người có thể thấy, bằng cách sử dụng cấu trúc đối tượng, ta đã trích xuất tất cả các phần tử bên trong một đối tượng trong một dòng code.\n\nNếu chúng ta muốn biến mới của mình có cùng tên với thuộc tính của một đối tượng, chúng ta có thể bỏ dấu hai chấm:\n\n```js\nconst {strength:strength} = classDetails;\n// The above line of code can be written as:\nconst {strength} = classDetails;\n```\n\n#### Cấu trúc mảng:\n\nTrước ES6:\n\n```js\nconst arr = [1, 2, 3, 4];\nconst first = arr[0];\nconst second = arr[1];\nconst third = arr[2];\nconst fourth = arr[3];\n```\n\nSau có ES6:\n\n```js\nconst arr = [1, 2, 3, 4];\nconst [first,second,third,fourth] = arr;\n\nconsole.log(first); // Outputs 1\nconsole.log(second); // Outputs 2\nconsole.log(third); // Outputs 3\nconsole.log(fourth); // Outputs 4\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "javascript-184",
    "title": "Temporal Dead Zone là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "javascript"
    ],
    "brief": "Temporal Dead Zone là hành vi xảy ra với khai báo biến sử dụng **let** hoặc **const**.\n\nNó là hành vi xảy ra khi ta truy cập một biến trước khi khởi tạo.\n\nVí dụ:\n\n```js\nx = 23; // Gives reference error\n\nlet x;\n\n\nfunction anotherRandomFunc(){\n  message = \"Hello\"; // Throws a reference error\n\n  let message;\n}\nanotherRandomFunc();\n```\n\nTrong đoạn code trên, cả trong global scope và function scope, ta đang cố gắng truy cập các biến chưa được khai báo. Đây được gọi là Temporal Dead Zone.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-185",
    "title": "React là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "React là một thư viện JavaScript mã nguồn mở và giao diện người dùng, rất hữu ích trong việc phát triển giao diện người dùng dành riêng cho các ứng dụng SPA. Nó hữu ích trong việc xây dựng các thành phần giao diện người dùng (UI) phức tạp và có thể tái sử dụng của các ứng dụng web và di động vì nó tuân theo mô hình dựa trên component.\n\nTính năng của React:\n- Tăng hiệu suất của ứng dụng với Virtual DOM.\n- JSX làm cho code dễ đọc và viết.\n- Nó kết xuất cả phía máy khách và máy chủ.\n- Dễ dàng tích hợp với các frameworks khác (Angular, BackboneJS) vì nó chỉ là một thư viện giao diện.\n- Dễ dàng viết các trường hợp kiểm thử UI và tích hợp với các công cụ như JEST.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-186",
    "title": "Lợi ích khi dùng React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "- ReactJS giúp cho việc viết các đoạn code Javascript sẽ trở nên dễ dàng hơn vì nó sử dụng một cú pháp đặc biệt đó chính là cú pháp JSX. Thông qua JSX cho phép nhúng code HTML và Javascript.\n- ReactJS cho phép nhà phát triển phá vỡ những cấu trúc UI phức tạp thành những component độc lập. Các nhà phát triển sẽ không phải lo lắng về tổng thể ứng dụng web, giờ đây có thể dễ dàng chia nhỏ các cấu trúc UI/UX phức tạp thành từng component đơn giản hơn. \n- Đi kèm với ReactJS là rất nhiều các công cụ phát triển giúp cho việc debug code một cách dễ dàng hơn.\n- Một trong những ưu điểm nữa của ReactJS đó là sự thân thiện với SEO. Hầu như các JS Frameworks không thân thiện với các tìm kiếm mặc dù đã được cải thiện nhiều nhưng dưới sự hỗ trợ của các render dữ liệu trả về dưới dạng web page giúp cho SEO chuẩn hơn.\n- React cùng với React Native, Redux, Electro cùng với nhiều công cụ hữu ích khác giúp nhà phát triển xây dựng được đa dạng loại ứng dụng phù hợp với nhiều yêu cầu.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-187",
    "title": "Hạn chế của React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "- React không phải một framework hoàn chỉnh mà chỉ là thư viện.\n- Component trong React sẽ rất nhiều và mất nhiều thời gian để hiểu với các trang web phức tạp.\n- Code sẽ trở nên phức tạp khi dùng template với JSX.\n- Khá khó cho người mới bắt đầu.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-188",
    "title": "useState() trong React là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "useState() là một hooks có sẵn trong React, cho phép bạn quản lý biến state của các function component. Nó được dùng khi DOM có thứ gì đó cần được điều khiển/quản lý.\n\nTrong code bên dưới, `useState(0)` sẽ trả về một mảng trong đó tham số đầu tiên là state hiện tại của `counter` và tham số thứ hai là phương thức `setCounter` cho phép cập nhật state của counter.\n\n```jsx\n...\nconst [count, setCounter] = useState(0);\nconst [otherStuffs, setOtherStuffs] = useState(...);\n...\nconst setCount = () => {\n   setCounter(count + 1);\n   setOtherStuffs(...);\n   ...\n};\n```\n\nTa có thể sử dụng phương thức `setCounter()` cho cập nhật state của count ở bất cứ đâu. Trong ví dụ này, ta sử dụng `setCounter()` trong hàm `setCount` . Đây là một ý tưởng tuyệt với để quản lý state trong các function component, tránh sử dụng class component khi không cần thiết.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-189",
    "title": "Keys trong React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Key là một thuộc tính chuỗi đặc biệt dùng khi sử dụng danh sách phần tử.\n\n![](/assets/What_are_keys_in_React.png)\n\nVí dụ:\n\n```js\nconst ids = [1,2,3,4,5];\nconst listElements = ids.map((id)=>{\n    return(\n        <li key={id.toString()}>\n            {id}\n        </li>\n    )\n})\n```\n\n#### Ý nghĩa của keys\n\n- Key giúp react định danh các phần tử được thêm, sửa hay xoá.\n- Key được cho bởi mảng phần tử cho cung cấp định danh duy nhất của từng phần tử.\n- Không dùng key, React sẽ không hiểu thứ tự của từng phần tử.\n- Với key, React sẽ phân biệt các phần tử riêng lẻ được thêm, sửa và xoá.\n- Key được dùng cho hiển thị danh sách dữ liệu từ API.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-190",
    "title": "JSX là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "JSX là viết tắt của JavaScript XML. Nó cho phép ta viết HTML trong JavaScript và đặt nó vào DOM mà không cần dùng `appendChild()` hay `createElement()`.\n\nTheo trang chủ của React, JSX cung cấp cú pháp tuyệt vời hơn cho `React.createElement()`. Ví dụ\n\n- Không dùng JSX:\n\n```js\nconst text = React.createElement('p', {}, 'This is a text');\nconst container = React.createElement('div','{}',text );\nReactDOM.render(container,rootElement);\n```\n\n- Dùng JSX:\n\n```jsx\nconst container = (\n<div>\n    <p>This is a text</p>\n</div>\n);\nReactDOM.render(container,rootElement);\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-191",
    "title": "Sự khác biệt giữa class component và function component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Trước khi giới thiệu hooks ở phiên bản 16, các function component được gọi là stateless component và ít khi được dùng trong React. Sau khi hook ra đời, các function component giờ đã ngang hàng với class component.\n\nDù function component đang là trend hiện tại, nhưng class component vẫn còn rất quan trọng. Dưới đây là một vài so sánh cơ bản:\n\n- **Khai báo**\n\nFunction component giống như một hàm thông thường trong JS, ta có thể tạo kiểu arrow function hoặc function:\n\n```jsx\nfunction card(props){\n    return(\n        <div className=\"main-container\">\n            <h2>Title of the card</h2>\n        </div>\n    )\n}\n\nconst card = (props) => {\n    return(\n        <div className=\"main-container\">\n            <h2>Title of the card</h2>\n        </div>\n    )\n}\n```\n\nClass component sử dụng cú pháp tạo lớp của ES6\n\n```jsx\nclass Card extends React.Component{\n    constructor(props){\n        super(props);\n    }\n    render(){\n        return(\n            <div className=\"main-container\">\n                <h2>Title of the card</h2>\n            </div>\n        )\n    }\n}\n```\n\n- **Xử lý props**\n\nTa thử render component dưới đây theo cả hai cách:\n\n```jsx\n<Student Info name=\"Vivek\" rollNumber=\"23\" />\n```\n\nTrong function component, xử lý props rất thẳng thắn. Bất ký props nào cũng được xem như tham số của function component có thể xử lý trực tiếp:\n\n```jsx\nfunction StudentInfo(props){\n    return(\n        <div className=\"main\">\n            <h2>{props.name}</h2>\n            <h4>{props.rollNumber}</h4>\n        </div>\n    )\n}\n```\n\nVới class component, props được xử lý bằng `this`:\n\n```jsx\nclass StudentInfo extends React.Component{\n    constructor(props){\n        super(props);\n    }\n    \n    render(){\n        return(\n            <div className=\"main\">\n                <h2>{this.props.name}</h2>\n                <h4>{this.props.rollNumber}</h4> \n            </div>\n        )\n    }\n}\n```\n\n- **Xử lý state**\n\nFunction component sử dụng hook để quản lý state. Hook hữu ích nhất là `useState` cho thiết lập state trong component.\n\n```jsx\nfunction ClassRoom(props){\n    let [studentsCount,setStudentsCount] = useState(0);\n    \n    const addStudent = () => {\n        setStudentsCount(++studentsCount);\n    }\n        \n    return(\n        <div>\n            <p>Number of students in class room: {studentsCount}</p>\n            <button onClick={addStudent}>Add Student</button>\n        </div>\n    )\n}\n```\n\nTa không thể sử dụng hook bên trong class component, thế nên ta vẫn phải xử lý state bằng `this` trong class component.\n\n```jsx\nclass ClassRoom extends React.Component{\n    constructor(props){\n        super(props);\n\n        this.state = {studentsCount : 0};\n        this.addStudent = this.addStudent.bind(this);\n    }\n    \n    addStudent(){\n        this.setState((prevState)=>{\n            return {studentsCount: prevState.studentsCount++}\n        });\n    }\n    \n    render(){\n        return(\n            <div>\n                <p>Number of students in class room: {this.state.studentsCount}</p>\n                <button onClick={this.addStudent}>Add Student</button>\n            </div>\n        )\n    }\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-192",
    "title": "Virtual DOM là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Virtual DOM là một khái niệm trong đó biểu diễn ảo của DOM thực được lưu giữ bên trong bộ nhớ và được đồng bộ hóa với DOM thực bởi một thư viện như ReactDOM.\n\n![](/assets/virtual_DOM.png)\n\n#### Tại sao cần Virtual DOM\n\nThao tác DOM là một phần không thể thiếu của bất kỳ ứng dụng web nào, nhưng thao tác DOM khá chậm khi so sánh với các thao tác khác trong JavaScript. Hiệu quả của ứng dụng bị ảnh hưởng khi một số thao tác DOM đang được thực hiện. Hầu hết các framework JavaScript cập nhật toàn bộ DOM ngay cả khi một phần nhỏ của DOM thay đổi.\n\nVí dụ: hãy xem xét một danh sách đang được hiển thị bên trong DOM. Nếu một trong các mục trong danh sách thay đổi, toàn bộ danh sách sẽ được hiển thị lại thay vì chỉ hiển thị mục đã được thay đổi/cập nhật. Đây được gọi là cập nhật không hiệu quả.\n\nĐể giải quyết vấn đề cập nhật không hiệu quả, team React đã đưa ra khái niệm virtual DOM.\n\n![](/assets/virtual_DOM-how_does_it_work.png)\n\nĐối với mỗi đối tượng DOM, có một đối tượng DOM ảo tương ứng (bản sao), có các thuộc tính giống nhau. Sự khác biệt chính giữa đối tượng DOM thực và đối tượng DOM ảo là bất kỳ thay đổi nào trong đối tượng DOM ảo sẽ không phản ánh trực tiếp trên màn hình. Hãy coi một đối tượng DOM ảo như một bản thiết kế của đối tượng DOM thực. Bất cứ khi nào một phần tử JSX được hiển thị, mọi đối tượng DOM ảo sẽ được cập nhật.\n\n> Lưu ý- Người ta có thể nghĩ rằng việc cập nhật mọi đối tượng DOM ảo có thể không hiệu quả, nhưng không phải vậy. Cập nhật DOM ảo nhanh hơn nhiều so với cập nhật DOM thực vì chúng tôi chỉ cập nhật bản thiết kế của DOM thực.\n\nReact sử dụng hai virtual DOM để hiển thị giao diện người dùng. Một cái được sử dụng để lưu trữ trạng thái hiện tại của các đối tượng và cái còn lại để lưu trữ trạng thái trước đó của các đối tượng. Bất cứ khi nào DOM ảo được cập nhật, React so sánh hai DOM ảo và biết về đối tượng DOM ảo nào đã được cập nhật. Sau khi biết đối tượng nào đã được cập nhật, React chỉ hiển thị các đối tượng đó bên trong DOM thực thay vì hiển thị DOM thực hoàn chỉnh. Bằng cách này, với việc sử dụng virtual DOM, react sẽ giải quyết được vấn đề cập nhật không hiệu quả.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-193",
    "title": "Sự khác biệt giữa controlled component và uncontrolled component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "| Tính năng | Uncontrolled | Controlled \n|-|-|-|\n| Truy xuất giá trị một lần (như khi submit) | Yes | Yes |\n| Xác thực submit | Yes | Yes |\n| Xác thực trường | No | Yes |\n| Điều kiện cho kích hoạt nút submit | No | Yes |\n| Định dạng đầu vào | No | Yes |\n| Cung cấp nhiều input cho một mẫu dữ liệu | No | Yes |\n| Input động | No | Yes |\n\n**Controlled component**\n\nTrong controlled component, giá trị của phần tử input được điều khiển bởi React. Ta lưu trữ trạng thái của phần tử input trong code, và sử dụng callback, với bất kỳ thay đổi nào đến input sẽ được phản ánh tương tự trong code.\n\nKhi người dùng nhập dữ liệu vào phần tử input trong controlled component, hàm `onChange` kích hoạt và trong code, ta kiểm tra giá trị nhập vào là hợp lệ hay không. Nếu hợp lệ, ta thay đổi trạng thái và re-render phần tử input với giá trị mới.\n\n```jsx\nfunction FormValidation(props) {\n    let [inputValue, setInputValue] = useState(\"\");\n    let updateInput = e => {\n        setInputValue(e.target.value);\n    };\n    return (\n        <div>\n            <form>\n            <input type=\"text\" value={inputValue} onChange={updateInput} />\n            </form>\n        </div>\n    );\n}\n```\n\nNhư đoạn code trên, giá trị của phần tử input được xác định bởi biến `inputValue`. Bất kỳ thay đổi nào đến phần tử input sẽ được xử lý bởi hàm `updateInput`.\n\n**Uncontrolled component**\n\nTrong uncontrolled component, giá trị của phần tử input được xử lý bởi chính DOM. Các phần tử input này hoạt động giống như phần tử input HTML.\n\nTrạng thái của phần tử input được xử lý bởi DOM. Nên khi giá trị input thay đổi, callback sẽ không được gọi. Hoặc có thể nói là React không thực hiện bất cứ hàng động nào khi xảy ra thay đổi.\n\nKhi người dùng nhập dữ liệu vào trường input, dữ liệu cập nhật được hiển thị trực tiếp. Để truy cập giá trị phần tử input, ta có thể dùng **ref**.\n\n```jsx\nfunction FormValidation(props) {\n    let inputValue = React.createRef();\n    let handleSubmit = e => {\n        alert(`Input value: ${inputValue.current.value}`);\n        e.preventDefault();\n    };\n    return (\n        <div>\n            <form onSubmit={handleSubmit}>\n            <input type=\"text\" ref={inputValue} />\n            <button type=\"submit\">Submit</button>\n            </form>\n        </div>\n    );\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-194",
    "title": "Props trong React là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Props trong React là dữ liệu được truyền cho các component. Nó có thể là giá trị đơn hoặc đối tượng có tập giá trị được truyền cho component trong suốt quá trình bằng cách thực hiện truyền tham số (tương tự với cú pháp thuộc tính trong HTML). Ta có thể nói props là dữ liệu kế thừa được truyền từ component cha sang component con.\n\nCác chức năng của props:\n- Truyền dữ liệu tuỳ chỉnh đến component.\n- Kích hoạt thay đổi trạng thái\n- Sử dụng cho render dữ liệu.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-195",
    "title": "Giải thích state và props?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "| Props | State |\n|-|-|\n| Bất biến | Có thể thay đổi |\n| Hiệu suất tốt hơn | Phạm vi cục bộ |\n| Truyền được cho component khác | Truyền được giống như props |\n| | Có phương thức setState để đổi giá trị |\n| | Đổi trạng bất đồng bộ |\n\n**React State**\n\nTất cả component đều có sẵn đối tượng state, bao gồm tất cả giá trị thuộc tính cùng với component đó. Nói cách khác, đối tượng state điều khiển hành vi của component. Bất kỳ thay đổi giá trị thuộc tính nào của đối tượng state sẽ dẫn đến re-render component.\n\n*Khai báo đối tượng state*\n\n```jsx\nclass Car extends React.Component{\n    constructor(props){\n        super(props);\n        this.state = {\n            brand: \"BMW\",\n            color: \"black\"\n        }\n    }\n}\n```\n\n*Dùng và cập nhật đối tượng state*\n\n```jsx\nclass Car extends React.Component {\n    constructor(props) {\n        super(props);\n        this.state = {\n            brand: \"BMW\",\n            color: \"Black\"\n        };\n    }\n    changeColor() {\n        this.setState(prevState => {\n            return { color: \"Red\" };\n        });\n    }\n    render() {\n        return (\n            <div>\n                <button onClick={() => this.changeColor()}>Change Color</button>\n                <p>{this.state.color}</p>\n            </div>\n        );\n    }\n}\n```\n\n**React Props**\n\nTất cả component đều nhận vào một đối thượng tham số gọi là props (viết tắt của properties). Props có thể được truyền đi component khác và các component này nhận props như một đối số.\n\n*Truyền props cho component*\n\n```jsx\n<Car brand=\"Mercedes\"/>\n```\n\n*Nhận props từ component khác*\n\nTrong class:\n\n```jsx\nclass Car extends React.Component {\n    constructor(props) {\n        super(props);\n        this.state = {\n            brand: this.props.brand,\n            color: \"Black\"\n        };\n    }\n}\n```\n\nTrong function:\n\n```jsx\nfunction Car(props) {\n    let [brand, setBrand] = useState(props.brand);\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-196",
    "title": "Các kiểu side effect trong React component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Có hai kiểu side effect trong React.\n- **Effect không có cleanup:** Side effect này sẽ được sử dụng trong `useEffect` không hạn chế trình duyệt cập nhật màn hình. Nó cũng cải thiện khả năng phản hồi của một ứng dụng. Một vài ví dụ phổ biến là yêu cầu mạng, logging, chỉnh sửa DOM thủ công, v.v.\n- **Effect có cleanup:** Một số Hook effect sẽ yêu cầu cleanup sau khi cập nhật xong DOM. Ví dụ: nếu bạn muốn thiết lập đăng ký nguồn dữ liệu bên ngoài, nó yêu cầu dọn dẹp bộ nhớ, nếu không có thể xảy ra sự cố rò rỉ bộ nhớ. Có một thực tế là React sẽ thực hiện dọn dẹp bộ nhớ khi các component unmounting. Nhưng các effect sẽ chạy mỗi phương thức `render()` hơn là cho bất kỳ phương thức cụ thể nào. Do đó, chúng ta có thể nói rằng, trước khi thực thi các hiệu ứng thời gian, React cũng sẽ dọn dẹp các hiệu ứng từ lần hiển thị trước đó.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-197",
    "title": "Prop drilling trong React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Đôi khi trong việc phát triển các ứng dụng React, cần phải truyền dữ liệu từ một thành phần cao hơn trong hệ thống phân cấp đến một thành phần được lồng sâu vào nhau. Để truyền dữ liệu giữa các thành phần như vậy, ta chuyển các props từ một thành phần nguồn và tiếp tục truyền phần hỗ trợ cho thành phần tiếp theo trong hệ thống phân cấp cho đến khi chúng ta tiếp cận thành phần được lồng sâu.\n\nHạn chế của sử dụng prop drilling là việc truy cập dữ liệu sẽ vô cùng phức tạp trong các ứng dụng lớn.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-198",
    "title": "Error boundary là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Được giới thiệu ở React v16, error boundary cung cấp một cách để xử lý lỗi xảy ra trong giai đoạn render.\n\nBất kỳ component nào sử dụng các phương thức lifecycle cũng được xem là một error boundary. Các vị trí mà error boundary có thể được phát hiện:\n\n1. Giai đoạn Render\n2. Trong một phương thức lifecycle\n3. Trong constructor\n\n**Không dùng error boundary**\n\n```jsx\nclass CounterComponent extends React.Component{\n    constructor(props){\n        super(props);\n        this.state = {\n            counterValue: 0\n        }\n        this.incrementCounter = this.incrementCounter.bind(this);\n    }\n\n    incrementCounter(){\n        this.setState(prevState => counterValue = prevState+1);\n    }\n    render(){\n        if(this.state.counter === 2){\n            throw new Error('Crashed');\n        }\n        return(\n            <div>\n                <button onClick={this.incrementCounter}>Increment Value</button>\n                <p>Value of counter: {this.state.counterValue}</p>\n            </div>\n        )\n    }\n}\n```\n\nTrong đoạn code trên, khi `counterValue` bằng 2, ta có lỗi bên trong phương thức render.\n\nKhi không dùng error boundary, ta sẽ thấy một trang trống thay vì lỗi. Bất cứ lỗi nào trong phương thức render đều dẫn đến unmounting component. Để hiển thị lỗi khi đó, ta sử dụng error boundary.\n\n**Sử dụng error boundary**: error bounary là một component sử dụng một hoặc cả hai phương thức sau:\n\n- `getDerivedStateFromError`\n-  `componentDidCatch`\n\nVí dụ:\n\n```jsx\nclass ErrorBoundary extends React.Component {\n    constructor(props) {\n        super(props);\n        this.state = { hasError: false };\n    }\n    static getDerivedStateFromError(error) {     \n        return { hasError: true }; \n    }\n    componentDidCatch(error, errorInfo) {       \n        logErrorToMyService(error, errorInfo); \n    }\n    render() {\n        if (this.state.hasError) {     \n            return <h4>Something went wrong</h4>     \n        }\n        return this.props.children;\n    }\n}\n```\n\nTrong đoạn code trên, hàm `getDerivedStateFromError` render một fallback UI interface khi phương thực render có lỗi.\n\n`componentDidCatch` ghi lại thông tin lỗi vào một dịch vụ theo dõi lỗi.\n\nBây giờ với error boundary ta có thể render CounterComponent như sau:\n\n```jsx\n<ErrorBoundary>\n    <CounterComponent />\n</ErrorBoundary>\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-199",
    "title": "React Hooks là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "React Hooks là các hàm có sẵn cho phép các nhà phát triển sử dụng các phương thức trạng thái (state) và vòng đời (lifecycle) trong các component React. Đây là những tính năng mới được bổ sung có sẵn trong phiên bản React 16.8. Mỗi lifecycle của một component có 3 giai đoạn bao gồm mount, unmount và update. Cùng với đó, các component có state và props. Hooks sẽ cho phép các nhà phát triển sử dụng các phương pháp này để cải thiện việc tái sử dụng code với tính linh hoạt cao hơn trong việc điều hướng cây component.\n\nSử dụng Hook, tất cả các tính năng của React có thể được sử dụng mà không cần viết các class component. Ví dụ, trước phiên bản React 16.8, nó yêu cầu một class component để quản lý trạng thái của một component. Nhưng bây giờ bằng cách sử dụng hook useState, chúng ta có thể giữ trạng thái trong một function component.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-200",
    "title": "Tại sao lại cần React Hook?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "React hooks đã được giới thiệu trong phiên bản 16.8 của React. Trước đây, các function component được gọi là stateless component. Chỉ các class component mới được sử dụng cho các phương thức quản lý trạng thái và vòng đời. Nhưng vì class component quá nặng nếu như chỉ cần thay đổi một vài state hay phương thức trong lifecycle. Điều đó dẫn đến sự ra đời của React Hooks.\n\nVí dụ: sử dụng hook useState\n\n```jsx\nfunction Person(props) {\n// We are declaring a state variable called name.\n// setName is a function to update/change the value of name\nlet [name, setName] = useState('');\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-201",
    "title": "Các quy tắc sử dụng React Hooks?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "- Chỉ có thể gọi hooks trong function component (không thể dùng trong class).\n- Chỉ có thể gọi ở cấp cao, không thể gọi trong hàm, vòng lặp hay điều kiện.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-202",
    "title": "Cách dùng useEffect?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "React Hook useEffect được dùng cho thực hiện side effect trong function component. Với useEffect, ta sẽ thông báo cho React biết các component của bạn yêu cầu phải thực hiện điều gì đó sau khi render component hoặc sau khi thay đổi trạng thái. Function đã được truyền sẽ được React nhớ và gọi sau khi quá trình cập nhật DOM kết thúc. Nhừo điều này ta có thể thực hiện các thao tác khác nhau như tìm nạp dữ liệu, thiệt lập tiêu đều, quản lý DOM trực tiếp,... mà không nhắm đến giá trị output. Hook useEffect sẽ chạy theo mặc định sau lần render đầu tiên và mỗi lần cập nhật component. React đảm bảo tằng DOM sẽ  được cập nhật vào thời điểm effect chạy bởi nó.\n\nuseEffect nhận vào hai thám số: `useEffect(callback[, dependencies]);`\n\nTrong đó tham số calback đầu tiên biểu diễn hàm chứa logic side-effect và sẽ thực thi ngay lập tức khi ta thực hiện thay đổi lên DOM. Tham số dependencies thứ hai biểu diễn mảng các dependencies. useEffect chỉ thực thi nếu các dependencies có thay đổi khi render.\n\nVí dụ:\n\n```jsx\nimport { useEffect } from 'react';\n\nfunction WelcomeGreetings({ name }) {\n    const msg = `Hi, ${name}!`;     // Calculates output\n\n    useEffect(() => {\n        document.title = `Welcome to you ${name}`;    // Side-effect!\n    }, [name]);\n\n    return <div>{msg}</div>;         // Calculates output\n}\n```\n\nĐoạn code trên sẽ cập nhật tiêu đề document nó được xem như một side-effect vì nó không tính toán output trực tiếp. Đó là lý do tại sao cập nhật tiêu đề document  được đặt trong callback và cung cấp cho `useEffect()`.\n\nHãy cân nhắc rằng bạn không muốn thực hiện cập nhật tiêu đề document mỗi lần render component `WelcomeGreetings` và bạn muốn nó chỉ được thực thi khi prop `name` thay đổi thì bạn cần cung cấp `name` làm phụ thuộc đến `useEffect(callback, [name])`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-203",
    "title": "Sử dụng refs với React Hooks?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Trước đây, các ref chỉ giới hạn trong các class component nhưng giờ đây nó cũng có thể được truy cập trong các function component thông qua `useRef` trong React Hook.\n\nCác refs được sử dụng cho:\n\n- Quản lý tiêu điểm, phát lại phương tiện hoặc lựa chọn văn bản.\n- Tích hợp với các thư viện DOM của bên thứ ba.\n- Kích hoạt các ảnh động bắt buộc.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-204",
    "title": "Hook tuỳ chỉnh là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Một hook tùy chỉnh(custom hooks) là một hàm trong Javascript có tên bắt đầu bằng **use** và gọi các hook khác. Nó là một phần của bản cập nhật hook React v16.8 và cho phép bạn sử dụng lại logic trạng thái mà không cần phải cấu trúc lại cấu trúc phân cấp component.\n\nTrong hầu hết các trường hợp, hook tùy chỉnh được coi là đủ để thay thế render props và HoC (High-Order components) và giảm số lượng lồng ghép cần thiết. Hooks  tuỳ chỉnh sẽ cho phép bạn tránh nhiều lớp trừu tượng hoặc wrapper hell có thể đi kèm với render props và HoC.\n\nNhược điểm của Hooks tuỳ chỉnh là nó không thể được sử dụng bên trong các lớp.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-205",
    "title": "Strict mode trong React là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "StrictMode là công cụ được thêm vào ở React v16.3 để highlight các vấn đề tiềm ẩn trong React. Nó thực hiện kiểm tra bổ sung lên ứng dụng.\n\n```jsx\nfunction App() {\n    return (\n        <React.StrictMode>\n            <div classname=\"App\">\n                <Header/>\n                <div>\n                    Page Content\n                </div>\n                <Footer/>\n            </div>\n        </React.StrictMode>\n    );\n}\n```\n\nĐể khởi động StrictMode, thẻ `<React.StrictMode>` được thêm vào ứng dụng:\n\n```js\nimport React from \"react\";\nimport ReactDOM from \"react-dom\";\nimport App from \"./App\";\nconst rootElement = document.getElementById(\"root\");\nReactDOM.render(\n<React.StrictMode>\n  <App />\n</React.StrictMode>,\nrootElement\n);\n```\n\nStrictMode giúp giải quyết các vấn đề sau:\n\n- **Xác định các component với phương thức lifecycle**\n    - Một số phương thức lifecycle không an toàn khi dùng bất đồng bộ trong ứng dụng react. Với thư viện bên thứ 3, thật khó để đảm bảo một số phương thức lifecycle nhất định không được dùng.\n    - StrictMode giúp ta bằng cách cung cấp cảnh báo với bất kỳ class component nào sử dụng phương thức lifecycle không an toàn.\n- **Cảnh báo sử dụng chuỗi API kế thừa**\n    - Nếu sử dụng phiên bản cũ của React, **callback ref** được đề nghị là cách để quản lý **refs** thay vì dùng **chuỗi refs**. StringMode đưa ra cảnh báo nếu bản sử dụng chuỗi ref để quản lý refs.\n- **Cảnh báo sử dụng findDOMNode**\n    - Phương thức `findDOMNode()` dùng để tìm cây của node DOM. Phương thức này đã không còn hỗ trợ trogn React. Do đó, StrictMode đưa ra cảnh báo khi ta dùng phương thức này.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-206",
    "title": "Ngăn chặn re-render trong React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Nguyên nhân cho re-render:\n    - Re-render một component và con của nó xảy ra khi props hoặc state của component thay đổi\n    - Re-render component không có cập nhật, sẽ ảnh hưởng đến hiệu suất của ứng dụng\n\nCách để chặn re-render:\n\n```jsx\nclass Parent extends React.Component {\n    state = { messageDisplayed: false };\n    \n    componentDidMount() {\n        this.setState({ messageDisplayed: true });\n    }\n    \n    render() {\n        console.log(\"Parent is getting rendered\");\n        return (\n            <div className=\"App\">\n                <Message />\n            </div>\n        );\n    }\n}\n    \nclass Message extends React.Component {\n    constructor(props) {\n        super(props);\n        this.state = { message: \"Hello, this is vivek\" };\n    }  \n    \n    render() {\n        console.log(\"Message is getting rendered\");\n        return (\n            <div>\n                <p>{this.state.message}</p>\n            </div>\n        );\n    }\n}\n```\n\nComponent `Parent` là cha của component `Message`. Bất kỳ thay đổi nào đến `Parent` sẽ dẫn đến re-render ở cả `Message`. Để ngăn chặn điều này, ta sử dụng phương thức `shouldComponentUpdate()`:\n\n```jsx\nclass Message extends React.Component {\n    constructor(props) {\n        super(props);\n        this.state = { message: \"Hello, this is vivek\" };\n    }\n\n    shouldComponentUpdate() {\n        console.log(\"Does not get rendered\");\n        return false;\n    }\n\n    render() {\n        console.log(\"Message is getting rendered\");\n        return (\n            <div>\n                <p>{this.state.message}</p>\n            </div>\n        );\n    }\n}\n```\n\nNhư đã thấy, ta trả về false cho phương thức `shouldComponentUpdate()` ngăn chặn component con bị re-render.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-207",
    "title": "Các cách khác nhau để chỉnh style component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "**Inline Styling:** ta có thể chỉnh style trực tiếp lên phần tử bằng cách dùng thuộc tính `style`. Nhớ giá trị của `style` luôn là đối tượng JavaScript:\n\n```jsx\nclass RandomComponent extends React.Component {\n    render() {\n        return (\n            <div>\n            <h3 style={{ color: \"Yellow\" }}>This is a heading</h3>\n            <p style={{ fontSize: \"32px\" }}>This is a paragraph</p>\n            </div>\n        );\n    }\n}\n```\n\n**Javascript Object:** ta có thể tạo đối tượng JavaScript và tập mô tả thuộc tính style. Các đối tượng có thể dùng như giá trị của thuộc tính style.\n\n```jsx\nclass RandomComponent extends React.Component {\n    paragraphStyles = {\n        color: \"Red\",\n        fontSize: \"32px\"\n    };\n\n    headingStyles = {\n        color: \"blue\",\n        fontSize: \"48px\"\n    };\n\n    render() {\n        return (\n            <div>\n            <h3 style={this.headingStyles}>This is a heading</h3>\n            <p style={this.paragraphStyles}>This is a paragraph</p>\n            </div>\n        );\n    }\n}\n```\n\n**CSS Stylesheet:** Ta sẽ tạo một file CSS riêng và viết tất cả style cho component trong file đó. Sau đó import nó vào file React.\n\n```jsx\nimport './RandomComponent.css';\n\nclass RandomComponent extends React.Component {\n    render() {\n        return (\n            <div>\n                <h3 className=\"heading\">This is a heading</h3>\n                <p className=\"paragraph\">This is a paragraph</p>\n            </div>\n        );\n    }\n}\n```\n\n**CSS Module:** Tương tự như file CSS, nhưng ta sửa thành `.module.css`, với cách này tên lớp sẽ được mã hoá, đồng thời nó hỗ trợ kiểu viết tương tự sass.\n\n```css\n.paragraph{\n    color:\"red\";\n    border:1px solid black;\n}\n```\n\nTa có thể import file vào component như sau:\n\n```jsx\nimport styles from  './styles.module.css';\n\nclass RandomComponent extends React.Component {\n    render() {\n        return (\n            <div>\n                <h3 className=\"heading\">This is a heading</h3>\n                <p className={styles.paragraph} >This is a paragraph</p>\n            </div>\n        );\n    }\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-208",
    "title": "Các kỹ thuật tối ưu hiệu suất ứng dụng React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "- **useMemo()**\n    - Là hook dùng cho caching CPU.\n    - Đôi khi trong các ứng dụng web, các hàm đắt (tính toán nhiều, tốn bộ nhớ) được gọi liên túc do re-render đẫn đến tốc độ render chậm, hiệu suất kém.\n    - useMemo() có thể sử dụng cho cache cám hàm như vậy. Bằng cách dùng useMemo() các hàm đó chỉ được gọi khi cần thiết.\n- **React.PureComponent**\n    - Là class component cơ sở để kiểm tra state và props của một component để biết khi nào nó nên được cập nhật.\n    - Thay vì dùng React.Component, ta có sử dụng React.PureComponent để giảm việc re-render không cần thiết.\n- **Duy trì vị trí state**\n    - Đây là quá trình chuyển state đến nơi bạn nhất có thể.\n    - Thỉnh thoảng ta có các state không cần thiết nằm trong component cha để gây khó đọc và bảo trì hơn, thậm chí là dẫn đến re-render không cần thiết.\n    - Để tốt hơn, ta chuyển các state vô nghĩa ở component cha sang một component riêng biệt.\n- **Lazy Loading**\n    - Đây là kỹ thuật dùng để giảm thời gian tải của ứng dụng React. Lazy loading giúp tối ưu hiệu suất ứng dụng web bằng cách chỉ tải khi cần thiết.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-209",
    "title": "Truyền dữ liệu giữa các component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "![](/assets/How_to_pass_data_between_react_components.png)\n\n**Từ component cha sang component con (dùng props)**\n\nTa có thể làm như sau:\n\n```jsx\nimport ChildComponent from \"./Child\";\n\nfunction ParentComponent(props) {\n    let [counter, setCounter] = useState(0);\n    let increment = () => setCounter(++counter);\n   \n    return (\n        <div>\n            <button onClick={increment}>Increment Counter</button>\n            <ChildComponent counterValue={counter} />\n        </div>\n    );\n}\n```\n\nNhư ta có thể thấy trong đoạn code trên, ta đang hiển thị component con bên trong component cha, bằng cách cung cấp một prop tên là `counterValue`. Giá trị của `counter` được chuyển từ component cha sang con.\n\nTa có thể sử dụng dữ liệu được chuyển đến component con như sau:\n\n```jsx\nfunction ChildComponent(props) {\n    return (\n        <div>\n            <p>Value of counter: {props.counterValue}</p>\n        </div>\n    );\n}\n```\n\n**Từ component con sang cha (dùng callback)**\n\nTa có các bước sau:\n- Tạo một callback trong component cha nhận dữ liệu cần thiết như tham số.\n- Truyền callback này như props cho component con.\n- Gửi dữ liệu từ component con bằng cách dùng callback.\n\nVí dụ:\n\nTạo callback và gửi nó như prop đến component con:\n\n```jsx\nfunction ParentComponent(props) {\n    let [counter, setCounter] = useState(0);\n    let callback = valueFromChild => setCounter(valueFromChild);\n\n    return (\n        <div>\n            <p>Value of counter: {counter}</p>\n            <ChildComponent callbackFunc={callback} counterValue={counter} />\n        </div>\n    );\n}\n```\n\nSau đó ta truyền dữ liệu từ component con đến component cha:\n\n```jsx\nfunction ChildComponent(props) {\n    let childCounterValue = props.counterValue;\n    \n    return (\n        <div>\n            <button onClick={() => props.callbackFunc(++childCounterValue)}>\n                Increment Counter\n            </button>\n        </div>\n    );\n}\n```\n\nBây giờ khi ta click vào button, ta sẽ tăng giá trị `childCounterValue` đến `props.callbackFunc`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-210",
    "title": "High-Order Component là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "High-Order Component (HOC) là một hàm nhận một component làm tham số và trả về một component mới.\n\n![](/assets/Higher_Order_Components.png)\n\n*Tại sao lại cần HOC*\n\nTrong phát triển ứng dụng React, ta có thể phát triển component khá giống nhau với vài sự khác biệt nhỏ. Trong hầu hết trường hợp, việc phát triển các component tương tự không phải là vấn đề, nhưng khi ứng dụng lớn hơn, chúng ta cần giữ cho code mình DRY. Do đó, chúng ta muốn một sự trừu tượng cho phép chúng ta xác định logic này ở một nơi duy nhất và chia sẻ nó trên các component. HOC cho phép chúng ta tạo ra sự trừu tượng đó.\n\nVí dụ:\n\nComponent sau dùng để hiển thị danh sách bài viết:\n\n```jsx\n// \"GlobalDataSource\" is some global data source\nclass ArticlesList extends React.Component {\n    constructor(props) {\n        super(props);\n        this.handleChange = this.handleChange.bind(this);\n        this.state = {\n            articles: GlobalDataSource.getArticles(),\n        };\n    }\n    componentDidMount() {\n        // Listens to the changes added\n        GlobalDataSource.addChangeListener(this.handleChange);\n    }\n    componentWillUnmount() {\n        // Listens to the changes removed\n        GlobalDataSource.removeChangeListener(this.handleChange);\n    }\n    handleChange() {\n        // States gets Update whenver data source changes\n        this.setState({\n            articles: GlobalDataSource.getArticles(),\n        });\n    }\n    render() {\n        return (\n            <div>\n                {this.state.articles.map((article) => (\n                    <ArticleData article={article} key={article.id} />\n                ))}\n            </div>\n        );  \n    }\n}\n```\n\nComponent sau dùng để hiển thị danh sách người dùng:\n\n```jsx\n// \"GlobalDataSource\" is some global data source\nclass UsersList extends React.Component {\n    constructor(props) {\n        super(props);\n        this.handleChange = this.handleChange.bind(this);\n        this.state = {\n            users: GlobalDataSource.getUsers(),\n        };\n    }\n    componentDidMount() {\n        // Listens to the changes added\n        GlobalDataSource.addChangeListener(this.handleChange);\n    }\n    componentWillUnmount() {\n        // Listens to the changes removed\n        GlobalDataSource.removeChangeListener(this.handleChange);\n    }\n    handleChange() {\n        // States gets Update whenver data source changes\n        this.setState({\n            users: GlobalDataSource.getUsers(),\n        });\n    }\n    render() {\n        return (\n            <div>\n            {this.state.users.map((user) => (\n                <UserData user={user} key={user.id} />\n            ))}\n            </div>\n        );\n    }\n}\n```\n\nBây giờ ta có hai component có chức năng giống nhau chỉ khác về API được gọi. Ta sẽ tạo một HOC dùng chung cho cả hai:\n\n```jsx\n// Higher Order Component which takes a component\n// as input and returns another component\n// \"GlobalDataSource\" is some global data source\nfunction HOC(WrappedComponent, selectData) {\n    return class extends React.Component {\n        constructor(props) {\n            super(props);\n            this.handleChange = this.handleChange.bind(this);\n            this.state = {\n                data: selectData(GlobalDataSource, props),\n            };\n        }\n        componentDidMount() {\n            // Listens to the changes added\n            GlobalDataSource.addChangeListener(this.handleChange);\n        }\n        componentWillUnmount() {\n            // Listens to the changes removed\n            GlobalDataSource.removeChangeListener(this.handleChange);\n        }\n        handleChange() {\n            this.setState({\n            data: selectData(GlobalDataSource, this.props),\n            });\n        }\n        render() {\n            // Rendering the wrapped component with the latest data data\n            return <WrappedComponent data={this.state.data} {...this.props} />;\n        }\n    };\n}\n```\n\nTrong đoạn code trên ta tạo HOC trả về một component và thực hiện vài hành động có thể dùng chung trên cả component `ArticleList` và `UsersList`.\n\nTham số thứ hai là hàm gọi cho phương thức trên API.\n\nTa đã giảm code trùng lặp giữa `componentDidUpdate` và `componentDidMount`. Bây giờ ta có component `ArticleList` và `UsersList` như sau:\n\n```jsx\nconst ArticlesListWithHOC = HOC(ArticlesList, (GlobalDataSource) => GlobalDataSource.getArticles());\nconst UsersListWithHOC = HOC(UsersList, (GlobalDataSource) => GlobalDataSource.getUsers());\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-211",
    "title": "Các giai đoạn trong vòng đời component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Có 3 giai đoạn trong vòng đời component React.\n- **Mounting**: đề cập đến việc đưa phần tử vào DOM của trình duyệt. Vì React dùng virtual DOM, toàn bộ DOM của trình duyệt đã render sẽ không được làm mới. Bao gồm các phương thức trong giai đoạn này bao gồm: `constructor` và `componentDidMount`.\n- **Updating**: Trong giai đoạn này, component sẽ được cập nhật khi có thay đổi state hoặc props của component. Các phương thức trong giai đoạn này: `getDerivedStateFromProps`, `shouldComponentUpdate`, `render`, và `componentDidUpdate`.\n- **Unmounting**: Ở giai đoạn cuối, component sẽ bị xoá khỏi DOM. Giai đoạn này  sẽ có phương thức là `componentWillUnmount`.\n\n![](/assets/different_phases_of_the_component_lifecycle.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-212",
    "title": "Các phương thức trong vòng đời component?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Trong vòng đời của React sẽ có các phương thức sẽ được gọi tự động ở các giai đoạn khác nhau trong vòng đời của component và do đó nó cung cấp khả năng kiểm soát tốt những gì xảy ra tại điểm được gọi. Nó cung cấp năng lực để kiểm soát và thao tác hiệu quả những gì diễn ra trong suốt vòng đời của component.\n\nVí dụ: nếu bạn đang phát triển ứng dụng YouTube, thì ứng dụng sẽ sử dụng mạng để đệm video và nó tiêu tốn pin (giả sử chỉ có hai mạng này). Sau khi phát video, nếu người dùng chuyển sang bất kỳ ứng dụng nào khác, thì bạn nên đảm bảo rằng các tài nguyên như mạng và pin đang được sử dụng hiệu quả nhất. Bạn có thể dừng hoặc tạm dừng tải video vào bộ đệm, do đó sẽ ngừng sử dụng pin và mạng khi người dùng chuyển sang ứng dụng khác sau khi phát video.\n\nVì vậy, chúng ta có thể nói rằng nhà phát triển sẽ có thể tạo ra một ứng dụng chất lượng với sự trợ giúp của các phương pháp vòng đời và nó cũng giúp các nhà phát triển đảm bảo lập kế hoạch những gì và làm như thế nào tại các thời điểm sinh, phát triển hoặc chết của giao diện người dùng.\n\nCác phương thức trong vòng đời:\n- `constructor()`: phương thức được gọi khi component được tạo trước khi thực hiện bất kỳ hành động gì. Nó giúp tạo state và props.\n- `getDerivedStateFromProps()`: nó sẽ gọi trước khi phần tử được render vào DOM. Nó giúp thiết lập đối tượng state dựa trên props khởi tạo. Phương thức `getDerivedStateFromProps` sẽ có một state như đối số và trả về một đối tượng để thay đổi state. Nó sẽ là phương thức đầu tiên được gọi khi thực hiện cập nhật.\n- `render()`: phương thức này sẽ render HTML từ DOM với thay đổi mới nhất. Phương thức `render` sẽ được gọi mỗi khi có thay đổi đến component.\n- `componentDidMount()`: phương thức sẽ được gọi sau khi render component. Ta có thể chạy lệnh cần component đã được lưu trong DOM.\n- `shouldComponentUpdate()`: trả về giá trị boolean để quyết định xem có render hay không. Mặc định sẽ là True.\n- `getSnapshotBeforeUpdate()`: cung cáp truy cập cho props cung như state trước khi cập nhật. Nó dùng cho kiểm tra giá trị trước khi cập nhật.\n- `componentDidUpdate()`: được gọi sau khi cập nhật component trong DOM.\n- `componentWillUnmount()`: phương thức được gọi khi component bị xoá khỏi DOM.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-213",
    "title": "React hook có làm việc với static typing?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Static typing đề cập đến quá trình kiểm tra code trong suốt thời gian biên dịch để đảm bảo mọi biến đề sẽ được nhập. React Hook là hàm được thiết kế để đảm bảo mọi thuộc tính sẽ được nhập tĩnh. Để thực thi nhập tĩnh chặt chẽ hơn trong code, ta có thể sử dụng API React với các Hook tùy chỉnh.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-214",
    "title": "Các kiểu Hooks trong React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "**Hook có sẵn**: là các hooks được hỗ trợ sẵn trong React:\n    - **Hook cơ bản**:\n        + `useState()`: là component dùng cho thiết lập và chỉnh sửa state.\n        + `useEffect()`: cho phép thực hiện side effect trên function component.\n        + `useContext()`: dùng cho tạo dữ liệu chung có thể truy cập trong hệ phân cấp component mà không cần truyền dữ liệu theo props từ trên xuống.\n    - **Hook nâng cao**:\n        + `useReducer()`: dùng cho các logic state phức tạp có nhiều giá trị con khi cập nhật state phụ thuộc vào state trước đó. Nó sẽ giúp tối ưu hoá hiệu suất component khi kích hoạt các bản cập nhật sâu hơn vì nó được truyền xuống thay vì callback.\n        + `useMemo()`: điều này sẽ được sử dụng để tính toán lại giá trị đã ghi nhớ khi có sự thay đổi trong một trong các phần phụ thuộc. Việc tối ưu hóa này sẽ giúp tránh các tính toán tốn kém trên mỗi lần render.\n        + `useCallback()`: hữu ích khi truyền callback vào component con đã tối ưu hoá và phụ thuộc vào tham chiếu để ngăn chặn các render không cần thiết.\n        + `useImperativeHandle()`: cho phép chỉnh sửa thực thể sẽ được truyền cho đối tượng ref.\n        + `useDebugValue()`: dùng cho hiển thị nhãn hoặc hook tuỳ chỉnh trong React DevTools.\n        + `useRef()`: Nó sẽ cho phép tạo một tham chiếu đến phần tử DOM trực tiếp trong function component.\n        + `useLayoutEffect()`: dùng cho đọc bố cục từ DOM và re-render bất đồng bộ.\n\n**Hook tuỳ chỉnh**: là một hàm JavaScript. Hoạt động giống như một hàm thông thường với \"use\" phía trước để React hiểu đó là một hook tuỳ chỉnh và sẽ mô tả các hàm đặc biệt theo quy tắc của Hook. Hơn thế nữa, việc phát triển hook tuỳ chỉnh cho phép bạn trích xuất logic component trong các hàm có thể tái sử dụng\n\n![](/assets/types_of_Hooks_in_React.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-215",
    "title": "Sự khác biệt giữa lớp và React Hook?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "| React Hook | Lớp |\n|-|-|\n| Được dùng cho function component | Được dùng cho class component |\n| Không yêu cầu khai báo constructor | Cần constructor trong các class component |\n| Không yêu cầu con trỏ this cho khai báo hay chỉnh sửa | Cần dùng this cho khai báo state (this.state) và chỉnh sửa (this.setState()) |\n| Dễ sử dụng với useState | Không có hàm cụ thể giúp ta truy cập state với setState tương ứng |\n| Hữu dụng khi triển khai Redux và Context API | Quá trình thiết lập state lâu, nên class state sẽ không được ưu tiên |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-216",
    "title": "Hiệu suất của React Hook so với lớp?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "- React Hooks sẽ tránh được rất nhiều chi phí như tạo thực thể, liên kết các sự kiện, .., có trong các lớp.\n- Các hook trong React sẽ dẫn đến các cây component nhỏ hơn vì chúng sẽ tránh được việc lồng nhau tồn tại trong HOC và sẽ render props dẫn đến việc React phải thực hiện ít công việc hơn.r",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-217",
    "title": "Các hook có thay thế được lớp hoàn toàn?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Mục đích của Hook là thay thế các chức năng được cung cấp bởi lớp. Nhưng có các phương thức mà Hook vẫn chưa thay thế được lớp:\n- `getSnapshotBeforeUpdate()`\n- `getDerivedStateFromError()`\n- `componentDidCatch()`",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-218",
    "title": "React Router là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "React Router đề cập đến thư viện tiêu chuẩn được sử dụng để định tuyến trong React. Nó cho phép chúng tôi xây dựng một ứng dụng web trong React với điều hướng mà không cần làm mới trang khi người dùng điều hướng. Nó cũng cho phép thay đổi URL của trình duyệt và sẽ giữ cho giao diện người dùng đồng bộ với URL. React Router sẽ sử dụng cấu trúc component để gọi các component, sử dụng thông tin thích hợp có thể được hiển thị.\n\nCài đặt với npm:\n\n```\nnpm install react-router-dom\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-219",
    "title": "React Hook có thể thay thế Redux?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "React Hook không thể được coi là sự thay thế cho Redux (Nó là một thư viện JavaScript mã nguồn mở, hữu ích trong việc quản lý trạng thái ứng dụng) khi nói đến việc quản lý toàn bộ state trong các ứng dụng phức tạp lớn, mặc dù React sẽ cung cấp một hook `useReducer` quản lý các chuyển đổi trạng thái tương tự như Redux. Nhưng Redux hữu ích ở cấp độ thấp hơn của hệ thống phân cấp component để xử lý các phần của state phụ thuộc vào nhau, thay vì khai báo nhiều hook `useState`.\n\nTrong các ứng dụng web thương mại lớn hơn, độ phức tạp sẽ cao, vì vậy chỉ sử dụng React Hook có thể không đủ. Một số nhà phát triển sẽ cố gắng giải quyết thách thức với sự trợ giúp của React Hooks và những người khác sẽ kết hợp React Hooks với Redux.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-220",
    "title": "Render có điều kiện trong React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Render có điều kiện đề cập kết quả động của giao diện người dùng dựa trên điều kiện state. Nó hoạt động tương tự điều kiện JavaScript. Sử dụng render có điều kiện, nó có thể chuyển đổi các hàm ứng dụng cụ thể, API dữ liệu, ẩn hoặc hiện các phần tử, phân quyền, xử lý xác thức,...\n\nCác cách khác nhau cho triển khai render có điều kiện trong React:\n- Sử dụng if-else phù hợp với các ứng dụng vừa và nhỏ.\n- Sử dụng toán tử ba ngôi (`?:`) giúp giảm bớt câu lệnh if-else phức tạp.\n- Sử dụng biến phần tử, phù hợp cho viết code sạch.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-221",
    "title": "Sự khác biệt giữa NavLink và Link?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "`<Link>` dùng cho điều hướng các trang khác nhau trong ứng dụng web. Còn `<NavLink>` được dùng để thêm thuộc tính cho hoạt động chuyển hướng.\n\n**Cú pháp**\n- Link:\n\n```jsx\n<Link to=\"/\">Home</Link>\n```\n\n- NavLink:\n\n```jsx\n<NavLink to=\"/\" activeClassName=\"active\">Home</NavLink>\n```\n\n**Ví dụ**\n\nindex.css\n\n```css\n.active {\n  color: blue;\n}\n```\n\nRoutes.js\n\n```jsx\nimport ReactDOM from 'react-dom'\nimport './index.css'\nimport { Route, NavLink, BrowserRouter as Router, Switch } from 'react-router-dom'\nimport App from './App'\nimport Users from './users'\nimport Contact from './contact'\nimport Notfound from './notfound'\n\nconst Routes = (\n    <Router>\n        <div>\n            <ul>\n                <li>\n                <NavLink exact activeClassName=\"active\" to=\"/\">\n                    Home\n                </NavLink>\n                </li>\n                <li>\n                <NavLink activeClassName=\"active\" to=\"/users\">\n                    Users\n                </NavLink>\n                </li>\n                <li>\n                <NavLink activeClassName=\"active\" to=\"/contact\">\n                    Contact\n                </NavLink>\n                </li>\n            </ul>\n            <hr />\n            <Switch>\n                <Route exact path=\"/\" component={App} />\n                <Route path=\"/users\" component={Users} />\n                <Route path=\"/contact\" component={Contact} />\n                <Route component={Notfound} />\n            </Switch>\n        </div>\n    </Router>\n)\n\nReactDOM.render(Routes, document.getElementById('root'))\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-222",
    "title": "withRouter trong react-router-dom là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "`withRouter()` là một HOC cho phép truy cập thuộc tính đối tượng `history` ứng với `<Route>` gần nhất. Nó sẽ truyền `match`, `location` và `history` như props đến component được bọc bất cứ khi nào nó render.\n\nVí dụ:\n\n```jsx\nimport React from \"react\"\nimport PropTypes from \"prop-types\"\nimport { withRouter } from \"react-router\"\n\n// A simple component that shows the pathname of the current location\nclass ShowTheLocation extends React.Component {\n    static propTypes = {\n        match: PropTypes.object.isRequired,\n        location: PropTypes.object.isRequired,\n        history: PropTypes.object.isRequired\n    }\n\n    render() {\n        const { match, location, history } = this.props\n\n        return <div>You are now at {location.pathname}</div>\n    }\n}\n\nconst ShowTheLocationWithRouter = withRouter(ShowTheLocation)\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-223",
    "title": "Cách hiển thị dữ liệu API với Axios?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Axios là một promise dựa trên HTTP để tạo yêu cầu HTTP đến trình duyệt hay web server.\n\n**Tính năng**\n- **Interceptors**: Truy cập cấu hình yêu cầu hoặc phản hồi (header, dữ liệu, v.v.) khi chúng gửi đến hoặc đi. Các hàm này có thể hoạt động như các cổng để kiểm tra cấu hình hoặc thêm dữ liệu.\n- **Instances**: Tạo thực thể có thể tái sử dụng như baseUrl, headers, và cấu hình khác đã thiết lập.\n- **Defaults**: Thiết lập giá trị chung cho header chung (như Authorization) với các yêu cầu. Nó hữu ích khi bạn cần xác thực đến server trên mọi yêu cầu.\n\n**Cài đặt**\n\n```\nnpm install axios -- save\n```\n\nCác phương thức thường dùng:\n\n- `axios.request(config)`\n- `axios.get(url[, config])`\n- `axios.delete(url[, config])`\n- `axios.head(url[, config])`\n- `axios.options(url[, config])`\n- `axios.post(url[, data[, config]])`\n- `axios.put(url[, data[, config]])`\n- `axios.patch(url[, data[, config]])`\n\nVí dụ POST:\n\n```js\n\naxios.post('/url',{data: 'data'})\n    .then((res)=>{\n        //on success\n    })\n    .catch((error)=>{\n        //on error\n    })\n```\n\nVí dụ GET:\n\n```js\naxios.get('/url')\n    .then((res)=>{\n        //on success\n    })\n    .catch((error)=>{\n        //on error\n    })\n```\n\nXử lý nhiều yêu cầu đồng thời:\n\n```js\nfunction getUserAccount() {\n    return axios.get('/user/12345')\n}\n\nfunction getUserPermissions() {\n    return axios.get('/user/12345/permissions')\n}\n\naxios.all([getUserAccount(), getUserPermissions()])\n    .then(axios.spread(function (acct, perms) {\n        // Both requests are now complete\n    }))\n```\n\nPOST trong Component:\n\n```jsx\nimport React from 'react'\nimport axios from 'axios'\n\nexport default class PersonList extends React.Component {\n    state = {\n        name: '',\n    }\n\n    handleChange = event => {\n        this.setState({ name: event.target.value })\n    }\n\n    handleSubmit = event => {\n        event.preventDefault()\n\n        const user = {\n        name: this.state.name\n        }\n\n        axios.post(`https://jsonplaceholder.typicode.com/users`, { user })\n        .then(res => {\n            console.log(res)\n            console.log(res.data)\n        })\n    }\n\n    render() {\n        return (\n        <div>\n            <form onSubmit={this.handleSubmit}>\n            <label>\n                Person Name:\n                <input type=\"text\" name=\"name\" onChange={this.handleChange} />\n            </label>\n            <button type=\"submit\">Add</button>\n            </form>\n        </div>\n        )\n    }\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "react-224",
    "title": "Caching trong React?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "react"
    ],
    "brief": "Ta có thể caching dữ liệu trong React bằng nhiều cách như:\n- Local Storage\n- Redux Store\n- Giữa dữ liệu giữa mounting và unmounting\n\nMemoization là một kỹ thuật mà chúng ta sẽ sử dụng để đảm bảo rằng chúng ta không gặp phải API nếu chúng tôi đã thực hiện một số loại yêu cầu tìm nạp nó ở một số giai đoạn đầu tiên. Việc lưu trữ kết quả của các cuộc gọi tốn kém sẽ tiết kiệm thời gian tải cho người dùng, nhờ đó tăng hiệu suất tổng thể.\n\nVí dụ:\n\n```jsx\nconst cache = {}\n\nconst useFetch = (url) => {\n    const [status, setStatus] = useState('idle')\n    const [data, setData] = useState([])\n\n    useEffect(() => {\n        if (!url) return\n\n        const fetchData = async () => {\n            setStatus('fetching')\n\n            if (cache[url]) {\n                const data = cache[url]\n                setData(data)\n                setStatus('fetched')\n            } else {\n                const response = await fetch(url)\n                const data = await response.json()\n                cache[url] = data // set response in cache\n                setData(data)\n                setStatus('fetched')\n            }\n        }\n\n        fetchData()\n    }, [url])\n\n    return { status, data }\n}\n```\n\nỞ đây ta ánh xạ URL tới dữ liệu của ta. Nếu ta thực hiện yêu cầu nạp dữ liệu hiện có, chúng ta sẽ lấy dữ liệu từ cache cục bộ của mình. Nếu không, ta tiếp tục thực hiện yêu cầu và đặt kết quả vào cache. Điều này đảm bảo tằng ta không gọi lại API khi đã có dữ liệu cục bộ.\n\n#### Dùng `useRef()`\n\nVới `useRef()`, ta có thể thiết lập và truy xuất dữ liệu có thể thay đổi dễ dàng và lưu giá trị suốt vòng đời component.\n\n```jsx\nconst useFetch = (url) => {\n   const cache = useRef({})\n    const [status, setStatus] = useState('idle')\n    const [data, setData] = useState([])\n\n    useEffect(() => {\n        if (!url) return\n\n        const fetchData = async () => {\n            setStatus('fetching')\n\n            if (cache.current[url]) {\n                const data = cache.current[url]\n                setData(data)\n                setStatus('fetched')\n            } else {\n                const response = await fetch(url)\n                const data = await response.json()\n                cache.current[url] = data // set response in cache\n                setData(data)\n                setStatus('fetched')\n            }\n        }\n\n        fetchData()\n    }, [url])\n\n    return { status, data }\n    }\n```\n\n#### Sử dụng localStorage\n\n```jsx\nconst InitialState = {\n   someState: 'a'\n}\nclass App extends Component {\n\n    constructor(props) {\n        super(props)\n\n        // Retrieve the last state\n        this.state = localStorage.getItem(\"appState\") ? JSON.parse(localStorage.getItem(\"appState\")) : InitialState\n\n    }\n\n    componentWillUnmount() {\n        // Remember state for the next mount\n        localStorage.setItem('appState', JSON.stringify(this.state))\n    }\n\n    render() {\n        ...\n    }\n}\n\nexport default App\n```\n\n#### Giữ dữ liệu giữa mounting và unmounting\n\n```jsx\nimport React, { Component } from 'react'\n\n// Set initial state\nlet state = { counter: 5 }\n\nclass Counter extends Component {\n\n    constructor(props) {\n        super(props)\n\n        // Retrieve the last state\n        this.state = state\n\n        this.onClick = this.onClick.bind(this)\n    }\n\n    componentWillUnmount() {\n        // Remember state for the next mount\n        state = this.state\n    }\n\n    onClick(e) {\n        e.preventDefault()\n        this.setState(prev => ({ counter: prev.counter + 1 }))\n    }\n\n    render() {\n        return (\n            <div>\n                <span>{ this.state.counter }</span>\n                <button onClick={this.onClick}>Increase</button>\n            </div>\n        )\n    }\n}\n\nexport default Counter\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-225",
    "title": "Các kiểu nguyên thuỷ trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Trong TypeScript có loại kiểu dữ liệu là kiểu có sẵn (built-in) và kiểu người dùng định nghĩa (user-defined).\n\n* Built-in:\n    - string\n    - number\n    - boolean\n    - void\n    - symbol\n    - null & undefined\n* User-defined:\n    - arrays\n    - enums\n    - classes\n    - interfaces\n\n![](/assets/Typescript_Types.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-226",
    "title": "Giải thích cách mảng làm việc trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Ta sử dụng mảng cho lưu trữ các giá trị cùng kiểu. Mảng là tập hợp giá trị có thứ tự và được đánh chỉ mục. Phần tử đầu tiên có chỉ mục là 0, kế tiếp là 1, ....\n\nCú pháp khai báo và khởi tạo mảng trong TypeScript:\n\n```ts\nlet values: number[] = [];\nvalues[0] = 10;\nvalues[1] = 20;\nvalues[2] = 30;\n```\n\nTa có thể tạo mảng với cú pháp đơn giản hơn:\n\n```ts\nlet values: number[] = [15, 20, 25, 30];\n```\n\nHoặc là dùng từ khoá Array:\n\n```ts\nlet values: Array<number> = [15, 20, 25, 30];\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-227",
    "title": "Kiểu any là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Khi bạn muốn lưu một biến mà không biết trước kiểu của biến đó. Ví dụ, giá trị từ lệnh gọi API hoặc đầu vào người dùng. Kiểu `any` cho phép gán bất kỳ giá trị nào cho biến.\n\n```ts\nlet person: any = \"Foo\";\n```\n\nVí dụ:\n\n```ts\n// json may come from a third-party API\nconst employeeData: string = `{\"name\": \"John Doe\", \"salary\": 60000}`;\n\n// parse JSON to build employee object\nconst employee: any = JSON.parse(employeeData);\n\nconsole.log(employee.name);\nconsole.log(employee.salary);\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-228",
    "title": "Kiểu void là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Void cho biết sự vắng mặt của kiểu với biến. Nó hoạt động như đối lập với bất kỳ kiểu nào. Nó hữu ích cho các hàm không trả về giá trị.\n\n```ts\nfunction notify(): void {\n    alert(\"The user has been notified.\");\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-229",
    "title": "Kiểu unknown là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Kiểu unknown là kiểu đối chứng với kiểu any. Bạn có thể gán cho kiểu unknown với bất cứ thứ gì , nhưng không thể gán bất kỳ thứ gì bằng kiểu unknown (có thể khi ta thu hẹp kiểu dựa trên luồng điều khiển). Bạn không thể thực hiện bất kỳ thao tác nào trên một biến thuộc kiểu unknown mà không xác định trước loại cụ thể của biến đó.\n\nHãy xem xét ví dụ sau. Chúng ta tạo biến unknown `foo` và gán giá trị chuỗi cho nó. Nếu chúng ta cố gắng gán biến unknown vào một biến chuỗi `bar`, trình biên dịch sẽ báo lỗi.\n\n```ts\nlet foo: unknown = \"Akshay\";\nlet bar: string = foo; // Type 'unknown' is not assignable to type 'string'.(2322)\n```\n\nBạn có thể thu hẹp một biến của một kiểu unknown thành một kiểu gì đó cụ thể bằng cách thực hiện kiểm tra kiểu hoặc kiểm tra so sánh hoặc sử dụng bảo vệ kiểu. Ví dụ: chúng ta có thể loại bỏ lỗi trên bằng cách\n\n```ts\nlet foo: unknown = \"Akshay\";\nlet bar: string = foo as string;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-230",
    "title": "Các cách khai báo biến trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "**var** khai báo một biến cục bộ hoặc toàn cục. Bạn có thể thiết lập giá trị khi khai báo. Các hành vi và phạm vi của nó tương tự với ở JavaScript. Ví dụ:\n\n```ts\nvar foo = \"bar\";\n```\n\n**let** khai báo biến cục bộ. Tương tự var, bạn có thể thiết lập giá trị biến khi khai báo. Ví dụ:\n\n```ts\nlet a = 5;\n\nif (true) {\n    let a = 10;\n    console.log(a);  // 10\n}\nconsole.log(a);  // 5\n```\n\n**const** khai báo hằng cục bộ không thể thay đổi sau khi khởi tạo.\n\n```ts\nconst a = 5;\n\nif (true) {\n    a = 10; // Error: Cannot assign to 'a' because it is a constant.(2588)\n} \n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-231",
    "title": "Cung cấp cú pháp cho hàm với chú thích kiểu?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Hàm là các khối code để thực hiện một code cụ thể. Các hàm có thể tùy ý nhận một hoặc nhiều tham số, xử lý chúng và tùy chọn trả về một giá trị. Trong TypeScript hàm cần có chú thích kiểu là kiểu giá trị trả về của hàm.\n\n```ts\nfunction greet(name: string): string {\n  return `Hello, ${name}`;\n}\n\nlet greeting = greet(\"Anders\");\nconsole.log(greeting);  // \"Hello, Anders\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-232",
    "title": "Cách tạo đối tượng trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Đối tượng là một tập hợp key/value. Key là duy nhất. Nó gần tương đồng với mảng nên còn gọi là mảng liên kết. Tuy nhiên, mảng sử dụng key/chỉ mục là giá trị số, trong khi đối tượng cho phép bất kỳ kiểu dữ liệu nào là key.\n\nTrong TypeScript, kiểu đối tượng đề cập đến bất kỳ thuộc tính nào. Nó có thể định nghĩa danh sách thuộc tính và kiểu của nó. Ví dụ:\n\n```ts\nlet pt: { x: number; y: number } = {\n  x: 10,\n  y: 20\n};\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-233",
    "title": "Tuỳ chọn thuộc tính trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Một đối tượng có thể có thuộc tính tuỳ chọn (có hoặc không có) bằng cách thêm `?` sau tên thuộc tính.\n\n```ts\nlet pt: { x: number; y: number; z?: number } = {\n  x: 10,\n  y: 20\n};\nconsole.log(pt);\n```\n\nTrong ví dụ trên, thuộc tính `z` là tuỳ chọn, trình biên dịch không bắt buộc ta cung cấp khi khởi tạo đối tượng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-234",
    "title": "Giải thích khái niệm null trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Trong lập trình, giá trị null cho biết không có giá trị. Một biến null không trỏ đến bất kỳ đối tượng nào. Do đó, bạn không thể truy cập bất kỳ thuộc tính nào trên biến hoặc gọi một phương thức trên đó.\n\nTrong TypeScript, giá trị null được chỉ định bằng từ khoá `null`. Ví dụ\n\n```ts\nfunction greet(name: string | null) {\n    if (name === null) {\n        console.log(\"Name is not provided\");\n    } else {\n        console.log(\"Good morning, \" + name.toUpperCase());\n    }\n}\n\nvar foo = null;\ngreet(foo); // \"Name is not provided\"\n\nfoo = \"Anders\";\ngreet(foo);  // \"Good morning, ANDERS\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-235",
    "title": "undefined trong TypeScript là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Khi một biến được khai báo mà không tạo giá trị, nó sẽ được gán giá trị undefined. \n\n```ts\nconsole.log(null == null); // true\nconsole.log(undefined == undefined); // true\nconsole.log(null == undefined); // true, with type-conversion\nconsole.log(null === undefined); // false, without type-conversion\nconsole.log(0 == undefined); // false\nconsole.log('' == undefined); // false\nconsole.log(false == undefined); // false\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-236",
    "title": "Giải thích kiểu never trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Kiểu never trong TypeScript là một kiểu không chứa giá trị. Do đó, bạn không thể gán bất kỳ giá trị nào cho biến có kiểu never.\n\n```ts\nfunction error(message: string): never {\n    throw new Error(message);\n}\n```\n\nCâu hỏi đặt ra là tại sao cần kiểu `never` khi ta đã có `void`. Vì cả hai khá giống nhau, nhưng thực sự chúng lại là đại diện cho hai khái niệm khác nhau.\n\nMột hàm không trả về một giá trị nào ngầm hiểu là giá trị undefined trong JavaScript. Do đó, khi ta dùng `void` với một hàm thực tế nó vẫn nhận về kiểu undefined. Để đảm bảo hàm không nhận bất cứ giá trị nào, kiểu `never` được dùng cho những trường hợp như vậy.\n\n```ts\nconst test = (arg): void => {\n    console.log(arg)\n}\n\nconsole.log(test('test'))\n\n// \"test\"\n// undefined\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-237",
    "title": "Cách enum hoạt động trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Enums cho phép chúng ta tạo các hằng số được đặt tên. Đây là một cách đơn giản để đặt tên thân thiện hơn cho các giá trị hằng số. Một enum được định nghĩa bởi từ khóa enum, theo sau là tên và các thành viên của nó.\n\nVí dụ:\n\n```ts\nenum Team {\n    Alpha,\n    Beta,\n    Gamma,\n    Delta\n}\n\nlet t: Team = Team.Delta;\n```\n\nMặc định, enum bắt đầu đánh số từ 0. Bạn có thể ghi đè lên giá trị mặc định bằng cách gán giá trị cho các thành viên của nó. Ví dụ:\n\n```ts\nenum Author {\n  Anders = \"Anders\",\n  Hejlsberg = \"Hejlsberg\"\n};\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-238",
    "title": "Toán tử typeof trong TypeScript là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Tương tự JavaScript, đây là toán tử trả về kiểu dữ liệu của toán hạng.\n\n```ts\nconsole.log(typeof 10);  // \"number\"\n\nconsole.log(typeof 'foo');  // \"string\"\n\nconsole.log(typeof false);  // \"boolean\"\n\nconsole.log(typeof bar);  // \"undefined\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-239",
    "title": "Tham số còn lại trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Tham số còn lại (`...`) cho phép một hàm nhận một lượng không giới hạn tham số như là một mảng. \n\n```ts\nfunction add(...values: number[]) {\n    let sum = 0;\n    values.forEach(val => sum += val);\n    \n    return sum;\n}\n\nconst sum = add(5, 10, 15, 20);\nconsole.log(sum);  // 50\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-240",
    "title": "Tham số destructuring là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Tham số destructuring cho phép một hàm tách một đối tượng được cung cấp dưới dạng đối số thành một hoặc nhiều biến cục bộ.\n\n```ts\nfunction multiply({ a, b, c }: { a: number; b: number; c: number }) {\n    console.log(a * b * c);\n}\n\nmultiply({ a: 1, b: 2, c: 3 });\n```\n\nBạn có thể tối ưu code trên bằng cách dùng interface hoặc type:\n\n```ts\ntype ABC = { a: number; b: number; c: number };\n\nfunction multiply({ a, b, c }: ABC) {\n    console.log(a * b * c);\n}\n\nmultiply({ a: 1, b: 2, c: 3 });\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-241",
    "title": "Giải thích về cú pháp class trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "TypeScript hỗ trợ lớp đầy đủ. Cú pháp TypeScript cho khai báo lớp tương tự JavaScript, với hỗ trợ khai báo kiểu cho các thuộc tính của nó.\n\nVí dụ lớp Employee:\n\n```ts\nclass Employee {\n    name: string;\n    salary: number;\n\n    constructor(name: string, salary: number) {\n        this.name = name;\n        this.salary = salary;\n    }\n    promote() : void {\n        this.salary += 10000;\n    }\n}\n```\n\nTa có thể tạo đối tượng cho lớp bằng cách dùng từ khoá `new`\n\n```ts\n// Create a new employee\nlet john = new Employee(\"John\", 60000);\n\nconsole.log(john.salary);  // 60000\njohn.promote();\nconsole.log(john.salary);  // 70000\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-242",
    "title": "Giải thích cú pháp arrow function trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Arrow function cung cấp cú pháp ngắn và thuận tiện hơn cho khai báo hàm. Nó còn được gọi là lambdas ở một số ngôn ngữ lập trình khác.\n\nCú pháp khai báo hàm thông thường:\n\n```ts\nfunction add(x: number, y: number): number {\n    let sum = x + y;\n    return sum;\n}\n```\n\nSử dụng arrow function:\n\n```ts\nlet add = (x: number, y: number): number => {\n    let sum = x + y;\n    return sum;\n}\n```\n\nBạn có thể đơn giản cú pháp hơn nữa bằng cách lược bỏ câu lệnh `return`. Nó được cho phép khi thân hàm chỉ có duy nhất một câu lệnh, ví dụ:\n\n```ts\nlet add = (x: number, y: number): number => x + y; \n```\n\nArrow function thường được dùng cho các hàm callback trong TypeScript. Xem đoạn code bên dưới một vòng lặp qua một mảng số để lọc và trả về các bội của 5.\n\n```ts\nlet numbers = [3, 5, 9, 15, 34, 35];\n\nlet fiveMultiples = numbers.filter(num => (num % 5) == 0);\n\nconsole.log(fiveMultiples);  // [5, 15, 35]\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-243",
    "title": "Tham số tuỳ chọn trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Một hàm có thể có một hay nhiều tham số tuỳ chọn bằng cách thêm dấu `?` sau nó. Ví dụ:\n\n```ts\nfunction greet(name: string, greeting?: string) {\n    if (!greeting)\n        greeting = \"Hello\";\n\n    console.log(`${greeting}, ${name}`);\n}\n\ngreet(\"John\", \"Hi\");  // Hi, John\ngreet(\"Mary\", \"Hola\");  // Hola, Mary\ngreet(\"Jane\");  // Hello, Jane\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-244",
    "title": "Mục đích của file tsconfig.json?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Một file tsconfig.json trong một thư mục đánh dấu thư mục đó là thư mục gốc của một dự án TypeScript. Nó cung cấp các tùy chọn trình biên dịch để biên dịch dự án.\n\n```ts\n{\n    \"compilerOptions\": {\n        \"module\": \"system\",\n        \"noImplicitAny\": true,\n        \"removeComments\": true,\n        \"outFile\": \"../../built/local/tsc.js\",\n        \"sourceMap\": true\n    },\n    \"include\": [\"src/**/*\"],\n    \"exclude\": [\"node_modules\", \"**/*.spec.ts\"]\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-245",
    "title": "Liệt kê các kiểu vòng lặp trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "TypeScript cung cấp 3 cách lặp qua tập hợp như sau:\n\n- Vòng lặp **for**\n\n```ts\nlet values = [10, \"foo\", true];\n\nfor(let i=0; i<values.length; i++) {\n    console.log(values[i]);  // 10, \"foo\", true\n}\n```\n\n- Hàm **forEach**\n\n```ts\nlet values = [10, \"foo\", true];\nvalues.forEach(val => {\n    console.log(val);  // 10, \"foo\", true\n})\n```\n\n- Câu lệnh **for..of**\n\n```ts\nlet values = [10, \"foo\", true];\nfor (let val of values) {\n    console.log(val); // 10, \"foo\", true\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-246",
    "title": "Giải thích về kiểu symbol trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Symbol được giới thiệu ở ES6 và được hỗ trợ trong TypeScript. Tương tự như `number` hay `string`, `symbol` là một kiểu nguyên thuỷ. Được sử dụng để tạo thuộc tính duy nhất cho đối tượng.\n\nBạn có thể tạo giá trị symbol bằng hàm khởi tạo `Symbol()`, thường dùng một khoá chuỗi:\n\n```ts\nlet foo = Symbol();\nlet bar = Symbol(\"bar\");\n```\n\nMột khoá ký tự của symbol là duy nhất và bất biến.\n\n```ts\nlet foo = Symbol(\"foo\");\nlet newFoo = Symbol(\"foo\");\n\nlet areEqual = foo === newFoo;\nconsole.log(areEqual);  // false, symbols are unique\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-247",
    "title": "Chuỗi tuỳ chọn trong TypeScript hoạt động thế nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Chuỗi tuỳ chọn cho phép bạn truy cập thuộc tính và gọi phương thức trên một đối tượng dạng chuỗi. \n\nTypeScript dừng ngay lập tức các biểu thức nếu nó trả về giá trị `null` hay `undefined`.\n\nVí dụ, một biểu thức dài như sau:\n\n```ts\nlet x = foo === null || foo === undefined ? undefined : foo.bar.baz();\n```\n\ncó thể đơn giản thành:\n\n```ts\nlet x = foo?.bar.baz();\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-248",
    "title": "Nạp chồng hàm trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Nạp chồng hàm cho phép ta khai báo nhiều hàm cùng tên, nhưng số lượng tham số cho từng hàm phải khác nhau.\n\nVí dụ bên dưới khai báo hai hàm nạp chồng cho `builđate`. Hàm nạp chồng đầu tiên nhận về tham số kiểu *number*, trong khi tham số thứ hai nhận về 3 tham số kiểu *number*. \n\n```ts\nfunction buildDate(timestamp: number): Date;\nfunction buildDate(m: number, d: number, y: number): Date;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-249",
    "title": "Tự suy kiểu là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "TypeScript có thể tự suy kiểu của biến nếu bạn không cung cấp kiểu cụ thể. Điều này gọi là tự suy kiểu. Nó thường dùng khi các biến hoặc tham số được khởi tạo khi khai báo.\n\nVí dụ, đoạn code dưới đây TypeScript sẽ mặc định biến `foo` là kiểu string\n\n```ts\nlet foo = \"this is a string\";\nconsole.log(typeof foo);  // \"string\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-250",
    "title": "Contextual Typing là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Khi trình biên dịch TypeScript sử dụng vị trí (hoặc ngữ cảnh) của một biến để suy ra kiểu của nó, nó được gọi là nhập theo ngữ cảnh (Contextual Typing).\n\nTrong ví dụ sau, TypeScript sử dụng thông tin kiểu hàm `window.onmousedown` để suy ra kiểu của biểu thức hàm ở phía bên phải của phép gán. Điều này cho phép nó suy ra kiểu của tham số `e`, tham số này có thuộc tính button nhưng không có thuộc tính có tên `foo`.\n\n```ts\nwindow.onmousedown = function (e) {\n    console.log(e.button); //<- OK\n    console.log(e.foo); //<- Error!\n};\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-251",
    "title": "noImplicitAny là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Thông thường, nếu ta không cung cấp kiểu cho biến, TypeScript sẽ giả sử rằng đó là kiểu any. Ví dụ, đoạn code sau, tham số `s` sẽ được xem như là kiểu any. Nó hoạt động cùng với chuỗi được truyền:\n\n```ts\nfunction parse(s) {\n    console.log(s.split(' '));\n}\nparse(\"Hello world\");  // [\"Hello\", \"world\"]\n```\n\nTuy nhiên, code sẽ sinh lỗi ngay khi ta truyền một số hoặc kiểu khác chuỗi vào phương thức `split()`. Ví dụ:\n\n```ts\nfunction parse(s) {\n    console.log(s.split(' '));  // [ERR]: s.split is not a function\n}\nparse(10); \n```\n\n**noImplicitAny** là một trình biên dịch tuỳ chọn mà bạn thiết lập trong file tsconfig.json. Nó ép trình biên dịch TypeScript báo lỗi bất cứ khi nào nó đưa ra một biến kiểu any. Điều này ngăn việc vô tình tạo các lỗi tương tự:\n\n```ts\n// Parameter 's' implicitly has an 'any' type.(7006)\nfunction parse(s) {\n    console.log(s.split(' '));  // [ERR]: s.split is not a function\n}\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-252",
    "title": "Interface là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Interface trong typescript cho phép bạn định nghĩ thuộc tính và phương thức là gì mà đối tượng cần để được triển khai (implement). Nếu đối tượng tuân thủ đúng khuôn mẫu interface thì đối tượng đã triển khai interface ấy sẽ được thi hành đúng. Nếu interface không được thi hành đúng thì typescript sẽ phát sinh lỗi ngay lập tức.\n\n```ts\ninterface Employee {\n    name: string;\n    salary: number;\n}\n\nfunction process(employee: Employee) {\n    console.log(`${employee.name}'s salary = ${employee.salary}`);\n}\n\nlet john: Employee = {\n    name: \"John Doe\",\n    salary: 150000\n}\n\nprocess(john);  // \"John Doe's salary = 150000\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-253",
    "title": "Các quyền truy cập trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "TypeScript cung cấp ba từ khoá cho điều khiển truy cập thành viên của lớp, như thuộc tính hay phương thức:\n\n- **public**: có thể truy cập ở bất cứ đâu kể cả bên ngoài lớp. Tất cả lớp thành viên mặc định là public.\n- **protected**: là thành viên chỉ có thể truy cập bởi lớp con của lớp chứa thành viện đó. Bên ngoài không thể truy cập vào các thành viên protected.\n- **private**: chỉ có thể truy cập bên trong lớp đó.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-254",
    "title": "TypeScript có hỗ trợ static class không?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "TypeScript không có hỗ trợ static class, không giống như các ngôn ngữ lập trình hướng đối tượng như C# hay Java.\n\nCác ngôn ngữ này cần các static class vì tất cả code, tức là dữ liệu và các hàm, cần phải nằm trong một lớp và không thể tồn tại độc lập. Các static class cung cấp một cách để cho phép các hàm này mà không cần liên kết chúng với bất kỳ đối tượng nào.\n\nTrong TypeScript, bạn có thể tạo bất kỳ dữ liệu và nào nào dưới dạng các đối tượng đơn giản mà không cần tạo một lớp chứa. Do đó, TypeScript không cần các static class. Một lớp singleton chỉ là một đối tượng đơn giản trong TypeScript",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-255",
    "title": "Lớp trừu tượng là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Các lớp trừu tượng tương tự như các interface ở chỗ chúng chỉ định một hợp đồng cho các đối tượng và bạn không thể khởi tạo chúng trực tiếp. Tuy nhiên, không giống như các interface, một lớp trừu tượng có thể cung cấp các chi tiết triển khai cho một hoặc nhiều thành viên của nó.\n\nMột lớp trừu tượng đánh dấu một hoặc nhiều thành viên của nó là trừu tượng. Bất kỳ lớp nào kế thừa một lớp trừu tượng phải cung cấp một triển khai cho các thành viên trừu tượng của lớp cha.\n\nĐây là một ví dụ về một lớp trừu tượng `Writer` với hai hàm thành viên. Phương thức `write()` được đánh dấu là trừu tượng, trong khi phương thức `welcome()` là triển khai. Cả hai lớp `FictionWriter` và `RomanceWriter` kế thừa từ `Writer` phải cung cấp triển khai cụ thể của chúng cho phương thức `write`.\n\n```ts\nabstract class Writer {\n    abstract write(): void;\n\n    greet(): void {\n        console.log(\"Hello, there. I am a writer.\");\n    }\n}\n\nclass FictionWriter extends Writer {\n    write(): void {\n        console.log(\"Writing a fiction.\");\n    }\n}\n\nclass RomanceWriter extends Writer {\n    write(): void {\n        console.log(\"Writing a romance novel.\");\n    }\n}\n\nconst john = new FictionWriter();\njohn.greet();  // \"Hello, there. I am a writer.\"\njohn.write();  // \"Writing a fiction.\"\n\nconst mary = new RomanceWriter();\nmary.greet();  // \"Hello, there. I am a writer.\"\nmary.write();  // \"Writing a romance novel.\"\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-256",
    "title": "Hàm ẩn danh là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Một hàm ẩn danh là một hàm không có tên. Các hàm ẩn danh thường được sử dụng như các hàm callback, tức là chúng được chuyển cho các hàm khác, chỉ được gọi bởi hàm khác vào thời điểm sau đó. Ví dụ,\n\n```ts\nsetTimeout(function () {\n  console.log('Run after 2 seconds')\n}, 2000);\n```\n\nBạn có thể gọi một hàm ẩn danh ngay sau khi nó được tạo. Nó được gọi là IIFE, ví dụ:\n\n```ts\n(function() {\n  console.log('Invoked immediately after creation');\n})();\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-257",
    "title": "Kiểu union trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Kiểu union là một kiểu cấu trúc đặc biệt trong TypeScript biểu thị một giá trị có thể có nhiều kiểu. Phân tách bằng ký hiệu `|`.\n\nHãy xem xét ví dụ sau đây trong đó biến `value` thuộc kiểu union bao gồm chuỗi và số. Value được khởi tạo thành chuỗi \"Foo\". Bởi vì nó chỉ có thể là một chuỗi hoặc một số, ta có thể thay đổi nó thành một số sau đó và trình biên dịch TypeScript không phàn nàn.\n\n```ts\nlet value: string | number = \"Foo\";\nvalue = 10;  // Okay\n```\n\nTuy nhiên, nếu ta gán cho nó một giá trị thuộc kiểu không được bao gồm trong kiểu union, nó sẽ báo lỗi:\n\n```ts\nvalue = true;  // Type 'boolean' is not assignable to type 'string | number'.(2322)\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-258",
    "title": "Kiểu intersection là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Kiểu intersection cho phép bạn kết hợp các thành viên của hai hoặc nhiều kiểu bằng cách sử dụng toán tử `&`. Điều này cho phép bạn kết hợp các kiểu hiện có để có được một kiểu duy nhất với tất cả các tính năng bạn cần.\n\nVí dụ: Ta tạo kiểu `Supervisor` mới từ thành viên của kiểu `Employee` và `Manager`:\n\n```ts\ninterface Employee {\n    work: () => string;\n}\n\ninterface Manager {\n    manage: () => string;\n}\n\ntype Supervisor = Employee & Manager;\n\n// john can both work and manage\nlet john: Supervisor;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-259",
    "title": "Alias là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Alias (tên bí danh) cung cấp một tên mới cho kiểu hiện có. Nó không cung cấp kiểu mới mà cung cấp tên mới đề cập đến kiểu đó.\n\nVí dụ: bạn có đặt bí danh cho kiểu union đế tránh nhập tất cả kiểu ở mọi nơi mà giá trị đó đang sử dụng.\n\n```ts\ntype alphanumeric = string | number;\nlet value: alphanumeric = \"\";\nvalue = 10;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-260",
    "title": "Kiểu tuple trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Tuple là kiểu đặc biệt trong TypeScript. Chúng tương tự như mảng có một số phần tử cố định với một kiểu đã biết. Tuy nhiên, các kiểu không cần phải giống nhau.\n\n```ts\n// Declare a tuple type and initialize it\nlet values: [string, number] = [\"Foo\", 15];\n\n// Type 'boolean' is not assignable to type 'string'.(2322)\n// Type 'string' is not assignable to type 'number'.(2322)\nlet wrongValues: [string, number] = [true, \"hello\"]; // Error\n```\n\nỞ TypeScript 3.0, một tuple có thể chỉ định một hoặc nhiều kiểu tuỳ chọn sử dụng ? như bên dưới:\n\n```ts\nlet values: [string, number, boolean?] = [\"Foo\", 15];\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-261",
    "title": "Giải thích cách hoạt động tuple destructuring trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Bạn có thể destructuring phần tử tuple bằng cách dùng toán tử (=). Các biến destructuring nhận kiểu của phần tử tuple tương ứng.\n\n```ts\nlet employeeRecord: [string, number] = [\"John Doe\", 50000];\nlet [emp_name, emp_salary] = employeeRecord;\nconsole.log(`Name: ${emp_name}`);  // \"Name: John Doe\"\nconsole.log(`Salary: ${emp_salary}`);  // \"Salary: 50000\"\n```\n\nSau destructuring, bạn không thể gán giá trị kiểu khác cho biến bị destructuring. Ví dụ:\n\n```ts\nemp_name = true;  // Type 'boolean' is not assignable to type 'string'.(2322)\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-262",
    "title": "Xác nhận kiểu trong TypeScript là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Đôi khi, bạn với tư cách là một lập trình viên có thể biết nhiều hơn về kiểu của một biến mà TypeScript có thể suy luận. Thông thường, điều này xảy ra khi bạn biết kiểu đối tượng cụ thể hơn kiểu hiện tại của nó. Trong những trường hợp như vậy, bạn có thể yêu cầu trình biên dịch TypeScript không suy ra kiểu của biến bằng cách sử dụng xác nhận kiểu.\n\nTypeScript cung cấp hai cú pháp cho xác nhận kiểu:\n\n- Dùng `as`\n\n```ts\nlet value: unknown = \"Foo\";\nlet len: number = (value as string).length;\n```\n\n- Dùng `<>`\n\n```ts\nlet value: unknown = \"Foo\";\nlet len: number = (<string>value).length;\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-263",
    "title": "Cách để ép kiểm tra null trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Con trỏ null là một trong những nguyên nhân phổ biến dẫn đến lỗi \"Error runtime unexpected\" trong lập trình. TypeScript giúp bạn tránh chúng ở một mức độ cao bằng cách thực thị kiểm tra null nghiêm ngặt (strict null checks).\n\nTa có thể thực hiện theo hai cách:\n- cung cấp cờ --strictNullChecks trong trình biên dịch TypeScript.\n- thiết lập thuộc tính strictNullChecks là true trong cấu hình tsconfig.json. \n\nKhi cờ là false, TypeScript bỏ qua các giá trị null và undefined trong code. Khi nó là true, null và undefined có các kiểu riêng biệt. Trình biên dịch throw một lỗi nếu bạn cố gắng sử dụng chúng ở những nơi mà một giá trị cụ thể được mong đợi.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-264",
    "title": "Cách làm cho thuộc tính đối tượng bất biến trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Bạn có thể làm cho thuộc tính đối tượng là bất biến bằng cách dùng từ khoá `readonly`.\n\n```ts\ninterface Coordinate {\n    readonly x: number;\n    readonly y: number;\n}\n```\n\nKhi bạn đánh dấu một thuộc tính là readonly, nó chỉ có thể được đặt khi bạn khởi tạo đối tượng. Khi đối tượng được tạo, bạn không thể thay đổi nó.\n\n```ts\nlet c: Coordinate = { x: 5, y: 15 };\nc.x = 20; // Cannot assign to 'x' because it is a read-only property.(2540)\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-265",
    "title": "File khai báo kiểu là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Một dự án TypeScript điển hình tham chiếu đến các thư viện TypeScript của bên thứ ba khác như jQuery để thực hiện các tác vụ thông thường. Có thông tin kiểu cho file thư viện giúp bạn mã hóa bằng cách cung cấp thông tin chi tiết về kiểu, đặc trưng phương thức, ... và cung cấp IntelliSense.\n\nFile khai báo kiểu là file văn bản kết thúc bằng phần mở rộng `.d.ts` cung cấp cách khai báo sự tồn tại của một số kiểu hoặc giá trị mà không thực sự cung cấp triển khai cho các giá trị đó. Nó chứa các khai báo kiểu nhưng không có bất kỳ code nguồn nào. Nó không tạo ra file `.js` sau khi biên dịch.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-266",
    "title": "Các chỉ thị ba dấu gạch chéo là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Chỉ thị ba dấu gạch chéo là các chú thích một dòng chứa một thẻ XML. TypeScript sử dụng thẻ XML này làm chỉ thị trình biên dịch.\n\nBạn chỉ có thể đặt ba dấu gạch chéo ở đầu file. Chỉ các comment đơn hoặc nhiều dòng mới có thể xuất hiện trước ba dấu gạch chéo. TypeScript coi chúng như những comment thông thường nếu nó xuất hiện ở giữa một khối code, sau một câu lệnh.\n\nCông dụng chính của chỉ thị ba dấu gạch chéo là bao gồm các file khác trong quá trình biên dịch. Ví dụ: lệnh sau đây hướng dẫn trình biên dịch bao gồm một file được chỉ định bởi đường dẫn trong file TypeScript có chứa.\n\n```ts\n/// <đường dẫn tham chiếu = \"...\" />\n```\n\nLệnh ba dấu gạch chéo cũng sắp xếp đầu ra khi sử dụng --out hoặc --outFile. Các file đầu ra được tạo ra vị trí file đầu ra theo thứ tự giống như các file đầu vào.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-267",
    "title": "Giải thích toán tử in?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Toán tử in được sử dụng để tìm xem một thuộc tính có nằm trong đối tượng được chỉ định hay không. Nó trả về true nếu thuộc tính thuộc về đối tượng. Nếu không, nó trả về false.\n\n```ts\nconst car = { make: 'Hyundai', model: 'Elantra', year: 2017 };\nconsole.log('model' in car);  // true\nconsole.log('test' in car);  // false\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-268",
    "title": "Giải thích từ khoá implement trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Một implement được dùng để kiểm tra một lớp có thoả mãn hợp đồng được chỉ định bởi một interface hay không. \n\n```ts\ninterface Runnable {\n    run(): void;\n}\n\nclass Job implements Runnable {\n    run() {\n        console.log(\"running the scheduled job!\");\n    }\n}\n\n// Class 'Task' incorrectly implements interface 'Runnable'.\n// Property 'run' is missing in type 'Task' but required in type 'Runnable'.(2420)\nclass Task implements Runnable {\n    perform() {\n        console.log(\"pong!\");\n    }\n}\n```\n\nMột lớp có thể triển khai nhiều hơn một interface. Trong trường hợp này, lớp phải chỉ định tất cả các hợp đồng của các giao diện đó.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-269",
    "title": "Các kiểu chuỗi ký tự là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Trong TypeScript, bạn có thể chỉ định một chuỗi hay số cụ thể như một kiểu. \n\n```ts\nlet foo: \"bar\" = \"bar\";\n\n// OK\nfoo = \"bar\";\n\n// Error: Type '\"baz\"' is not assignable to type '\"bar\"'.(2322)\nfoo = \"baz\";\n```\n\nNhưng với kiểu chuỗi ký tự thì không hữu ích lắm. Tuy nhiên bạn có thể kết hợp chúng thành union. Điều này cho phép bạn chỉ định tất cả các giá trị chuỗi mà một biến có thể nhận, lần lượt hoạt động giống như enums. Điều này có thể hữu ích cho các tham số hàm.\n\n```ts\nfunction greet(name: string, greeting: \"hi\" | \"hello\" | \"hola\") {\n// ...\n}\n\ngreet(\"John\", \"hello\");\n\n// Error: Argument of type '\"Howdy?\"' is not assignable to parameter of type '\"hi\" | \"hello\" | \"hola\"'.(2345)\ngreet(\"Mary\", \"Howdy?\");\n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-270",
    "title": "Các template literal là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Tính năng được lấy từ ES6, trong TypeScript bạn có thể chèn giá trị của một biến vào chuỗi bằng cách sử dụng cú pháp `${}`, và chuỗi được bọc trong dấu \"``\".\n\n```ts\ntype Point = \"GraphPoint\";\n\n// type Shape = \"Grid GraphPoint\"\ntype Shape = `Grid ${Point}`;\n```\n\nTa có thể mở rộng chúng union. Nó giúp tạo một tập tất cả các chuỗi có thể mà một thành viên union có thể thể biểu diễn.\n\n```ts\ntype Color = \"green\" | \"yellow\";\ntype Quantity = \"five\" | \"six\";\n\n// type ItemTwo = \"five item\" | \"six item\" | \"green item\" | \"yellow item\"\ntype ItemOne = `${Quantity | Color} item`; \n```",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-271",
    "title": "Kế thừa trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Tính kế thừa cho phép một lớp kế thừa một lớp khác, sử dụng lại và sửa đổi hành vi được định nghĩa trong lớp đó. Lớp kế thừa một lớp khác được gọi là lớp dẫn xuất và lớp nhận được kế thừa được gọi là lớp cơ sở.\n\nTrong TypeScript, một lớp chỉ có thể kế thừa từ một lớp. TypeScript sử dụng từ khóa `extend` để xác định mối quan hệ giữa lớp cơ sở và các lớp dẫn xuất.\n\n```ts\nclass Rectangle {\n    length: number;\n    breadth: number\n\n    constructor(length: number, breadth: number) {\n        this.length = length;\n        this.breadth = breadth\n    }\n\n    area(): number {\n        return this.length * this.breadth;\n    }\n}\n\nclass Square extends Rectangle {\n    constructor(side: number) {\n        super(side, side);\n    }\n\n    volume() {\n        return \"Square doesn't have a volume!\"\n    }\n}\n\nconst sq = new Square(10);\n\nconsole.log(sq.area());  // 100\nconsole.log(sq.volume());  // \"Square doesn't have a volume!\"\n```\n\nTrong ví dụ trên, vì lớp `Square` kế thừa chức năng từ `Rectangle`, chúng ta có thể tạo một biểu diễn của hình vuông và gọi cả hai phương thức `area()` và `volume()`.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-272",
    "title": "Kiểu điều kiện là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Kiểu có điều kiện cho phép bạn chọn một trong hai kiểu có thể dựa trên một điều kiện. Điều kiện được thể hiện dưới dạng một bài kiểm tra mối quan hệ kiểu.\n\n```ts\nC extends B ? TypeX : TypeY\n```\n\nỞ đâu, nếu kiểu C kế thừa từ B, giá trị của kiểu trên là TypeX, ngược lại thì là TypeY.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-273",
    "title": "Kiểu hàm trong TypeScript?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "Hàm là một kiểu toàn cục trong TypeScript. Nó có các thuộc tính như bind, call và apply, cùng với các thuộc tính khác có trên tất cả các giá trị hàm.\n\n```ts\nfunction perform(fn: Function) {\n    fn(10);\n}\n```\n\nBạn có thể gọi một giá trị của kiểu hàm, và trả về một giá trị any.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "typescript-274",
    "title": "Liệt kê một số kiểu tiện ích được cung cấp bởi TypeScript và giải thích cách sử dụng của chúng?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "typescript"
    ],
    "brief": "TypeScript cung cấp nhiều kiểu tiện ích khác nhau giúp cho việc chuyển đổi kiểu thông thường trở nên dễ dàng. Các loại tiện ích này có sẵn trên toàn cục. Dưới đây là một số kiểu tiện ích thiết yếu có trong TypeScript.\n\n| Kiểu tiện ích | Mô tả |\n|-|-|\n| Partial<Type> | Tạo một kiểu với tất cả các thuộc tính của Type được đặt thành tùy chọn |\n| Required<Type> | Tạo một kiểu bao gồm tất cả các thuộc tính của Type được đặt thành bắt buộc |\n| Readonly<Type> | Tạo một kiểu với tất cả các thuộc tính của Type được đặt thành readonly |\n| Record<Keys, Type> | Tạo một kiểu đối tượng với các khóa thuộc tính là kiểu Keys và giá trị là Type |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-275",
    "title": "Tại sao Web API quan trọng?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "Web API được xem như một dịch vụ cơ bản cung cấp thông tin hoặc dữ liệu từ server. Nó quan trọng vì những lý do sau:\n\n- Nó được dùng để cung cấp interface cho web hay ứng dụng để có thể truy cập dữ liệu.\n- Nó còn được dùng cho truy cập hay lưu trữ dữ liệu vào cơ sở dữ liệu.\n- Nó hỗ trợ nhiều định dạng dữ liệu khác nhau như XML, JSON,...\n- Nó phù hợp với nhiều kiểu trình duyệt và thiết bị\n- Nó sử dụng băng thông thấp do đó phù hợp với các thiết bị giới hạn băng thông như smartphone,...\n- Từ góc nhìn doanh nghiệp, Web API ứng dụng tốt hơn cho UX/UI, tăng lưu lượng truy cập và tạo sự thu hút cho sản phẩm hay dịch vụ công ty.\n\n![](/assets/API_Application.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-276",
    "title": "Chính xác thì Web API là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "Web API (Application Programming Interfce), là một API dùng cho truy cập xuyên qua web với giao thức HTTP. Nó được xem là nền tảng tốt nhất để cho phép các dịch vụ khác truy cập dữ liệu hay dịch vụ của server. Nó có thể được xây dựng bằng các công nghệ khác nhau như Nodejs, Java, ASP.NET,...\n\n![](/assets/WEB_API.png)\n\nWeb API được dùng:\n- Nó chứa các lớp bổ sung giúp chuẩn hóa thông tin liên lạc một cách đơn giản và cung cấp các tùy chọn khác nhau về cách định dạng đầu vào và đầu ra.\n- Nếu muốn tạo các dịch vụ hướng tài nguyên, thì các dịch vụ Web API được coi là tốt nhất.\n- Hỗ trợ phát triển cả RESTful và SOAP.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-277",
    "title": "Kiểu trả về được hỗ trợ trong Web API?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "Nó không có bất kỳ kiểu dữ liệu cụ thể nào. Nó có thể trả về bất kỳ loại dữ liệu nào tùy thuộc vào yêu cầu nghiệp vụ. Có nhiều phương thức HTTP như GET, POST, PUT, v.v., có thể trả về dữ liệu ở các định dạng khác nhau tùy thuộc vào trường hợp sử dụng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-278",
    "title": "Sự khác biệt giữa WCF và Web API?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "**WCF (Windows Communication Foundation):** là một framework dùng cho phát triển SOAP (Service-oriented applications). Framework này dùng cho phát triển, cấu hình và triển khai dịch vụ mạng phân phối.\n\n**Web API:** là API cho cả trình duyệt web và web server. \n\n| Web API | WCF |\n|-|-|\n| Dùng cho phát triển cả SOAP và RESTful | Chỉ dùng cho phát triển SOAP |\n| Hỗ trợ các tính năng MVC như routing, binding,.. | Không hỗ trợ MVC |\n| Chỉ dùng giao thức HTTP | Dùng nhiều giao thức HTTP, UDP,.. |\n| Là tốt nhất cho phát triển dịch vụ RESTful | Hỗ trợ giới hạn các dịch vụ RESTful |\n| Hỗ trợ định dạng UTF-8 | Hỗ trợ văn bản, mã hoá nhị phân, MTOM (Message Transmission Optimization Mechanism) |\n| Dùng cho tiết lộ thông tin, dữ liệu với trình duyệt hay thiết bị di động | Dùng cho tạo các dịch vụ sử dụng kênh truyền tải nhanh như TCP, UDP,... |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-279",
    "title": "Web API tốt hơn WCF ở điểm nào?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "- Web API cung cấp đầy đủ các tính năng của HTTP như URI, header, caching, versioning,...\n- Web API dùng các định dạng văn bản khác nhau như XML vì nó nhanh hơn các dịch vụ.\n- Web API hỗ trợ tính năng MVC.\n- Web API cung cấp khả năng mở rộng tốt hơn.\n- Web API sử dụng chuẩn bảo mật như xác thực token để cung cấp khả năng bảo mật dịch vụ.\n- Người ta không phải xác định hoặc giải thích bất kỳ cài đặt cấu hình bổ sung nào cho các thiết bị khác nhau trong API Web.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-280",
    "title": "Sự khác biệt giữa REST API và RESTful API?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "| REST API | RESTful API |\n|-|-|\n| Là mẫu kiến trúc sử dụng trong dịch vụ web | Được dùng cho triển khai REST |\n| Định dạng dữ liệu dựa vào HTTP | Định dạng dữ liệu JSON, HTTP và văn bản |\n| LÀm việc của URL dựa vào request/respone | Làm việc của RESTful dựa vào ứng dụng REST |\n| Nó thân thiện hơn với người dùng và có khả năng thích ứng cao với tất cả các doanh nghiệp kinh doanh và CNTT | Nó quá linh hoạt |\n| Nó yêu cầu phát triển API cho phép tương tác giữa client và server | Nó chỉ đơn giản tuân theo cơ sở hạ tầng REST cung cấp khả năng tương tác giữa các hệ thống khác nhau trên toàn mạng |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-281",
    "title": "Ưu điểm của sử dụng REST trong Web API?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "- Nó cho phép truyền ít dữ liệu hơn giữa máy khách và máy chủ.\n- Nó rất dễ sử dụng và nhẹ.\n- Nó cung cấp tính linh hoạt hơn.\n- Nó cũng xử lý và kiểm soát nhiều loại cuộc gọi khác nhau, trả về nhiều định dạng dữ liệu khác nhau.\n- Nó được coi là tốt nhất để sử dụng nó trong các ứng dụng dành cho thiết bị di động vì nó truyền ít dữ liệu giữa máy khách và máy chủ hơn.\n- Nó sử dụng các lệnh gọi HTTP đơn giản để giao tiếp giữa các máy thay vì sử dụng các tùy chọn phức tạp hơn như CORBA, COM +, SOAP hoặc RPC.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-282",
    "title": "Sự khác biệt giữa REST và SOAP?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "**REST (Representational State Transfer):** mô tả một phong cách cấu trúc hệ thống mạng. Nó không yêu cầu băng thông rộng khi bạn gửi yêu cầu đến server. Nó chứa các thông điệp định dạng JSON. Ví dụ\n\n```js\n{\"city\":\"Mumbai\",\"state\":\"Maharashtra\"}\n```\n\n**SOAP (Simple Object Access Protocol):** Nó là một giao thức đơn giản và nhẹ thường được sử dụng để trao đổi thông tin có cấu trúc và được đánh máy trên Web. Nó hoạt động chủ yếu với HTTP và RPC. Giao thức này chủ yếu được sử dụng cho các ứng dụng B2B mà người ta có thể xác định hợp đồng dữ liệu với nó. Thông điệp SOAP có nội dung nặng hơn và do đó sử dụng băng thông lớn hơn.\n\n```xml\n<?xml version=\"1.0\"?>\n<SOAP-ENV:Envelope xmlns:SOAP-ENV=\"http://www.w3.org/2001/12/soap-envelope\" SOAP-ENV:encodingStyle=\" http://www.w3.org/2001/12/soap-encoding\">\n    <soap:Body>\n        <Demo.guru99WebService xmlns=\"http://tempuri.org/\">   \n            <EmployeeID>int</EmployeeID>   \n        </Demo.guru99WebService> \n    </soap:Body>\n</SOAP-ENV:Envelope>\n```\n\n| SOAP | REST |\n|-|-|\n| Một giao thức gửi nhận thông điệp có định dạng XML | Một loại kiến trúc bao gồm các quy tắc để thao tác với server |\n| Sử dụng WSDL để giao tiếp giữa máy chủ và máy khách | Sử dụng XML hoặc JSON để gửi nhận dữ liệu |\n| Gọi các dịch vụ thông qua phương thức RPC | Gọi các dịch vụ qua đường dẫn URL |\n| Kết quả trả về không dễ đọc | Kết quả trả về dễ đọc vì đơn giản chỉ là text XML hoặc JSON |\n| Có thể truyền qua nhiều giao thức khác nhau như HTTP, SMTP, FTP,…\t| Chỉ có thể truyền qua HTTP |\n| JS có thể dùng để gọi SOAP, nhưng rất khó để làm | Quá đơn giản nếu dùng JS |\n| Hiệu suất không tốt bằng REST | Hiệu suất tốt hơn SOAP, tốn ít tài nguyên CPU hơn, code ngắn gọn hơn |",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-283",
    "title": "Giao thức hỗ trợ Web API?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "Web API chỉ hỗ trợ giao thức HTTP",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-284",
    "title": "XML và JSON là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "**XML (Extensible Markup Language):**\n\n- Được thiết kế đặc biệt để lưu trữ và truyền tải dữ liệu.\n- Giống như HTML nhưng linh hoạt hơn cho phép người dùng tự tạo thẻ.\n- Dùng cho biểu diễn thông tin có cấu trúc như dữ liệu, tài liệu, cấu hình,...\n\n**JSON (JavaScript Object Notation):**\n\n- Là định dạng nhẹ được thiết kế để lưu trữ và truyền tải dữ liệu.\n- Là chuẩn định dạng văn bản dùng cho biểu diễn cấu trúc dữ liệu dựa trên đối tượng JavaScript.\n- Nó nhanh và dễ sử dụng.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-285",
    "title": "Đối tượng sử dụng Web API?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "Một loạt các ứng dụng client như trình duyệt, thiết bị di động, iPhone, ..., sử dụng web API. Nó cũng dùng cùng với các ứng dụng native yêu cầu dịch vụ web nhưng không hỗ trợ SOAP. Nó cũng có thể được sử dụng bởi bất kỳ ứng dụng client nào hỗ trợ các hành động HTTP như GET, DELETE, POST, PUT.",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-286",
    "title": "Web API và MVC có gì khác?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "MVC (Model-View-Controller) là mô hình thiết kế ứng dụng bao gồm 3 phần chính là model, view và controller. Nó cho phép người viết code xác định các thành phần khác nhau của ứng dụng và cập nhật chúng dễ dàng hơn. Nó chủ yếu được sử dụng để phát triển mô hình giao diện người dùng. Mục đích chính của nó là hiển thị các mẫu trong cấu trúc để giữ cho màn hình và dữ liệu được tách biệt cho phép cả hai thay đổi mà không ảnh hưởng đến những người khác.\n\n| MVC | Web API |\n|-|-|\n| Dùng cho xây dựng ứng dụng web dựa trên dữ liệu và view | Dùng cho xây dựng dịch vụ HTTP chỉ dựa trên dịch vụ |\n| Trả về dữ liệu dạng JSON |Trả về các định dạng dữ liệu khác nhau XML, JSON |\n| Hỗ trợ tự lưu trữ | Không hỗ trợ tự lưu trữ |\n| Không hỗ trợ dịch vụ RESTful | Hỗ trợ dịch vụ RESTful |\n| Trả về view (HTML) | Trả về phản hồi HTTP |\n\n![](/assets/MVC_vs_Web_API.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  },
  {
    "id": "web-api-287",
    "title": "CORS là gì?",
    "type": "Code Review",
    "difficulty": "Medium",
    "tags": [
      "web-api"
    ],
    "brief": "CORS (Cross-Origin Resource Sharing) là một kĩ thuật được sinh ra để làm cho việc tương tác giữa client và server được dễ dàng hơn, nó cho phép JavaScript ở một trang web có thể tạo yêu cầu HTTP lên một REST API được host ở một domain khác.\n\nTrong trường hợp đơn giản nhất, phía client (ứng dụng web đạng chạy ở trình duyệt đó) sẽ tạo yêu cầu GET, POST, PUT, HEAD,... để yêu cầu server làm một việc gì đó. Những yêu cầu này sẽ được đính kèm một header tên là `Origin` để chỉ định origin của client code (giá trị của header này chính là domain của trang web).\n\nServer sẽ xem xét `Origin` để biết được nguồn này có phải là nguồn hợp lệ hay không. Nếu hợp lệ, server sẽ trả về response kèm với header `Access-Control-Allow-Origin`. Header này sẽ cho biết xem client có phải là nguồn hợp lệ để trình duyệt tiếp tục thực hiện quá trình yêu cầu.\n\nTrong trường hợp thông thường, `Access-Control-Allow-Origin` sẽ có giá trị giống như `Origin`, một số trường hợp giá trị của `Access-Control-Allow-Origin` sẽ nhìn giống giống như Regex hay chỉ đơn giản là `*`, tuy nhiên thì cách dùng `*` thường được coi là không an toàn, ngoại trừ trường hợp API của bạn được public hoàn toàn và ai cũng có thể truy cập được.\n\nVà như thế, nếu không có header `Access-Control-Allow-Origin` hoặc giá trị của nó không hợp lệ thì trình duyệt sẽ từ chối chúng ta.\n\n![](/assets/cors.png)",
    "starter_code": {},
    "solution_code": {},
    "hints": []
  }
];

export function getTheoryById(id: string): Challenge | undefined {
  return CONTENT_THEORY.find(c => c.id === id);
}
