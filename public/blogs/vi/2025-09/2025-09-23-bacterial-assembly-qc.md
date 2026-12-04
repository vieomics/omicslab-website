---
slug: bacterial-assembly-qc
title: "Kiểm soát chất lượng bộ lắp ráp genome vi khuẩn"
description: "Kích thước, độ liền mạch, độ đầy đủ, nhiễm tạp và độ chính xác base là những câu hỏi riêng. Bài viết mô tả các bước kiểm tra, ngưỡng dùng làm điểm khởi đầu và điều mỗi chỉ số có thể che giấu."
tags: [genomics, genome-assembly, sequencing, article]
authors: [vieomics]
image: ./imgs/bacterial-assembly-qc-cover.jpg
---

:::info
Kiểm soát chất lượng quyết định các kết quả phía sau có đáng tin hay không. Với chủng phân lập, các bước thường làm là kiểm tra kích thước, độ liền mạch, độ đầy đủ, nhiễm tạp và độ chính xác base. Không chỉ số nào bao quát tất cả, và N50 đẹp có thể che bộ lắp ráp nhiễm tạp hoặc thiếu gene.
:::

## Kích thước và độ liền mạch

Trước hết, so sánh với kích thước hệ gen dự kiến của loài, kể cả plasmid. Tổng chiều dài cao hoặc thấp hơn nhiều so với khoảng đó gợi ý nhiễm tạp, thiếu replicon hoặc vùng lặp bị gộp. QUAST báo số contig, tổng chiều dài, N50, L50, contig dài nhất và hàm lượng GC. N50 ([N50 mô tả điều gì](/blogs/n50-and-assembly-metrics)) đo độ liền mạch, không đo tính đúng: chỉ số tăng theo kích thước bộ lắp ráp và hàm lượng trình tự lặp, nên không so sánh giữa các loài.

## Độ đầy đủ và nhiễm tạp

BUSCO ước tính độ đầy đủ từ tập gene bảo tồn theo dòng tiến hóa, với vi khuẩn là một bộ `bacteria_odb`. CheckM2 dự đoán độ đầy đủ và nhiễm tạp bằng mô hình học máy trên genome. Ngưỡng MIMAG là ≥90% độ đầy đủ và ≤5% nhiễm tạp, viết cho metagenome-assembled genome và cũng là mức tối thiểu hợp lý cho chủng phân lập, nhưng không phải chứng nhận chất lượng. Chúng tôi kiểm tra thêm gene rRNA, tRNA và ANI với chủng chuẩn.

## Độ chính xác base và cấu trúc

Ánh xạ read trở lại cho thấy độ phủ có đều và bộ lắp ráp có được dữ liệu ủng hộ không. Vùng không phủ có thể là nhiễm tạp; vùng phủ gấp đôi có thể là vùng lặp bị gộp. Ước lượng k-mer, ví dụ với [Merqury](https://github.com/marbl/merqury), cho góc nhìn không cần tham chiếu về độ chính xác base. Bộ lắp ráp từ read dài có kiểu sai khác riêng, chủ yếu là indel nhỏ trong homopolymer, và cần đánh giá theo đặc điểm đó.

| Bước kiểm tra | Điều có thể phát hiện |
|---|---|
| Tổng chiều dài so với dự kiến | Thiếu replicon, nhiễm tạp |
| N50 và số contig | Phân mảnh, không phải tính đúng |
| BUSCO và CheckM2 | Độ đầy đủ và nhiễm tạp |
| Ánh xạ read và độ phủ | Lắp ráp sai, vùng không được ủng hộ |

*Bảng 1 — Các bước kiểm tra và vấn đề mỗi bước hướng tới.*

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

Có thể chạy lắp ráp cùng kiểm soát chất lượng bằng [nf-core/bacass](https://nf-co.re/bacass), quy trình có QUAST và BUSCO trong luồng chuẩn. Trên Omicslab, quy trình chạy như tác vụ phân tích, chỉ số và bộ lắp ráp lưu cạnh nhau để so sánh giữa các lần chạy.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Gurevich A và cộng sự (2013), *Bioinformatics* 29(8):1072–1075 — [doi:10.1093/bioinformatics/btt086](https://doi.org/10.1093/bioinformatics/btt086)
- Manni M và cộng sự (2021), *Molecular Biology and Evolution* 38(10):4647–4654 — [doi:10.1093/molbev/msab199](https://doi.org/10.1093/molbev/msab199)
- Chklovski A và cộng sự (2023), *Nature Methods* 20(8):1203–1212 — [doi:10.1038/s41592-023-01940-w](https://doi.org/10.1038/s41592-023-01940-w)
- Bowers RM và cộng sự (2017), *Nature Biotechnology* 35(8):725–731 — [doi:10.1038/nbt.3893](https://doi.org/10.1038/nbt.3893)
