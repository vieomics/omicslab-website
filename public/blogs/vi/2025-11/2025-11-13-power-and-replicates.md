---
slug: power-and-replicates
title: "Power và số lần lặp: bao nhiêu mẫu là đủ"
description: "Power là xác suất phát hiện một hiệu ứng có độ lớn cho trước. Nó phụ thuộc vào biến thiên sinh học, hiệu ứng cần tìm và số mẫu độc lập, không chỉ vào độ sâu giải trình tự."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/power-and-replicates-cover.jpg
---

:::info
Power là xác suất một nghiên cứu phát hiện được một hiệu ứng có độ lớn cho trước, nếu hiệu ứng đó là thật. Đây không phải thuộc tính riêng của công nghệ: power phụ thuộc vào biến thiên sinh học giữa các mẫu, độ lớn hiệu ứng cần phát hiện, số lần lặp độc lập và tỷ lệ dương tính giả mà phân tích chấp nhận. Một tính toán power thực hiện trước khi lấy mẫu có thể thay đổi thiết kế; một tính toán làm sau khi đã có kết quả phần lớn chỉ nhắc lại kết quả đó.
:::

## Power là gì, và không là gì

Power là xác suất một kiểm định bác bỏ giả thuyết null khi giả thuyết thay thế đúng tại một độ lớn hiệu ứng xác định. Mục tiêu thường dùng là 0,80, nghĩa là có một phần năm khả năng bỏ sót một hiệu ứng thật có độ lớn đó. Power không phải thuộc tính của nền tảng giải trình tự: nó là thuộc tính của thiết kế, hiệu ứng, phương sai và mức alpha cùng lúc. Một tính toán thực hiện sau khi dữ liệu đã được phân tích, dùng hiệu ứng quan sát được, đóng góp rất ít; đó là một phép biến đổi của p-value và không cho người đọc biết nghiên cứu có được thiết kế đủ mạnh hay không.

## Lặp sinh học và lặp kỹ thuật

Một mẫu sinh học độc lập là một cá thể, mẻ nuôi, ô thí nghiệm hoặc lần tách chiết mới. Lặp kỹ thuật đo lại cùng một vật liệu. Lặp kỹ thuật làm giảm sai số đo và có thể làm thư viện chính xác hơn, nhưng không ước lượng biến thiên giữa các mẫu. Giá trị n trong tính toán power là số đơn vị sinh học độc lập, không phải số lane, flow cell hay phản ứng PCR. Trong nghiên cứu đơn bào, phân biệt này vẫn giữ nguyên: hàng nghìn tế bào từ một người hiến không thay thế cho nhiều người hiến khi câu hỏi là về biến thiên giữa các người hiến.

## Ước lượng phương sai từ đâu

Power phụ thuộc vào một phương sai thường chưa biết trước nghiên cứu. Một thí nghiệm thí điểm, một bộ dữ liệu công khai từ mô tương tự hoặc một nghiên cứu trước có thể cung cấp giá trị khởi đầu, nhưng mỗi nguồn đều có giới hạn. Phân tích RNA-seq thường dùng độ phân tán negative binomial; nghiên cứu microbiome có thể dùng một thước đo dựa trên khoảng cách hoặc mô hình Dirichlet-multinomial. Ước lượng này nên được coi là không chắc chắn: với ít mẫu thí điểm, bản thân phương sai đã không chính xác, và một thiết kế vừa đủ power tại giá trị điểm thường sẽ thiếu power trong thực tế. Tăng phương sai giả định, hoặc trình bày một khoảng kịch bản, trung thực hơn một con số duy nhất.

## Hiệu ứng đáng để phát hiện

Tính toán power cần một độ lớn hiệu ứng, và khác biệt nhỏ nhất có ý nghĩa sinh học là một phán đoán khoa học. Một hiệu ứng chuẩn hoá như Cohen's d giúp so sánh các nghiên cứu nhưng có thể che khuất thang đo của phép đo. Với dữ liệu biểu hiện, fold change cùng với độ phân tán thường dễ diễn giải hơn; với dữ liệu quần xã vi sinh, hiệu ứng có thể là dịch chuyển của một khoảng cách hoặc độ phổ biến của một taxon. Đường cong power trên một khoảng hiệu ứng hữu ích hơn một con số, vì chúng cho thấy power giảm nhanh thế nào khi hiệu ứng thật nhỏ hơn kỳ vọng.

## Những lựa chọn thiết kế giúp tăng power

Thiết kế bắt cặp hoặc chia khối loại bỏ biến thiên giữa các đối tượng khỏi so sánh và có thể tăng power mà không cần thêm mẫu. Cân bằng các nhóm qua lô, lượt giải trình tự và ngày xử lý giúp biến thiên kỹ thuật không bị nhầm với sinh học. Đo lặp và ngẫu nhiên hoá cẩn thận có ích khi thiết kế cho phép. Tăng độ sâu giải trình tự cải thiện độ chính xác của từng mẫu, nhưng khi tính không đồng nhất sinh học chiếm ưu thế thì nó không thay thế việc lặp. Lợi ích rẻ nhất thường đến từ việc loại bỏ một nguồn biến thiên, không phải từ việc đọc thêm.

| Nguồn biến thiên | Thêm lặp sinh học | Tăng độ sâu giải trình tự | Thêm lặp kỹ thuật |
|---|---|---|---|
| Sinh học giữa các mẫu | Có | Không | Không |
| Chuẩn bị thư viện | Một phần | Không | Có |
| Lấy mẫu khi giải trình tự | Không | Có | Có |
| Lô hoặc địa điểm | Chỉ khi trải đều qua các nhóm | Không | Không |

*Bảng 1 — Loại lặp nào làm giảm mỗi nguồn biến thiên.*

:::info
**Đang lên kế hoạch nghiên cứu?** Omicslab hỗ trợ thiết kế, power và phân tích trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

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

## Tài liệu tham khảo

1. Hart, S. N., Therneau, T. M., Zhang, Y., Poland, G. A. & Kocher, J.-P. (2013). Calculating sample size estimates for RNA sequencing data. *Journal of Computational Biology*, 20, 970–978. https://doi.org/10.1089/cmb.2012.0283
2. Schurch, N. J. và cộng sự (2016). How many biological replicates are needed in an RNA-seq experiment and which differential expression tool should you use? *RNA*, 22, 839–851. https://doi.org/10.1261/rna.053959.115
3. Kelly, B. J. và cộng sự (2015). Power and sample-size estimation for microbiome studies using pairwise distances and PERMANOVA. *Bioinformatics*, 31, 2461–2468. https://doi.org/10.1093/bioinformatics/btv183
4. Button, K. S. và cộng sự (2013). Power failure: why small sample size undermines the reliability of neuroscience. *Nature Reviews Neuroscience*, 14, 365–376. https://doi.org/10.1038/nrn3475

- Ảnh bìa: [Blank white polyhedral dice in a row, softly lit](https://commons.wikimedia.org/wiki/File:Blank_white_polyhedral_dice_in_a_row,_softly_lit.jpg) — Trey Jones, Wikimedia Commons, CC0
