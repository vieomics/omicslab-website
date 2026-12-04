---
slug: shell-for-biologists
title: "Kỹ năng shell cho công việc tin sinh học"
description: "Shell sống lâu hơn mọi framework vì dữ liệu sequencing là các tệp, và cụm HPC giao tiếp bằng batch script. Bài viết đề cập những thói quen shell quan trọng trong tin sinh học: stream, công cụ văn bản nhỏ, script hỏng rõ ràng, và biết khi nào shell là công cụ sai."
tags: [genomics, reproducibility, article]
authors: [vieomics]
image: ./imgs/shell-for-biologists-cover.jpg
---

:::info
Dù nhóm chọn workflow manager nào, shell vẫn nằm bên dưới: lệnh được gọi bằng shell, job của scheduler là shell script, và tài liệu của mọi công cụ đều giả định một dòng lệnh. Với tin sinh học riêng, dữ liệu — FASTQ, GTF, VCF, bảng báo cáo — là văn bản trong các tệp lớn, đúng thứ mà các công cụ Unix cổ điển được định hình để xử lý. Theo trải nghiệm của chúng tôi, một bộ thói quen shell khiêm tốn đủ cho phần lớn công việc hằng ngày, và các sự cố lặp lại thường đến từ script tiếp tục chạy sau một lỗi chứ không phải từ việc thiếu kiến thức nâng cao.
:::

## Stream và công cụ nhỏ, không phải một chương trình lớn

Ý tưởng thiết kế đáng ghi nhớ là pipe: mỗi công cụ đọc một stream, biến đổi, và ghi ra stream. `grep` chọn dòng, `cut` và `awk` lấy cột, `sort` xếp thứ tự, `wc -l` đếm, `head` và `tail` xem thử. Một chuỗi ba bốn công cụ như vậy có thể đếm read, tách bảng theo điều kiện, hay tóm tắt một tệp log nhanh hơn thời gian mở tệp bằng trình soạn thảo. Không công cụ nào phức tạp, và đó chính là điểm — các phần nhỏ có thể kiểm tra riêng, ghép thành lệnh cũng dễ giải thích hơn trong phần phương pháp.

## Xử lý văn bản dạng bảng mà không nạp vào bộ nhớ

Nhiều câu hỏi lặp lại về dữ liệu sequencing là câu hỏi về cột: một dòng VCF có bao nhiêu trường, những mẫu nào xuất hiện trong GTF, tổng dung lượng của một bộ FASTQ. `awk -F'\t' '{print NF}' file.vcf | sort | uniq -c` trả lời câu đầu trong một dòng, trên tệp lớn hơn bộ nhớ nhiều. `zgrep`, `zcat` và process substitution mở rộng cùng mô hình sang tệp nén. Điều đáng học sớm là các công cụ này không kiểm tra tính hợp lệ của định dạng — một trường trong ngoặc kép chứa ký tự tab, hay một dòng header lọt vào giữa stream, sẽ lướt qua âm thầm, nên một lượt kiểm tra bằng `head` và `wc` đáng làm trước khi tin một con số đếm.

## Script hỏng phải rõ ràng

Phiên tương tác và script khác nhau ở một điểm quan trọng: script chạy khi không có bạn, nên lỗi phải dừng nó. `set -euo pipefail` ở đầu script khiến biến chưa đặt và lệnh thất bại thoát với lỗi thay vì tiếp tục. Đặt biến trong ngoặc kép (`"$file"`) ngăn khoảng trắng trong tên tệp tách thành nhiều tham số — tên tệp có khoảng trắng vẫn đến từ cộng tác viên. Thoát bằng mã khác 0 là thứ giúp scheduler hay workflow engine nhận ra một bước đã hỏng; script in lỗi rồi thoát mã 0 được ghi nhận là thành công — kết quả dễ gây hiểu nhầm nhất mà một pipeline có thể tạo ra, theo trải nghiệm của chúng tôi.

## Vòng lặp qua các mẫu và kỷ luật đặt tên

Phần lớn công việc tin sinh học là cùng một thao tác trên nhiều mẫu, đúng đất của vòng lặp `for` trong shell: `for f in data/*.fastq.gz; do ... done`. `basename` và parameter expansion biến tên tệp thành tên mẫu, và đây là nơi kỷ luật đặt tên trả lãi: samplesheet khớp tên tệp chính xác từng ký tự, không trùng định danh mẫu, không khoảng trắng thừa, loại bỏ cả một lớp sai lệch âm thầm khó truy vết về sau. Kiểm tra vòng lặp đã cho ra đúng số đầu ra (`ls out/* | wc -l`) là một hàng rào rẻ tiền.

## Biết khi nào shell là công cụ sai

Shell giỏi ở tệp và stream, và kém ở cấu trúc dữ liệu, thống kê, và mọi logic dài hơn khoảng một màn hình. Khi một script bắt đầu chất đống tệp tạm, phép tính cột hay trạng thái, chuyển logic đó sang Python hoặc R thường giảm lỗi. Sandve đặt điều này dưới quy tắc "tránh xử lý dữ liệu thủ công": một chương trình awk năm mươi dòng kèm chuỗi sửa sed đã đủ gần với thủ công để cùng một lời cảnh báo áp dụng.

| Thói quen | Điều nó mang lại | Điều gì hỏng nếu thiếu |
|---|---|---|
| Pipe các công cụ nhỏ | Các bước ghép được, kiểm tra được | Một lệnh mờ đục không ai kiểm chứng nổi |
| `set -euo pipefail` | Bước hỏng dừng script | Lỗi được ghi nhận là thành công |
| Biến trong ngoặc kép | Tên tệp có khoảng trắng sống sót | Một tệp lặng lẽ thành nhiều tham số |
| Kỷ luật đặt tên | Samplesheet khớp tên tệp | Sai lệch mẫu âm thầm ở phía sau |
| Biết giới hạn | Logic chuyển sang Python/R | Script awk năm mươi dòng không ai dám sửa |

*Bảng 1 — Những thói quen shell cho công việc tin sinh học, và lỗi mà mỗi thói quen ngăn được.*

:::info
**Đang xây quy trình cho nhóm?** Omicslab vận hành và tài liệu hóa pipeline cho dự án riêng. [Liên hệ](/contact) để trao đổi.
:::

## Thực hành

Ví dụ là một TSV ba dòng và một script. Nó tồn tại để chỉ hai thói quen gây phần lớn lỗi shell: tách theo tab bằng `IFS`, và đưa biến shell vào `awk` bằng `-v` thay vì ghép chuỗi để dựng chương trình.

![Quy trình: TSV qua vòng while và awk tới báo cáo](./imgs/shell-workflow.svg)

*Hình — `set -euo pipefail` là thứ biến một lỗi gõ im lặng thành bước thất bại.*

Dữ liệu:

```text
sample  reads
S1      120
S2      300
S3      85
```

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/shell-basics
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
bash bin/report.sh data/counts.tsv
```

Dự kiến:

```text
S1          120
S2          300
S3           85
total       505
samples=3 mean=168.3
```

`LC_ALL=C` được đặt trong script: nếu không, `printf %.1f` in `168,3` trên locale dùng dấu phẩy thập phân, và báo cáo đó sẽ lỗi khi được phân tích tiếp.

Ví dụ đầy đủ: [shell-basics](https://github.com/vieomics/solutions/tree/main/shell-basics).

## Tài liệu tham khảo

- Free Software Foundation, *GNU Bash Reference Manual* — [gnu.org/software/bash/manual](https://www.gnu.org/software/bash/manual/)
- IEEE và The Open Group, *IEEE Std 1003.1 — POSIX Shell Command Language* — [pubs.opengroup.org/onlinepubs/9699919799](https://pubs.opengroup.org/onlinepubs/9699919799/utilities/sh.html)
- The Turing Way Community (2022), *The Turing Way: A handbook for reproducible, ethical and collaborative research* — [doi:10.5281/zenodo.3233853](https://doi.org/10.5281/zenodo.3233853)
- Sandve GK và cộng sự (2013), *PLoS Computational Biology* 9(10):e1003285 — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
