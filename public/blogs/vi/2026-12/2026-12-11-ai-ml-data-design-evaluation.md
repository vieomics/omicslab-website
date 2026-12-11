---
slug: ai-ml-data-design-evaluation
date: "2026-12-11"
title: "Sai lầm phổ biến trong thiết kế dữ liệu và đánh giá mô hình AI/ML"
description: "Một quy trình đúng bắt đầu từ thu thập và chia dữ liệu. Bài này dùng hai bộ dữ liệu minh họa GSE00001 và GSE00002 để trình bày train/test, validation ngoài, z-score fit trên train, cross-validation/LOOCV, và đánh giá mô hình bằng F1/PR-AUC/CI khi ca bệnh ít."
authors: [vieomics]
tags: [machine-learning, genomics, AI, article, custom-solutions]
image: ./imgs/ai-ml-kfold-cv.png
citations:
  - https://doi.org/10.1136/bmj-2023-078378
  - https://doi.org/10.7326/M18-1376
  - https://doi.org/10.1186/1471-2105-7-91
  - https://doi.org/10.1073/pnas.102102699
  - https://doi.org/10.1145/2382577.2382579
  - https://doi.org/10.1016/j.patter.2023.100804
  - https://doi.org/10.1371/journal.pone.0118432
  - https://doi.org/10.1148/radiology.143.1.7063747
---

:::info
Bài này tổng hợp ba phần của một quy trình AI/ML trên dữ liệu sinh học: thu thập và chia tách dữ liệu, training, và đánh giá mô hình. Trọng tâm là những sai lầm phổ biến và cách kiểm tra để tránh chúng.

Hai bộ dữ liệu minh họa được gọi là **GSE00001** và **GSE00002**. Các ID này chỉ dùng để đặt tên cho ví dụ, không phải accession thật.
:::

## 1. Quá trình thu thập và chia tách dữ liệu

![Thiết kế train/test trong một cohort và validation ở cohort độc lập](./imgs/ai-ml-train-test-external.png)

*Hình 1 — Thiết kế dùng trong bài. GSE00001 được chia 70% train và 30% test; train dùng để fit và chọn, test khóa để đánh giá nội bộ. GSE00002 là cohort độc lập, chỉ dùng để validation ngoài. Không có validation riêng bên trong GSE00001. Sơ đồ do bài viết tạo.*

Trước khi huấn luyện, dữ liệu cần được thu thập, làm sạch và chia thành các tập có vai trò rõ ràng. Ba việc cần làm theo thứ tự:

1. **Chốt cohort và nhãn.** Ghi rõ tiêu chí đưa vào, tiêu chí loại ra, định nghĩa nhãn và thời điểm đo. Nhãn không nên thay đổi sau khi đã chia tập.
2. **Kiểm tra dữ liệu trước khi chia.** Kiểm tra giá trị thiếu, giá trị bất thường, phiên bản dữ liệu, mã mẫu và các trường metadata cần dùng.
3. **Chia tập và ghi lại cách chia.** Lưu seed, tỷ lệ chia và danh sách mẫu trong từng tập để có thể tái lập.

Một thiết kế tối thiểu có hai bộ dữ liệu:

- **GSE00001** là bộ chính. Nó được chia thành train và test. Train dùng để fit mô hình, chọn đặc trưng và tinh chỉnh tham số; test được khóa và chỉ mở một lần ở cuối.
- **GSE00002** là cohort ngoại vi. Nó chỉ dùng để kiểm định cuối cùng, không dùng để chọn mô hình, chọn đặc trưng hay chọn ngưỡng.

Nếu không có GSE00002, test của GSE00001 là mức kiểm định cao nhất, và kết quả nên được gọi là kiểm định nội bộ.

| Tập | Dùng để làm gì | Không được dùng để làm gì |
|---|---|---|
| GSE00001 — train (70%) | Fit tham số, chọn đặc trưng, tinh chỉnh tham số | Báo cáo kết quả cuối |
| GSE00001 — test (30%) | Đánh giá một lần, sau khi mọi lựa chọn đã khóa | Chọn đặc trưng, chọn tham số, chọn ngưỡng |
| GSE00002 — validation ngoài (100%) | Kiểm định độc lập trên cohort mới | Chọn mô hình hoặc chỉnh tham số |

*Bảng 1 — Ba vai trò của dữ liệu. Test của GSE00001 và validation ngoài GSE00002 trả lời hai câu hỏi khác nhau: mô hình có hoạt động trong cohort đã biết, và mô hình có chuyển được sang cohort mới.*

Test chỉ được mở một lần. Nếu test đã được dùng để chọn một đặc trưng, một tham số hoặc một ngưỡng, nó không còn là test độc lập; con số báo cáo trở thành ước lượng lạc quan của quy trình.

## 2. Quá trình training dữ liệu

### Mọi bước học từ dữ liệu phải fit trên train

Đây là lỗi phổ biến nhất khi dùng `StandardScaler`, và cũng dễ minh họa nhất. Ví dụ: hai đặc trưng biểu hiện gen tương đối, BRCA1 và BRCA2, trong GSE00001, với 5 mẫu train và 5 mẫu test.

| Tập | Mẫu | BRCA1 | BRCA2 | Nhãn |
|---|---|---|---|---|
| Train | S-047 | 0,8 | 1,6 | 0 |
| Train | S-013 | 1,0 | 1,8 | 0 |
| Train | S-082 | 1,2 | 2,0 | 1 |
| Train | S-026 | 1,4 | 2,2 | 1 |
| Train | S-091 | 1,6 | 2,4 | 1 |
| Test | S-005 | 0,9 | 1,5 | 0 |
| Test | S-068 | 1,1 | 1,7 | 0 |
| Test | S-034 | 1,3 | 1,9 | 1 |
| Test | S-059 | 1,5 | 2,1 | 1 |
| Test | S-017 | 1,7 | 2,3 | 1 |

*Bảng 2 — Ví dụ minh họa hai đặc trưng biểu hiện gen tương đối, BRCA1 và BRCA2, 5 mẫu train và 5 mẫu test. Giá trị là log2 biểu hiện tương đối giả định; nhãn 1 là ca bệnh, 0 là chứng. Đây là dữ liệu giả định để học cách tính, không phải một nghiên cứu.*

:::info
Năm mẫu mỗi tập không đủ để mô tả phân bố, kiểm định hay kết luận. z-score giả định phân bố đủ ổn định và mean/SD ước lượng từ train; với n = 5, giả định đó không thể kiểm chứng. Ví dụ này đủ để học cách tính, không đủ để nói bất cứ điều gì về sinh học.
:::

**Cách đúng.** Chỉ dùng train để tính trung bình và độ lệch chuẩn cho từng gen. Với BRCA1:

- trung bình train = (0,8 + 1,0 + 1,2 + 1,4 + 1,6) / 5 = 1,2
- phương sai train = ((0,8−1,2)² + (1,0−1,2)² + (1,2−1,2)² + (1,4−1,2)² + (1,6−1,2)²) / 5 = 0,08
- độ lệch chuẩn train = √0,08 ≈ 0,2828
- z-score train: (−1,414; −0,707; 0; 0,707; 1,414)
- z-score test: (0,9−1,2)/0,2828 = −1,061; (1,1−1,2)/0,2828 = −0,354; (1,3−1,2)/0,2828 = 0,354; (1,5−1,2)/0,2828 = 1,061; (1,7−1,2)/0,2828 = 1,768

BRCA2 được chuẩn hóa riêng, cùng quy tắc: trung bình train = 2,0; độ lệch chuẩn train ≈ 0,2828. z-score test của BRCA2 là −1,768; −1,061; −0,354; 0,354; 1,061. `StandardScaler` học mean/SD riêng cho từng cột, không dùng chung một mean/SD cho cả hai gen.

**Cách sai.** Tính trung bình và độ lệch chuẩn trên cả 10 giá trị của BRCA1:

- trung bình toàn bộ = 1,25
- phương sai toàn bộ = 0,0825
- độ lệch chuẩn toàn bộ ≈ 0,2872
- z-score train: (−1,567; −0,870; −0,174; 0,522; 1,219)
- z-score test: (−1,219; −0,522; 0,174; 0,870; 1,567)

Trong cách đúng, test nằm phía trên train với khoảng cách được đo bằng thang của train. Trong cách sai, mean và SD đã “nhìn thấy” test, nên thang đo bị kéo về phía test. Mô hình học trên một thang khác với thang sẽ gặp khi triển khai. GSE00002, nếu có, cũng phải được transform bằng mean/SD của train GSE00001, không được fit lại.

```python
from sklearn.preprocessing import StandardScaler
import numpy as np

# Đúng: học tham số trên train, áp dụng cho test và GSE00002
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)
X_external_s = scaler.transform(X_external)

# Sai: học tham số trên cả train và test
scaler = StandardScaler()
scaler.fit(np.vstack([X_train, X_test]))
X_train_s = scaler.transform(X_train)
X_test_s = scaler.transform(X_test)
```

Quy tắc này áp dụng cho mọi bước học từ dữ liệu:

| Bước | Fit trên | Áp dụng cho |
|---|---|---|
| Chuẩn hóa (`StandardScaler`) | train | train, test, GSE00002 |
| Điền khuyết (`SimpleImputer`) | train | train, test, GSE00002 |
| Chọn đặc trưng (`SelectKBest`) | train, trong từng fold | train, test, GSE00002 |
| Giảm chiều (`PCA`) | train | train, test, GSE00002 |

*Bảng 3 — Bước nào học tham số từ dữ liệu thì phải fit trên train. Test và cohort ngoài chỉ được transform bằng tham số đã học từ train.*

### Cross-validation, LOOCV và mẫu nhỏ

![Sơ đồ kiểm định chéo k-fold](./imgs/ai-ml-kfold-cv.png)

*Hình 2 — Kiểm định chéo k-fold: mỗi fold lần lượt được giữ ra làm validation, phần còn lại dùng để huấn luyện. Trong bài này, fold được giữ ra là validation bên trong cross-validation, tách khỏi test cuối cùng; sơ đồ gốc gọi fold này là “test data”. Nguồn: Wikimedia Commons, [File:K-fold cross validation EN.svg](https://commons.wikimedia.org/wiki/File:K-fold_cross_validation_EN.svg), tác giả Gufosowa, CC BY-SA 4.0; đã đổi sang PNG và thêm nền.*

K-fold chia train thành k phần; mỗi lần, một phần làm validation, phần còn lại làm train. Mọi mẫu được validation đúng một lần. Năm hoặc mười fold là phổ biến. K-fold lặp lại với nhiều cách gán fold giúp báo cáo độ phân tán.

Khi chọn đặc trưng hoặc tinh chỉnh tham số, việc chọn phải nằm trong fold train. Nếu chọn trên toàn bộ train trước khi chia fold, thông tin từ validation đã đi vào quá trình chọn. **Nested CV** giữ việc chọn ở vòng trong và chỉ dùng vòng ngoài để ước lượng.

LOOCV là trường hợp k = n: mỗi lần giữ ra đúng một mẫu. Nó dùng gần như toàn bộ dữ liệu để huấn luyện, nên hấp dẫn khi n rất nhỏ. Nhưng nó có ba giới hạn: n lần fit; n ước lượng tương quan mạnh; và phương sai cao, vì một mẫu khác thường có thể làm thay đổi kết quả. Với n lớn, 5-fold hoặc 10-fold thường thực tế hơn.

Khi dữ liệu quá ít, không có thiết kế nào biến một mẫu nhỏ thành một mẫu lớn. Ba lựa chọn trung thực:

1. **Cross-validation lặp lại** nếu mô hình đủ đơn giản, và báo cáo phân bố qua các fold/seed.
2. **Một lần chia train/test** nếu chỉ có thể làm một lần, và gọi kết quả là ước lượng thăm dò.
3. **Dùng toàn bộ dữ liệu để huấn luyện** và nói rõ rằng không có đánh giá độc lập; khi đó không có cơ sở để tuyên bố mô hình sẽ hoạt động trên bệnh nhân mới.

Sau khi chọn mô hình và tham số trong các fold, mô hình cuối được fit lại trên toàn bộ train. Test không tham gia vào bước này.

## 3. Đánh giá kết quả mô hình

### Accuracy không đủ khi ca bệnh ít

Accuracy dễ đọc và cũng dễ gây hiểu nhầm khi hai lớp không cân bằng. Giả sử một cohort có 100 ca bệnh và 900 ca chứng. Một mô hình đoán “chứng” cho mọi mẫu có accuracy 90%, sensitivity 0%, và F1 0. Con số 90% không sai về mặt số học; nó chỉ không trả lời câu hỏi “mô hình bắt được bao nhiêu ca bệnh”.

Khi ca bệnh ít hơn ca chứng, các độ đo sau hữu ích hơn:

- **Sensitivity (recall).** Tỷ lệ ca bệnh thật được phát hiện. Quan trọng khi bỏ sót là sai số đắt.
- **Specificity.** Tỷ lệ ca không bệnh được loại đúng. Quan trọng khi dương tính giả dẫn đến điều trị không cần thiết.
- **Precision (PPV).** Tỷ lệ ca dương tính thật trong các lần gọi dương. Phụ thuộc vào tỷ lệ hiện mắc.
- **F1.** Trung bình điều hòa của precision và recall. F1 = 2 × (precision × recall) / (precision + recall). F1 không cho biết mô hình sai theo hướng nào.
- **PR-AUC.** Diện tích dưới đường precision–recall, thường phản ánh tốt hơn ROC-AUC khi lớp dương rất ít.
- **Calibration.** Xác suất dự đoán có khớp với tần suất quan sát không.

### Ví dụ: ba tập và kết quả

| Tập | n (ca/chứng) | Accuracy (CI 95%) | F1 (CI 95%) | Sensitivity (CI 95%) | Specificity (CI 95%) |
|---|---:|---:|---:|---:|---:|
| GSE00001 — train (70%) | 210 (63/147) | 0,95 (0,91–0,97) | 0,92 (0,87–0,97) | 0,95 (0,87–0,98) | 0,95 (0,90–0,98) |
| GSE00001 — test (30%) | 90 (27/63) | 0,86 (0,77–0,91) | 0,77 (0,63–0,88) | 0,82 (0,63–0,92) | 0,87 (0,77–0,94) |
| GSE00002 — validation (100%) | 100 (30/70) | 0,82 (0,73–0,88) | 0,73 (0,59–0,84) | 0,80 (0,63–0,90) | 0,83 (0,72–0,90) |

*Bảng 4 — Số liệu minh họa để đọc bảng, không phải kết quả thật của GSE00001/GSE00002. Metric trên train là in-sample, dùng để chẩn đoán fit, không phải bằng chứng tổng quát hóa. CI 95% của accuracy, sensitivity và specificity dùng Wilson; của F1 dùng bootstrap 20.000 lần trên confusion matrix giả định.*

Cách đọc: accuracy 0,86 trên test nghe tốt, nhưng F1 0,77 và sensitivity 0,82 cho thấy vẫn còn khoảng 18% ca bệnh bị bỏ sót. Trên cohort ngoài, accuracy 0,82 và F1 0,73 thấp hơn; mức giảm này thường gặp khi chuyển cohort. Không có ngưỡng F1 “tốt” chung: phải đọc cùng tỷ lệ hiện mắc, CI và chi phí sai số. Trong ví dụ này, 0,77 và 0,73 là mức trung bình–khá, không phải bằng chứng của một xét nghiệm lâm sàng.

Khoảng cách train–test cũng là một tín hiệu. Train có accuracy 0,95 và F1 0,92; test giảm còn 0,86 và 0,77; cohort ngoài còn 0,82 và 0,73. Cách đọc:

- **Train cao, test thấp:** overfitting hoặc lệch phân bố giữa train và test.
- **Train thấp, test thấp:** underfitting; mô hình chưa học được tín hiệu.
- **Train cao, test cao, cohort ngoài thấp:** mô hình hoạt động trong cohort đã biết nhưng chưa chuyển được sang cohort mới.
- **Train thấp, test cao:** nghi ngờ rò rỉ hoặc cách chia tập bất thường; cần kiểm tra lại.

Một con số train cao không phải tin tốt nếu test thấp. Nó chỉ cho biết mô hình đã khớp dữ liệu huấn luyện; câu hỏi vẫn là khoảng cách tới test và cohort ngoài.

| Bối cảnh | Độ đo chính | Báo cáo kèm |
|---|---|---|
| Sàng lọc, ca bệnh ít | Sensitivity tại một specificity cố định | F1, PR-AUC, PPV/NPV ở tỷ lệ hiện mắc, số ca bỏ sót |
| Triage | Sensitivity và specificity | F1, confusion matrix, chi phí sai số |
| Chẩn đoán xác định | Specificity | PPV, tỷ lệ dương tính giả |
| Dự đoán nguy cơ | Calibration | Brier score, decision curve, AUC |

*Bảng 5 — Độ đo đi theo mục đích. Không có độ đo nào tốt nhất cho mọi trường hợp; F1 cao có thể che specificity thấp, và sensitivity cao có thể che PPV thấp.*

### Khoảng tin cậy và nhiều lần chia

Một lần chia cho một con số. Con số đó phụ thuộc vào cách chia, seed và mô hình. Trên cohort vài trăm mẫu, một seed khác có thể làm AUC thay đổi vài điểm.

Có hai cách giảm sự phụ thuộc vào một lần chia:

- **Lặp lại việc chia** với nhiều seed, báo cáo trung bình, độ lệch chuẩn và khoảng 95%.
- **K-fold lặp lại** với các cách gán fold khác nhau, báo cáo phân bố qua các lần lặp.

Không nên chạy nhiều lần chia rồi chọn lần có kết quả tốt nhất. Khi đó, khoảng tin cậy không còn đúng vì con số đã được chọn. Cách đúng là báo cáo toàn bộ phân bố hoặc dùng một giao thức đã khóa trước.

### Baseline

Một mô hình chỉ có giá trị nếu nó vượt baseline. Baseline tối thiểu là đoán lớp đa số; baseline lâm sàng có thể là tuổi, giới tính hoặc một biến đã biết. Nếu mô hình không vượt baseline, độ phức tạp thêm vào khó biện minh.

### Đánh giá trên test và cohort ngoài

Test của GSE00001 được đánh giá một lần, sau khi mọi lựa chọn đã khóa. GSE00002, nếu có, được đánh giá sau đó, với cùng đặc trưng, cùng hướng allele và cùng định nghĩa nhãn. Kết quả trên GSE00002 là bằng chứng chuyển giao; kết quả trên test GSE00001 là bằng chứng nội bộ.

Ba nguyên tắc tóm tắt bài này:

1. **Test là tài sản một lần.** Nếu nó được dùng để chọn, nó không còn là test.
2. **Độ đo phải khớp mục đích.** Accuracy không đủ khi ca bệnh ít; F1, PR-AUC, sensitivity, specificity và calibration trả lời các câu hỏi khác nhau.
3. **Một con số không đủ.** Khoảng tin cậy, nhiều lần chia và baseline cho biết con số ổn định đến đâu.

Một quy trình tốt không đảm bảo một kết quả tốt, nhưng nó làm cho kết quả có thể đọc được.

## Tài liệu tham khảo

- Collins GS, Moons KGM, Dhiman P, et al. TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ* 385, 2024, e078378. [doi:10.1136/bmj-2023-078378](https://doi.org/10.1136/bmj-2023-078378)
- Wolff RF, Moons KGM, Riley RD, et al. PROBAST: a tool to assess the risk of bias and applicability of prediction model studies. *Annals of Internal Medicine* 170(1), 2019, 51–58. [doi:10.7326/M18-1376](https://doi.org/10.7326/M18-1376)
- Varma S, Simon R. Bias in error estimation when using cross-validation for model selection. *BMC Bioinformatics* 7, 2006, 91. [doi:10.1186/1471-2105-7-91](https://doi.org/10.1186/1471-2105-7-91)
- Ambroise C, McLachlan GJ. Selection bias in gene extraction on the basis of microarray gene-expression data. *PNAS* 99(10), 2002, 6562–6566. [doi:10.1073/pnas.102102699](https://doi.org/10.1073/pnas.102102699)
- Kaufman S, Rosset S, Perlich C, Stitelman O. Leakage in data mining: formulation, detection, and avoidance. *ACM Transactions on Knowledge Discovery from Data* 6(4), 2012, 1–21. [doi:10.1145/2382577.2382579](https://doi.org/10.1145/2382577.2382579)
- Kapoor S, Narayanan A. Leakage and the reproducibility crisis in machine-learning-based science. *Patterns* 4(9), 2023, 100804. [doi:10.1016/j.patter.2023.100804](https://doi.org/10.1016/j.patter.2023.100804)
- Saito T, Rehmsmeier M. The precision-recall plot is more informative than the ROC plot when evaluating binary classifiers on imbalanced datasets. *PLOS ONE* 10(3), 2015, e0118432. [doi:10.1371/journal.pone.0118432](https://doi.org/10.1371/journal.pone.0118432)
- Hanley JA, McNeil BJ. The meaning and use of the area under a receiver operating characteristic (ROC) curve. *Radiology* 143(1), 1982, 29–36. [doi:10.1148/radiology.143.1.7063747](https://doi.org/10.1148/radiology.143.1.7063747)
