---
slug: sequencing-depth
title: "Lựa chọn độ sâu giải trình tự"
description: "Độ sâu giải trình tự thường được trích dẫn như một con số đơn lẻ, nhưng giá trị của một độ sâu nào đó phụ thuộc vào phân tích, vào genome và vào mức nhiễu của thí nghiệm. Bài viết tổng hợp khoảng độ sâu thường được ghi nhận cho vài thiết kế phổ biến và các tín hiệu cho biết thêm read có còn thay đổi gì hay không."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/sequencing-depth-cover.jpg
---

:::info
Độ sâu là số read trung bình bao phủ mỗi base, hay số read trên mỗi mẫu đối với công việc biểu hiện. Đây là biến số ngân sách của một dự án giải trình tự: tăng độ sâu làm tăng giá gần như tuyến tính, nhưng lợi ích thì không tuyến tính. Độ sâu mua được gì tùy vào câu hỏi — dự phòng lỗi cho lắp ráp, độ nhạy cho biến tần suất thấp, sức mạnh thống kê cho biểu hiện khác biệt — và mỗi câu hỏi bão hòa ở một điểm khác nhau. Bài viết tổng hợp khoảng độ sâu thường được ghi nhận cho một vài thiết kế và các tín hiệu cho thấy thêm độ sâu khi nào không còn giúp gì.
:::

## Độ sâu đo điều gì

Độ sâu được báo cáo dưới dạng độ phủ trung bình mỗi base — 30x nghĩa là mỗi base được bao phủ trung bình bởi ba mươi read — hoặc số read ánh xạ trên mỗi mẫu, đơn vị tự nhiên cho RNA-seq. Hai cách nói liên quan đến nhau nhưng không trùng: đối với độ phủ, độ rộng quan trọng ngang với trung bình, và một genome có 30x trung bình vẫn có thể chứa các khoảng trống lớn. Với công việc biểu hiện, điều quan trọng là read được gán cho từng transcript, và độ dài read cùng phân bố fragment quyết định độ sâu chuyển thành đếm trên mỗi transcript hiệu quả đến đâu (Sims và cộng sự 2014).

![Các read cặp (paired-end) ánh xạ dọc theo genome tham chiếu](./imgs/paired-end-reads-mapped.png)

*Hình — Read cặp ánh xạ trên reference: độ sâu tại một vị trí là số hàng read bao phủ vị trí đó, và số này thay đổi dọc theo reference thay vì giữ một giá trị cố định. Nguồn: Wikimedia Commons, [File:Mapping Reads.png](https://commons.wikimedia.org/wiki/File:Mapping_Reads.png); tác giả Suspencewl, CC0.*

## Độ sâu mua được gì, theo từng phân tích

Mỗi phân tích bão hòa ở điểm riêng. Gọi biến thể dòng mầm trên toàn genome thường đạt yêu cầu trong khoảng 25–35x với dữ liệu người; phần lớn read thêm chủ yếu lặp lại bằng chứng cho các biến thể đã tìm thấy. Phát hiện biến tần suất thấp trong quần thể hỗn hợp cần độ sâu tỉ lệ nghịch với tần suất cộng thêm một biên dự phòng, đó là lý do panel chứ không phải toàn genome thường là phương tiện cho tần suất quanh một phần trăm. Với biểu hiện khác biệt, các nghiên cứu cho thấy khi số read trên mỗi mẫu vượt một ngưỡng vừa phải, thêm biological replicate thay đổi sức mạnh nhiều hơn nhiều so với thêm độ sâu (Liu và cộng sự 2014; Schurch và cộng sự 2016).

![N50 so với độ phủ giải trình tự của tám bộ lắp ráp de novo](./imgs/assembly-n50-versus-coverage.jpg)

*Hình — N50 so với độ phủ của tám bộ lắp ráp de novo trong khoảng 50× đến 2000×. Trong phần lớn các bảng, mức tăng độ liên tục phẳng lại khi độ phủ rời xa khoảng thấp, riêng ALLPATHS-LG lại giảm; hai chuỗi dữ liệu trong hình không được ghi chú trong tệp nguồn. Nguồn: Wikimedia Commons, [File:N50 Length.jpg](https://commons.wikimedia.org/wiki/File:N50_Length.jpg); tác giả Mindaugas, CC BY-SA 3.0.*

| Thiết kế | Độ sâu thường được ghi nhận | Read sâu hơn thêm được gì |
|---|---|---|
| Gọi biến thể dòng mầm (WGS người) | ~30x | ít; độ rộng quan trọng hơn trung bình |
| Gọi biến thể toàn ngoại bào (WES) | ~100x trên vùng mục tiêu | một chút; hiệu suất capture giới hạn phần lợi |
| Phát hiện biến tần suất thấp (mẫu hỗn hợp) | 1000x trở lên, có đích | tăng theo ngưỡng tần suất mong muốn |
| Biểu hiện khác biệt (bulk RNA-seq) | 10–30 triệu read mỗi mẫu | ít sau ~20 triệu; replicate mua sức mạnh hiệu quả hơn |

*Bảng 1 — Các khoảng độ sâu xuất hiện trong tài liệu cho bốn thiết kế phổ biến, và giá trị của độ sâu bổ sung trong mỗi thiết kế.*

## Điểm bão hòa bắt đầu từ đâu

Tín hiệu rõ nhất cho thấy độ sâu không còn mua thêm thông tin là tỉ lệ trùng lặp hoặc multimapping tăng song hành với số read thêm vào: độ phủ mới bị tiêu vào chính các vị trí cũ. Với RNA-seq, so sánh giữa "nhiều trình tự hơn" và "nhiều replicate hơn" cho thấy đường cong sức mạnh trở phẳng trước khi ngân sách của phần lớn dự án cạn (Liu và cộng sự 2014). Độ sâu cũng không sửa được vấn đề của thư viện: read mất do nhiễm adapter, độ phức tạp thấp, hoặc khuếch đại thất bại không được thay thế bằng việc giải trình tự sâu hơn cùng thư viện đó, và bộ dữ liệu được giải trình tự sâu gấp đôi với cùng một thư viện vẫn mang cùng các sai lệch, chỉ ít nhiễu hơn.

## Quyết định cho một dự án cụ thể

Chúng tôi thường làm ngược từ tín hiệu nhỏ nhất mà dự án phải phát hiện được: một tần suất biến thể, một độ gấp lần thay đổi, hoặc một độ phủ tối thiểu để duy trì tính liên tục của bản lắp ráp. Yếu tố này quyết định thiết kế nhiều hơn con số độ sâu — chẳng hạn, một ngân sách mẫu cố định chi cho nhiều replicate thay vì giải trình tự sâu hơn thường là lựa chọn tốt hơn cho biểu hiện khác biệt, và điều ngược lại đúng với phát hiện biến hiếm. Khi độ sâu đã bị bộ dữ liệu sẵn có quyết định, các bước kiểm tra chúng tôi chạy là tỉ lệ trùng lặp, đường cong độ rộng so với trung bình của độ phủ, và phân bố đếm theo gene hoặc theo vùng, nhằm cho biết độ sâu đo được có khớp với độ sâu mà thiết kế đã giả định hay không.

## Thực hành

Độ phủ dễ nói và dễ đọc sai. Ví dụ cố định cả hai phía: một reference 1 kb và 300 read 100 bp, nên trung bình dự kiến là 30x và mọi sai lệch đến từ read, không phải số học.

![Quy trình: reference và read, samtools, tóm tắt mosdepth](./imgs/coverage-workflow.svg)

*Hình — Với chiều dài reference và số read đã biết, độ phủ trung bình kiểm tra được bằng tay.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/coverage-mosdepth
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
samtools view -b data/reads.sam | samtools sort -o results/reads.bam
samtools index results/reads.bam
mosdepth results/coverage results/reads.bam
```

Dự kiến:

```text
chrom  length  bases   mean  min  max
ref    1000    30000   30.00 0    34
```

Trung bình 30x với `min 0` là bình thường, không phải lỗi: các vị trí đầu và cuối được ít read phủ hơn. Hãy báo phân bố hoặc breadth khi quyết định phụ thuộc vào độ phủ đều.

Ví dụ đầy đủ: [coverage-mosdepth](https://github.com/vieomics/solutions/tree/main/coverage-mosdepth).

## Trên nền tảng

[nf-core/rnaseq](https://nf-co.re/rnaseq) báo cáo kết quả ánh xạ và đếm feature cho từng mẫu ngay trong lần chạy, nên các số read phục vụ quyết định độ sâu được tạo ra cùng lúc với phân tích thay vì sau đó. Trên Omicslab, quy trình chạy như một tác vụ phân tích (Analysis job), và các chỉ số nằm cùng chỗ với kết quả mà chúng giải thích.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Sims D, Sudbery I, Illott NE, Heger A, Ponting CP. Sequencing depth and coverage: key considerations in genomic analyses. *Nature Reviews Genetics.* 2014;15(2):121–132. [doi:10.1038/nrg3642](https://doi.org/10.1038/nrg3642)
- Liu Y, Zhou J, White KP. RNA-seq differential expression studies: more sequence or more replication? *Bioinformatics.* 2014;30(3):301–304. [doi:10.1093/bioinformatics/btt688](https://doi.org/10.1093/bioinformatics/btt688)
- Schurch NJ, Schofield P, Gierliński M, và cộng sự. How many biological replicates are needed in an RNA-seq transcriptomic experiment? *RNA.* 2016;22(6):839–851. [doi:10.1261/rna.053959.115](https://doi.org/10.1261/rna.053959.115)
- The 1000 Genomes Project Consortium. A global reference for human genetic variation. *Nature.* 2015;526(7571):68–74. [doi:10.1038/nature15393](https://doi.org/10.1038/nature15393)
