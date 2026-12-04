---
slug: busco-quast-qc
title: "Kiểm tra chất lượng bản lắp ráp với QUAST và BUSCO: các con số có nghĩa gì"
description: "QUAST mô tả bản lắp ráp, BUSCO kiểm tra nó bằng một tập gene bảo tồn theo dòng tiến hóa. Hai công cụ trả lời hai câu hỏi khác nhau, và không công cụ nào cho biết bản lắp ráp có đúng hay không."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/busco-quast-qc-cover.jpg
---

:::info
Hai công cụ thường được báo cáo cùng nhau khi đánh giá một bản lắp ráp: QUAST mô tả bản lắp ráp, BUSCO kiểm tra nó bằng một tập gene bảo tồn. Chúng trả lời hai câu hỏi khác nhau, và không công cụ nào cho biết bản lắp ráp có đúng hay không. Đọc như một cặp, kèm trình tự tham chiếu và dòng tiến hóa được nêu rõ, chúng cho nhiều thông tin; đọc như một điểm số duy nhất, chúng rất dễ hiểu sai.
:::

## Hai câu hỏi, hai công cụ

QUAST làm việc chỉ với bản lắp ráp, hoặc với bản lắp ráp kèm tham chiếu, rồi trả về độ dài, độ liền mạch và — khi có tham chiếu — độ đầy đủ cùng mức sai lệch. BUSCO lấy một tập gene được tuyển chọn, dự kiến có đúng một bản trong mỗi bộ genome của một dòng, tìm chúng trong bản lắp ráp và đếm bao nhiêu gene còn nguyên vẹn.

Hai công cụ không phụ thuộc nhau. QUAST có thể mô tả một bản lắp ráp rất liền mạch nhưng đã mất một plasmid; BUSCO có thể báo tập gene gần đầy đủ cho một bản lắp ráp vỡ thành hàng trăm mảnh. Cả hai phát biểu đều có thể cùng đúng.

## Đọc kết quả QUAST

Phần không dùng tham chiếu nên đọc trước: số contig, tổng độ dài, contig dài nhất, N50 và L50, hàm lượng GC, và số N trên 100 kbp. N50 là trung vị có trọng số — một nửa bản lắp ráp nằm trong các contig dài ít nhất bằng giá trị đó ([N50 và các chỉ số lắp ráp](/blogs/n50-and-assembly-metrics)). Chỉ số này tăng theo kích thước bản lắp ráp và theo hàm lượng trình tự lặp, nên bỏ bớt contig ngắn có thể nâng N50 mà không thêm một base thông tin nào.

Khi có tham chiếu, QUAST bổ sung genome fraction, NGA50, số misassembly, số mismatch và indel trên 100 kbp, cùng tỉ lệ trùng lặp. Những con số này thừa hưởng hạn chế của tham chiếu: trình tự đặc trưng chủng hiện ra thành mismatch, và vùng không có trong tham chiếu biến mất khỏi genome fraction chứ không phải khỏi bản lắp ráp.

## Đọc kết quả BUSCO

BUSCO báo bốn nhóm — complete single-copy, complete duplicated, fragmented và missing — theo bộ dòng đã chọn. Độ đầy đủ thường được tính bằng số complete chia cho tổng complete, fragmented và missing. Số duplicated là một tín hiệu riêng và không nên gộp vào phần trăm.

Một BUSCO missing nghĩa là gene vắng trong bản lắp ráp, hoặc gene đã phân hóa quá xa để nhận ra. Với một chủng cách xa bộ dòng, sự phân hóa tạo ra các mục missing và fragmented ngay cả khi bản lắp ráp không có khiếm khuyết cấu trúc. BUSCO duplicated có thể gợi ý nhiễm tạp hoặc haplotype bị gộp, nhưng một số dòng có bản sao thật, nên cần xem danh sách gene trùng trước khi kết luận.

## Bốn con số dễ gây hiểu nhầm

| Chỉ số | Công cụ báo | Câu hỏi được trả lời | Cách hiểu sai thường gặp |
|---|---|---|---|
| N50 | QUAST | một nửa bản lắp ráp nằm trong contig dài đến mức này | xem như độ đúng |
| Genome fraction | QUAST | bao nhiêu phần tham chiếu được phủ | khoảng trống của tham chiếu bị đọc thành khoảng trống của bản lắp ráp |
| Độ đầy đủ BUSCO | BUSCO | gene bảo tồn được thu hồi nguyên vẹn | xem như độ đầy đủ của bộ genome |
| BUSCO duplicated | BUSCO | tìm thấy nhiều hơn một bản | luôn đọc thành nhiễm tạp |

*Bảng 1 — Bốn chỉ số được báo cho gần như mọi bản lắp ráp, và cách đọc mà mỗi chỉ số mời gọi.*

Độ đầy đủ cao đi cùng hàng trăm contig nghĩa là không gian gene có đó nhưng cấu trúc chưa được giải. Genome fraction gần 100% đi cùng nhiều misassembly nghĩa là bản lắp ráp phủ được tham chiếu trong khi nối nhầm các mảnh. BUSCO trên một bộ dòng nhỏ kiểm tra chính bộ đó, không kiểm tra bộ genome.

## Báo cáo kết quả kiểm tra

Chúng tôi báo công cụ và phiên bản, bộ dòng BUSCO và chế độ chạy (genome hoặc protein), mã tham chiếu khi có dùng, cùng bản tóm tắt ánh xạ read lên bản lắp ráp. Ngưỡng MIMAG ≥90% độ đầy đủ và ≤5% nhiễm tạp là mức sàn hợp lý cho một bộ genome vi khuẩn dạng draft; ngưỡng này được viết cho genome lắp ráp từ metagenome và không chứng nhận một nhiễm sắc thể đã hoàn thiện.

Các chỉ số nên nằm cạnh bản lắp ráp, không phải trong một tin nhắn riêng. Một con số thiếu bộ dòng và phiên bản công cụ thì không so sánh được với kết quả của nơi khác.

## Thực hành

QUAST chỉ hữu ích khi có reference để so. Ví dụ tạo reference 5 kb và bản nháp hai contig với một SNP và một deletion 5 bp cài trong contig đầu, nên báo cáo có đáp án biết trước.

![Quy trình: reference và bản nháp, QUAST, báo cáo chỉ số](./imgs/assembly-qc-workflow.svg)

*Hình — N50 chỉ cho biết độ liền mạch; reference cho biết bản lắp ráp có đúng không.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/assembly-qc-quast
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --ref data/ref.fa --assembly data/assembly.fa
quast data/assembly.fa -r data/ref.fa -o results/quast --min-contig 50
```

Các dòng đầu của báo cáo:

```text
# contigs          2
Total length       4995
Reference length   5000
N50                2500
Genome fraction (%) 99.9
# mismatches       1
# indels           1
```

![Báo cáo QUAST: genome fraction 100%, N50 2500, tổng chiều dài 4.995 trên 5.000 bp](./imgs/assembly-quast.png)

*Hình — Báo cáo QUAST của ví dụ. Genome fraction và số mismatch chỉ xuất hiện vì `-r` đã cung cấp reference.*

Deletion cài sẵn bỏ năm base, nên tổng là 4.995 thay vì 5.000. Không có `-r`, cùng câu lệnh vẫn báo N50 và độ dài nhưng không có mismatch hay genome fraction — những số cho biết có nên tin các contig hay không.

Ví dụ đầy đủ: [assembly-qc-quast](https://github.com/vieomics/solutions/tree/main/assembly-qc-quast).

## Trên nền tảng

[nf-core/bacass](https://nf-co.re/bacass) chạy QUAST và BUSCO trên mọi bản lắp ráp mà quy trình tạo ra và gom kết quả vào một báo cáo, nên độ liền mạch và độ đầy đủ không gian gene được đọc cùng nhau thay vì tách rời. Trên Omicslab, quy trình chạy như một tác vụ phân tích (Analysis job) và báo cáo MultiQC giữ phiên bản công cụ bên cạnh các con số.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy lắp ráp và chú giải trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Gurevich A, Saveliev V, Vyahhi N, Tesler G. QUAST: quality assessment tool for genome assemblies. *Bioinformatics.* 2013;29(8):1072–1075. [doi:10.1093/bioinformatics/btt086](https://doi.org/10.1093/bioinformatics/btt086)
- Simão FA, Waterhouse RM, Ioannidis P, Kriventseva EV, Zdobnov EM. BUSCO: assessing genome assembly and annotation completeness with single-copy orthologs. *Bioinformatics.* 2015;31(19):3210–3212. [doi:10.1093/bioinformatics/btv351](https://doi.org/10.1093/bioinformatics/btv351)
- Manni M, Berkeley MR, Seppey M, Simão FA, Zdobnov EM. BUSCO update: novel and streamlined workflows along with broader and deeper phylogenetic coverage for scoring of eukaryotic, prokaryotic, and viral genomes. *Molecular Biology and Evolution.* 2021;38(10):4647–4654. [doi:10.1093/molbev/msab199](https://doi.org/10.1093/molbev/msab199)
- Bowers RM, Kyrpides NC, Stepanauskas R, và cộng sự. Minimum information about a single amplified genome (MISAG) and a metagenome-assembled genome (MIMAG) of bacteria and archaea. *Nature Biotechnology.* 2017;35(8):725–731. [doi:10.1038/nbt.3893](https://doi.org/10.1038/nbt.3893)
