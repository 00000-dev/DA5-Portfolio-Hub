// Cập nhật thông tin và URL ứng dụng tại đây.
window.PORTFOLIO = {
  "profile": {
    "name": "Nguyễn Thị Thanh Thảo",
    "subtitle": "Sinh viên Khoa học dữ liệu",
    "bio": "Sinh viên chuyên ngành Khoa học dữ liệu tại Trường Đại học Sư phạm – Đại học Đà Nẵng, lớp 24CKDL. Mình yêu thích phân tích dữ liệu, học máy và xây dựng các ứng dụng có tính thực tiễn.",
    "school": "Trường Đại học Sư phạm – Đại học Đà Nẵng",
    "major": "Khoa học dữ liệu",
    "className": "24CKDL",
    "studentId": "3110524029",
    "photo": ""
  },
  "projects": [
    {
      "id": "DA1",
      "title": "Phân loại hoa Iris bằng SVM",
      "status": "done",
      "desc": "Phân loại ba loài hoa Iris từ các đặc trưng hình thái bằng Support Vector Machine.",
      "url": "https://iris-svm-api-4c5t.onrender.com/",
      "data": "Theo hợp đồng đặt hàng, dữ liệu Iris có thể sử dụng trực tiếp từ scikit-learn hoặc bộ Iris trên Kaggle. Bài toán phân loại dựa trên các đặc trưng hình thái của hoa; nguồn và tiền xử lý thực tế cần đối chiếu mã nguồn.",
      "model": "Support Vector Machine (SVM) là mô hình phân loại xác định trong hợp đồng. Quy trình cần trình bày trực quan hóa dữ liệu, huấn luyện và đánh giá hiệu quả; tham số và chỉ số thực nghiệm chưa được cung cấp.",
      "api": "Mô hình được yêu cầu triển khai trực tuyến. Công nghệ API, endpoint và cách nạp mô hình cần xác minh từ mã nguồn.",
      "db": "Chưa có thông tin xác nhận về mô đun cơ sở dữ liệu của ứng dụng.",
      "deployment": "Render — liên kết ứng dụng do sinh viên cung cấp.",
      "result": "Sản phẩm yêu cầu phân loại Iris trực tuyến; sinh viên đã cung cấp link. Chưa xác minh kết quả thực nghiệm.",
      "image": "",
      "ordered": "25/08/2026",
      "submitted": "22/09/2026",
      "accepted": "29/09/2026",
      "deliverables": [
        "Mô hình học máy và ứng dụng trực tuyến",
        "Tài liệu sản phẩm",
        "Báo cáo trình chiếu và demo"
      ],
      "refs": [
        {
          "label": "Bộ dữ liệu Iris – Kaggle",
          "url": "https://www.kaggle.com/datasets/uciml/iris"
        },
        {
          "label": "Tài liệu hướng dẫn triển khai",
          "url": "https://docs.google.com/document/d/1gPH_704z0SHcZOBANLc-tISFsN53a-MjXelQykvyrKQ/edit?tab=t.0#heading=h.bpzru9rz3sir"
        }
      ],
      "contractUrl": "https://docs.google.com/document/d/1gPH_704z0SHcZOBANLc-tISFsN53a-MjXelQykvyrKQ/edit?tab=t.0#heading=h.ncf5301zw9gs",
      "brand": "Iris SVM",
      "tags": [
        "SVM",
        "Phân loại"
      ]
    },
    {
      "id": "DA2",
      "title": "BreastCare AI — Phân loại khối u vú",
      "status": "done",
      "desc": "Mô hình SVM phân loại mẫu lành tính và ác tính, phục vụ học tập và nghiên cứu.",
      "url": "https://breast-cancer-4wp9.onrender.com/",
      "data": "Wisconsin Diagnostic Breast Cancer: 569 mẫu, 30 đặc trưng; 357 mẫu lành tính, 212 mẫu ác tính theo giao diện ứng dụng.",
      "model": "So sánh SVM Linear, RBF, Polynomial và Sigmoid. Giao diện hiển thị SVM Polynomial được chọn theo Macro Recall trung bình khi kiểm định chéo.",
      "api": "Giao diện ứng dụng ghi FastAPI và Scikit-learn. Các endpoint cụ thể chưa đối chiếu mã nguồn.",
      "db": "Giao diện ứng dụng ghi PostgreSQL; cấu hình schema và các bảng cụ thể chưa được xác nhận.",
      "deployment": "Render — ứng dụng đã mở được khi kiểm tra giao diện ngày 24/12/2026.",
      "result": "Ứng dụng phục vụ nghiên cứu và học tập, không phải công cụ chẩn đoán y khoa.",
      "image": "images/da2-breastcare.jpg",
      "ordered": "13/09/2026",
      "submitted": "29/09/2026",
      "accepted": "06/10/2026",
      "deliverables": [
        "Mô hình học máy và ứng dụng trực tuyến",
        "Tài liệu sản phẩm",
        "Báo cáo trình chiếu và demo"
      ],
      "refs": [],
      "contractUrl": "https://docs.google.com/document/d/1gPH_704z0SHcZOBANLc-tISFsN53a-MjXelQykvyrKQ/edit?tab=t.0#heading=h.wd5ek19av9zz",
      "brand": "BreastCare AI",
      "tags": [
        "SVM",
        "FastAPI",
        "Scikit-learn"
      ]
    },
    {
      "id": "DA3",
      "title": "AirScope — Dự báo chất lượng không khí",
      "status": "done",
      "desc": "Theo dõi dữ liệu 12 trạm Bắc Kinh và dự báo PM2.5 trước 1 giờ dữ liệu.",
      "url": "https://da3-airquality-forecasting.onrender.com/",
      "data": "Beijing Multi-Site Air Quality; dữ liệu mô phỏng trực tuyến phát lại quan trắc lịch sử, không phải quan trắc hiện tại.",
      "model": "Random Forest, Extra Trees và Ensemble Learning theo nội dung đồ án. Dashboard hiện tại hiển thị dự báo trước 1 giờ.",
      "api": "Dashboard AirScope kết nối dịch vụ mô phỏng phát lại dữ liệu lịch sử; hỗ trợ quan trắc, dự báo và lịch sử. Không phải dữ liệu quan trắc thực tế hiện tại.",
      "db": "PostgreSQL – database data2, schema da3. Schema lưu trữ dữ liệu phục vụ riêng cho dự án dự báo chất lượng không khí; các bảng và quyền truy cập cụ thể cần đối chiếu với hệ thống thực tế.",
      "deployment": "Render — ứng dụng đã mở được khi kiểm tra giao diện ngày 24/12/2026.",
      "result": "Ứng dụng AirScope hiển thị số liệu theo trạm, dữ liệu lịch sử, dự báo và trạng thái kết nối.",
      "image": "images/da3-airscope.jpg",
      "ordered": "06/10/2026",
      "submitted": "27/10/2026",
      "accepted": "03/11/2026",
      "deliverables": [
        "Mô hình Random Forest, Ensemble Learning và dashboard trực tuyến",
        "Tài liệu sản phẩm",
        "Báo cáo trình chiếu và demo"
      ],
      "refs": [
        {
          "label": "UCI – Beijing Multi-Site Air Quality",
          "url": "https://archive.ics.uci.edu/dataset/501/beijing+multi+site+air+quality+data"
        },
        {
          "label": "Tải dữ liệu PRSA2017",
          "url": "https://archive.ics.uci.edu/ml/machine-learning-databases/00501/PRSA2017_Data_20130301-20170228.zip"
        },
        {
          "label": "Realtime – dữ liệu mới nhất",
          "url": "https://beijing-observation-simulator.onrender.com/api/v1/live/latest"
        },
        {
          "label": "Realtime – luồng dữ liệu",
          "url": "https://beijing-observation-simulator.onrender.com/api/v1/live"
        },
        {
          "label": "Tài liệu API quan trắc",
          "url": "https://beijing-observation-simulator.onrender.com/docs"
        },
        {
          "label": "Demo tham khảo theo hợp đồng",
          "url": "https://air-quality-forecast-platform.onrender.com/"
        }
      ],
      "source": "Theo hợp đồng DA3 và báo cáo Random Forest, Extra Trees, Ensemble Learning trong dự báo chất lượng không khí.",
      "contractUrl": "https://docs.google.com/document/d/1gPH_704z0SHcZOBANLc-tISFsN53a-MjXelQykvyrKQ/edit?tab=t.0#heading=h.bmw7bh3fuc3k",
      "brand": "AirScope",
      "tags": [
        "Ensemble",
        "FastAPI",
        "PostgreSQL"
      ]
    },
    {
      "id": "DA4",
      "title": "MovieMatch — Hệ thống gợi ý phim",
      "status": "linked",
      "desc": "Khám phá phim thịnh hành, tìm kiếm, lọc và gợi ý phim tương tự.",
      "url": "https://moviematch-da4-iqit.onrender.com/",
      "data": "MovieLens — GroupLens; giao diện hiển thị poster và thông tin phim được cung cấp bởi TMDB.",
      "model": "Hệ thống gợi ý phim dựa trên dữ liệu đánh giá. Chi tiết thuật toán và chỉ số cần đối chiếu mã nguồn DA4.",
      "api": "Ứng dụng MovieMatch hỗ trợ khám phá với tư cách khách, tìm kiếm, lọc và gợi ý phim tương tự. Các endpoint và cách nạp mô hình chưa được xác minh.",
      "db": "PostgreSQL – database data2, schema da4. Schema phân tách dữ liệu của hệ thống gợi ý phim khỏi schema da3. Các bảng và quyền truy cập cụ thể cần đối chiếu với hệ thống thực tế.",
      "deployment": "Render — ứng dụng đã mở được khi kiểm tra giao diện ngày 24/12/2026.",
      "result": "Người dùng có thể khám phá với tư cách khách, tìm kiếm và truy cập tính năng gợi ý phim tương tự.",
      "image": "images/da4-moviematch.jpg",
      "ordered": "24/11/2026",
      "submitted": "06/12/2026",
      "accepted": "06/12/2026",
      "deliverables": [
        "Mô hình học máy và ứng dụng trực tuyến",
        "Tài liệu sản phẩm",
        "Báo cáo trình chiếu và demo"
      ],
      "refs": [
        {
          "label": "MovieLens – GroupLens",
          "url": "https://grouplens.org/datasets/movielens/latest/"
        },
        {
          "label": "Tải MovieLens Latest Small",
          "url": "https://files.grouplens.org/datasets/movielens/ml-latest-small.zip"
        },
        {
          "label": "Tài liệu tham khảo DA4",
          "url": "https://docs.google.com/document/d/1gPH_704z0SHcZOBANLc-tISFsN53a-MjXelQykvyrKQ/edit?tab=t.0#heading=h.bpzru9rz3sir"
        }
      ],
      "brand": "MovieMatch",
      "tags": [
        "MovieLens",
        "Hệ gợi ý",
        "PostgreSQL"
      ]
    }
  ],
  "experience": [
    {
      "id": "DA1",
      "title": "Phân loại hoa Iris bằng SVM",
      "work": "Tìm hiểu dữ liệu Iris, xây dựng bài toán phân loại bằng SVM và triển khai ứng dụng trực tuyến.",
      "skills": [
        "SVM",
        "Phân loại"
      ]
    },
    {
      "id": "DA2",
      "title": "BreastCare AI — Phân loại khối u vú",
      "work": "Xây dựng luồng nhập 30 đặc trưng tế bào, so sánh bốn kernel SVM và hiển thị kết quả dự đoán.",
      "skills": [
        "SVM",
        "FastAPI",
        "Scikit-learn"
      ]
    },
    {
      "id": "DA3",
      "title": "AirScope — Dự báo chất lượng không khí",
      "work": "Xây dựng dashboard quan trắc, dự báo PM2.5 và hiển thị dữ liệu phát lại lịch sử theo trạm.",
      "skills": [
        "Ensemble",
        "FastAPI",
        "PostgreSQL"
      ]
    },
    {
      "id": "DA4",
      "title": "MovieMatch — Hệ thống gợi ý phim",
      "work": "Xây dựng ứng dụng gợi ý phim từ dữ liệu đánh giá, danh sách phim, bộ lọc và giao diện khám phá phim.",
      "skills": [
        "MovieLens",
        "Hệ gợi ý",
        "PostgreSQL"
      ]
    },
    {
      "id": "DA5",
      "title": "Portfolio Hub tích hợp",
      "work": "Thiết kế website trung tâm, liên kết bốn ứng dụng độc lập, tổ chức thông tin dự án và trình bày kiến trúc API – mô hình – cơ sở dữ liệu.",
      "skills": [
        "HTML",
        "CSS",
        "JavaScript",
        "GitHub",
        "Kiến trúc mô-đun"
      ]
    }
  ],
  "timeline": [
    {
      "id": "DA1",
      "title": "Phân loại hoa Iris bằng SVM",
      "ordered": "25/08/2026",
      "submitted": "22/09/2026",
      "accepted": "29/09/2026"
    },
    {
      "id": "DA2",
      "title": "BreastCare AI — Phân loại khối u vú",
      "ordered": "13/09/2026",
      "submitted": "29/09/2026",
      "accepted": "06/10/2026"
    },
    {
      "id": "DA3",
      "title": "AirScope — Dự báo chất lượng không khí",
      "ordered": "06/10/2026",
      "submitted": "27/10/2026",
      "accepted": "03/11/2026"
    },
    {
      "id": "DA4",
      "title": "MovieMatch — Hệ thống gợi ý phim",
      "ordered": "24/11/2026",
      "submitted": "06/12/2026",
      "accepted": "06/12/2026"
    },
    {
      "id": "DA5",
      "title": "Website trung tâm tích hợp",
      "ordered": "24/11/2026",
      "submitted": "06/12/2026",
      "accepted": "06/12/2026",
      "deadline": "07:00 · 24/12/2026"
    }
  ]
};
