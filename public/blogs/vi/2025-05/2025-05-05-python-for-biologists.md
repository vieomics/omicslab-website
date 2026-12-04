---
slug: python-for-biologists
title: "Python cho nhà sinh học: những phần thực sự cần"
description: "Phần lớn công việc tin sinh học bằng Python chỉ dùng một tập con nhỏ của ngôn ngữ — đọc tệp, giữ mẫu trong dictionary, các thư viện khoa học và môi trường được ghim phiên bản. Bài viết mô tả tập con đó và chỗ các script thường gặp sự cố."
tags: [genomics, reproducibility, article]
authors: [vieomics]
image: ./imgs/python-for-biologists-cover.jpg
---

:::info
Python xuất hiện ở hầu hết nhóm tin sinh học, nhưng phần ngôn ngữ dùng hằng ngày rất nhỏ: đọc tệp, giữ mẫu trong dictionary, gọi các thư viện như NumPy, pandas, Biopython, và viết script chạy không cần giám sát. Học toàn bộ ngôn ngữ không phải bước thực dụng đầu tiên. Theo trải nghiệm của chúng tôi, script hỏng về sau thường là script bỏ qua xử lý tệp, ghim phiên bản hoặc mã thoát — chứ không phải script thiếu một tính năng nâng cao nào đó.
:::

## Bắt đầu từ tập con thực sự làm việc

Vốn từ đủ để viết script tin sinh học gói gọn trong một trang: list và dictionary, phương thức chuỗi và slicing, vòng lặp, `with open(...)`, hàm, và vài ngoại lệ. Dictionary là cấu trúc quan trọng nhất, vì nó map tên mẫu sang giá trị, số đếm hoặc đường dẫn một cách trực tiếp. Xử lý chuỗi cũng gần như quan trọng, vì header record, tên gene và tên tệp đều được phân tích chứ không được gõ lại. Comprehension và unpacking tiết kiệm dòng, nhưng với mã dùng chung, một vòng lặp đồng nghiệp đọc không phải dừng lại thường là lựa chọn tốt hơn.

## Tệp phần lớn là văn bản, và record lặp lại

Hầu hết đầu vào — FASTA, FASTQ ([định dạng FASTQ](/blogs/fastq-format)), GTF, VCF, kết quả BLAST — là văn bản theo dòng. Mô hình đảm nhiệm phần lớn công việc này là lặp: đọc một record, xử lý, giải phóng, và không bao giờ nạp cả tệp lớn vào bộ nhớ. Một parser FASTA chỉ vài dòng gom dòng header và dòng trình tự; tự viết một lần là bài học hữu ích, và sau đó nên chuyển sang parser được bảo trì. Một chi tiết hay gây rắc rối âm thầm là ký tự kết thúc dòng và dòng trống cuối tệp giữa các hệ thống khác nhau — nên kiểm tra một lần thay vì giả định là không có.

## Chọn thư viện khoa học trước khi tự viết logic

Viết lại một phép tính mà thư viện đã cung cấp là nguồn lỗi phổ biến. NumPy lo phép tính vector hóa và số ngẫu nhiên; pandas lo bảng số đếm và phép join; Biopython cung cấp parser và wrapper cho các định dạng và công cụ phổ biến. Theo thử nghiệm của chúng tôi, quy tắc thực dụng rất đơn giản: nếu một bước là thống kê, dạng bảng hoặc định dạng tệp chuẩn, hãy tìm thư viện trước. Các thư viện đó cũng được kiểm thử rộng hơn bất kỳ script của một nhóm riêng nào, và điều đó tự nó đã là lý do.

## Script chạy lần thứ hai nên hoạt động như chương trình

Một tệp chạy được khi dán từng dòng vào trình thông dịch chưa phải là script. Một chương trình nhận tham số, kiểm tra tham số, và báo lỗi bằng mã thoát khác 0, để scheduler và wrapper nhận ra. Phân tích tham số bằng `argparse`, in một dòng hướng dẫn ngắn, và thoát bằng mã khác 0 khi thiếu tệp là thói quen nhỏ, nhưng quan trọng hơn phong cách khi script tham gia pipeline. Ghi kết quả ra standard output và để ghi chú tiến trình ở standard error cũng giữ cho kết quả nối ống được.

## Ghim trình thông dịch, không chỉ các gói

Script chạy trên Python 3.10 có thể hành xử khác trên 3.12, và khác biệt hiếm khi nằm ở trình thông dịch một mình — phiên bản thư viện quan trọng không kém. Ghi phiên bản trình thông dịch, danh sách phụ thuộc và cách dựng môi trường thuộc về script, như với bất kỳ hồ sơ phân tích nào khác. Trong tài liệu Python, tài liệu ngôn ngữ và thư viện mô tả hành vi theo từng phiên bản — đáng kiểm tra khi một kết quả cần được bảo vệ về sau.

| Kỹ năng | Dùng để | Lỗi thường gặp |
|---|---|---|
| Dictionary | Map tên mẫu hoặc gene sang giá trị | Dựng lại tệp mapping bằng tay |
| Lặp tệp | Parse FASTA, GTF, VCF theo dòng | Nạp cả tệp lớn vào bộ nhớ |
| Thư viện khoa học | Số đếm, thống kê, phân tích trình tự | Tự viết lại thứ thư viện đã có |
| Thói quen script | Tham số, mã thoát, stderr | Tệp chỉ chạy được khi dán tương tác |
| Môi trường | Trình thông dịch và phụ thuộc ghim phiên bản | `python` không ghim trên cluster |

*Bảng 1 — Tập con Python đảm nhiệm phần lớn công việc tin sinh học, và lỗi mà mỗi mục thường ngăn được.*

:::info
**Đang xây quy trình cho nhóm?** Omicslab vận hành và tài liệu hóa pipeline cho dự án riêng. [Liên hệ](/contact) để trao đổi.
:::

## Thực hành

Script cố tình ngắn: một generator đọc FASTQ từng bản ghi, một hàm tính GC, đầu ra là TSV mở được bằng mọi công cụ. Read tạo ra có hai nhóm GC, nên bảng có quy luật để kiểm tra.

![Quy trình: bản ghi FASTQ qua generator tới bảng GC](./imgs/python-workflow.svg)

*Hình — Generator là toàn bộ ý tưởng: bản ghi được yield, không lưu cả tệp.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/python-for-biologists
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/reads.fastq
python bin/gc.py data/reads.fastq > results/gc.tsv
```

Các dòng đầu dự kiến:

```text
read    length  gc
read_0  100     0.320
read_1  100     0.670
read_2  100     0.280
```

Read chẵn quanh 0.30, read lẻ quanh 0.60 vì generator dùng hai độ lệch GC. Nếu tệp của bạn cho một cột phẳng, độ lệch không nằm trong dữ liệu — kiểm tra generator trước script.

Ví dụ đầy đủ: [python-for-biologists](https://github.com/vieomics/solutions/tree/main/python-for-biologists).

## Tài liệu tham khảo

- Python Software Foundation, *The Python Language Reference and Library Reference* (tài liệu Python 3) — [docs.python.org/3](https://docs.python.org/3/)
- Harris CR và cộng sự (2020), *Nature* 585(7825):357–362 — [doi:10.1038/s41586-020-2649-2](https://doi.org/10.1038/s41586-020-2649-2)
- Cock PJA và cộng sự (2009), *Bioinformatics* 25(11):1422–1423 — [doi:10.1093/bioinformatics/btp163](https://doi.org/10.1093/bioinformatics/btp163)
- Sandve GK và cộng sự (2013), *PLoS Computational Biology* 9(10):e1003285 — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
