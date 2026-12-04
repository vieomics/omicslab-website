---
slug: phred-quality-scores
title: "Điểm chất lượng Phred: Q20 và Q30 thực sự nghĩa là gì"
description: "Điểm Phred là ước lượng của bộ gọi base về xác suất một base bị sai. Thang đo, cách mã hoá ASCII, và giới hạn khi đọc một ngưỡng như bảo đảm."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/phred-quality-scores-cover.jpg
---

:::info
Điểm chất lượng Phred, Q, là cách viết gọn của một xác suất lỗi: Q = −10 log10(P). Q20 nghĩa là ước lượng 1% khả năng base đó sai; Q30 là 0,1%. Con số đến từ mô hình của bộ gọi base, không phải từ một phép kiểm tra độc lập cho từng base.
:::

## Thang đo

Logarit xuất hiện vì xác suất lỗi trải trên nhiều bậc độ lớn. Cùng thang đó xuất hiện trong chuỗi chất lượng FASTQ, mỗi base một ký tự, mã hoá `Q + 33` ở dữ liệu Illumina hiện đại (Phred+33) và `Q + 64` ở một số dữ liệu cũ.

| Điểm | Xác suất lỗi | Độ chính xác ước tính | Cách dùng thường gặp |
| --- | --- | --- | --- |
| Q10 | 1/10 | 90% | hiếm khi chấp nhận |
| Q20 | 1/100 | 99% | ngưỡng cắt phổ biến |
| Q30 | 1/1.000 | 99,9% | mục tiêu báo cáo phổ biến |
| Q40 | 1/10.000 | 99,99% | base được gọi tốt nhất |

Bảng này là định nghĩa, không phải lời hứa. Một base Q30 không được bảo đảm là đúng; đó là base mà bộ gọi cho rằng có 99,9% khả năng đúng theo mô hình của nó.

![Điểm Phred trên một trace thật: base điểm cao, base điểm thấp và base không có điểm](./imgs/phred-quality-scale.jpg)

*Hình 1 — Điểm Phred trên một trace thật: một base điểm cao, một base điểm thấp và một base không có điểm (N), với đường Q20 được đánh dấu. Điểm là ước lượng của bộ gọi base, không phải kiểm tra độc lập. Từ nhóm tác giả Phred, Wikimedia Commons, phạm vi công cộng.*

## Theo base, theo read, và khác biệt quan trọng

FastQC và các công cụ tương tự báo chất lượng trung bình theo vị trí và phân bố theo read. Một read có trung bình tốt vẫn có thể chứa một đoạn chất lượng thấp, và một read có trung bình thấp có thể phần lớn vẫn ổn. Với quyết định cắt tỉa, profile theo base thường hữu ích hơn một con số trung bình, vì nó cho thấy chất lượng giảm ở đâu.

Chất lượng còn tương quan dọc read: lỗi ở một chu kỳ làm base kế tiếp khó gọi hơn, nên các base chất lượng thấp có xu hướng thành cụm thay vì xuất hiện độc lập. Tương quan đó là một lý do một đoạn Q20 liên tiếp được xử lý khác với vài base Q20 rải rác.

## Ước lượng đến từ đâu

Phred được giới thiệu cho dữ liệu vết Sanger, nơi bộ gọi base kết hợp khoảng cách đỉnh, hình dạng và cường độ tín hiệu thành một ước lượng lỗi (Ewing et al., 1998; Ewing & Green, 1998). Các thiết bị sequencing-by-synthesis dùng ý tưởng tương tự: cường độ huỳnh quang, độ tách màu và mô hình tín hiệu được khớp tạo ra xác suất cho từng base. Điểm được hiệu chuẩn trên dữ liệu tham chiếu, nhưng vẫn là ước lượng của mô hình.

Hai hệ quả thực tế. Thứ nhất, thiết bị cũ có thể báo giá trị chất lượng đã chia bin, nên khác biệt nhỏ giữa các vị trí không phải khác biệt đo được. Thứ hai, điểm từ các nền tảng hoặc phiên bản bộ gọi base khác nhau không hoán đổi trực tiếp được; hãy so trong cùng lượt chạy trước khi so giữa các lượt.

## Dùng ngưỡng mà không đọc quá mức

Cắt tỉa ở Q20 hoặc Q30 là mặc định hợp lý trong nhiều pipeline, nhưng ngưỡng là một đánh đổi: cắt mạnh loại bỏ base thật và làm read ngắn hơn, có thể giảm khả năng mapping. Chất lượng giảm dần ở đầu 3′ là bình thường trên nhiều nền tảng; giảm đột ngột tại một vị trí cố định thường chỉ đến adapter read-through hoặc điểm kết thúc của đoạn chèn chứ không phải vấn đề hoá học chung.

Cũng nên nói rõ đang báo con số nào: chất lượng trung bình trên toàn bộ base, trung bình trên các read giữ lại, hay tỉ lệ base trên Q30. Đây là các tóm tắt khác nhau và chúng có thể đi theo hướng khác nhau sau khi cắt tỉa.

## Thực hành

Bản script đổi thang Q10–Q40 sang xác suất lỗi, rồi giải mã một chuỗi chất lượng theo cách một trình đọc FASTQ làm:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/phred.py
```

Đầu ra dự kiến:

```text
score  P(error)  accuracy
Q10    0.1        90.00%
Q20    0.01       99.00%
Q30    0.001      99.90%
Q40    0.0001     99.99%

quality string: IIII5555####
base Q:         40 40 40 40 20 20 20 20 2 2 2 2
mean Q:         20.7
bases >= Q30:   4/12 (33.3%)
```

Cần chú ý:

- Mỗi mười điểm Q chia xác suất lỗi cho mười: Q20 là 1 lỗi trên 100, Q30 là 1 trên 1.000.
- Ký tự là ASCII trừ 33: `I` (73) là Q40, `5` (53) là Q20, `#` (35) là Q2 — thang bắt đầu ở Q2, không phải Q0.
- Q trung bình (20.7) và tỉ lệ base trên Q30 (33.3%) tóm tắt cùng mười hai base theo hai cách khác nhau; hãy nói rõ đang báo con số nào.
- Base Q30 có 99.9% khả năng đúng theo mô hình của bộ gọi base, không phải được bảo đảm đúng.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Ewing, B., Hillier, L., Wendl, M. C. & Green, P. (1998). Base-calling of automated sequencer traces using phred. I. Accuracy assessment. *Genome Research*, 8, 175–185. [doi:10.1101/gr.8.3.175](https://doi.org/10.1101/gr.8.3.175)
- Ewing, B. & Green, P. (1998). Base-calling of automated sequencer traces using phred. II. Error probabilities. *Genome Research*, 8, 186–194. [doi:10.1101/gr.8.3.186](https://doi.org/10.1101/gr.8.3.186)
- Illumina (2011). Quality scores for next-generation sequencing. Technical note. [www.illumina.com](https://www.illumina.com/documents/products/technotes/technote_Q-Scores.pdf)
- Ledergerber, C. & Dessimoz, C. (2011). Base-calling for next-generation sequencing platforms. *Briefings in Bioinformatics*, 12, 489–497. [doi:10.1093/bib/bbq077](https://doi.org/10.1093/bib/bbq077)

- Ảnh bìa: [Phred Figure 1](https://commons.wikimedia.org/wiki/File:Phred_Figure_1.jpg) — Phred authors, Wikimedia Commons, phạm vi công cộng
