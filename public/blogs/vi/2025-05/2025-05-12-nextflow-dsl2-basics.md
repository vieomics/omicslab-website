---
slug: nextflow-dsl2-basics
title: "Nextflow DSL2: module, kênh và process"
description: "DSL2 cho phép lắp ghép pipeline Nextflow từ module, process và kênh thay vì một script dài. Bài viết mô tả cấu trúc, các mẫu kênh chúng tôi dùng và những lỗi thường gặp."
tags: [nextflow, article]
authors: [vieomics]
image: ./imgs/nextflow-dsl2-basics-cover.jpg
---

:::info
Cú pháp DSL2 của Nextflow cho phép viết pipeline thành một tập module thay vì một script duy nhất. Process bọc một lệnh, kênh mang giá trị giữa các process, và workflow khai báo cách chúng nối với nhau. Cấu trúc này giúp pipeline dễ đọc và dễ tái sử dụng hơn, nhưng không tự bảo đảm yêu cầu tài nguyên hợp lý, container được ghim hay đầu vào được kiểm tra; đó vẫn là những lựa chọn phải nêu rõ.
:::

## Process bọc một lệnh

Mỗi process nên chạy một công cụ hoặc một bước có ranh giới rõ ràng. Đầu vào và đầu ra được khai báo dưới dạng kênh, còn các directive như `cpus`, `memory`, `container` và `publishDir` mô tả tác vụ. Process nhỏ dễ kiểm thử hơn, và Nextflow có thể cache từng process độc lập. Khi một process chạy ba công cụ liên tiếp, lỗi ở công cụ thứ ba làm mất kết quả của hai công cụ đầu, và cache không dùng lại được sau khi sửa bất kỳ công cụ nào.

## Kênh mang luồng dữ liệu

Kênh là các cạnh của đồ thị. Kênh giá trị mang một mục, ví dụ đường dẫn genome tham chiếu; kênh hàng đợi mang một mục cho mỗi mẫu. Các toán tử như `map`, `join`, `groupTuple` và `collect` định hình lại chúng. Nhiều lỗi trông như lỗi lệnh thực chất là lỗi kênh: khóa không khớp trong `join` tạo ra kênh rỗng, và kênh rỗng có thể khiến process chạy không lần nào mà lượt chạy vẫn kết thúc bình thường. Chúng tôi kiểm tra nội dung kênh khi pipeline xong nhanh một cách đáng ngờ.

## Module và subworkflow

Module là một tệp chứa một process, được đưa vào workflow bằng `include { FASTQC } from './modules/fastqc'`. Subworkflow nhóm nhiều module thành một bước có tên. nf-core duy trì một bộ module và subworkflow lớn với giao diện chung: map `meta`, tệp đầu vào và kênh phiên bản. Dùng lại giúp bớt viết wrapper, nhưng revision được ghim vẫn quan trọng, vì giao diện module thay đổi và một include không ghim có thể hành xử khác sau khi cập nhật.

## Cấu hình nằm ngoài script

Những thiết lập khác nhau giữa máy cá nhân và cụm tính toán nên nằm trong profile của `nextflow.config`. Container, executor, hàng đợi và tài nguyên mặc định khi đó có thể thay đổi mà không sửa mã process. Tệp `nextflow_schema.json` bắt các tham số thiếu hoặc sai định dạng trước khi tác vụ đầu tiên bắt đầu. Chúng tôi vẫn giữ một tệp tham số cho mỗi lượt chạy, vì cờ dòng lệnh dễ thất lạc và khó trích dẫn trong phần phương pháp.

## Những lỗi thường gặp

Các vấn đề lặp lại gồm process ghi vào đường dẫn mà `publishDir` cũng quản lý, hai process dùng chung tag và ghi đè đầu ra, container tham chiếu bằng `latest`, và yêu cầu tài nguyên không khớp với công cụ. Một process có thể xin bốn CPU trong khi công cụ chỉ dùng một, hoặc xin quá ít bộ nhớ và bị executor kill. `-resume` chỉ hữu ích khi đầu vào, script và container không đổi, thêm một lý do để tham chiếu image bằng digest.

| Thành phần | Vai trò | Lỗi thường gặp |
|---|---|---|
| Process | Một lệnh với đầu vào, đầu ra và tài nguyên được khai báo | Nhiều công cụ trong một script block |
| Kênh | Mang giá trị hoặc tệp giữa các process | Cho rằng đầu vào rỗng sẽ dừng lượt chạy |
| Module | Tệp process tái sử dụng với giao diện ổn định | Include revision không được ghim |
| Workflow | Khai báo kết nối và subworkflow | Giấu cấu hình trong script |

*Bảng 1 — Bốn thành phần DSL2 chúng tôi dùng và lỗi mà mỗi thành phần dễ gặp.*

## Thực hành

Pipeline có hai process và cố tình không dùng công cụ nào: `COUNT_READS` khai báo input/output đường dẫn, `SUMMARY` nhận channel đầu ra. Nếu phần nối này rõ, việc thay script đơn giản bằng công cụ trong container chỉ là thao tác cơ học.

![Quy trình: FASTQ vào COUNT_READS, channel tới SUMMARY, in tóm tắt](./imgs/nextflow-workflow.svg)

*Hình — Toán tử pipe giữa các process là ý tưởng DSL2; phần shell bên trong chỉ là phụ.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/nextflow-dsl2-example
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/reads.fastq
nextflow run main.nf --reads data/reads.fastq -with-trace results/trace.txt
```

Đầu ra console kết thúc bằng:

```text
reads   300

[SUCCESS] completed=2 failed=0 cached=0
```

Chạy lần hai với `-resume`, Nextflow báo `cached=2`: cả hai task được dùng lại vì input và script không đổi. Cache đó là thứ khiến pipeline khởi động lại được sau lỗi.

Ví dụ đầy đủ: [nextflow-dsl2-example](https://github.com/vieomics/solutions/tree/main/nextflow-dsl2-example).

## Trên nền tảng

[Danh mục module nf-core](https://nf-co.re/modules) là tài liệu tham chiếu hữu ích cho giao diện process, còn [bộ sưu tập pipeline nf-core](https://nf-co.re/pipelines) cho thấy cách các module được lắp thành workflow hoàn chỉnh. Omicslab chạy pipeline nf-core và DSL2 tùy chỉnh dưới dạng tác vụ CPU hoặc GPU, với image container được ghim cho từng lượt chạy.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành lượt chạy CPU và GPU với phiên bản và manifest được ghim. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Di Tommaso P và cộng sự (2017), *Nature Biotechnology* 35(4):316–319 — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels PA và cộng sự (2020), *Nature Biotechnology* 38(3):276–278 — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Tài liệu Nextflow, cú pháp DSL2 — [nextflow.io/docs/latest/dsl2.html](https://www.nextflow.io/docs/latest/dsl2.html)
