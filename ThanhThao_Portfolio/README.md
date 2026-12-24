# DA5 – Machine Learning Portfolio Hub

**Hệ thống website trung tâm tích hợp các dự án học máy**

## 1. Giới thiệu

Machine Learning Portfolio Hub là website trung tâm được xây dựng nhằm tổng hợp, giới thiệu và kết nối các sản phẩm học máy đã thực hiện trong quá trình học tập chuyên ngành Khoa học dữ liệu.

Hệ thống được thiết kế theo hướng mô-đun hóa, trong đó mỗi đồ án là một thành phần có chức năng, mô hình, API và quy trình triển khai riêng. Website trung tâm đóng vai trò là cổng truy cập thống nhất, giúp người dùng dễ dàng tìm hiểu, khám phá và trải nghiệm các ứng dụng.

## 2. Mục tiêu dự án

- Xây dựng website trung tâm giới thiệu thông tin cá nhân và các đồ án học máy.
- Tích hợp đường dẫn truy cập đến các ứng dụng DA1–DA4.
- Tổ chức hệ thống theo kiến trúc mô-đun.
- Hỗ trợ khả năng phát triển, triển khai và bảo trì độc lập.
- Phân tách trách nhiệm giữa giao diện, API, mô hình học máy và cơ sở dữ liệu.
- Hướng đến một hệ thống nhẹ, trực quan và dễ mở rộng.

## 3. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| HTML5 | Xây dựng cấu trúc website |
| CSS3 | Thiết kế giao diện và Responsive Design |
| JavaScript | Xử lý tương tác và hiển thị nội dung động |
| PostgreSQL | Lưu trữ dữ liệu tại các mô-đun liên quan |
| REST API | Giao tiếp tại các ứng dụng thành phần |
| Git/GitHub | Quản lý mã nguồn |
| Render | Nền tảng triển khai ứng dụng trực tuyến |
| Visual Studio Code | Môi trường phát triển |

Website trung tâm sử dụng HTML, CSS và JavaScript thuần, không yêu cầu cài đặt framework frontend hoặc backend riêng.

## 4. Kiến trúc hệ thống

Hệ thống được tổ chức theo mô hình website trung tâm kết hợp với các ứng dụng thành phần độc lập.

```text
                       USER
                         |
                  PORTFOLIO HUB
                       DA5
                         |
       +---------+-------+-------+---------+
       |         |               |         |
      DA1       DA2             DA3       DA4
       |         |               |         |
   Module 1   Module 2       Module 3   Module 4
                                 |         |
                             API DA3    API DA4
                                 |         |
                           +-----+---------+-----+
                           | PostgreSQL - data2  |
                           |                     |
                           | schema da3          |
                           | schema da4          |
                           +---------------------+
```

Website DA5 thực hiện nhiệm vụ giới thiệu, điều hướng và kết nối người dùng đến từng ứng dụng. Quá trình huấn luyện mô hình, xử lý nghiệp vụ và truy vấn dữ liệu được thực hiện tại các mô-đun tương ứng.

## 5. Danh sách đồ án

| Mã dự án | Nội dung |
|---|---|
| DA1 | Phân loại hoa Iris bằng mô hình Support Vector Machine |
| DA2 | Dự án thành phần số 2 |
| DA3 | Dự báo chất lượng không khí theo thời gian thực |
| DA4 | Hệ thống gợi ý phim MovieMatch |
| DA5 | Website trung tâm tích hợp các dự án học máy |

Mỗi đồ án có trang giới thiệu riêng, trình bày bài toán, dữ liệu, mô hình, công nghệ, kiến trúc và đường dẫn đến ứng dụng tương ứng.

## 6. Kiến trúc cơ sở dữ liệu

Cơ sở dữ liệu PostgreSQL được tổ chức theo hướng phân tách logic bằng schema.

```text
PostgreSQL
└── data2
    ├── da3
    │   └── Dữ liệu phục vụ dự án chất lượng không khí
    │
    └── da4
        └── Dữ liệu phục vụ hệ thống gợi ý phim
```

Từ cơ sở dữ liệu `data2`, hệ thống được phát triển thành hai nhánh schema `da3` và `da4`, phục vụ các nghiệp vụ riêng biệt.

Cách tổ chức này mang lại những lợi ích:

- Phân tách dữ liệu giữa các dự án.
- Hạn chế xung đột tên bảng.
- Thuận tiện trong quản lý và bảo trì.
- Tận dụng chung hạ tầng PostgreSQL.
- Hỗ trợ mở rộng thêm các mô-đun trong tương lai.

Hai schema thuộc cùng một cơ sở dữ liệu PostgreSQL, không phải hai cơ sở dữ liệu vật lý độc lập.

Website DA5 không kết nối trực tiếp với PostgreSQL. Việc truy cập dữ liệu thuộc trách nhiệm của API tại từng ứng dụng thành phần.

## 7. Cấu trúc mã nguồn

```text
Portfolio/
├── index.html
├── projects.html
├── da1.html
├── da2.html
├── da3.html
├── da4.html
├── architecture.html
├── content.js
├── app.js
├── style.css
├── images/
├── fonts/
└── README.md
```

| Thành phần | Chức năng |
|---|---|
| `index.html` | Trang giới thiệu cá nhân |
| `projects.html` | Tổng hợp danh sách đồ án |
| `da1.html` – `da4.html` | Giới thiệu chi tiết từng dự án |
| `architecture.html` | Trình bày kiến trúc hệ thống |
| `content.js` | Quản lý nội dung và cấu hình |
| `app.js` | Xử lý logic giao diện và điều hướng |
| `style.css` | Định dạng giao diện |
| `images/` | Lưu trữ hình ảnh |
| `fonts/` | Lưu trữ tài nguyên phông chữ |

## 8. Hướng dẫn cài đặt và khởi chạy

### Cách 1: Sử dụng Live Server

Mở thư mục dự án bằng Visual Studio Code, cài đặt extension Live Server và mở tệp `index.html` bằng chức năng **Open with Live Server**.

### Cách 2: Sử dụng Python HTTP Server

Mở Terminal tại thư mục dự án và thực hiện:

```bash
python -m http.server 8000
```

Truy cập địa chỉ:

```text
http://localhost:8000
```

Không yêu cầu cài đặt thêm thư viện Python, Node.js hoặc npm.

## 9. Quản lý nội dung và cấu hình

Thông tin cá nhân, nội dung đồ án và đường dẫn ứng dụng được quản lý tập trung trong tệp `content.js`.

Việc tách nội dung khỏi logic hiển thị giúp giảm sự phụ thuộc giữa các thành phần, thuận tiện cập nhật thông tin và hạn chế chỉnh sửa trực tiếp nhiều tệp HTML.

Các thay đổi thông qua chức năng chỉnh sửa nội dung trên giao diện chỉ được lưu cục bộ tại trình duyệt. Để cập nhật nội dung mặc định cho toàn bộ người dùng, cần chỉnh sửa tệp `content.js` và triển khai lại website.

## 10. Đặc điểm nổi bật

### Modular Architecture

Các dự án được tổ chức thành những mô-đun riêng biệt, hạn chế sự phụ thuộc trực tiếp giữa các ứng dụng.

### Independent Deployment

Các ứng dụng thành phần có thể được cập nhật và triển khai riêng mà không cần triển khai lại toàn bộ hệ thống.

### Centralized Navigation

Website trung tâm cung cấp một điểm truy cập thống nhất đến các sản phẩm học máy.

### Database Schema Separation

Dữ liệu của các dự án được phân tách logic thông qua schema PostgreSQL, hỗ trợ quản lý và mở rộng hệ thống.

### Lightweight Frontend

Website sử dụng công nghệ web thuần, hạn chế thư viện phụ thuộc và không yêu cầu quy trình build phức tạp.

### Responsive Design

Giao diện được thiết kế nhằm thích ứng với nhiều kích thước màn hình, bao gồm máy tính và thiết bị di động.

### Vietnamese Language Support

Các tệp sử dụng mã hóa UTF-8 và tài nguyên phông chữ cục bộ nhằm đảm bảo khả năng hiển thị tiếng Việt.

## 11. Phạm vi triển khai hiện tại

Phiên bản hiện tại tập trung vào xây dựng website trung tâm, quản lý nội dung và liên kết các ứng dụng thành phần.

Hệ thống không trực tiếp thực thi mô hình học máy, không có backend quản trị riêng và chưa triển khai cơ chế xác thực tập trung Single Sign-On (SSO).

Kiến trúc mô-đun là cơ sở để tiếp tục phát triển hệ thống theo hướng tích hợp sâu hơn trong tương lai.

## 12. Hướng phát triển

- Xây dựng hệ thống xác thực danh tính tập trung.
- Tích hợp API Gateway.
- Theo dõi trạng thái hoạt động của từng dịch vụ.
- Xây dựng dashboard quản lý các mô hình học máy.
- Tự động hóa quy trình huấn luyện và triển khai mô hình.
- Quản lý phiên bản mô hình và dữ liệu.
- Tích hợp CI/CD.
- Tối ưu hiệu suất API và cơ sở dữ liệu.
- Mở rộng khả năng tích hợp các dự án mới.

## 13. Kết luận

Machine Learning Portfolio Hub không chỉ là website giới thiệu sản phẩm học tập mà còn là bước chuyển từ các ứng dụng học máy riêng lẻ sang một hệ thống có tổ chức, định hướng mô-đun hóa và khả năng mở rộng.

Thông qua dự án, các kiến thức về khoa học dữ liệu, học máy, phát triển ứng dụng web, cơ sở dữ liệu và kiến trúc phần mềm được kết nối thành một hệ sinh thái ứng dụng thống nhất.

---

**Machine Learning Portfolio Hub — Connecting Models, Building Intelligence.**

*Final Project – Data Science, 2026.*