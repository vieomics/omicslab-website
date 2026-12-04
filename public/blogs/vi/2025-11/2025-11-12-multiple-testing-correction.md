---
slug: multiple-testing-correction
title: "Kiểm định đa giả thuyết trong genomics: FDR và những giả định"
description: "Một nghiên cứu genomics kiểm định hàng nghìn đặc trưng cùng lúc. Kiểm soát tỷ lệ phát hiện sai không phải một thủ tục duy nhất mà là một tập giả định về phụ thuộc, và các giả định đó quyết định ý nghĩa của một q-value."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/multiple-testing-correction-cover.jpg
---

:::info
Một phân tích biểu hiện khác biệt RNA-seq thường kiểm định 20.000 gene trở lên, còn nghiên cứu metagenomics hoặc genome-wide association có thể kiểm định hàng triệu đặc trưng. Với ngưỡng danh nghĩa 0,05, cứ hai mươi kiểm định null thì có khoảng một kiểm định vượt ngưỡng do ngẫu nhiên, nên không thể đọc từng p-value riêng lẻ. Các thủ tục tỷ lệ phát hiện sai (FDR) tổ chức lại bài toán: thay vì kiểm soát xác suất có bất kỳ dương tính giả nào, chúng kiểm soát tỷ lệ dương tính giả kỳ vọng trong số các đặc trưng được gọi là có ý nghĩa. Tỷ lệ đó chỉ đáng tin trong chừng mực cấu trúc phụ thuộc mà thủ tục giả định là đúng.
:::

## Vì sao số lượng kiểm định đổi câu hỏi

Với một kiểm định, p-value dưới 0,05 có cách đọc quen thuộc. Với 20.000 kiểm định, cùng ngưỡng đó được kỳ vọng tạo ra khoảng 1.000 kết quả dương tính khi không gene nào khác biệt. Các thủ tục kiểm soát tỷ lệ lỗi theo họ (FWER) như Bonferroni và Holm kiểm soát xác suất có dù chỉ một dương tính giả; chúng đúng dưới mọi cấu trúc phụ thuộc nhưng trở nên rất bảo thủ khi số kiểm định tăng. Các thủ tục FDR chấp nhận một tỷ lệ nhỏ dương tính giả để đổi lấy power cao hơn, phù hợp với các sàng lọc khám phá mà ứng viên sẽ được theo dõi trong một thí nghiệm thứ hai.

## Benjamini–Hochberg giả định điều gì

Thủ tục Benjamini–Hochberg (BH) sắp xếp các p-value và so sánh p-value nhỏ thứ i với (i/m)q. Thủ tục kiểm soát FDR khi các kiểm định độc lập hoặc phụ thuộc dương, một điều kiện được gọi là phụ thuộc hồi quy dương trên một tập con. Dưới phụ thuộc tùy ý, bảo đảm này không còn, và hiệu chỉnh Benjamini–Yekutieli khôi phục nó với giá là giảm power. Khung q-value của Storey ước lượng tỷ lệ null thật và báo cáo, cho từng đặc trưng, FDR nhỏ nhất mà tại đó đặc trưng đó sẽ được gọi.

## Đọc một q-value

Q-value 0,05 không có nghĩa một gene cụ thể có 5% khả năng bị sai. Nó có nghĩa là, trên tập đặc trưng được gọi tại ngưỡng đó, khoảng 5% được kỳ vọng là phát hiện sai. Giá trị này phụ thuộc vào ngưỡng và vào các kiểm định khác trong họ, nên có thể thay đổi khi tập đặc trưng thay đổi. Ý nghĩa thống kê cũng không nói gì về độ lớn hiệu ứng: một gene có q-value 0,001 và fold change 1,05 có thể được ước lượng chính xác nhưng không quan trọng về mặt sinh học.

## Chỗ các giả định bị căng

Các kiểm định genomics hiếm khi độc lập. Gene đồng biểu hiện, mất cân bằng liên kết và sự cùng xuất hiện của vi sinh vật tạo ra cấu trúc phụ thuộc mà BH có thể không mô tả đầy đủ. Việc lọc các đặc trưng có số đếm thấp làm thay đổi phân phối null, và số đếm rời rạc với mẫu nhỏ làm p-value kém đồng đều hơn so với giả định lý thuyết. FDR dựa trên hoán vị, các hiệu chỉnh có tính đến phụ thuộc và các thủ tục có trọng số theo covariate như IHW là những lựa chọn thay thế, nhưng mỗi cách đều thêm giả định riêng. Cách phản hồi thực tế là báo cáo phương pháp, số kiểm định và một phân tích độ nhạy, thay vì coi một ngưỡng là kết luận cuối cùng.

## Một trình tự thực hành

Lọc đặc trưng vì một lý do không dùng đến so sánh nhóm, chẳng hạn số đếm tối thiểu trong một số mẫu tối thiểu. Kiểm tra biểu đồ p-value: một mô hình được chỉ định tốt với hiệu ứng thật cho phân phối gần đồng đều kèm một đỉnh gần 0, còn biểu đồ tập trung ở giá trị nhỏ có thể gợi ý mô hình bị chỉ định sai. Chọn hiệu chỉnh khớp với cấu trúc phụ thuộc, báo cáo độ lớn hiệu ứng kèm khoảng tin cậy, và kiểm tra xem các kết luận chính có còn giữ ở q = 0,05 và q = 0,10 hay không.

| Thủ tục | Kiểm soát | Giả định chính | Mặc định hợp lý |
|---|---|---|---|
| Bonferroni | FWER | Mọi cấu trúc phụ thuộc; bảo thủ | Ít kiểm định, cần kiểm soát lỗi mạnh |
| Holm | FWER | Mọi cấu trúc phụ thuộc | Họ kiểm định nhỏ |
| Benjamini–Hochberg | FDR | Độc lập hoặc phụ thuộc dương | Sàng lọc genomics quy mô lớn |
| Benjamini–Yekutieli | FDR | Phụ thuộc tùy ý; bảo thủ | Phụ thuộc mạnh, ít phát hiện |
| Storey q-value | FDR | Tỷ lệ null được ước lượng | Kỳ vọng có nhiều hiệu ứng thật |

*Bảng 1 — Các thủ tục kiểm định đa giả thuyết thường dùng, tỷ lệ lỗi mỗi thủ tục kiểm soát và điều kiện để chọn thủ tục đó.*

## Thực hành

Hai mô phỏng đủ nhỏ để đọc và có seed cố định, nên các số trong bài lần được theo từng dòng. `fdr.py` chạy 1.000 phép thử và áp Benjamini–Hochberg; `power.py` lặp lại phép so hai nhóm ở vài cỡ mẫu.

![Quy trình: phép thử mô phỏng, hiệu chỉnh, false-discovery và power](./imgs/stats-workflow.svg)

*Hình — Hai script, hai câu hỏi: bao nhiêu hit sống sót sau hiệu chỉnh, và cần bao nhiêu mẫu để thấy một hit.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/fdr.py > results/fdr.txt
python bin/power.py > results/power.txt
```

`fdr.txt` dự kiến:

```text
tests=1000 true_effects=100
raw_significant=149 raw_false=49 raw_fdp=0.329
bh_significant=103 bh_false=6 bh_fdp=0.058
true_positive_rate_bh=0.970
```

`power.txt` bắt đầu ở `3  0.134` và lên `30  0.470`. Con số thứ hai mới hữu ích: với Cohen's d = 0.5, 30 mẫu mỗi nhóm vẫn dưới 50% power — điều thay đổi thiết kế nghiên cứu thường xuyên hơn cả hiệu chỉnh FDR.

p-value trong `power.py` dùng xấp xỉ chuẩn và README ghi rõ; hãy thay bằng phân phối t trước khi dùng cho tính toán thật.

Ví dụ đầy đủ: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## Trên nền tảng

Pipeline `nf-core/differentialabundance` ([nf-co.re/differentialabundance](https://nf-co.re/differentialabundance)) báo cáo p-value đã hiệu chỉnh từ DESeq2 hoặc limma và mang công thức thiết kế theo samplesheet. Phương pháp hiệu chỉnh và ngưỡng vẫn là quyết định phân tích cần được nêu trong phần phương pháp.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Đang lên kế hoạch nghiên cứu?** Omicslab hỗ trợ thiết kế, power và phân tích trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Benjamini, Y. & Hochberg, Y. (1995). Controlling the false discovery rate: a practical and powerful approach to multiple testing. *Journal of the Royal Statistical Society: Series B*, 57, 289–300. https://doi.org/10.1111/j.2517-6161.1995.tb02031.x
2. Benjamini, Y. & Yekutieli, D. (2001). The control of the false discovery rate in multiple testing under dependency. *Annals of Statistics*, 29, 1165–1188. https://doi.org/10.1214/aos/1013699998
3. Storey, J. D. (2002). A direct approach to false discovery rates. *Journal of the Royal Statistical Society: Series B*, 64, 479–498. https://doi.org/10.1111/1467-9868.00346
4. Ignatiadis, N., Klaus, B., Zaugg, J. B. & Huber, W. (2016). Data-driven hypothesis weighting increases detection power in genome-scale multiple testing. *Nature Methods*, 13, 577–580. https://doi.org/10.1038/nmeth.3885

- Ảnh bìa: [Generic Data Volcano Plot Graph](https://commons.wikimedia.org/wiki/File:Generic_Data_Volcano_Plot_Graph_(NIH_BioArt_637_-_663194).png) — Austin J. Athman, NIAID BioArt, Wikimedia Commons, Phạm vi công cộng
