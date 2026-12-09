---
slug: ai-model-breast-cancer-deployment-part3
title: "Xây dựng mô hình AI trong phân loại ung thư vú (Phần 3): từ thí nghiệm đến triển khai với MLflow trên Omicslab"
description: "Triển khai không chỉ là một file mô hình. Bài này mô tả cách chạy thí nghiệm trong Studio, theo dõi run và đăng ký mô hình với MLflow, rồi đưa bộ phân loại cfDNA qua các bước submit, review, release, monitoring và rollback trên Omicslab. MLflow là dịch vụ vòng đời chuyên dụng; Omicslab kiểm soát xác thực, phân quyền, lưu trữ và audit. Chỉ dùng cho nghiên cứu."
series: AI trong phân loại ung thư vú
seriesOrder: 3
authors: [vieomics]
tags: [machine-learning, platform, cancer-genomics, AI, article, custom-solutions]
image: ./imgs/mlflow-deployment-cover.jpg
citations:
  - https://mlflow.org/docs/latest/
  - https://mlflow.org/docs/latest/tracking.html
  - https://mlflow.org/docs/latest/model-registry.html
---

:::info
Một mô hình nằm trong notebook chưa phải là một triển khai. Giữa một mô hình đã huấn luyện và một dịch vụ mà người khác có thể dùng có một khoảng cách: artifact được đánh version, schema đầu vào, kiểm soát truy cập, bước phê duyệt, bản ghi release và một đường rollback.

Bài này mô tả khoảng cách đó trên Omicslab. MLflow là dịch vụ vòng đời chuyên dụng: theo dõi thí nghiệm và quản lý model registry. Omicslab vẫn là lớp định danh và quản trị: xác thực, phân quyền theo workspace, lưu trữ, compute và audit. Bộ phân loại cfDNA ở [Phần 2](/blogs/ai-model-breast-cancer-cfdna-practice-part2) là ví dụ. Triển khai ở đây dành cho nghiên cứu; không phải kiểm định lâm sàng.
:::

## 1. Vì sao triển khai là một bài toán riêng

Một file mô hình không phải là một dịch vụ. Một `model.pkl` hay `model.json` không cho biết mô hình cần những đặc trưng nào, được huấn luyện trên phiên bản dữ liệu nào, ngưỡng nào đã được chọn, hay ai đã phê duyệt. Nó cũng không cho bạn cách thay thế mô hình khi một phiên bản mới tốt hơn — hoặc đưa phiên bản cũ trở lại khi phiên bản mới không tốt.

Khoảng cách từ notebook đến production thường được tạo bởi những thiếu sót nhỏ, ít hào nhoáng:

- môi trường không được pin, nên mô hình không thể dựng lại;
- danh sách đặc trưng nằm ngầm trong notebook, không có trong schema;
- ngưỡng quyết định không được ghi lại, nên độ nhạy báo cáo không thể tái lập;
- phiên bản dữ liệu huấn luyện không rõ;
- không có owner, không có phê duyệt và không có đường rollback.

Trong omics, ràng buộc còn mạnh hơn. Artifact có thể lớn, quyền truy cập dữ liệu nhạy cảm theo vai trò, hiệu ứng lô có thể làm thay đổi phân bố đầu vào, và một mô hình trông ổn định trên cohort case–control có thể không chuyển được sang quần thể sàng lọc. Triển khai phải giữ lại bằng chứng đánh giá, không chỉ giữ trọng số.

MLflow giúp phần vòng đời: thí nghiệm, run, tham số, độ đo, artifact, phiên bản mô hình và alias. Nó không kiểm định lâm sàng, không làm sạch dữ liệu, không thay lớp xác thực của nền tảng và không quyết định mô hình có nên được dùng hay không. Những việc đó vẫn thuộc nền tảng và quản trị.

## 2. Kiến trúc: Omicslab + MLflow

MLflow mô tả ba cách thiết lập tracking: localhost với file cục bộ, localhost với artifact store và metadata store riêng, và remote tracking với tracking server. Omicslab hỗ trợ cả ba. Hai cách đầu phù hợp cho một người dùng trong Studio; cách thứ ba là dịch vụ dùng chung được mô tả ở đây, với gateway của nền tảng phía trước.

![Ba cách thiết lập tracking của MLflow: localhost, localhost với các store riêng, và remote tracking với tracking server](./imgs/mlflow-tracking-setup-overview.png)

*Hình 1 — Ba cách thiết lập tracking của MLflow: (1) localhost với file cục bộ, (2) localhost với artifact store và metadata store riêng, (3) remote tracking với tracking server. Omicslab hỗ trợ cả ba: Studio có thể dùng chế độ localhost mặc định cho một lần chạy nhanh, một workspace có thể gắn các store riêng, và dịch vụ remote tracking của nền tảng cung cấp thiết lập dùng chung có xác thực cho nhóm. Nguồn: MLflow documentation, [Tracking setup overview](https://mlflow.org/docs/latest/tracking.html), Apache 2.0; giữ nguyên.*

| Thành phần | Trách nhiệm |
|---|---|
| Omicslab identity | SSO, MFA, token ngắn hạn, vai trò theo workspace |
| Studio | Viết thí nghiệm, chạy run, mở MLflow UI |
| Platform jobs | Huấn luyện, batch scoring, serving trong container |
| MLflow tracking | Thí nghiệm, run, tham số, độ đo, artifact |
| MLflow registry | Phiên bản mô hình, alias, metadata, trạng thái phê duyệt |
| Object storage | File mô hình, hình, báo cáo đánh giá |
| Platform gateway | Xác thực, phân quyền, rate limit, audit |

MLflow là một dịch vụ chuyên dụng nằm sau gateway của nền tảng. Người dùng không có tài khoản MLflow riêng và không truy cập trực tiếp tracking server. Họ xác thực với Omicslab; nền tảng phát token ngắn hạn; gateway kiểm tra token rồi chuyển request kèm ngữ cảnh workspace và vai trò. MLflow không phải identity provider — Omicslab vẫn là nguồn sự thật.

Cùng mô hình này áp dụng cho triển khai self-hosted: dịch vụ MLflow, metadata store và artifact store chạy trong môi trường của khách hàng, sau cùng lớp xác thực và phân quyền của nền tảng.

## 3. Thí nghiệm trong Studio

Một kỹ sư dữ liệu mở Studio trong workspace, khởi động môi trường và chạy thí nghiệm. Nền tảng inject tracking URI và token có phạm vi, nên người dùng không phải copy credential vào notebook.

Một run ghi lại bốn loại bằng chứng:

- **Tham số:** họ mô hình, ngân sách đặc trưng k, seed, chính sách ngưỡng.
- **Độ đo:** AUC, độ nhạy tại độ đặc hiệu đã chọn, sai số calibration, và khoảng tin cậy qua các lần lặp.
- **Artifact:** mô hình, ma trận nhầm lẫn, đường calibration, danh sách đặc trưng và báo cáo đánh giá.
- **Tag:** phiên bản hoặc hash dữ liệu, commit code, lock môi trường, owner và mục đích sử dụng.

Giao diện so sánh là nơi MLflow phát huy tác dụng. Các run có thể sắp xếp theo AUC, lọc theo họ xét nghiệm hoặc so sánh qua các seed. Parallel coordinates cho thấy rõ sự đánh đổi giữa ngân sách đặc trưng và độ nhạy. Mục tiêu không phải tìm một run tốt nhất duy nhất; mục tiêu là giữ bằng chứng cho việc vì sao một phiên bản được chọn.

Cuối thí nghiệm, một run được đưa lên thành phiên bản mô hình đã đăng ký. Các run còn lại vẫn là lịch sử.

## 4. Model registry

Một registered model là một thực thể có tên, ví dụ `cfdna-bc-classifier`. Mỗi phiên bản là bất biến: version 1, version 2, và tiếp tục. Registry lưu:

- artifact của mô hình và môi trường;
- signature đầu vào/đầu ra;
- phiên bản dữ liệu huấn luyện và commit code;
- độ đo đánh giá và điểm vận hành đã chọn;
- mục đích sử dụng, giới hạn và owner;
- trạng thái phê duyệt.

Alias là con trỏ triển khai: `candidate`, `production`, `archived`. Chúng dễ lý luận hơn stage có thể thay đổi. Release là một lần đổi alias, không phải rebuild. Rollback là đổi alias ngược lại. Artifact cũ vẫn còn, nên rollback không phụ thuộc vào việc huấn luyện lại.

Model signature quan trọng cho triển khai. Nó nói rõ cột đặc trưng nào được mong đợi, kiểu dữ liệu và mô hình trả về gì. Lớp serving có thể từ chối request không khớp schema thay vì âm thầm dự đoán từ sai cột.

## 5. Submit, release, rollback

Một phiên bản mô hình đi qua vòng đời có kiểm soát:

| Bước | Hành động | Ai làm | Bằng chứng |
|---|---|---|---|
| **Submit** | Đăng ký phiên bản, gắn độ đo và artifact, yêu cầu review | Kỹ sư dữ liệu | Run ID, model version, signature, báo cáo đánh giá |
| **Review** | Kiểm tra nguồn gốc dữ liệu, kiểm soát rò rỉ, calibration và giới hạn | Reviewer hoặc model owner | Ghi chú phê duyệt |
| **Release** | Gán alias `production`, triển khai serving hoặc batch job | ML lead hoặc platform admin | Bản ghi release, deployment ID |
| **Monitor** | Theo dõi drift đầu vào, phân bố dự đoán, lỗi và, khi có nhãn, hiệu năng | Model owner | Dashboard monitoring |
| **Rollback** | Đưa alias về phiên bản trước | Kỹ sư on-call hoặc owner | Bản ghi rollback kèm lý do |

Các cổng release nên được nêu rõ. Một mô hình không nên lên `production` chỉ vì AUC cao. Bước review cần kiểm tra:

- thiết kế đánh giá và phiên bản dữ liệu;
- điểm vận hành và calibration;
- kiểm định ngoại vi, nếu tuyên bố yêu cầu;
- mục đích sử dụng và giới hạn;
- phiên bản rollback và kế hoạch monitoring.

Canary hoặc shadow release hữu ích khi mô hình được serving online: chuyển một phần nhỏ traffic, hoặc chạy phiên bản mới ở chế độ shadow, trước khi đổi alias. Với batch scoring, cách tương đương là chạy phiên bản mới trên một cohort đánh giá cố định và so sánh đầu ra trước khi chuyển job production.

## 6. Nền tảng kiểm soát những gì

Nền tảng không chỉ là proxy đứng trước MLflow. Nó sở hữu những kiểm soát làm dịch vụ dùng được trong một tổ chức:

- **Xác thực.** SSO và MFA ở tầng nền tảng; MLflow tin token của nền tảng. Không có kho mật khẩu MLflow riêng.
- **Phân quyền.** Vai trò theo workspace quyết định ai được chạy thí nghiệm, đăng ký mô hình, phê duyệt release hoặc đổi alias production. Viewer đọc được độ đo nhưng không release.
- **Lưu trữ và retention.** Artifact nằm trong object storage của nền tảng; retention và xóa theo chính sách workspace. File mô hình, báo cáo đánh giá và hình được xem là dữ liệu của project.
- **Audit.** Nền tảng ghi ai chạy gì, với phiên bản dữ liệu nào, phiên bản mô hình nào và quyết định release nào. Bản ghi đó là khác biệt giữa một triển khai và một file mô hình không được theo dõi.
- **Cost attribution.** Compute và storage được quy về workspace và run, nên chi phí vận hành của mô hình là nhìn thấy được.
- **Quản trị dữ liệu.** Nền tảng công khai dành cho dữ liệu không phải người, dữ liệu mô phỏng hoặc dữ liệu đã công bố/de-identified hợp pháp. Dữ liệu hệ gen người nhạy cảm thuộc triển khai self-hosted, nơi cùng mô hình MLflow chạy trong môi trường của khách hàng.

## 7. Ví dụ với bộ phân loại cfDNA

Mô hình ở Phần 2 là ví dụ hữu ích vì đánh giá của nó được ghi lại từ đầu đến cuối. Tập đặc trưng được chọn được huấn luyện trong một job trên nền tảng; run ghi lại ngân sách đặc trưng, seed, AUC, độ nhạy tại độ đặc hiệu đã chọn và đường calibration; mô hình được đăng ký thành `cfdna-bc-classifier` version 1.

Bước review không hỏi “AUC có cao không?”. Nó hỏi:

- Cohort nào và định nghĩa nhãn nào?
- Lựa chọn đặc trưng có được fit trong fold huấn luyện không?
- Điểm vận hành là gì, và ổn định đến đâu qua các lần lặp?
- Có cohort ngoại vi không, và cohort đó chứa gì?
- Mục đích sử dụng là gì, và mô hình không tuyên bố điều gì?

Chỉ sau đó phiên bản mới nhận alias `candidate`. Một lần batch scoring trên tập đánh giá cố định kiểm tra rằng mô hình đã đóng gói tái lập được đánh giá. Nếu đúng, phiên bản chuyển sang `production` cho mục đích nghiên cứu. Nếu một phiên bản sau có calibration kém hơn hoặc có cảnh báo drift, alias quay về version 1 và lý do được ghi lại.

Đây là phần quan trọng: triển khai giữ lại bằng chứng. Model card, run, phiên bản dữ liệu và bản ghi release vẫn liên kết với nhau.

## 8. Giới hạn

MLflow là công cụ vòng đời, không phải khung kiểm định. Nó không chứng minh mô hình hữu ích trên lâm sàng và không thay thế một nghiên cứu tiền cứu, hệ thống quản lý chất lượng hay đánh giá pháp lý.

Nó cũng không giải quyết vấn đề dữ liệu. Nếu dữ liệu huấn luyện có nhiễu batch, cách chia tập không hoán đổi được hoặc định nghĩa nhãn không khớp mục đích sử dụng, MLflow sẽ trung thành đánh version một mô hình không nên release. Phần đánh giá ở Phần 1 và Phần 2 vẫn là cổng kiểm soát.

Monitoring là một giới hạn khác. Trong omics, nhãn có thể đến sau nhiều tháng, nên monitoring hiệu năng bị trễ. Drift đầu vào, phân bố dự đoán và kiểm tra chất lượng dữ liệu có thể theo dõi sớm hơn, nhưng chúng là proxy, không phải bằng chứng. Một mô hình ổn định trong registry vẫn có thể sai trong một quần thể mới.

Cuối cùng, triển khai là trách nhiệm chia sẻ. Nền tảng kiểm soát xác thực, lưu trữ và audit; model owner kiểm soát dữ liệu, đánh giá và quyết định release. Không bên nào thay thế được bên kia.

## 9. Checklist

Trước khi một mô hình chuyển sang `production`:

- [ ] Phiên bản dữ liệu huấn luyện và commit code được ghi lại.
- [ ] Môi trường được pin và mô hình có thể dựng lại.
- [ ] Danh sách đặc trưng và input signature được nêu rõ.
- [ ] Đánh giá có điểm vận hành, calibration và khoảng tin cậy.
- [ ] Giới hạn và mục đích sử dụng được ghi lại.
- [ ] Phiên bản rollback và kế hoạch monitoring được xác định.
- [ ] Release được phê duyệt bởi người khác tác giả.
- [ ] Release và rollback được ghi trong audit log của nền tảng.

:::info
**Triển khai mô hình trên Omicslab?** Nền tảng cung cấp môi trường Studio, xác thực, vai trò workspace, lưu trữ và compute; MLflow cung cấp tracking thí nghiệm và model registry. [Liên hệ](/contact) để trao đổi về một triển khai nghiên cứu hoặc một cấu hình self-hosted.
:::

## Tài liệu tham khảo

- MLflow documentation — [mlflow.org/docs/latest](https://mlflow.org/docs/latest/)
- MLflow Tracking — [mlflow.org/docs/latest/tracking.html](https://mlflow.org/docs/latest/tracking.html)
- MLflow Model Registry — [mlflow.org/docs/latest/model-registry.html](https://mlflow.org/docs/latest/model-registry.html)
- MLflow và logo MLflow là thương hiệu của các chủ sở hữu tương ứng; logo được dùng ở đây chỉ để nhận diện.
