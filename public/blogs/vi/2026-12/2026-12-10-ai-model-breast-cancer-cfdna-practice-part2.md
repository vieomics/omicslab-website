---
slug: ai-model-breast-cancer-cfdna-practice-part2
title: "Xây dựng mô hình AI trong phân loại ung thư vú (Phần 2): thực hành trên dữ liệu cfDNA đa phương thức"
description: "Quy trình ở Phần 1 được áp dụng trên một bộ dữ liệu cfDNA đa phương thức công khai: 515 mẫu discovery, 3.927 đặc trưng thuộc năm họ xét nghiệm, kiểm định chéo lặp lại có phân tầng với lựa chọn đặc trưng trong từng fold, và so sánh mô hình theo cặp. Ở toàn bộ đặc trưng, panel đầy đủ đạt 0,952 và tốt hơn ME21 (0,910) có ý nghĩa, còn tổ hợp không-CNA tương đương ME21 về AUC nhưng có điểm vận hành tốt hơn. Bài cũng bàn về đánh đổi hiệu năng–chi phí–số đặc trưng: bỏ cột không làm giảm chi phí xét nghiệm cfDNA, nên đòn bẩy chi phí là thiết kế xét nghiệm. XGBoost, LightGBM và HistGradientBoosting không khác biệt trong sai số. Đây là mốc cơ sở nghiên cứu, không phải kiểm định lâm sàng."
series: AI trong phân loại ung thư vú
seriesOrder: 2
authors: [vieomics]
tags: [cancer-genomics, machine-learning, AI, article, custom-solutions]
image: ./imgs/cfdna-liquid-biopsy-cover.jpg
citations:
  - https://doi.org/10.1186/s12915-025-02371-z
  - https://doi.org/10.1145/2939672.2939785
  - https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree
  - https://jmlr.org/papers/v12/pedregosa11a.html
---

:::info
[Phần 1](/blogs/ai-model-breast-cancer-workflow-part1) đã trình bày quy trình đánh giá gồm: định nghĩa nhãn, kiểm tra dữ liệu và nhiễu kỹ thuật, thiết kế kiểm định, fit baseline với chọn đặc trưng trong fold, chọn chỉ số phù hợp bối cảnh sử dụng và tái lập kết quả.
:::

Trong Phần 2 này, chúng tôi làm việc với một bộ dữ liệu thực tế. Dữ liệu thô đã được nhóm tác giả xử lý qua các pipeline tin sinh để tạo ra các đặc trưng mà kỹ sư AI/ML có thể dùng để xây dựng mô hình. Bộ dữ liệu cfDNA được sử dụng ở đây đến từ Van et al. (2025), công bố trên *BMC Biology*. Chúng tôi không tạo ra dữ liệu giải trình tự; đóng góp ở đây là xây dựng mô hình theo quy trình chuẩn ở Phần 1, đối chiếu kết quả ở mức họ xét nghiệm và hành vi mô hình với panel 439 đặc trưng đã công bố, và rút ra nhận xét cho việc áp dụng thực tế như một mốc cơ sở.

![Minh họa ctDNA được giải phóng vào tuần hoàn](./imgs/cfdna-liquid-biopsy-cover.jpg)

*Hình 1 — cfDNA trong huyết tương đến từ nhiều nguồn, trong đó tế bào khối u giải phóng ctDNA. Tỷ lệ ctDNA biến thiên theo giai đoạn bệnh và cơ chế giải phóng, khiến tín hiệu trong một mẫu máu mang tính hỗn hợp. Nguồn: Wikimedia Commons, [File:CtDNA in circulation.png](https://commons.wikimedia.org/wiki/File:CtDNA_in_circulation.png), tác giả Racheljunewong, CC BY-SA 4.0; ảnh đã cắt cho phần bìa.*

## 1. Dữ liệu và bài toán

Cohort discovery công bố gồm **515 mẫu**: 273 ung thư vú (BC), 108 lành tính và 134 khỏe mạnh. Cohort ngoại vi riêng gồm **119 bệnh nhân** có triệu chứng với tổn thương BI-RADS 3–5 (43 BC và 76 lành tính trong bảng công bố).

### Hai bộ dữ liệu, hai vai trò

Cần phân biệt hai bộ dữ liệu độc lập:

| Bộ dữ liệu | n | Thành phần | Vai trò trong bài này |
|---|---:|---|---|
| Discovery (train + test) | 515 (260 train + 255 test) | 273 BC, 108 lành tính, 134 khỏe mạnh | Phát triển mô hình và kiểm định nội bộ bằng CV lặp lại |
| Ngoại vi (độc lập) | 119 | 43 BC, 76 lành tính | Kiểm định độc lập; không dùng để chọn mô hình |

*Cohort discovery là một bộ dữ liệu: 260 mẫu train và 255 mẫu test là hai phần của cùng một cohort, không phải hai bộ dữ liệu độc lập. Cohort ngoại vi mới là bộ kiểm định độc lập.*

Trong bảng discovery đã công bố, 260 mẫu được đánh dấu là train và 255 là test. Trong bài này, chúng tôi không dùng một lần chia train/test cố định làm đánh giá chính; thay vào đó, chúng tôi dùng kiểm định chéo lặp lại trên toàn bộ 515 mẫu để so sánh các tập đặc trưng và mô hình. Vì vậy, “train/test” trong bảng công bố là một phép chia bên trong cohort discovery, không phải một bộ dữ liệu thứ ba.

Cohort ngoại vi 119 mẫu là một bộ dữ liệu hoàn toàn độc lập, không nằm trong 515 mẫu discovery. Nó không được dùng để chọn mô hình. Tuy nhiên, cohort này chỉ có BC và lành tính, không có nhóm khỏe mạnh, nên nó có thể kiểm định quyết định BC so với lành tính, nhưng không kiểm định trực tiếp nhãn BC so với không ung thư (gồm cả khỏe mạnh).

Bài toán đặt ra là **BC so với không ung thư** (lành tính + khỏe mạnh). Đây là thiết kế case–control, không phải sàng lọc cộng đồng: quần thể sàng lọc có tỷ lệ hiện mắc thấp hơn và phổ bệnh khác, nên độ nhạy và độ đặc hiệu dưới đây không thể đọc trực tiếp như hiệu năng sàng lọc.

Bảng discovery đã công bố có **3.927 đặc trưng** chia thành 5 họ:

| Họ | Số cột | Nội dung đo lường |
| --- | --- | --- |
| **CNA** | 2.691 | Bin copy-number 1-Mb toàn hệ gen |
| **T_CNA** | 450 | Vùng copy-number đích |
| **TMD** | 446 | Mật độ methylation đích |
| **ME21** | 84 | PWM vị trí cắt 21 vị trí (4 × 21) |
| **EM** | 256 | Motif đầu mút 4-mer |

Các đặc trưng đã được tác giả gốc xử lý và chuẩn hóa sẵn; bài này không dựng lại từ raw reads hay chạy lại xét nghiệm. Điều này giới hạn kết luận ở tầng tiền xử lý/giải trình tự, nhưng không cản trở việc so sánh các tập đặc trưng và mô hình.

### Dữ liệu trông như thế nào

Mỗi hàng là một mẫu; mỗi cột đặc trưng là một giá trị số; `Label` là nhãn. Bảng train, test và validation có cùng cấu trúc. Mỗi bảng hiển thị một hàng cho mỗi lớp, cộng một hàng `...` ở cuối để cho biết bảng còn tiếp. Bảng train và test có ba lớp; bảng ngoại vi có hai lớp vì không có nhóm khỏe mạnh.

**Hàng train (discovery, 260 mẫu)**

| Patient ID | Cohort | Class | Label | CNA_1:100000001-101000000 | T_CNA_10:91633125-91633224 | TMD_1 | ME_A1 | MOTIF_END_AAAA |
|---|---|---|---:|---:|---:|---:|---:|---:|
| Pt. 1 | train | BC | 1 | 0.656 | 0.487 | 0.961 | 0.291 | 0.012 |
| Pt. 144 | train | Benign | 0 | 0.883 | 0.529 | 0.976 | 0.298 | 0.013 |
| Pt. 196 | train | Healthy | 0 | 0.796 | 0.427 | 0.985 | 0.288 | 0.012 |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

*Ba hàng train, mỗi lớp một hàng: BC (Label = 1), lành tính (Label = 0) và khỏe mạnh (Label = 0). Hàng `...` nghĩa là bảng còn tiếp.*

**Hàng test (discovery, 255 mẫu)**

| Patient ID | Cohort | Class | Label | CNA_1:100000001-101000000 | T_CNA_10:91633125-91633224 | TMD_1 | ME_A1 | MOTIF_END_AAAA |
|---|---|---|---:|---:|---:|---:|---:|---:|
| Pt. 264 | test | BC | 1 | 0.772 | 0.452 | 0.965 | 0.295 | 0.013 |
| Pt. 394 | test | Benign | 0 | 0.788 | 0.542 | 0.948 | 0.297 | 0.012 |
| Pt. 449 | test | Healthy | 0 | 0.760 | 0.590 | 0.960 | 0.288 | 0.012 |
| ... | ... | ... | ... | ... | ... | ... | ... | ... |

*Ba hàng test, mỗi lớp một hàng: BC, lành tính và khỏe mạnh. Hàng test không được dùng để chọn mô hình.*

**Hàng validation (ngoại vi, 119 mẫu)**

| Patient | Class | Label | CNA_1:100000001-101000000 | T_CNA_10:91633125-91633224 | TMD_1 | ME_A1 | MOTIF_END_AAAA |
|---|---|---:|---:|---:|---:|---:|---:|
| Pt. 01 | BC | 1 | 0.873 | 0.471 | 0.963 | 0.283 | 0.011 |
| Pt. 44 | Benign | 0 | 0.810 | 0.575 | 0.966 | 0.287 | 0.012 |
| ... | ... | ... | ... | ... | ... | ... | ... |

*Hai hàng validation ngoại vi: BC và lành tính. Cohort này không có nhóm khỏe mạnh, nên không kiểm định trực tiếp nhãn BC so với không ung thư.*

Ba bảng có cùng cấu trúc: mỗi hàng là một mẫu, một ma trận đặc trưng dạng số và một nhãn nhị phân. Đó đã là dạng một bộ phân loại cần; phần còn lại là thiết kế đánh giá, không phải định dạng lại dữ liệu.

## 2. Áp dụng quy trình

Đánh giá tuân theo các bước ở Phần 1:

| Quyết định | Cách thực hiện |
| --- | --- |
| Lấy mẫu lại | Kiểm định chéo 5-fold phân tầng, lặp lại 2 lần |
| Chọn đặc trưng | `SelectKBest(f_classif)`, khớp lại trong từng fold huấn luyện |
| Ngân sách đặc trưng (k) | 10, 25, 50, 100, 200, 500 và toàn bộ họ |
| Ngưỡng quyết định | Chọn từ dự đoán ngoài fold tại độ đặc hiệu 95% |
| So sánh mô hình | Cùng fold, cùng ngân sách; bootstrap theo cặp 2.000 lần |
| Độ bất định | SD giữa các lần lặp (AUC); KTC 95% cho hiệu số AUC theo cặp |
| Diễn giải | Gain của XGBoost, tổng hợp theo họ xét nghiệm |

**AUC** là độ đo chính (đánh giá khả năng xếp hạng); **độ nhạy tại độ đặc hiệu 95%** (với ngưỡng chọn từ dự đoán ngoài fold) là độ đo phụ (đánh giá điểm vận hành). Hai chỉ số này không luôn xếp hạng các tập đặc trưng giống nhau.

Mọi kết quả dưới đây là ước lượng kiểm định chéo lặp lại trên cohort discovery để so sánh tương đối, không thay thế cho tập holdout hoặc kiểm định tiền cứu. Cohort ngoại vi không dùng để chọn mô hình trong phân tích này.

## 3. Số lượng đặc trưng và họ xét nghiệm

![AUC theo số lượng đặc trưng chọn lọc, cho từng họ xét nghiệm và các tổ hợp](./imgs/multimodal-cfdna-feature-budget.png)

*Hình 2 — AUC theo số lượng đặc trưng chọn lọc (CV 5-fold phân tầng, lặp 2 lần). Trái là từng họ riêng lẻ; phải là các tổ hợp và panel đầy đủ. `SelectKBest` được khớp lại trong từng fold; thanh sai số biểu diễn SD giữa các lần lặp. Panel đầy đủ tăng theo số đặc trưng, nhưng phần lớn mức tăng AUC đã đạt được quanh mốc 200 đặc trưng.*

Đường cong ngân sách đặc trưng cho thấy AUC và độ nhạy thay đổi thế nào theo số đặc trưng được chọn. AUC tăng từ 0,912 ở 100 đặc trưng từ tất cả các họ lên 0,926 ở 200, 0,933 ở 500 và 0,948 khi dùng toàn bộ 3.927 đặc trưng. Phần lớn mức tăng xếp hạng đã có mặt ở 200 đặc trưng, trong khi độ nhạy ở độ đặc hiệu 95% vẫn tăng: 0,626 ở 200, 0,661 ở 500 và 0,755 khi dùng toàn bộ. Đường cong dùng bộ chọn đơn biến trong từng fold; nó hữu ích để thấy hình dạng đánh đổi, nhưng vẫn buộc phải chọn một ngân sách đặc trưng.

### So sánh công bằng: toàn bộ đặc trưng của mỗi họ

Một so sánh sạch hơn cho mỗi họ hoặc tổ hợp dùng toàn bộ đặc trưng của nó. Nó trả lời một câu hỏi khác với đường cong ngân sách: trần hiệu năng của từng họ là bao nhiêu, và panel đầy đủ thêm được gì?

| Nhóm | Số đặc trưng | AUC (KTC 95%) | Độ nhạy ở độ đặc hiệu 95% |
|---|---:|---|---:|
| ALL | 3.927 | 0,952 (0,933–0,969) | 0,755 |
| **ME21** | **84** | **0,910 (0,884–0,934)** | **0,546** |
| TMD+ME21+EM | 786 | 0,909 (0,882–0,933) | 0,685 |
| CNA+T_CNA | 3.141 | 0,880 (0,850–0,911) | 0,399 |
| T_CNA | 450 | 0,877 (0,843–0,905) | 0,304 |
| EM | 256 | 0,858 (0,825–0,886) | 0,516 |
| TMD | 446 | 0,750 (0,709–0,791) | 0,267 |
| CNA | 2.691 | 0,742 (0,699–0,783) | 0,234 |

*Toàn bộ đặc trưng của mỗi họ/tổ hợp, kiểm định chéo 5-fold phân tầng lặp 2 lần. Mỗi nhóm dùng tất cả đặc trưng của mình.*

![AUC và độ nhạy tại độ đặc hiệu 95% cho từng họ/tổ hợp ở toàn bộ đặc trưng](./imgs/multimodal-cfdna-fair-comparison.png)

*Hình 3 — Toàn bộ đặc trưng của mỗi họ/tổ hợp. Đường đứt nét đánh dấu ME21. Ở kích thước đầy đủ, ME21 tương đương TMD+ME21+EM về AUC, nhưng tổ hợp có độ nhạy cao hơn tại độ đặc hiệu 95%. Panel đầy đủ cao hơn ở cả hai độ đo.*

Ở kích thước đầy đủ, ME21 gần như tương đương TMD+ME21+EM về AUC: 0,910 so với 0,909. ME21 tốt hơn CNA+T_CNA (0,880) và các họ copy-number đơn lẻ. Panel đa phương thức đầy đủ, ALL, cao hơn có ý nghĩa ở 0,952. Ở độ đặc hiệu 95%, tổ hợp cũng có điểm vận hành tốt hơn: ALL 0,755 và TMD+ME21+EM 0,685 so với ME21 0,546.

| So sánh | Số đặc trưng | ΔAUC | KTC 95% | p |
|---|---:|---:|---|---:|
| ALL vs ME21 | 3.927 | +0,042 | +0,017 đến +0,069 | <0,001 |
| TMD+ME21+EM vs ME21 | 786 | −0,001 | −0,027 đến +0,023 | 0,90 |
| CNA+T_CNA vs ME21 | 3.141 | −0,030 | −0,067 đến +0,007 | 0,116 |
| T_CNA vs ME21 | 450 | −0,034 | −0,070 đến +0,007 | 0,103 |
| EM vs ME21 | 256 | −0,053 | −0,087 đến −0,018 | 0,001 |

*Hiệu số AUC theo cặp so với ME21 ở toàn bộ đặc trưng, bootstrap KTC 95%. Cột số đặc trưng là số đặc trưng của nhóm so sánh; ME21 tham chiếu dùng toàn bộ đặc trưng của nó.*

So sánh toàn bộ đặc trưng cũng chính là so sánh ngân sách tối ưu trong thực tế. Đường cong theo họ cho thấy k tốt nhất nằm tại hoặc gần toàn bộ đặc trưng cho mọi nhóm: CNA 2.691/2.691; T_CNA 450/450; TMD 446/446; ME21 ở toàn bộ đặc trưng; CNA+T_CNA 3.141/3.141; ALL 3.927/3.927. Các trường hợp gần hòa chỉ là EM (200 so với 256, ΔAUC 0,002) và TMD+ME21+EM (500 so với 786, ΔAUC 0,001). Một vòng tìm kiếm ngân sách lồng nhau sẽ tốn nhiều compute cho mức thay đổi không đáng kể.

### Hiệu năng, chi phí và số đặc trưng

So sánh toàn bộ đặc trưng cho thấy rõ mặt hiệu năng: ALL có AUC tốt nhất (0,952) và độ nhạy tốt nhất tại độ đặc hiệu 95% (0,755). ME21 cạnh tranh về AUC (0,910) nhưng thấp hơn ở điểm vận hành (0,546); TMD+ME21+EM tương đương ME21 về AUC (0,909) với điểm vận hành tốt hơn (0,685).

Mặt chi phí thì khác. Trong cohort này, các đặc trưng được tính từ cùng dữ liệu giải trình tự cfDNA. Bỏ bớt cột khỏi phân tích không làm giảm chi phí xét nghiệm, chuẩn bị thư viện hay chạy giải trình tự. Đòn bẩy chi phí là thiết kế xét nghiệm, không phải số cột trong bảng đặc trưng. Điều đó thay đổi quyết định:

| Bối cảnh | Lựa chọn thực dụng | Lý do |
|---|---|---|
| Panel đầy đủ đã được chạy | Giữ toàn bộ đặc trưng (hoặc một tập ổn định) | Chọn đặc trưng không giảm chi phí xét nghiệm; panel đầy đủ có AUC và điểm vận hành tốt nhất |
| Thiết kế xét nghiệm mới, bị ràng buộc chi phí | Dùng xét nghiệm nhỏ nhất đáp ứng điểm vận hành (ví dụ ME21) | Xét nghiệm, không phải bộ chọn, là yếu tố quyết định chi phí |
| Cần độ nhạy cao tại độ đặc hiệu 95% | Panel đầy đủ, hoặc TMD+ME21+EM | ME21 đơn lẻ thấp hơn ở điểm vận hành độ đặc hiệu cao |
| Một xét nghiệm gọn là đủ | ME21 (toàn bộ đặc trưng) | AUC 0,910 ở kích thước đầy đủ; độ nhạy 0,546 tại 95% |
| Muốn tổ hợp không-CNA có điểm vận hành tốt hơn | TMD+ME21+EM (786 đặc trưng) | AUC 0,909; độ nhạy 0,685 tại 95% |

*Hiệu năng, chi phí và số đặc trưng — bảng quyết định cấu trúc, không phải so sánh có định giá.*

Ở đây không có dữ liệu chi phí theo từng xét nghiệm, nên đây là lập luận cấu trúc, không phải so sánh có định giá. Quy tắc thực dụng rất đơn giản: nếu panel đầy đủ đã được chạy, giữ những đặc trưng có ích; nếu có thể thiết kế lại xét nghiệm, chọn xét nghiệm nhỏ nhất đáp ứng điểm vận hành.

## 4. Thư viện mô hình có tạo khác biệt?

![So sánh mô hình ở 200 đặc trưng được chọn từ tất cả các họ](./imgs/multimodal-cfdna-model-comparison.png)

*Hình 4 — So sánh mô hình ở k = 200 (chọn từ mọi họ). XGBoost, HistGradientBoosting và LightGBM nằm trong vùng nhiễu của nhau; ExtraTrees, RandomForest và LogisticRegression thấp hơn. Độ nhạy tại độ đặc hiệu 95% biến thiên mạnh hơn AUC, đặc biệt ở HistGradientBoosting.*

| Mô hình | AUC | Độ nhạy (@95% đặc hiệu) | ΔAUC theo cặp vs. XGBoost |
| --- | --- | --- | --- |
| **XGBoost** | 0,926 ± 0,001 | 0,626 | — |
| **HistGradientBoosting** | 0,924 ± 0,006 | 0,641 | −0,007 (p = 0,12) |
| **LightGBM** | 0,923 ± 0,003 | 0,599 | −0,007 (p = 0,18) |
| **ExtraTrees** | 0,901 ± 0,004 | 0,500 | −0,024 (p = 0,003) |
| **RandomForest** | 0,894 ± 0,007 | 0,491 | −0,029 (p < 0,001) |
| **LogisticRegression** | 0,889 ± 0,010 | 0,394 | −0,031 (p = 0,003) |

Ba mô hình gradient boosting cho hiệu năng xếp hạng tương đương trong cấu hình thử nghiệm (chênh lệch so với XGBoost là −0,007 AUC với p = 0,12 và p = 0,18). Các mô hình đơn giản hơn thấp hơn khoảng **0,024–0,031 AUC**, mức giảm vừa phải nhưng ổn định hơn qua các lần lặp.

Cần lưu ý hai điểm: (1) các mô hình dùng cấu hình mặc định hợp lý chứ chưa dò siêu tham số toàn diện, nên kết quả phản ánh độ nhạy theo thư viện ở cấu hình chuẩn hơn là giới hạn tối ưu của từng thư viện; (2) độ nhạy tại độ đặc hiệu 95% có phương sai lớn (như 0,641 ở HistGradientBoosting với khoảng tin cậy rộng), chưa đủ ổn định để chọn mô hình. Nhìn chung, **cách biểu diễn và ngân sách đặc trưng** tạo tác động lớn hơn việc đổi thư viện mô hình trên cohort này.

## 5. Mô hình sử dụng đặc trưng nào?

![Tỷ trọng đặc trưng theo họ xét nghiệm cho panel công bố và top 20, 50, 100 của XGBoost](./imgs/multimodal-cfdna-importance-family.png)

*Hình 5 — Tỷ trọng đặc trưng theo họ. Panel 439 đặc trưng công bố nghiêng mạnh về CNA; top 20 theo gain của XGBoost tập trung nhiều hơn vào T_CNA, ME21 và EM, rồi tỷ trọng CNA tăng dần khi mở rộng lên top 50 và top 100.*

| Nguồn | CNA | T_CNA | TMD | ME21 | EM |
| --- | --- | --- | --- | --- | --- |
| **Published 439** | 68% | 15% | 2% | 2% | 13% |
| **XGB top 20** | 25% | 55% | 0% | 10% | 10% |
| **XGB top 50** | 38% | 40% | 2% | 10% | 10% |
| **XGB top 100** | 45% | 37% | 5% | 7% | 6% |

*(Các hàng XGB tính theo gain của mô hình khớp trên toàn bộ cohort discovery sau bước chọn đặc trưng đơn biến.)*

Chọn lọc đơn biến và gain đa biến trả lời hai câu hỏi khác nhau, nên trọng tâm phân bổ giữa panel công bố và xếp hạng gain cũng khác nhau: top 20 theo gain ưu tiên T_CNA, ME21 và EM, còn khi mở rộng lên top 50–100 thì CNA tăng lên do các đặc trưng tương quan cùng chia sẻ tín hiệu.

Đây là phân tích **mô tả**, không phải quan hệ nhân quả: gain tính trên toàn bộ cohort discovery sau chọn lọc nên có thể lạc quan hơn so với holdout, các đặc trưng tương quan chia sẻ mức đóng góp, và đổi mô hình hoặc bộ lọc có thể làm thay đổi thứ tự. Xếp hạng này phù hợp để hình thành giả thuyết thiết kế panel, chưa phải bằng chứng xác nhận biomarker; để đào sâu hơn có thể dùng SHAP hoặc stability selection.

## 6. Giới hạn và phạm vi

- **Cỡ mẫu:** Discovery 515 mẫu, ngoại vi chỉ có 43 ca ung thư; không nên diễn giải quá mức chênh lệch nhỏ cỡ 0,005–0,01 AUC.
- **Kiểm định nội bộ:** CV lặp lại trên cohort case–control không tương đương kiểm định lâm sàng trên quần thể sàng lọc.
- **Đặc trưng đã xử lý:** Dữ liệu đầu vào là bảng chuẩn hóa công bố sẵn, không kiểm tra pipeline giải trình tự hay trích xuất đặc trưng từ raw reads.
- **Bộ lọc đơn biến:** Bộ chọn đa biến hoặc stability selection có thể thay đổi thứ hạng chi tiết của các họ.
- **Siêu tham số cố định:** So sánh giữa các thư viện ở cấu hình hợp lý, chưa tối ưu siêu tham số đầy đủ.
- **Thiếu calibration và decision-curve:** Ngưỡng độ đặc hiệu 95% chỉ phục vụ đánh giá; triển khai thực tế cần hiệu chỉnh xác suất (calibration) và đánh giá lợi ích ròng.
- **Phạm vi nghiên cứu:** Nội dung không phải tuyên bố chẩn đoán hay khuyến nghị lâm sàng.

## 7. Tái lập kết quả

Benchmark được đóng gói gọn trong một [repository độc lập](https://github.com/vieomics/solutions/tree/main/cfdna-breast-cancer-multimodal) kèm bảng đặc trưng đã công bố, mã chạy và script vẽ hình:

```bash
pixi install
pixi run blog               # khảo sát họ xét nghiệm/top-k và so sánh mô hình
pixi run blog-fair          # so sánh với toàn bộ đặc trưng của mỗi họ
pixi run blog-model-paired  # so sánh mô hình theo cặp
pixi run blog-figures       # tạo hình
```

Toàn bộ quá trình chạy mất khoảng **30 phút** trên một máy laptop; riêng benchmark gốc khoảng 15 phút, xuất kết quả ra `results/` và `docs/figures/`. Repository cũng có nhánh tái lập mô hình gốc của tác giả, tách biệt với nhánh benchmark báo cáo ở đây. Nguồn dữ liệu và thiết kế nghiên cứu gốc tham chiếu Van et al. (2025) cùng các trích dẫn bảng công bố trong `data/README.md`.

## 8. Ý nghĩa thực tiễn của ví dụ

Đây là một **baseline phương pháp**, không phải một xét nghiệm hoàn chỉnh. Giá trị chuyển giao sang bộ dữ liệu mới nằm ở quy trình:

- Lấy mẫu lại có khớp lại bước chọn đặc trưng trong từng fold để tránh rò rỉ thông tin;
- Đường cong ngân sách đặc trưng tách bạch hiệu năng xếp hạng và điểm vận hành;
- So sánh họ xét nghiệm ở toàn bộ đặc trưng của mỗi họ;
- Bảng quyết định hiệu năng–chi phí–số đặc trưng thay vì một panel “tốt nhất” duy nhất;
- So sánh mô hình bằng kiểm định theo cặp thay vì chỉ nhìn điểm trung bình;
- Diễn giải mức độ đóng góp một cách thận trọng, mang tính mô tả thay vì gán quan hệ nhân quả;
- Quy trình tái lập khép kín từ bảng dữ liệu đến biểu đồ.

Các giá trị AUC cụ thể không chuyển giao trực tiếp sang cohort khác, nhưng khung đánh giá này thì có.

:::info
Nếu bạn có dữ liệu cfDNA hoặc multi-omics và muốn chạy quy trình tương tự — kiểm tra dữ liệu, đánh giá kiểm soát rò rỉ, khảo sát số đặc trưng và họ xét nghiệm, so sánh mô hình kèm báo cáo tái lập — **Omicslab** có thể hỗ trợ triển khai; hãy [liên hệ](/contact) để trao đổi thêm về phạm vi.
:::

## Tài liệu tham khảo

- Van TTV, Tran TH, Nguyen THH, et al. Multimodal analysis of cell-free DNA enhances differentiation of early-stage breast cancer from benign lesions and healthy individuals. *BMC Biology* 23, 259 (2025). [doi:10.1186/s12915-025-02371-z](https://doi.org/10.1186/s12915-025-02371-z)
- Chen T, Guestrin C. XGBoost: a scalable tree boosting system. *KDD* 2016. [doi:10.1145/2939672.2939785](https://doi.org/10.1145/2939672.2939785)
- Ke G, Meng Q, Finley T, et al. LightGBM: a highly efficient gradient boosting decision tree. *NeurIPS* 2017. [papers.nips.cc/paper/6907](https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree)
- Pedregosa F, Varoquaux G, Gramfort A, et al. Scikit-learn: machine learning in Python. *JMLR* 12, 2825–2830 (2011). [jmlr.org/papers/v12/pedregosa11a.html](https://jmlr.org/papers/v12/pedregosa11a.html)
- Lundberg SM, Lee SI. A unified approach to interpreting model predictions. *NeurIPS* 2017. [arxiv.org/abs/1705.07874](https://arxiv.org/abs/1705.07874)
