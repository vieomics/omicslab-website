---
slug: multiqc-reporting
title: "Đọc báo cáo MultiQC"
description: "Một báo cáo MultiQC gom hàng chục biểu đồ QC từ nhiều công cụ vào một trang HTML. Biết biểu đồ nào cần xem trước — và biểu đồ nào chỉ có nghĩa khi so sánh — biến nó từ một đống biểu đồ thành bản tóm tắt dùng được."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/multiqc-reporting-cover.jpg
---

:::info
Một phân tích giải trình tự tạo ra kết quả QC từ nhiều công cụ: thống kê read, nhật ký cắt adapter, tóm tắt ánh xạ, đếm feature. MultiQC gom những kết quả đó vào một báo cáo HTML duy nhất, mỗi chỉ số một biểu đồ, mỗi mẫu một đường (Ewels và cộng sự 2016). Báo cáo không phải là phần diễn giải — nó là bằng chứng mà việc diễn giải bắt đầu từ đó. Bài viết mô tả cách chúng tôi đọc một báo cáo, theo thứ tự thường giúp phát hiện vấn đề nhanh nhất.
:::

## Báo cáo gom những gì

Báo cáo MultiQC được dựng sau khi quy trình chạy xong, từ các file đầu ra chuẩn của từng công cụ. Bố cục báo cáo như nhau bất kể phân tích là lắp ráp, gọi biến thể hay biểu hiện, vì các biểu đồ đến từ công cụ chứ không từ quy trình. Các phần thường thấy gồm chất lượng read theo base từ FastQC, nội dung adapter và trùng lặp từ công cụ cắt, tỉ lệ ánh xạ và kích thước insert từ phần tóm tắt mapping, và số read trên mỗi mẫu từ bước định lượng. Mỗi biểu đồ vẽ một đường cho mỗi mẫu, và đó là điều làm các giá trị ngoại lệ hiện ra ngay lập tức.

## Xem các phần mức read trước

Những biểu đồ cần xem đầu tiên nằm ở mức read, trước cả bước mapping: chất lượng theo base, nội dung dãy theo base, adapter và trùng lặp. Chất lượng giảm ở cuối read ([vì sao chất lượng giảm ở đầu 3′](/blogs/three-prime-quality-drop)) là bình thường với dữ liệu trình tự ngắn; điều đáng quan sát là nó có rơi dưới ngưỡng mà quy trình dùng để cắt hay không. Adapter tăng ở cuối read cho thấy insert ngắn hơn độ dài read ([adapter read-through](/blogs/adapter-readthrough), [kích thước đoạn chèn](/blogs/insert-size)), điều này ảnh hưởng đến việc đếm biểu hiện và lắp ráp. Nội dung dãy theo base có sai lệch mạnh theo vị trí có thể cho thấy sai lệch phân mảnh hoặc khuếch đại chứ không phải thành phần thư viện ngẫu nhiên — nhật ký cắt định lượng được bao nhiêu đã bị loại, và bản thân việc cắt đánh đổi độ dài read lấy tính đồng đều (Del Fabbro và cộng sự 2013).

| Phần | Nguồn điển hình | Giá trị ngoại lệ thường ngụ ý điều gì |
|---|---|---|
| Chất lượng theo base | QC read (FastQC) | vùng flow cell lỗi, hoặc read cần cắt |
| Nội dung adapter | nhật ký cắt | insert ngắn hơn độ dài read |
| Tỉ lệ ánh xạ | tóm tắt mapping | tham chiếu sai, nhiễm chéo, hoặc thư viện hỏng |
| Số read mỗi mẫu | bước định lượng | kích thước thư viện chênh lệch, bắt biểu hiện không đều |

*Bảng 1 — Bốn phần thường gặp trong báo cáo, nguồn dữ liệu của chúng, và cách diễn giải đầu tiên mà một giá trị ngoại lệ gợi ý.*

## Nhất quán quan trọng hơn giá trị tuyệt đối

Hầu hết biểu đồ có nhiều thông tin hơn khi được so sánh thay vì đọc riêng lẻ. Tỉ lệ trùng lặp ba mươi phần trăm không đáng chú ý trong một thiết kế và là ngoại lệ trong thiết kế khác; biểu đồ quan trọng là có một mẫu nào đó tách khỏi các mẫu còn lại hay không. Điều tương tự áp dụng cho tỉ lệ ánh xạ, phân bố kích thước insert và hàm lượng GC ([hàm lượng GC và thiên lệch PCR](/blogs/gc-content-pcr-bias)). Các mẫu xử lý theo batch khác nhau nên được tô màu riêng khi báo cáo cho phép, vì cấu trúc batch dễ nhìn thấy hơn khi có nhãn so với việc dựng lại từ trí nhớ. Ngưỡng tuyệt đối vẫn cần thiết cho câu hỏi đạt/không đạt — chẳng hạn chất lượng theo base so với ngưỡng cắt — nhưng so sánh giữa các mẫu thường mới trả lời được vì sao một mẫu thất bại.

## Báo cáo không cho biết điều gì

MultiQC gom những con số mà các công cụ lựa chọn báo cáo, và một số điều đáng biết thì vắng mặt. Danh tính mẫu không được kiểm tra: một index bị gán sai hay nhãn bị hoán đổi cho ra một báo cáo trông hoàn toàn khỏe mạnh. Kết quả phía sau — mức khớp của biến thể, tính tái lập của biểu hiện khác biệt — không nằm trong đó. Và một chỉ số cao không có nghĩa là phân tích đã đúng; độ phủ có thể sâu và phân bố đều mà vẫn dồn nhầm vào tham chiếu sai. Vì vậy chúng tôi coi báo cáo là điểm khởi đầu của một bước kiểm tra, chứ không phải là bước kiểm tra, và ghi lại những phần nào đã được xem và đã quyết định điều gì từ chúng.

## Thực hành

MultiQC là bước biến nhiều báo cáo công cụ thành một trang. Ví dụ cố tình nhỏ — một mẫu, một công cụ — để báo cáo không thể che sau con số nào: bạn kiểm tra được từng số với JSON của fastp.

![Quy trình: đầu ra fastp được MultiQC thu vào một báo cáo](./imgs/multiqc-workflow.svg)

*Hình — MultiQC đọc đầu ra của công cụ; nó không tính lại. Vì thế đầu vào sai sẽ tạo báo cáo sai nhưng trông rất chắc chắn.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/multiqc-reporting
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/reads.fastq
fastp -i data/reads.fastq -o results/trimmed.fastq \
  --html results/fastp.html --json results/fastp.json \
  --adapter_sequence AGATCGGAAGAGCACACGTCTGAACTCCAGTCA
multiqc results --outdir results/multiqc --force
```

Dự kiến:

```text
results/multiqc/multiqc_report.html
results/multiqc/multiqc_data/
```

![Báo cáo MultiQC: thống kê chung và phần fastp của lượt chạy ví dụ](./imgs/multiqc-report.png)

*Hình — Báo cáo được tạo: General Statistics và phần fastp, cả hai đọc từ các tệp đã có trong `results/`.*

Trong báo cáo, mở **General Statistics** (300 read, độ dài trung bình sau cắt) và phần **FastQC / fastp**. Sau đó thêm đầu ra của công cụ thứ hai vào `results/` — một tệp `samtools stats` là đủ — chạy lại `multiqc results`, và thấy báo cáo lớn lên mà không cần đổi pipeline.

Ví dụ đầy đủ: [multiqc-reporting](https://github.com/vieomics/solutions/tree/main/multiqc-reporting).

## Trên nền tảng

[nf-core/rnaseq](https://nf-co.re/rnaseq) xuất báo cáo MultiQC là một trong những kết quả cuối, nên các phần mức read và ánh xạ mô tả ở đây có sẵn cùng với các bảng đếm mà không cần bước phụ. Trên Omicslab, báo cáo về cùng kết quả của tác vụ phân tích (Analysis job), kèm phiên bản của mọi công cụ đã tạo ra các biểu đồ trong đó.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Ewels P, Magnusson M, Lundin S, Käller M. MultiQC: summarize analysis results for multiple tools and samples in a single report. *Bioinformatics.* 2016;32(19):3047–3049. [doi:10.1093/bioinformatics/btw354](https://doi.org/10.1093/bioinformatics/btw354)
- Del Fabbro M, Scalabrin S, Morgante M, Giorgi FM. An extensive evaluation of read trimming effects on Illumina NGS data analysis. *PLOS ONE.* 2013;8(12):e85024. [doi:10.1371/journal.pone.0085024](https://doi.org/10.1371/journal.pone.0085024)
- Patel RK, Jain M. NGS QC Toolkit: a tool for quality control of next generation sequencing data. *PLOS ONE.* 2012;7(2):e30619. [doi:10.1371/journal.pone.0030619](https://doi.org/10.1371/journal.pone.0030619)
