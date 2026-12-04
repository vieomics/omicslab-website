---
slug: fastq-format
title: "Định dạng FASTQ: bốn dòng một read, và mỗi dòng chứa gì"
description: "Một bản ghi FASTQ gồm bốn dòng: header, trình tự, dấu phân cách và chuỗi chất lượng. Cách đọc, cách mã hoá chất lượng, và vì sao công cụ theo dòng giả định một cấu trúc có thể bị phá vỡ."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/fastq-format-cover.jpg
---

:::info
FASTQ là định dạng đầu ra thường gặp của giải trình tự đọc ngắn. Mỗi read gồm bốn dòng: header bắt đầu bằng `@`, trình tự, dấu phân cách bắt đầu bằng `+`, và một ký tự chất lượng cho mỗi base. Dòng thứ tư là điều làm FASTQ khác FASTA: nó lưu một giá trị tin cậy cho từng base.
:::

## Một bản ghi

```text
@A00123:45:H7G2LDSX2:1:1101:1000:2000 1:N:0:ACGTACGT
GATCACAGTCTACACTGCTCACTCCAACCCCGGCCCCTGAGTCCGAGGAGAGGGTGCTTC
+
IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII
```

Bốn dòng là:

1. **Header** — bắt đầu bằng `@` và định danh read. Header Illumina thường mang thiết bị, lượt chạy, flow cell, lane, tile và toạ độ, tiếp theo là số read (`1` hoặc `2`) và read có qua lọc hay không.
2. **Trình tự** — các base được gọi, viết theo chiều 5′ đến 3′.
3. **Dấu phân cách** — bắt đầu bằng `+` và có thể lặp lại header, nhưng phần lớn pipeline để trống.
4. **Chất lượng** — một ký tự cho mỗi base, cùng thứ tự với trình tự.

Dòng trình tự và dòng chất lượng phải cùng độ dài. Đó là phép kiểm tra đầu tiên của hầu hết parser, vì một bản ghi bị cắt sẽ làm mọi bản ghi sau lệch một dòng.

## Ký tự chất lượng mã hoá gì

Mỗi ký tự chất lượng là một ký tự ASCII được dịch bởi một offset. Dữ liệu Illumina hiện đại dùng Phred+33: ký tự `I` là ASCII 73, nên điểm là 73 − 33 = 40, tức Q40. Dữ liệu cũ có thể dùng Phred+64, và điểm Solexa dùng thang khác. Trộn tệp có offset khác nhau tạo ra giá trị chất lượng trông hợp lý nhưng sai.

Bản thân điểm Phred được định nghĩa trong một bài riêng; điểm quan trọng ở đây là dòng chất lượng không phải văn bản để đọc, mà là một mảng số được mã hoá thành ký tự.

![Điểm Phred trung bình theo từng vị trí base của hai mate và fragment composite](./imgs/fastq-per-read-quality-profile.jpg)

*Hình 1 — Dòng chất lượng được giải mã và vẽ lại: điểm Phred trung bình tại từng vị trí base, kèm giá trị 25 và 75 phân vị làm thanh sai số, cho hai mate của một cặp (hai panel trái và phải) và cho fragment composite mà chúng chồng lên nhau. Trong dữ liệu này, từ một lượt chạy Illumina 143 bp, chất lượng giữ gần mức cao ở đầu read, giảm dần về phía hai đầu và thấp hơn ở mate thứ hai. Từ Hình 3 của Rodrigue et al. (2010), [PLOS ONE 5(8):e11840](https://doi.org/10.1371/journal.pone.0011840), CC BY 3.0; tệp ảnh từ [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unlocking-Short-Read-Sequencing-for-Metagenomics-pone.0011840.g003.jpg).*

## Các biến thể phá vỡ giả định bốn dòng

Bố cục bốn dòng là quy ước, không phải bảo đảm. Một số điều có thể khác:

- **Trình tự bị xuống dòng.** Một số công cụ ghi trình tự dài trên nhiều dòng; parser giả định đúng bốn dòng sẽ mất đồng bộ.
- **Header hoặc chú thích nhiều dòng.** Hiếm, nhưng có ở một số công cụ.
- **Tệp paired-end xen kẽ.** Read 1 và read 2 luân phiên, vẫn bốn dòng mỗi read, nhưng cặp được xác định theo vị trí.
- **Tệp nén.** `.fastq.gz` phổ biến; nên giải nén trực tiếp khi đọc thay vì ghi bản không nén.

Đó là lý do các lệnh một dòng như `awk 'NR%4==2'` chạy đúng trên FASTQ sạch và sai âm thầm trên bản ghi bị xuống dòng. Các công cụ hiểu định dạng, như SeqKit, an toàn hơn khi đầu vào không do mình kiểm soát (Shen et al., 2016).

## Vì sao định dạng quan trọng ở hạ nguồn

Header mang định danh read và, với paired-end, số mate. Công cụ cắt tỉa dùng nó để giữ cặp đi cùng nhau; aligner dùng nó để gán read vào mẫu; đánh dấu duplicate dùng toạ độ nhúng trong đó. Một header bị sửa hoặc cắt có thể phá cặp mà không đổi trình tự.

![Điểm Phred trung bình và xác suất lỗi dọc fragment composite tạo bởi chồng hai mate](./imgs/fastq-paired-end-composite-quality.jpg)

*Hình 2 — Vì sao số mate trong header quan trọng với dòng chất lượng: khi read 1 và read 2 chồng nhau, điểm Phred trung bình và xác suất lỗi tương ứng có thể vẽ dọc fragment composite ở ba độ dài (143, 180 và 250 bp). Phần giữa của composite lấy dữ liệu từ cả hai mate, hai đầu chỉ từ một, nên hồ sơ chất lượng thường được đọc theo từng mate hơn là theo fragment. Từ Hình 5 của Rodrigue et al. (2010), [PLOS ONE 5(8):e11840](https://doi.org/10.1371/journal.pone.0011840), CC BY 3.0; tệp ảnh từ [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unlocking-Short-Read-Sequencing-for-Metagenomics-pone.0011840.g005.jpg).*

Với ví dụ nhỏ, viết FASTQ bằng tay là ổn. Với dữ liệu thật, hãy kiểm tra cấu trúc bản ghi một lần ở đầu pipeline và dừng sớm nếu nó không đúng.

## Thực hành

Ví dụ parse ba bản ghi 16 bp được nhúng sẵn và in lại từng bản ghi theo cách một parser thấy, nên cấu trúc bốn dòng hiện ra từng dòng một.

![Quy trình: FASTQ tổng hợp, kịch bản đo lường, bảng](./imgs/fundamental-workflow.svg)

*Hình — Ví dụ gồm ba bước: một FASTQ ba bản ghi được nhúng trong script, parse bốn dòng một lần, và in ra header, trình tự và chuỗi chất lượng.*

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/inspect_fastq.py
```

Đầu ra dự kiến:

```text
--- record 1
header   A00123:45:H7G2LDSX2:1:1101:1000:2000 1:N:0:ACGTACGT
sequence GCTAAAGACAATTACA
quality  IIIIIIIIIIIIIIII
length   16 bp
--- record 2
header   A00123:45:H7G2LDSX2:1:1101:1001:2001 1:N:0:ACGTACGT
sequence GATCACAGTCTACACT
quality  55555IIIIIIIIIII
length   16 bp
--- record 3
header   A00123:45:H7G2LDSX2:1:1101:1002:2002 1:N:0:ACGTACGT
sequence AGATCGGAAGAGCACA
quality  IIIIIIII########
length   16 bp

3 records; sequence and quality lengths match in all of them
```

Cần chú ý:

- Header là dòng duy nhất bắt đầu bằng `@`; dấu phân cách vẫn là `+` trống.
- Dòng trình tự và dòng chất lượng đều 16 ký tự — phép kiểm tra độ dài mà hầu hết parser chạy đầu tiên.
- Ở bản ghi 3, chất lượng rơi xuống `#` (Q2) trong sáu base cuối: mỗi ký tự ASCII cho một base, theo thứ tự trình tự.
- Một bản ghi có độ dài không bằng nhau sẽ dừng parser thay vì làm lệch mọi bản ghi sau.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Cock, P. J. A., Antao, T., Chang, J. T. et al. (2009). Biopython: freely available Python tools for computational molecular biology and bioinformatics. *Bioinformatics*, 25, 1422–1423. [doi:10.1093/bioinformatics/btp163](https://doi.org/10.1093/bioinformatics/btp163)
- Shen, W., Le, S., Li, Y. & Hu, F. (2016). SeqKit: a cross-platform and ultrafast toolkit for FASTA/Q file manipulation. *PLOS ONE*, 11, e0163962. [doi:10.1371/journal.pone.0163962](https://doi.org/10.1371/journal.pone.0163962)
- Andrews, S. FastQC: a quality control tool for high throughput sequence data. [bioinformatics.babraham.ac.uk/projects/fastqc](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/)

- Ảnh bìa: [Sanger sequencing read display](https://commons.wikimedia.org/wiki/File:Sanger_sequencing_read_display.png) — Loris, Wikimedia Commons, phạm vi công cộng
