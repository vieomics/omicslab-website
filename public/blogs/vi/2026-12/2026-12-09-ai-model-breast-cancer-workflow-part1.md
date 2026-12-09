---
slug: ai-model-breast-cancer-workflow-part1
title: "Xây dựng mô hình AI trong phân loại ung thư vú (Phần 1): nền tảng và quy trình từ câu hỏi đến tái lập"
description: "Sáu quyết định cốt lõi trước khi tin tưởng một mô hình học máy trên dữ liệu NGS: chốt bài toán lâm sàng, rà soát nhiễu dữ liệu, thiết kế kiểm định cho cỡ mẫu nhỏ, fit baseline với chọn đặc trưng trong fold, chọn chỉ số đánh giá phù hợp với quyết định lâm sàng và tái lập kết quả. Bài thứ nhất trong hai bài; Phần 2 áp dụng quy trình này trên một bộ dữ liệu cfDNA đa phương thức công khai."
series: AI trong phân loại ung thư vú
seriesOrder: 1
authors: [vieomics]
tags: [machine-learning, cancer-genomics, AI, article, custom-solutions]
image: ./imgs/ml-ai-system-workflow.png
citations:
  - https://doi.org/10.1186/1471-2105-7-91
  - https://doi.org/10.1136/bmj-2023-078378
  - https://doi.org/10.1145/2939672.2939785
  - https://jmlr.org/papers/v12/pedregosa11a.html
  - https://doi.org/10.1186/s12915-025-02371-z
---

:::info
Một mô hình khớp tốt với dữ liệu huấn luyện chưa chắc đã đứng vững khi đưa ra lâm sàng. Với dữ liệu NGS thường có cỡ mẫu nhỏ (vài trăm bệnh nhân) nhưng hàng nghìn đặc trưng tương quan, chất lượng mô hình không nằm ở thuật toán phức tạp, mà nằm ở thiết kế đánh giá chặt chẽ.

Bài viết này tóm tắt quy trình cốt lõi trước khi tin tưởng một mô hình phân loại y sinh. [Phần 2](/blogs/ai-model-breast-cancer-cfdna-practice-part2) áp dụng trực tiếp quy trình này trên một bộ dữ liệu cfDNA đa phương thức công khai.
:::

![Sơ đồ workflow học máy đơn giản: đầu vào, huấn luyện, mô hình đã huấn luyện, suy luận và đầu ra](./imgs/ml-ai-system-workflow.png)

*Hình 1 — Sơ đồ workflow học máy đơn giản: dữ liệu và mục tiêu được dùng trong huấn luyện để tạo ra mô hình; khi suy luận, dữ liệu mới đi qua mô hình để tạo đầu ra. Các câu hỏi đánh giá trong bài này nằm bên trong khối huấn luyện: chia dữ liệu thế nào, chọn đặc trưng ra sao và so sánh mô hình như thế nào. Nguồn: Wikimedia Commons, [File:Workflow of a machine-learning-based AI system.png](https://commons.wikimedia.org/wiki/File:Workflow_of_a_machine-learning-based_AI_system.png), tác giả YOKOTA Kuniteru, CC BY-SA 4.0; giữ nguyên.*

## 1. Chốt bài toán lâm sàng trước khi chọn thuật toán

Đừng bắt đầu bằng câu hỏi “dùng model nào”. Hãy xác định rõ mục đích lâm sàng trước:

- **Nhóm bệnh và nhóm chứng.** Phân biệt ung thư với người khỏe mạnh (case–control) khác với phân biệt ung thư và tổn thương lành tính (triage). Hai câu hỏi có chi phí sai số và ý nghĩa lâm sàng khác nhau.
- **Bối cảnh áp dụng.** Trong sàng lọc cộng đồng, tỷ lệ hiện mắc thấp; cùng một độ nhạy và độ đặc hiệu sẽ cho giá trị tiên đoán dương rất khác so với khi dùng tại bệnh viện.
- **Nhãn mục tiêu.** Cần cố định nhãn trước khi chạy mô hình. Thay đổi định nghĩa nhãn giữa chừng sẽ làm sai lệch ngưỡng cắt và cách diễn giải.

Cùng một cohort có thể trả lời nhiều câu hỏi — ung thư so với không ung thư, ung thư so với lành tính, giai đoạn sớm so với khỏe mạnh — nhưng các câu trả lời không thay thế cho nhau. Con số báo cáo phải thuộc về đúng câu hỏi.

### Nhãn của bộ dữ liệu ở Phần 2

Bộ dữ liệu dùng ở Phần 2 có 515 mẫu discovery: 273 ung thư vú (BC), 108 tổn thương lành tính và 134 người khỏe mạnh. Nhãn là nhị phân: y = 1 cho BC, y = 0 cho lành tính cộng khỏe mạnh. Đây là nhãn **ung thư so với không ung thư**, không phải nhãn ung thư so với lành tính.

| Lớp | Số mẫu | Ý nghĩa |
|---|---:|---|
| BC (y = 1) | 273 | Ca ung thư vú đã được chẩn đoán |
| Lành tính (y = 0) | 108 | Tổn thương lành tính |
| Khỏe mạnh (y = 0) | 134 | Không có bệnh trong cohort đã công bố |
| Tổng | 515 | |

*Bảng 1 — Nhãn dùng ở Phần 2. Lớp âm gộp hai nhóm có ý nghĩa lâm sàng khác nhau.*

**Ý nghĩa của nhãn.** Lớp dương tính là một ca ung thư đã chẩn đoán; lớp âm tính gộp tổn thương lành tính và người khỏe mạnh. Việc gộp này là một lựa chọn thiết kế. Nó làm tăng số mẫu âm tính và giúp mô hình dễ huấn luyện hơn, nhưng không trả lời câu hỏi “ung thư hay lành tính”, và không đại diện cho tỷ lệ hiện mắc của quần thể sàng lọc.

**Cách dùng cho phân loại.** Mỗi mẫu có 3.927 đặc trưng từ năm họ xét nghiệm. Mô hình học ánh xạ từ vector đặc trưng sang xác suất P(BC | x); một ngưỡng biến xác suất đó thành quyết định dương hoặc âm. Vì vậy đánh giá có hai phần: xếp hạng (AUC) và điểm vận hành (độ nhạy tại một độ đặc hiệu cố định).

**Liên hệ với quyết định lâm sàng.** Trong bối cảnh này, một kết quả dương tính có thể hỗ trợ quyết định chuyển sang bước chẩn đoán tiếp theo — chẩn đoán hình ảnh, sinh thiết hoặc theo dõi — chứ không phải quyết định bắt đầu điều trị. Nó có thể hỗ trợ điều trị một cách gián tiếp bằng cách rút ngắn đường đến chẩn đoán xác định, nhưng không chọn phác đồ. Nhãn không chứa thông tin về giai đoạn, thụ thể hormone, HER2, đáp ứng điều trị hay sống còn, nên mô hình không thể chọn phác đồ. Một kết quả âm tính cũng không loại trừ ung thư. Một câu hỏi lâm sàng khác cần một nhãn khác: ung thư so với lành tính cho triage, một cohort sàng lọc với nhãn thời điểm chẩn đoán cho phát hiện sớm, hoặc nhãn đáp ứng/tái phát cho điều trị.

Cohort ngoại vi ở Phần 2 có 43 BC và 76 lành tính, không có nhóm khỏe mạnh. Vì vậy nó có thể kiểm tra quyết định ung thư so với lành tính, nhưng không kiểm tra được ung thư so với khỏe mạnh.

### Từ một đặc trưng đến một quyết định

Để thấy nhãn trở thành bộ phân loại như thế nào, lấy một đặc trưng từ bảng đã công bố: `T_CNA_10:91633125-91633224`, một vùng copy-number đích trên nhiễm sắc thể 10. Giá trị thấp hơn ở BC so với lành tính và khỏe mạnh, nhưng các phân bố chồng lấp (Hình 2). Logic tương tự áp dụng cho một đặc trưng biểu hiện gen; bảng cfDNA dùng đặc trưng copy-number, methylation, vị trí cắt và motif đầu mút. Nếu đặc trưng là một giá trị biểu hiện gen, cùng biểu đồ đó sẽ dùng mức biểu hiện tương đối trên trục y; quy tắc ngưỡng và các độ đo không đổi.

![Phân bố của một đặc trưng copy-number đích theo lớp, với hai ngưỡng ứng viên](./imgs/ml-single-feature-threshold.png)

*Hình 2 — Phân bố của một đặc trưng copy-number đích (`T_CNA_10:91633125-91633224`) theo lớp. Mẫu BC nằm thấp hơn mẫu lành tính và khỏe mạnh, nhưng các phân bố chồng lấp. Hai đường đứt nét đánh dấu hai ngưỡng: A, khoảng 70% độ nhạy và độ đặc hiệu; B, khoảng 95% độ đặc hiệu. Cùng một đặc trưng cho ra quyết định rất khác nhau tùy ngưỡng.*

Một quy tắc đơn giản là: gọi một mẫu là dương tính nếu giá trị đặc trưng thấp hơn một ngưỡng. Ngưỡng có thể được chọn theo nhiều cách; ở đây dùng hai điểm vận hành để cho thấy sự đánh đổi. Điểm thứ nhất gần chỗ độ nhạy và độ đặc hiệu cân bằng (khoảng 70% mỗi bên). Điểm thứ hai cố định độ đặc hiệu khoảng 95%, gần với bối cảnh sàng lọc hoặc loại trừ.

| Điểm vận hành | Ngưỡng | TP | FP | TN | FN | Độ nhạy | Độ đặc hiệu | PPV | NPV | Accuracy |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Cân bằng (~70% độ nhạy/độ đặc hiệu) | 0,517 | 196 | 73 | 169 | 77 | 0,718 | 0,698 | 0,729 | 0,687 | 0,709 |
| Độ đặc hiệu cao (~95%) | 0,377 | 44 | 13 | 229 | 229 | 0,161 | 0,946 | 0,772 | 0,500 | 0,530 |

*Bảng 2 — Một ngưỡng đơn đặc trưng trên cohort discovery (n = 515). Dương tính nếu giá trị đặc trưng thấp hơn ngưỡng. AUC của một đặc trưng là 0,760. TP, dương tính thật; FP, dương tính giả; TN, âm tính thật; FN, âm tính giả; PPV, giá trị tiên đoán dương; NPV, giá trị tiên đoán âm.*

Các ngưỡng ở đây được chọn trên chính 515 mẫu để minh họa; trong một phân tích thực, chúng sẽ được ước lượng từ dự đoán ngoài fold hoặc một tập huấn luyện riêng.

Bảng này là toàn bộ lập luận thu nhỏ. Ở ngưỡng cân bằng, quy tắc bắt được 71,8% ung thư nhưng gắn cờ 30,2% ca không ung thư; ở ngưỡng độ đặc hiệu cao, nó chỉ gắn cờ 5,4% ca không ung thư nhưng bỏ sót 83,9% ung thư. Cả hai đều không phải một xét nghiệm lâm sàng tốt. Bài tập vẫn hữu ích: nó cho thấy một đặc trưng liên tục, một nhãn và một ngưỡng trở thành ma trận nhầm lẫn như thế nào, và vì sao cùng một đặc trưng có thể trông hữu ích hoặc vô dụng tùy theo điểm vận hành.

Nó cũng cho thấy vì sao một đặc trưng không phải là một bộ phân loại. Đặc trưng có liên quan thật với nhãn — AUC một đặc trưng là 0,760 — nhưng mức chồng lấp lớn. Một mô hình đa biến có thể kết hợp nhiều đặc trưng, nhưng logic đánh giá không đổi: chọn ngưỡng từ dự đoán ngoài fold, báo cáo điểm vận hành và so sánh với baseline. Các phần tiếp theo đưa logic này vào toàn bộ quy trình.

## 2. Rà soát nhiễu dữ liệu NGS trước khi chia tập

Dữ liệu giải trình tự rất nhạy cảm với yếu tố kỹ thuật. Trước khi chia tập, cần kiểm tra:

- **Mẫu trùng bệnh nhân.** Hai mẫu của cùng một người không độc lập. Không để chúng nằm ở cả tập huấn luyện và tập kiểm định, nếu không mô hình có thể “nhớ mặt” bệnh nhân thay vì học bệnh (Hình 3A).
- **Hiệu ứng lô.** Kiểm tra xem bệnh viện, ngày lấy mẫu hoặc quy trình chuẩn bị thư viện có tương quan với nhãn bệnh không. Nếu có, mô hình dễ học nhiễu kỹ thuật thay vì tín hiệu sinh học (Hình 4).
- **Rò rỉ từ bước tiền xử lý.** Đặc trưng nên được tính độc lập cho từng mẫu từ raw reads. Việc chuẩn hóa hoặc lọc gen trên toàn bộ cohort trước khi chia tập sẽ đưa thông tin từ tập kiểm định vào huấn luyện (Hình 3B).
- **Giá trị thiếu và trùng lặp.** Kiểm tra xem tỷ lệ thiếu có khác nhau theo lớp không; một đặc trưng thiếu thường xuyên hơn ở một nhóm có thể trở thành proxy cho nhãn.

Một phép thử hữu ích là hỏi liệu một bộ phân loại có thể dự đoán nhãn train/test chỉ từ các đặc trưng hay không. Nếu có, hai tập không thể hoán đổi cho nhau, và ước lượng từ một lần chia ngẫu nhiên không đo đúng thứ nó tưởng đang đo.

![Hai lỗi kiểm tra dữ liệu: chia theo mẫu thay vì theo bệnh nhân, và fit tiền xử lý trước khi chia tập](./imgs/ml-audit-split-leakage.png)

*Hình 3 — Hai lỗi kiểm tra dữ liệu có thể làm mô hình trông tốt hơn thực tế. A, chia theo mẫu thay vì theo bệnh nhân đặt cùng một bệnh nhân ở cả hai phía; mô hình có thể nhận ra bệnh nhân thay vì nhận ra bệnh. B, fit chuẩn hóa hoặc chọn đặc trưng trên toàn bộ mẫu trước khi chia tập khiến mẫu kiểm định ảnh hưởng đến phép biến đổi; fit trong fold huấn luyện giữ mẫu kiểm định nguyên vẹn.*

![Một hiệu ứng lô mô phỏng có thể trông giống hiệu ứng lớp](./imgs/ml-audit-batch-effect.png)

*Hình 4 — Hiệu ứng lô có thể trông giống hiệu ứng lớp. A, khi bỏ qua batch, đặc trưng tách hai lớp. B, trong mỗi lớp, batch 2 lệch so với batch 1. Nếu batch đồng biến với nhãn, mô hình có thể học batch và trông như đang tách lớp. Panel này được mô phỏng; bảng đã công bố không có metadata batch.*

| Kiểm tra | Dấu hiệu cảnh báo | Cách xử lý |
|---|---|---|
| Mẫu trùng bệnh nhân | Cùng patient ID ở hai phía; vector đặc trưng gần trùng | Chia theo bệnh nhân hoặc theo nhóm |
| Hiệu ứng lô | Bệnh viện, ngày hoặc library prep tương quan với nhãn; bộ phân loại dự đoán được batch | Phân tầng hoặc kiểm định chéo batch; hiệu chỉnh |
| Rò rỉ tiền xử lý | Chuẩn hóa hoặc chọn đặc trưng fit trên toàn bộ mẫu | Fit trong fold huấn luyện |
| Giá trị thiếu | Tỷ lệ thiếu khác nhau theo lớp | Kiểm tra cơ chế; điền trong fold |

*Bảng 3 — Bảng kiểm nhanh trước khi chia tập.*

## 3. Thiết kế kiểm định phù hợp cỡ mẫu nhỏ

Một lần chia train/test rất dễ giải thích và cũng rất dễ bị đọc quá mức. Trên cohort vài trăm mẫu, tập test nhỏ, và một seed khác có thể làm AUC thay đổi vài điểm. Kết quả là thuộc tính của cả cách chia lẫn mô hình.

![Ba thiết kế lấy mẫu lại: lặp lại chia ngẫu nhiên, kiểm định chéo 5-fold và leave-one-out](./imgs/ml-validation-designs.png)

*Hình 5 — Ba thiết kế lấy mẫu lại. A, lặp lại chia ngẫu nhiên: mỗi lần một cách chia khác, nên ước lượng thay đổi giữa các lần. B, kiểm định chéo 5-fold: mỗi mẫu được giữ ra một lần, và mọi mẫu đều đóng góp vào ước lượng. C, leave-one-out (LOOCV): mỗi lần giữ ra một mẫu, số lần fit bằng số mẫu.*

- **Lặp lại chia ngẫu nhiên.** Chạy lại với các seed khác nhau và báo cáo phân bố. Đây là cách đơn giản nhất để thấy ước lượng phụ thuộc vào cách chia đến mức nào. Nó không thay thế một tập test độc lập, nhưng là kiểm tra độ tin cậy hữu ích.
- **Kiểm định chéo k-fold.** Chia cohort thành k fold; huấn luyện trên k−1 fold và kiểm định trên fold còn lại, luân phiên đến khi mọi mẫu được kiểm định một lần. Năm hoặc mười fold là phổ biến. Mọi mẫu đều đóng góp vào ước lượng, nên ổn định hơn một lần holdout trên cohort nhỏ.
- **Kiểm định chéo k-fold lặp lại.** Lặp lại quy trình với các cách gán fold khác nhau và báo cáo trung bình cùng độ phân tán giữa các lần lặp. Các lần lặp không độc lập, nên SD là thước đo độ ổn định, không phải khoảng tin cậy cho một cohort mới.
- **Leave-one-out (LOOCV).** Trường hợp đặc biệt với k = n: mỗi lần giữ ra một mẫu. Nó dùng gần như toàn bộ dữ liệu để huấn luyện, nhưng cần n lần fit, và n ước lượng tương quan mạnh với nhau. Trên vài trăm mẫu, LOOCV khả thi với một mô hình đơn giản, ít khả thi hơn với một cuộc tìm kiếm siêu tham số lớn.
- **Kiểm định chéo lồng (nested CV).** Khi chọn đặc trưng hoặc tinh chỉnh siêu tham số là một phần của pipeline, việc chọn phải nằm trong fold huấn luyện. Nested CV dùng vòng trong để chọn và vòng ngoài để ước lượng, nên con số báo cáo bao gồm cả chi phí của việc chọn.

Tập test, hoặc cohort ngoại vi, phải được khóa kín đến bước cuối cùng. Khi nó được dùng để chỉnh tham số hoặc chọn ngưỡng, nó không còn là tập kiểm định độc lập nữa.

![Phân bố AUC qua 100 lần chia ngẫu nhiên 80/20, so với kiểm định chéo 5-fold lặp lại](./imgs/ml-validation-variability.png)

*Hình 6 — Một lần chia không phải là một ước lượng đáng tin. Panel 439 đặc trưng đã công bố, baseline logistic regression có chuẩn hóa (C = 0,1), 100 lần chia ngẫu nhiên có phân tầng 80/20 trên 515 mẫu discovery. AUC test dao động từ 0,826 đến 0,956 (trung bình 0,906, SD 0,030; khoảng 95% 0,833–0,950). Kiểm định chéo 5-fold lặp lại (năm lần) cho 0,908 ± 0,005; ± là SD giữa năm ước lượng AUC ngoài fold ở mức mỗi lần lặp. Ước lượng lặp lại không phải chân lý, nhưng là một tóm tắt ổn định hơn; độ phân tán của các lần chia đơn cho thấy một cách chia mới có thể làm kết quả dịch chuyển bao nhiêu.*

Hình này làm vấn đề độ tin cậy trở nên cụ thể. Một lần chia có thể rơi gần một trong hai đầu phân bố; chỉ báo cáo lần chia đó sẽ thổi phồng hoặc hạ thấp mô hình. Chạy lại với các seed khác nhau là kiểm tra rẻ nhất: nếu ước lượng dịch chuyển nhiều hơn chênh lệch mà bạn quan tâm, một lần chia là chưa đủ. Kiểm định chéo lặp lại là bước tiếp theo: nó lấy trung bình qua các fold, dùng mọi mẫu để kiểm định một lần, và báo cáo độ phân tán thay vì một con số duy nhất.

Kiểm định chéo lặp lại còn làm phép so sánh trở thành so sánh theo cặp: cùng một mẫu được chấm bởi từng mô hình. Đó là thiết kế chúng tôi dùng ở Phần 2.

### Ghi chú về cách chia tập đã công bố

Cách chia tập của bộ dữ liệu công bố là một câu hỏi phương pháp riêng. [Phần rà soát trong repository](https://github.com/vieomics/solutions/blob/main/cfdna-breast-cancer-multimodal/docs/review.md) trình bày điểm này cho người muốn tìm hiểu thêm; bài này không phân tích lại.

## 4. Một ví dụ cụ thể: logistic regression với F-test trong k-fold

Quy trình dễ thấy hơn với một mô hình cụ thể. Lấy 515 mẫu discovery và 3.927 đặc trưng ở Phần 2, dùng logistic regression làm baseline. Mô hình tuyến tính trong log-odds:

P(BC | x) = 1 / (1 + exp(−(β0 + β1x1 + … + βpxp)))

Đây không phải mô hình mạnh nhất, nhưng minh bạch, nhanh và là mốc tham chiếu hữu ích. Nếu một mô hình cây không vượt được nó với khoảng cách có ý nghĩa, độ phức tạp thêm vào khó biện minh.

### F-test

F-test chấm điểm từng đặc trưng một. Nó so sánh phương sai giữa các trung bình lớp với phương sai trong nội bộ lớp:

F = phương sai giữa lớp / phương sai trong lớp

F lớn nghĩa là đặc trưng tách được hai lớp. Phép test là đơn biến: nó không thấy tổ hợp, và có thể giữ nhiều đặc trưng tương quan từ cùng một vùng. Vì vậy nó là bộ chọn, không phải mô hình.

### Vòng lặp k-fold

Điều quan trọng là F-test được tính ở đâu. Nó phải được fit trên phần huấn luyện của từng fold, không phải trên toàn bộ dữ liệu.

```python
import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# X: (n_samples, n_features); y: nhãn nhị phân
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=2025)
oof = np.full(len(y), np.nan)

for train_idx, valid_idx in cv.split(X, y):
    pipe = make_pipeline(
        StandardScaler(),
        SelectKBest(score_func=f_classif, k=200),
        LogisticRegression(max_iter=5000, C=0.1),
    )
    pipe.fit(X[train_idx], y[train_idx])
    oof[valid_idx] = pipe.predict_proba(X[valid_idx])[:, 1]
```

Với 5 fold, vòng lặp có năm lần fit. Fold 1 là tập validation trong khi fold 2–5 dùng để huấn luyện; fold 2 là validation trong khi fold 1, 3, 4, 5 dùng để huấn luyện; và tiếp tục. `StratifiedKFold` giữ tỷ lệ lớp trong mỗi fold, và seed cố định làm cách chia tái lập được.

Trong mỗi lần fit, pipeline làm ba việc theo thứ tự:

1. Chuẩn hóa đặc trưng bằng fold huấn luyện.
2. Tính F-score cho từng đặc trưng trên fold huấn luyện, giữ top 200.
3. Fit logistic regression trên các đặc trưng đã chọn.

Fold validation chỉ được biến đổi và dự đoán; nó không đóng góp vào scaler, F-test hay hệ số. Sau vòng lặp, mỗi mẫu có một xác suất ngoài fold, và AUC được tính một lần trên toàn bộ vector bằng `roc_auc_score(y, oof)`. Một ngưỡng chọn tại độ đặc hiệu 95% cho điểm vận hành. Cùng vòng lặp đó dùng cho đường cong ngân sách đặc trưng: đổi `k` từ 10 lên 200, 500 hoặc toàn bộ, rồi so sánh AUC ngoài fold.

Baseline được cố ý giữ đơn giản. Nếu một mô hình cây không vượt được nó với khoảng cách có ý nghĩa, độ phức tạp thêm vào khó biện minh; ở Phần 2, khoảng cách tại cùng ngân sách đặc trưng là vài điểm AUC, không phải một khác biệt về bậc hiệu năng.

## 5. Chọn chỉ số đánh giá phù hợp cho mô hình

Một mô hình có thể thất bại theo hai hướng. **Underfitting** nghĩa là mô hình quá đơn giản hoặc đặc trưng không mang đủ tín hiệu: hiệu năng trên cả huấn luyện và kiểm định đều thấp. **Overfitting** nghĩa là mô hình khớp với mẫu huấn luyện nhưng không tổng quát hóa: hiệu năng huấn luyện cao, hiệu năng kiểm định thấp hơn, và khoảng cách tăng theo độ phức tạp hoặc số đặc trưng. Trên vài trăm mẫu NGS với hàng nghìn đặc trưng tương quan, overfitting là thất bại phổ biến hơn. Nhiều cột không đồng nghĩa với nhiều phép đo độc lập; các bin copy-number và các vị trí nucleotide lân cận thường tương quan.

| Mẫu hình | Chẩn đoán khả dĩ | Cách xử lý |
|---|---|---|
| AUC huấn luyện cao, AUC kiểm định thấp hơn nhiều | Overfitting | Đơn giản hóa mô hình, regularization, giảm số đặc trưng, kiểm tra rò rỉ |
| AUC huấn luyện và kiểm định đều thấp | Underfitting | Thêm đặc trưng có thông tin, tăng độ phức tạp, kiểm tra nhãn |
| Cả huấn luyện và kiểm định đều cao, ngoại vi thấp | Dịch chuyển phân bố hoặc hiệu ứng lô | Kiểm định ngoại vi, hiệu chỉnh batch, xem lại cohort |
| Accuracy cao nhưng độ nhạy thấp | Mất cân bằng lớp hoặc sai độ đo | Báo cáo độ nhạy, độ đặc hiệu, PR-AUC và ma trận nhầm lẫn |

*Bảng 4 — Đọc khoảng cách giữa huấn luyện và kiểm định.*

Thất bại thứ hai là chọn một độ đo không khớp với quyết định. Xét một cohort 900 ca chứng và 100 ca bệnh. Một mô hình dự đoán “chứng” cho mọi mẫu có độ chính xác 90% — và độ nhạy 0%. Accuracy trông ổn vì lớp đa số chi phối. Vấn đề tương tự xuất hiện khi các lớp mất cân bằng hoặc hai loại sai số có chi phí khác nhau.

Không có một độ đo tốt nhất cho mọi trường hợp. Câu hỏi là xét nghiệm dùng để làm gì và loại sai số nào đắt hơn.

| Bối cảnh | Độ đo chính | Báo cáo kèm | Vì sao |
|---|---|---|---|
| Sàng lọc hoặc loại trừ (NIPT, cfDNA) | Độ nhạy tại một độ đặc hiệu cố định | Tỷ lệ âm tính giả, NPV, PPV ở tỷ lệ hiện mắc dự kiến, tỷ lệ dương tính giả | Bỏ sót ca bệnh là tổn thất chính; kết quả dương được xác nhận bằng xét nghiệm chẩn đoán |
| Chẩn đoán xác định | Độ đặc hiệu | PPV, tỷ lệ dương tính giả | Dương tính giả có thể dẫn đến điều trị không cần thiết |
| Triage | Độ nhạy và độ đặc hiệu | PPV và NPV ở tỷ lệ hiện mắc dự kiến | Cả hai loại sai số đều quan trọng |
| Dự đoán nguy cơ hoặc theo dõi | Calibration | Brier score, lợi ích ròng trên decision curve, AUC | Xác suất được dùng, không chỉ thứ hạng |
| Phát triển hoặc benchmark mô hình | ROC-AUC | PR-AUC, calibration, điểm vận hành | Xếp hạng và mất cân bằng; không phải tuyên bố lâm sàng |

*Bảng 5 — Độ đo đi theo bối cảnh sử dụng. Độ nhạy là tỷ lệ ca bệnh thật được phát hiện; độ đặc hiệu là tỷ lệ ca không bệnh được loại đúng; PPV là tỷ lệ ca dương tính thật trong các lần gọi dương; NPV là tỷ lệ ca âm tính thật trong các lần gọi âm.*

### Sàng lọc khác với chẩn đoán: ví dụ NIPT

NIPT là xét nghiệm sàng lọc, không phải chẩn đoán. Một kết quả NIPT nguy cơ cao thường được xác nhận bằng xét nghiệm chẩn đoán xâm lấn; kết quả nguy cơ thấp không loại trừ mọi bất thường. Câu hỏi lâm sàng là “bao nhiêu thai bị ảnh hưởng bị bỏ sót?” và “bao nhiêu thai không bị ảnh hưởng bị gắn cờ?”.

Một phép tính đơn giản cho thấy vì sao accuracy và PPV không thay thế cho nhau. Lấy 10.000 thai, tỷ lệ hiện mắc 1%, độ nhạy 99% và độ đặc hiệu 99,9%:

| | Bị ảnh hưởng | Không bị ảnh hưởng | Tổng |
|---|---:|---:|---:|
| Sàng lọc dương | 99 | 10 | 109 |
| Sàng lọc âm | 1 | 9.890 | 9.891 |
| Tổng | 100 | 9.900 | 10.000 |

*Bảng 6 — Một tình huống sàng lọc giả định tương tự NIPT. Độ nhạy 99%, độ đặc hiệu 99,9%, tỷ lệ hiện mắc 1%.*

Accuracy là 99,89%, nhưng PPV là 99/109 = 90,8%: khoảng một trong mười một lần sàng lọc dương là dương tính giả. Ở tỷ lệ hiện mắc thấp hơn, PPV còn giảm tiếp, ngay cả khi độ nhạy và độ đặc hiệu không đổi. Đó là lý do một chương trình sàng lọc báo cáo PPV ở tỷ lệ hiện mắc dự kiến và xác nhận kết quả dương bằng xét nghiệm chẩn đoán, thay vì chỉ công bố accuracy.

Logic tương tự áp dụng cho một bộ phân loại ung thư từ cfDNA. AUC cao không cho biết bao nhiêu lần gọi dương là thật, bao nhiêu ca ung thư bị bỏ sót ở ngưỡng đã chọn, hay xét nghiệm có hữu ích trong một quần thể có tỷ lệ hiện mắc khác hay không.

## 6. Đảm bảo tính tái lập

Mọi kết quả cần được đóng gói thành pipeline hoặc script hoàn chỉnh, với random seed cố định, phiên bản thư viện và dữ liệu đầu vào được khóa lại, để bất kỳ ai cũng có thể chạy lại và kiểm chứng độc lập.

Mức tối thiểu là một script đi từ bảng dữ liệu đã công bố đến hình, kèm phiên bản package. Nên commit hoặc công bố bảng và hình đã tạo, để kết quả có thể kiểm tra mà không cần chạy lại toàn bộ. Một kết quả không chạy lại được là một tuyên bố, không phải bằng chứng.

Ở Phần 2, chúng tôi áp dụng quy trình này lên 515 mẫu cfDNA (3.927 đặc trưng từ 5 nhóm xét nghiệm NGS) để trả lời: cần bao nhiêu đặc trưng là đủ, nhóm xét nghiệm nào mang tín hiệu chính, và việc đổi thư viện mô hình có thực sự tạo ra khác biệt.

## Tài liệu tham khảo

- Van TTV, Tran TH, Nguyen THH, et al. Multimodal analysis of cell-free DNA enhances differentiation of early-stage breast cancer from benign lesions and healthy individuals. *BMC Biology* 23, 259 (2025). [doi:10.1186/s12915-025-02371-z](https://doi.org/10.1186/s12915-025-02371-z)
- Varma S, Simon R. Bias in error estimation when using cross-validation for model selection. *BMC Bioinformatics* 7, 91 (2006). [doi:10.1186/1471-2105-7-91](https://doi.org/10.1186/1471-2105-7-91)
- Collins GS, Moons KGM, Dhiman P, et al. TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods. *BMJ* 385, e078378 (2024). [doi:10.1136/bmj-2023-078378](https://doi.org/10.1136/bmj-2023-078378)
- Chen T, Guestrin C. XGBoost: a scalable tree boosting system. *KDD* 2016. [doi:10.1145/2939672.2939785](https://doi.org/10.1145/2939672.2939785)
- Pedregosa F, Varoquaux G, Gramfort A, et al. Scikit-learn: machine learning in Python. *JMLR* 12, 2825–2830 (2011). [jmlr.org/papers/v12/pedregosa11a.html](https://jmlr.org/papers/v12/pedregosa11a.html)
- Ke G, Meng Q, Finley T, et al. LightGBM: a highly efficient gradient boosting decision tree. *NeurIPS* 2017. [papers.nips.cc/paper/6907](https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree)
