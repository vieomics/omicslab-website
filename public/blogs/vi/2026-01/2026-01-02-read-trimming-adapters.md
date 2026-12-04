---
slug: read-trimming-adapters
title: "Cắt adapter và lọc chất lượng đọc: bỏ gì và giữ gì"
description: "Cắt adapter và lọc chất lượng loại bỏ những gì khỏi đọc giải trình tự, các mặc định phổ biến đến từ đâu, và vì sao thông số cắt cần được ghi trong phần phương pháp."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/read-trimming-adapters-cover.jpg
---

:::info
Đọc giải trình tự thô chứa nhiều hơn trình tự của mẫu: mảnh adapter ở đầu đọc, đoạn chất lượng thấp ở cuối, và những đọc quá ngắn để ánh xạ tin cậy. Cắt trimming loại bỏ một phần vật liệu này trước khi align, nhưng thông số là một lựa chọn có đánh đổi — cắt ít để lại artifact trong alignment, cắt nhiều làm mất dữ liệu thật. Bài viết này đi qua từng bước loại bỏ gì và các mặc định phổ biến đến từ đâu.
:::

<!--truncate-->

## Vì sao adapter xuất hiện trong đọc

Quy trình dựng thư viện fragment DNA và nối adapter vào hai đầu. Khi đoạn insert ngắn hơn độ dài đọc, máy giải trình tự tiếp tục đọc vào adapter, nên phần cuối của read gồm trình tự adapter ([adapter read-through](/blogs/adapter-readthrough)). Các kit paired-end cũng có thể để lại adapter ở đầu đọc khi insert rất ngắn.

Adapter không phải lỗi của máy; đó là hiện tượng thường thấy ở một phần các fragment. Điều quan trọng là phần còn lại của read có dùng được sau khi cắt adapter hay không.

## Lọc chất lượng đọc làm gì

Chất lượng base thường giảm về cuối đọc ([vì sao chất lượng giảm ở đầu 3′](/blogs/three-prime-quality-drop)), và base chất lượng thấp có thể gây mismatch, soft-clipping giả, hoặc ánh xạ sai vị trí. Lọc chất lượng cắt đọc từ hai đầu cho đến khi phần còn lại đạt ngưỡng, sau đó lọc theo độ dài loại bỏ những đọc ngắn quá khó ánh xạ.

Đánh đổi là lọc chất lượng làm ngắn đọc, và đọc rất ngắn ánh xạ kém đặc hiệu — một đọc bị cắt ngắn có thể align vào nhiều vị trí giống nhau, hoặc không align vào đâu cả. Ảnh hưởng lên kết quả phía sau tùy phân tích: assembly nhạy với artifact còn sót, trong khi gọi biến thể trên dữ liệu genome sâu chấp nhận được đuôi đọc chưa hoàn hảo tốt hơn. Theo trải nghiệm của chúng tôi, khác biệt giữa hai bộ thông số hợp lý thường nhỏ hơn khác biệt giữa việc ghi rõ và không ghi rõ thông số trong báo cáo.

## Các công cụ phổ biến và mặc định của chúng

Vài công cụ chiếm phần lớn các pipeline. Mặc định của chúng khác nhau, và đó là một lý do khiến hai phòng thí nghiệm có thể cắt "như nhau" mà vẫn ra độ dài đọc khác nhau.

| Công cụ | Trình tự adapter | Lọc chất lượng theo mặc định |
|---|---|---|
| Cutadapt | Phải cung cấp rõ (`-a`, `-A`) | Tắt trừ khi yêu cầu |
| Trimmomatic | Cần tệp adapter (`ILLUMINACLIP`) | Chỉ định cho từng lần chạy (ví dụ `LEADING`, `TRAILING`) |
| fastp | Tự phát hiện với dữ liệu paired-end | Lọc chất lượng bật theo mặc định |
| Trim Galore | Tự nhận diện adapter Illumina chuẩn | Bật theo mặc định (Cutadapt `-q`) |

*Bảng 1 — Bốn công cụ cắt trimming phổ biến xử lý adapter và lọc chất lượng theo mặc định như thế nào.*

Tự phát hiện dựa vào trình tự xuất hiện quá mức hoặc adapter kit đã biết, nên hoạt động tốt với kit chuẩn và có thể bỏ sót adapter không chuẩn. Nếu thư viện dùng adapter lạ, cung cấp trình tự tường minh là lựa chọn an toàn hơn.

## Những gì không nên cắt

Cắt mạnh có cái giá. Loại bỏ đuôi dài làm thay đổi phân bố độ dài đọc, có thể ảnh hưởng đến ước lượng kích thước insert và, với một số aligner, cách tính điểm. Lọc bỏ đọc dưới ngưỡng độ dài làm mất các fragment ngắn có thật — trong thư viện small RNA, những fragment đó chính là tín hiệu, nên ngưỡng phải khớp với loại thư viện. Và vì cắt trimming rẻ để chạy lại, việc chọn bộ thông số cực đoan một lần rồi không xem lại nữa gần như không mang lại lợi ích: bước kiểm tra hữu ích là báo cáo FastQC trước và sau cắt, không phải độ gắt của tham số.

## Thực hành

Ví dụ tạo read với adapter đã biết, nên kết quả cắt là dự đoán được chứ không phải giai thoại. `bin/make_example.py` ghi 300 read dài 93 bp: 60 bp đoạn chèn, tiếp theo là 33 bp adapter TruSeq của Illumina, với đuôi chất lượng thấp. fastp cắt cả hai.

![Quy trình: read 93 bp có adapter, fastp cắt, read 60 bp và báo cáo](./imgs/trimming-workflow.svg)

*Hình — Đầu vào có adapter cố định, nên độ dài đầu ra biết trước khi chạy.*

Dữ liệu tạo ra bắt đầu như sau — adapter là đoạn cố định ở đầu 3':

```text
@raw_0
TTTCCTCATGCAATTCAAAACCATGTCCGTAATGTAGGCGAAATAGTAAACCATTTTACGAGATCGGAAGAGCACACGTC
+
IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII####################
```

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/read-trimming-fastp
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/raw.fastq
fastp -i data/raw.fastq -o results/trimmed.fastq \
  --adapter_sequence AGATCGGAAGAGCACACGTCTGAACTCCAGTCA \
  --html results/fastp.html --json results/fastp.json
```

Con số dự kiến, lấy từ JSON của fastp:

```text
before_filtering.read1_mean_length   93
after_filtering.read1_mean_length    60
after_filtering.total_reads          300
```

![Báo cáo fastp: độ dài trung bình 93 bp trước và 60 bp sau, adapter được đếm 300 lần](./imgs/trimming-fastp.png)

*Hình — Báo cáo fastp của cùng tệp. Bảng adapter đếm 300 lần và độ dài trung bình giảm từ 93 xuống 60 bp.*

Cả 300 read đều giữ lại và độ dài trung bình giảm đúng bằng chiều dài adapter. Đó là phép kiểm tra nên tự động hoá: nếu độ dài không đổi, adapter chưa được nhận diện, và báo cáo sẽ cho thấy điều đó.

Ví dụ đầy đủ: [read-trimming-fastp](https://github.com/vieomics/solutions/tree/main/read-trimming-fastp).

## Trên nền tảng

`nf-core/rnaseq` chạy cắt adapter và lọc chất lượng ngay đầu quy trình, chọn công cụ bằng `--trimmer` (`fastp` hoặc `trim_galore`), và tạo báo cáo FastQC trước lẫn sau cắt, nên tác động của thông số hiển thị ngay trong cùng lần chạy. Pipeline, tham số và container được mô tả tại [nf-co.re/rnaseq](https://nf-co.re/rnaseq). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và hành vi cắt trimming theo tham số của pipeline chứ không nằm ở một bước tiền xử lý ẩn.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Martin (2011), *EMBnet.journal* — [doi:10.14806/ej.17.1.200](https://doi.org/10.14806/ej.17.1.200)
- Bolger, Lohse & Usadel (2014), *Bioinformatics* — [doi:10.1093/bioinformatics/btu170](https://doi.org/10.1093/bioinformatics/btu170)
- Chen và cộng sự (2018), *Bioinformatics* — [doi:10.1093/bioinformatics/bty560](https://doi.org/10.1093/bioinformatics/bty560)
- Lindgreen (2012), *BMC Research Notes* — [doi:10.1186/1756-0500-5-337](https://doi.org/10.1186/1756-0500-5-337)
- `nf-core/rnaseq` — [nf-co.re/rnaseq](https://nf-co.re/rnaseq)
