---
slug: genome-annotation-basics
title: "Từ contig đến gene đã chú giải: chú giải tạo ra gì và giả định điều gì"
description: "Chú giải biến một bản lắp ráp thành tọa độ gene, trình tự protein và chức năng đề xuất. Bài viết đi qua từng bước, bằng chứng đứng sau mỗi nhận định, và những phần vẫn là suy luận."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/genome-annotation-basics-cover.jpg
---

:::info
Bộ genome đã lắp ráp là một trình tự; bộ genome đã chú giải là một tập phát biểu về trình tự đó. Chú giải dự đoán gene bắt đầu và kết thúc ở đâu, dịch mã gene, rồi gắn những cái tên vay từ sinh vật khác. Mỗi bước như vậy là suy luận từ một mô hình hoặc một cơ sở dữ liệu, và độ tin cậy của một nhận định gene thường thấp hơn định dạng gọn gàng của tệp kết quả gợi ra.
:::

## Hai đầu vào và một hệ tọa độ

Chú giải nhận bản lắp ráp ở dạng FASTA cùng vài tham số cho sinh vật: mã di truyền, mật độ mã hóa dự kiến, mô hình rRNA và tRNA. Ở vi khuẩn, bản lắp ráp thường chỉ là vài chục contig và mô hình gene không cần intron; ở sinh vật nhân thực, số contig lên tới hàng nghìn và cấu trúc exon chi phối bài toán.

Kết quả là tệp GFF3, ghi mỗi đặc điểm bằng contig, điểm đầu, điểm cuối và mạch, kèm thuộc tính như `ID` và `Parent`. Một gene xuất hiện thành nhiều đặc điểm — gene, mRNA, CDS — và các liên kết `Parent` giữ chúng lại với nhau. Các công cụ đọc những liên kết này với mức chặt chẽ khác nhau, nên một tệp GFF3 trông đầy đủ vẫn có thể mất cấu trúc exon khi đưa vào trình xem.

## Gọi trình tự mã hóa

Tìm gene ở vi khuẩn tương đối thuận lợi. Prodigal huấn luyện một mô hình Markov trên chính trình tự đầu vào, cho điểm các vị trí khởi đầu ứng viên và báo một trình tự mã hóa cho mỗi locus. Mật độ mã hóa ở vi khuẩn thường cao — khoảng 85–90% nhiễm sắc thể — nên phần lớn trình tự đã được giải thích trước khi tra bất kỳ cơ sở dữ liệu nào.

![Dịch mã theo sáu khung đọc của một đoạn DNA](./imgs/six-frame-translation-orf.jpg)

*Hình — Điểm xuất phát của bộ tìm gene: cả hai mạch của một đoạn DNA được đọc theo ba khung mỗi mạch, cho ra sáu tập khung đọc mở ứng viên giới hạn bởi codon khởi đầu và kết thúc; các dòng được tô là những khung dài nhất mà bộ dự đoán sẽ chấm điểm và chọn ra một lệnh gọi cho mỗi locus. Sơ đồ của Thatsonginc, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Open_reading_frame.jpg), thuộc phạm vi công cộng.*

Dự đoán ở sinh vật nhân thực khó hơn. Exon ngắn, intron dài, và một locus có thể sinh ra nhiều transcript. Các công cụ kết hợp mô hình ab initio với bằng chứng từ giải trình tự RNA và căn chỉnh protein; thay đổi nguồn bằng chứng thường làm thay đổi tập gene nhiều hơn thay đổi thuật toán.

![Sơ đồ gene sinh vật nhân thực với exon, intron và UTR](./imgs/gene-structure-exon-intron.svg)

*Hình — Cấu trúc mà dự đoán ở sinh vật nhân thực phải dựng lại: exon mang trình tự mã hóa (CDS), bị intron chen vào, với vùng không dịch mã (UTR) ở hai đầu. Vẽ lại bởi Stannered theo sơ đồ của Daycd, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gene_structure.svg), giấy phép CC BY-SA 3.0.*

## Gắn chức năng

Protein dự đoán được tìm trong các tập tham chiếu — protein non-redundant của NCBI, mô hình domain Pfam và TIGRFAM, Swiss-Prot, KEGG — và kết quả khớp tốt nhất chuyển tên, số EC và thuật ngữ GO sang. Việc chuyển này giả định tương đồng trình tự kéo theo tương đồng chức năng. Giả định đó hữu ích và thường chỉ đúng ở mức gần đúng.

Trong bộ genome vi khuẩn, một phần không nhỏ gene không có gán chức năng đáng tin và được báo là protein giả định hoặc chưa rõ chức năng, thường từ một phần tư đến một phần ba tùy cơ sở dữ liệu và ngưỡng áp dụng. Điều đó được xem là kết quả chứ không phải khoảng trống cần lấp, và homolog gần nhất có tên không được nâng thành chức năng khi chưa xem lại căn chỉnh.

## Nơi suy luận yếu nhất

Pseudogene và lỗi dịch khung là vấn đề thường gặp. Một indel một base trong vùng homopolymer có thể chia một gene thành hai hoặc cắt ngắn gene, và công cụ dự đoán báo cả hai mảnh mà không phản đối. Gene ở đầu contig chỉ là một phần do cách bản lắp ráp tạo ra, còn operon rRNA — lặp lại, rất giống nhau và thường bị gộp khi lắp ráp — thường bị chú giải thiếu hoặc gộp nhầm.

Gene chồng lấn và khung đọc mở rất ngắn nằm ở rìa khả năng của mô hình. Yếu tố di động đóng góp gene thật, như transposase và resolvase, bên cạnh những mảnh không còn mã hóa protein.

## Tệp kết quả và bước kiểm tra

| Tệp | Nội dung | Bước kiểm tra |
|---|---|---|
| `.gff3` | tọa độ và thuộc tính đặc điểm | mỗi CDS có mRNA cha và gene |
| `.faa` | protein đã dịch | codon kết thúc nội tại, độ dài bất thường |
| `.ffn` | trình tự nucleotide của gene | tọa độ khớp bản lắp ráp |
| `.tsv` | một dòng mỗi đặc điểm | locus tag duy nhất và ổn định |

*Bảng 1 — Kết quả chú giải vi khuẩn và bước kiểm tra cho từng tệp.*

Locus tag đáng được một câu riêng. Đây là định danh ổn định duy nhất giữa các lần chạy, và chú giải lại bằng công cụ hoặc phiên bản cơ sở dữ liệu khác thường làm chúng thay đổi, khiến mọi bảng khóa theo mã cũ bị lệch.

## Thực hành

Contig là tổng hợp nhưng có dạng vi khuẩn: năm ORF với codon mở đầu và kết thúc, ngăn bởi trình tự ngẫu nhiên. Prokka dự đoán và chú giải, báo cáo cho thấy cả những gì tìm được và những gì không đặt tên được.

![Quy trình: contig qua Prokka tới GFF và FASTA protein](./imgs/prokka-workflow.svg)

*Hình — Dự đoán và chú giải là hai bước; bước thứ hai phụ thuộc cơ sở dữ liệu.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/annotation-prokka
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/contigs.fa
prokka data/contigs.fa --outdir results/prokka --prefix demo --kingdom Bacteria
```

Tóm tắt dự kiến trong `results/prokka/demo.txt`:

```text
contigs: 1
bases: 4290
CDS: 5
```

Cả năm ORF đã cài đều được tìm thấy. Tên sản phẩm phần lớn là "hypothetical protein" vì trình tự ngẫu nhiên — GenBank không có gì để khớp. Đó là cách đọc trung thực một chú giải: gọi CDS là dự đoán, đặt tên sản phẩm là tra cơ sở dữ liệu.

Ví dụ đầy đủ: [annotation-prokka](https://github.com/vieomics/solutions/tree/main/annotation-prokka).

## Trên nền tảng

Lắp ráp và chú giải có thể chạy trong một quy trình với [nf-core/bacass](https://nf-co.re/bacass). Quy trình chú giải bằng Prokka theo mặc định và có thể chuyển sang Bakta, DFAST hoặc LIFTOFF, đồng thời QUAST và BUSCO chạy trên cùng bản lắp ráp, nên số gene và các chỉ số lắp ráp được báo cáo cùng nhau. Trên Omicslab, quy trình chạy như một tác vụ phân tích (Analysis job), và phiên bản công cụ cùng cơ sở dữ liệu được ghi trong báo cáo MultiQC.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy lắp ráp và chú giải trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Hyatt D, Chen GL, LoCascio PF, Land ML, Larimer FW, Hauser LJ. Prodigal: prokaryotic gene recognition and translation initiation site identification. *BMC Bioinformatics.* 2010;11:119. [doi:10.1186/1471-2105-11-119](https://doi.org/10.1186/1471-2105-11-119)
- Seemann T. Prokka: rapid prokaryotic genome annotation. *Bioinformatics.* 2014;30(14):2068–2069. [doi:10.1093/bioinformatics/btu153](https://doi.org/10.1093/bioinformatics/btu153)
- Schwengers O, Jelonek L, Dieckmann MA, Beyvers S, Blom J, Goesmann A. Bakta: rapid and standardized annotation of bacterial genomes via alignment-free sequence identification. *Microbial Genomics.* 2021;7(11):000685. [doi:10.1099/mgen.0.000685](https://doi.org/10.1099/mgen.0.000685)
- Tatusova T, DiCuccio M, Badretdin A, và cộng sự. NCBI prokaryotic genome annotation pipeline. *Nucleic Acids Research.* 2016;44(14):6614–6624. [doi:10.1093/nar/gkw569](https://doi.org/10.1093/nar/gkw569)
- `nf-core/bacass` — [nf-co.re/bacass](https://nf-co.re/bacass)
