---
slug: samplesheet-design
title: "Thiết kế sample sheet chịu được dữ liệu thực tế"
description: "Sample sheet nối tệp với ý nghĩa. Mỗi thư viện một dòng, định danh ổn định và một schema có thể kiểm tra giúp tránh phần lớn lỗi chỉ lộ ra sau nhiều tháng."
authors: [vieomics]
tags: [data-governance, article]
image: ./imgs/samplesheet-design-cover.jpg
---

:::info
Sample sheet là cầu nối giữa tệp và ý nghĩa. Nó ánh xạ từng cặp FASTQ sang một mẫu, một điều kiện và một lô; pipeline đọc nó, và con người đọc lại sau nhiều tháng. Phần lớn lỗi không phải lỗi tính toán: một định danh bị lặp, một tệp bị đổi tên, một ngày bị bảng tính tự chuyển kiểu. Mục tiêu thiết kế là một bảng mà script có thể kiểm tra và người đọc vẫn hiểu được.
:::

## Sample sheet phải mang gì

Ba loại thông tin thuộc về sample sheet: định danh (mẫu, thư viện, lần chạy), chi tiết kỹ thuật (tệp, độ dài đọc, strandedness, nền tảng) và thiết kế (điều kiện, lô, lặp, thời điểm). Chúng có thể nằm trong một tệp hoặc tách thành sổ đăng ký mẫu và bảng chạy, miễn là khoá nối được nêu rõ. Rắc rối đến từ bảng mà một dòng khi thì là mẫu, khi thì là một lần giải trình tự.

## Mỗi dòng là một thư viện

Nhiều pipeline nf-core, gồm rnaseq, mong đợi mỗi dòng là một thư viện giải trình tự, với đường dẫn `fastq_1` và `fastq_2` và cột `sample` có thể lặp lại. Nếu một mẫu được chạy trên hai lane, hai dòng cùng mã mẫu với giá trị thư viện khác nhau là đúng. Với rnaseq, gộp hai tệp vào một ô là không đúng: pipeline chỉ thấy một đường dẫn và dừng, hoặc chỉ đọc tệp đầu tiên. Với dữ liệu single-end, để trống `fastq_2` thay vì ghi "none". Một ô trống có một nghĩa; một chuỗi đánh dấu có thể mang nhiều nghĩa.

## Định danh không xê dịch

Mã mẫu nên được gán lúc thu mẫu và không bao giờ suy ra từ tên tệp, ngày tháng hay vị trí trong tủ đông. Tên tệp thay đổi khi dữ liệu được chuyển hệ thống, vị trí tủ đông được dùng lại, và ngày tháng có thể trùng. Một định danh ASCII ngắn, không dấu cách, tránh được một nhóm lỗi phân tích cú pháp; nên tránh số 0 ở đầu vì bảng tính có thể cắt mất. Giữ nhãn gốc — mã vạch ống, mã bệnh nhân, số hiện trường — trong một cột riêng, và quản lý ánh xạ đó bằng kiểm soát phiên bản. Nếu định danh buộc phải đọc được bằng mắt, hãy đặt phần mô tả ở cột khác thay vì mã hoá vào chính mã.

## Những cột nên chốt sớm

Mọi sheet đều cần mã mẫu và đường dẫn tệp. RNA-seq cần strandedness, vì bước đếm dùng nó để quyết định read đến từ mạch nào. Các cột thiết kế như điều kiện, thời điểm và lô không phải lúc nào pipeline cũng yêu cầu, nhưng chúng là lý do tồn tại của sheet. Ghi lô ngay cả khi lô không nằm trong mô hình: thông tin này rẻ khi thu thập và đắt khi phải dựng lại. Cột thư viện và thiết bị hữu ích khi cùng một mẫu xuất hiện nhiều lần.

| Cột | Bắt buộc | Vì sao có mặt |
|---|---|---|
| `sample` | Có | Nối tệp với thiết kế; có thể lặp giữa các thư viện |
| `fastq_1`, `fastq_2` | Có, `fastq_2` cho dữ liệu paired | Định vị read; không dùng wildcard hay nhiều đường dẫn trong một ô |
| `strandedness` | Với RNA-seq | Đặt quy tắc đếm; sai giá trị làm đổi việc gán gene |
| `condition` | Tuỳ thiết kế | Định nghĩa phép so sánh; giữ nhãn gốc và một mã ngắn |
| `batch` | Nên có | Ghi nhóm kỹ thuật đã biết, dù có đưa vào mô hình hay không |
| `library_id` | Nên có | Phân biệt các thư viện tạo từ cùng một mẫu |

*Bảng 1 — Bộ tối thiểu chúng tôi dùng; cột cụ thể tuỳ assay.*

## Làm cho sheet kiểm tra được bằng máy

Schema biến một quy ước thành một phép kiểm tra. Hướng dẫn quản lý dữ liệu coi tài liệu và kiểm tra là một phần của bộ dữ liệu, không phải việc làm sau (Michener, 2015; Goodman và cộng sự, 2014). Dự án nf-core công bố schema sample sheet khai báo cột bắt buộc, giá trị được phép và sự tồn tại của tệp; có thể áp dụng cách làm tương tự cho sheet nội bộ bằng một script kiểm tra nhỏ. Các phép kiểm tra nên chạy trước mỗi lần khởi động gồm mã thư viện duy nhất, cặp `fastq_2` hợp lệ, giá trị strandedness được phép và đường dẫn phân giải được từ thư mục làm việc.

Phần mềm bảng tính thêm những kiểu lỗi riêng. Tên gene như *MARCH1* và *SEPT2* có thể bị chuyển thành ngày, định danh dài mất độ chính xác, và dấu phẩy trong một trường có ngoặc kép có thể làm lệch mọi cột phía sau. Xuất sang CSV UTF-8 rồi đọc lại tệp sẽ bắt được một phần; schema bắt phần còn lại. Tránh ô gộp và nhiều dòng tiêu đề, và không dùng màu làm cách ghi duy nhất cho một điều kiện.

## Thực hành

Validator là script nhỏ nhưng mã hoá đúng các kiểm tra cần thiết: cột bắt buộc, tên mẫu duy nhất, đủ cặp read, và tệp có thật. Samplesheet ví dụ có một dòng đúng và ba lỗi thường gặp.

![Quy trình: samplesheet, validator, báo cáo và mã lỗi](./imgs/samplesheet-workflow.svg)

*Hình — Giá trị nằm ở mã thoát: pipeline nên dừng ở đây, không phải ba giờ sau.*

Samplesheet:

```text
sample,fastq_1,fastq_2,condition
S1,S1_R1.fastq.gz,S1_R2.fastq.gz,control
S1,S1b_R1.fastq.gz,S1b_R2.fastq.gz,treated
S2,S2_R1.fastq.gz,,treated
,S3_R1.fastq.gz,S3_R2.fastq.gz,control
```

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/samplesheet-validation
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/samplesheet.csv
python bin/validate.py data/samplesheet.csv --root data
```

Dự kiến:

```text
8 problem(s):
- line 2: file not found: S1_R1.fastq.gz
- line 3: duplicate sample S1
- line 4: only one mate given for S2
- line 5: empty sample name
```

Bốn trong tám lỗi là tệp thiếu vì ví dụ không tạo FASTQ. Bốn lỗi còn lại thuộc về samplesheet. Sửa xong, script in `samplesheet ok`.

Ví dụ đầy đủ: [samplesheet-validation](https://github.com/vieomics/solutions/tree/main/samplesheet-validation).

## Trên nền tảng

Omicslab chạy các pipeline nf-core, và sample sheet của chúng được kiểm tra trước khi khởi chạy. Sheet được lưu cùng lần chạy, nên liên kết giữa tệp và thiết kế vẫn còn sau phân tích. Với dự án mới, bắt đầu từ các cột đã được pipeline ghi tài liệu thường nhanh hơn tự tạo một định dạng nội bộ.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab hỗ trợ tổ chức, lưu trữ và archive dữ liệu genomics. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Michener, W. K. (2015). Ten simple rules for creating a good data management plan. *PLOS Computational Biology*, 11(10), e1004525. https://doi.org/10.1371/journal.pcbi.1004525
2. Goodman, A., Pepe, A., Blocker, A. W. và cộng sự (2014). Ten simple rules for the care and feeding of scientific data. *PLOS Computational Biology*, 10(4), e1003542. https://doi.org/10.1371/journal.pcbi.1003542
3. nf-core. (2025). *rnaseq: samplesheet*. Tài liệu nf-core. https://nf-co.re/rnaseq/usage#samplesheet

- Ảnh bìa: [ELISA TMB](https://commons.wikimedia.org/wiki/File:ELISA_TMB.jpg) — Ajpolino, Wikimedia Commons, CC0
