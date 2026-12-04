---
slug: batch-correction-methods
title: "Hiệu chỉnh lô: ComBat và các phương pháp liên quan loại bỏ điều gì"
description: "ComBat và các phương pháp liên quan loại bỏ dịch chuyển cộng tính và nhân tính đi theo nhóm xử lý. Chúng không loại bỏ được hiệu ứng nhóm bị nhiễu với lô, và hiệu chỉnh quá mức có thể xoá cả sinh học."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/batch-correction-methods-cover.jpg
---

:::info
Các phương pháp hiệu chỉnh lô ước lượng và loại bỏ những dịch chuyển đi theo nhóm xử lý thay vì sinh học. ComBat, phương pháp được trích dẫn nhiều nhất, mô hình hoá hiệu ứng lô cộng tính và nhân tính rồi co ước lượng của từng lô về trung bình chung. Điều các phương pháp này loại bỏ là một mẫu thống kê; việc mẫu đó là kỹ thuật hay sinh học phụ thuộc vào thiết kế, và không thuật toán nào lấy lại được hiệu ứng nhóm trùng khít với một lô.
:::

## Hiệu chỉnh loại bỏ được gì và không loại bỏ được gì

Các phương pháp hiệu chỉnh nhắm vào dịch chuyển cộng tính ở giá trị trung bình, dịch chuyển nhân tính ở độ phân tán, và trong một số cách triển khai là phương sai riêng của từng lô. Chúng giả định các lô chồng lấn trên các nhóm sinh học đang so sánh, nhờ đó hiệu ứng lô có thể được ước lượng tách khỏi hiệu ứng nhóm. Chúng không loại bỏ được hiệu ứng nhóm trùng với lô, và không loại bỏ biến thiên sinh học trong một lô. Tương tác giữa lô và điều kiện cũng không thể thu hồi nếu không lặp các nhóm qua nhiều lô. Hiệu chỉnh làm thay đổi dữ liệu, nên phương pháp và tham số của nó thuộc về phần phương pháp.

## ComBat trong một đoạn

ComBat chuẩn hoá từng đặc trưng trong từng lô, ước lượng tham số vị trí và độ phân tán riêng của lô, rồi áp dụng một bước Bayes thực nghiệm co các ước lượng đó về trung bình chung (Johnson và cộng sự, 2007). Các covariate sinh học được cung cấp trong thiết kế được bảo toàn trong quá trình hiệu chỉnh. Phiên bản tham số giả định phân phối chuẩn cho tham số lô; phiên bản phi tham số nới lỏng giả định đó. Tuỳ chọn lô tham chiếu hữu ích khi một lô là mốc tự nhiên. Phương pháp cần đủ mẫu trong mỗi lô để ước lượng tham số, và giả định các lô đủ tương đồng để bước co có ý nghĩa.

## Số đếm, đơn bào và dữ liệu khác

ComBat được thiết kế cho biểu hiện microarray, và áp dụng trực tiếp lên số đếm là điều đáng ngờ. ComBat-seq mô hình hoá số đếm bằng phân phối negative binomial và trả về số đếm đã hiệu chỉnh có thể dùng cho phân tích biểu hiện khác biệt tiếp theo (Zhang và cộng sự, 2020). `limma::removeBatchEffect` được dùng rộng rãi cho trực quan hoá và phân cụm, nhưng tài liệu của limma khuyên không dùng đầu ra của nó cho kiểm định. RUV ước lượng các yếu tố không mong muốn từ các đặc trưng đối chứng, còn SVA ước lượng các yếu tố ẩn từ chính dữ liệu. Các phương pháp đơn bào như Harmony và fastMNN căn chỉnh tế bào trong một không gian giảm chiều và giải quyết một bài toán liên quan nhưng không đồng nhất; tích hợp có thể trộn các quần thể khác nhau nếu sinh học không được bảo vệ.

## Phòng ngừa hiệu chỉnh quá mức

So sánh thành phần chính trước và sau hiệu chỉnh, tô màu theo lô và theo nhóm. Nếu tín hiệu nhóm biến mất cùng với tín hiệu lô, hiệu chỉnh có thể đã loại bỏ sinh học. Các đặc trưng đối chứng âm, marker đã biết và mẫu giữ lại cung cấp kiểm tra bên ngoài. Khi lô không bị nhiễu với nhóm, đưa lô vào mô hình như một số hạng thường tốt hơn hiệu chỉnh trước ma trận, vì kiểm định khi đó dùng phân phối số đếm gốc. Một phân tích độ nhạy có và không có hiệu chỉnh cho thấy kết luận chính có phụ thuộc vào điều chỉnh hay không.

## Một quy trình có thể bảo vệ

Ghi metadata lô tại bàn thí nghiệm và mang nó vào samplesheet. Kiểm tra dữ liệu trước khi hiệu chỉnh, đưa lô vào mô hình khi thiết kế cho phép, và dành hiệu chỉnh ma trận cho khám phá, phân cụm hoặc tích hợp. Đánh giá ma trận đã hiệu chỉnh bằng đối chứng âm và sinh học đã biết, báo cáo phương pháp, phiên bản, covariate và tham số, đồng thời lưu số đếm thô bên cạnh ma trận đã hiệu chỉnh. Ma trận đã hiệu chỉnh là sản phẩm dẫn xuất, không phải vật thay thế cho dữ liệu gốc.

| Phương pháp | Dữ liệu thường dùng | Loại bỏ | Lưu ý chính |
|---|---|---|---|
| ComBat | Microarray hoặc log biểu hiện | Dịch chuyển lô cộng tính và nhân tính | Lô bị nhiễu với nhóm |
| ComBat-seq | Số đếm RNA-seq | Dịch chuyển lô trên số đếm | Giả định mô hình |
| limma removeBatchEffect | Log biểu hiện | Trung bình theo lô | Không dùng cho kiểm định tiếp theo |
| RUV | Dữ liệu có đặc trưng đối chứng | Các yếu tố không mong muốn | Lựa chọn đối chứng |
| Harmony / fastMNN | Không gian nhúng đơn bào | Cấu trúc lô | Tích hợp có thể trộn sinh học |

*Bảng 1 — Các phương pháp hiệu chỉnh lô, dữ liệu thường áp dụng và hạn chế chính của từng phương pháp.*

## Thực hành

Lô B mang dịch chuyển +1.0 và hiệu ứng can thiệp thật là 1.0. Ba thiết kế — cân bằng, mất cân bằng, nhiễu hoàn toàn — cho thấy hiệu chỉnh theo lô loại bỏ được gì, và điều gì bị loại bỏ do nhầm lẫn.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run batch-correction   # hoặc: python bin/batch_correction.py
```

Kết quả dự kiến:

```text
true effect = 1.00, batch-B shift = +1.00 (* treated concentrated in batch B)
design                               naive   centered
balanced   (8c+8t in each batch)        1.16      1.16
imbalanced (batch B: 4c+12t)*           1.52      0.75
confounded (batch B: treated only)      2.14      0.00
```

- Thiết kế cân bằng: ước lượng thô và ước lượng đã lấy trung bình theo lô trùng nhau và gần sự thật — khi các nhóm chồng lấn qua các lô, dịch chuyển tác động đều lên cả hai nhóm.
- Thiết kế mất cân bằng: ước lượng thô bị chệch lên (1.52), và hiệu chỉnh đưa nó ngả về 1.0, nhưng chỉ một phần (0.75).
- Thiết kế nhiễu: ước lượng thô tăng gấp đôi (2.14); sau hiệu chỉnh, hiệu ứng biến mất (0.00) — phép hiệu chỉnh đã loại bỏ tín hiệu nhóm cùng với dịch chuyển lô.
- Dải giá trị từ 1.16 đến 0.00 chính là rủi ro hiệu chỉnh quá mức trong bài: mẫu can thiệp càng dồn vào một lô, hiệu chỉnh càng ăn vào phần sinh học.

Ví dụ đầy đủ: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## Trên nền tảng

`nf-core/differentialabundance` ([nf-co.re/differentialabundance](https://nf-co.re/differentialabundance)) có thể đưa cột lô vào công thức thiết kế, nhờ đó hiệu ứng lô được mô hình hoá thay vì loại bỏ trước. Với dữ liệu đơn bào, `nf-core/scrnaseq` tạo ma trận số đếm; tích hợp và hiệu chỉnh là các bước tiếp theo với giả định riêng.

:::info
**Đang lên kế hoạch nghiên cứu?** Omicslab hỗ trợ thiết kế, power và phân tích trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Johnson, W. E., Li, C. & Rabinovic, A. (2007). Adjusting batch effects in microarray expression data using empirical Bayes methods. *Biostatistics*, 8, 118–127. https://doi.org/10.1093/biostatistics/kxj037
2. Zhang, Y., Parmigiani, G. & Johnson, W. E. (2020). ComBat-seq: batch effect adjustment for RNA-seq count data. *NAR Genomics and Bioinformatics*, 2, lqaa078. https://doi.org/10.1093/nargab/lqaa078
3. Leek, J. T. và cộng sự (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
4. Gagnon-Bartsch, J. A. & Speed, T. P. (2012). Using control genes to correct for unwanted variation in microarray data. *Biostatistics*, 13, 539–552. https://doi.org/10.1093/biostatistics/kxr031
5. Korsunsky, I. và cộng sự (2019). Fast, sensitive and accurate integration of single-cell data with Harmony. *Nature Methods*, 16, 1289–1296. https://doi.org/10.1038/s41592-019-0619-0

- Ảnh bìa: [384 Well Plate](https://commons.wikimedia.org/wiki/File:384_Well_Plate_(NIH_BioArt_5).png) — Ryan Kissinger, NIAID BioArt, Wikimedia Commons, Phạm vi công cộng
