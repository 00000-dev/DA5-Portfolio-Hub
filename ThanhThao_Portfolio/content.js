// Chỉnh thông tin cá nhân, nội dung và liên kết trong file này.
window.PORTFOLIO = {
  "profile": {
    "name": "Nguyễn Thị Thanh Thảo",
    "subtitle": "DA5 · Portfolio đồ án học máy",
    "bio": "Sinh viên chuyên ngành Khoa học dữ liệu, hiện đang học tại Trường Đại học Sư phạm – Đại học Đà Nẵng, lớp 24CKDL. Mình quan tâm đến học máy, phân tích dữ liệu và phát triển ứng dụng thực tế. DA5 tổng hợp bốn đồ án học máy mình đã thực hiện trong quá trình học tập.",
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
      "desc": "Triển khai mô hình Support Vector Machine (SVM) để phân loại hoa Iris và vận hành ứng dụng trực tuyến.",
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
      ]
    },
    {
      "id": "DA2",
      "title": "Chẩn đoán ung thư vú bằng SVM",
      "status": "done",
      "desc": "Triển khai mô hình SVM cho bài toán phân loại dữ liệu ung thư vú trên bộ dữ liệu Breast Cancer của scikit-learn, phục vụ học tập và nghiên cứu.",
      "url": "https://breast-cancer-4wp9.onrender.com/",
      "data": "Bộ dữ liệu được yêu cầu: sklearn.datasets.load_breast_cancer. Dữ liệu đặc trưng của mẫu tế bào được dùng cho bài toán phân loại lành tính/ác tính. Quy trình tiền xử lý thực tế cần kiểm tra mã nguồn.",
      "model": "Mô hình Support Vector Machine (SVM), đúng theo hợp đồng đặt hàng DA2. Cách chuẩn hóa, lựa chọn kernel, tham số và chỉ số đánh giá thực tế chưa được cung cấp.",
      "api": "Ứng dụng có URL triển khai; công nghệ, endpoint và cách tích hợp mô hình cần xác nhận từ mã nguồn.",
      "db": "Chưa xác nhận hệ quản trị hoặc mô đun cơ sở dữ liệu thực tế.",
      "deployment": "Render — liên kết ứng dụng do sinh viên cung cấp.",
      "result": "Đồ án học tập trên bộ dữ liệu đã xác định; không phải công cụ chẩn đoán y khoa đã được xác thực.",
      "image": "",
      "ordered": "13/09/2026",
      "submitted": "29/09/2026",
      "accepted": "06/10/2026",
      "deliverables": [
        "Mô hình học máy và ứng dụng trực tuyến",
        "Tài liệu sản phẩm",
        "Báo cáo trình chiếu và demo"
      ],
      "refs": []
    },
    {
      "id": "DA3",
      "title": "Dự báo chất lượng không khí theo thời gian thực",
      "status": "done",
      "desc": "Triển khai Random Forest và Ensemble Learning để dự báo nồng độ PM2.5, tích hợp dịch vụ quan trắc thời gian thực và dashboard trực tuyến.",
      "url": "https://da3-airquality-forecasting.onrender.com/",
      "data": "Beijing Multi-Site Air Quality (UCI). Dữ liệu quan trắc 12 trạm Bắc Kinh gồm chất ô nhiễm và khí tượng; báo cáo DA3 mô tả các đặc trưng trễ và thống kê trượt để dự báo PM2.5.",
      "model": "Random Forest, Extra Trees và Ensemble Learning (theo báo cáo DA3), dự báo trước 1, 6, 12 và 24 giờ; đánh giá bằng MAE, RMSE và R².",
      "api": "Theo báo cáo DA3, FastAPI phục vụ dự báo. Hợp đồng cung cấp dịch vụ mô phỏng quan trắc realtime với endpoint latest và live; chưa xác minh kết nối thực tế của ứng dụng.",
      "db": "PostgreSQL – database data2, schema da3. Schema lưu trữ dữ liệu phục vụ riêng cho dự án dự báo chất lượng không khí; các bảng và quyền truy cập cụ thể cần đối chiếu với hệ thống thực tế.",
      "deployment": "Render — URL ứng dụng chính do sinh viên cung cấp; demo tham khảo và dịch vụ quan trắc realtime được liệt kê bên dưới.",
      "result": "Dự báo PM2.5 đa khoảng thời gian và dashboard. Hai nguồn thông tin là hợp đồng và báo cáo; số đo thực nghiệm chưa được xác minh.",
      "image": "images/air.webp",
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
      "source": "Theo hợp đồng DA3 và báo cáo Random Forest, Extra Trees, Ensemble Learning trong dự báo chất lượng không khí."
    },
    {
      "id": "DA4",
      "title": "Caflix – Hệ thống gợi ý phim",
      "status": "linked",
      "desc": "Ứng dụng học máy tìm kiếm và gợi ý phim dựa trên dữ liệu đánh giá của người dùng. Đồ án đã có link ứng dụng do sinh viên cung cấp.",
      "url": "https://moviematch-da4-iqit.onrender.com/",
      "data": "MovieLens Latest Small (GroupLens): khoảng 100.000 đánh giá, 3.600 thẻ, 9.000 phim và 600 người dùng theo mô tả hợp đồng DA4. Nguồn dữ liệu dùng cho bài toán gợi ý phim.",
      "model": "Mô hình gợi ý phim; hợp đồng không quy định thuật toán cụ thể. Thuật toán thực tế và chỉ số đánh giá cần xác nhận từ mã nguồn.",
      "api": "Ứng dụng Flask theo trao đổi về Caflix; endpoint, xử lý gợi ý và cách đóng gói mô hình cần xác nhận.",
      "db": "PostgreSQL – database data2, schema da4. Schema phân tách dữ liệu của hệ thống gợi ý phim khỏi schema da3. Các bảng và quyền truy cập cụ thể cần đối chiếu với hệ thống thực tế.",
      "deployment": "Render — URL MovieMatch DA4 do sinh viên cung cấp.",
      "result": "Đã có đường dẫn ứng dụng; chưa xác minh đầy đủ các chức năng hoặc kết quả đánh giá mô hình.",
      "image": "images/cinema.webp",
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
      ]
    }
  ]
};
