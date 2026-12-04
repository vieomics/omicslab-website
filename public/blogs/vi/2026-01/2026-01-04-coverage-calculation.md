---
slug: coverage-calculation
title: "Tính độ phủ: độ sâu trung bình, độ rộng phủ và cần báo cáo những gì"
description: "Độ sâu trung bình và độ rộng phủ trả lời hai câu hỏi khác nhau như thế nào, mỗi con số được tính ra sao, và báo cáo giải trình tự nên chứa những chỉ số nào."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/coverage-calculation-cover.jpg
---

:::info
"Coverage" được dùng cho hai đại lượng khác nhau: trung bình có bao nhiêu read dồn lên một vị trí, và bao nhiêu phần tham chiếu được phủ. Đại lượng đầu là phát biểu về khối lượng dữ liệu, đại lượng sau là phát biểu về độ đầy đủ, và một con số độ sâu trung bình không trả lời trọn vẹn câu hỏi nào trong hai câu đó. Các dự án chỉ báo một con số thường che khuất chế độ lỗi quan trọng nhất — những vùng có read khắp nơi nhưng để trống đúng chỗ gene hoặc amplicon cần có.
:::

<!--truncate-->

## Hai câu hỏi khác nhau

Độ sâu trung bình trả lời: lần chạy này tạo bao nhiêu dữ liệu cho mỗi base? Đó là tổng base đã align chia cho độ dài tham chiếu, và là con số mà đề xuất giải trình tự thường dựa vào. Mối quan hệ lý thuyết giữa khối lượng giải trình tự và độ phủ bắt nguồn từ mô hình của Lander và Waterman, mô hình này cũng dự đoán được số khoảng trống mà một mức độ phủ nhất định để lại.

Độ rộng phủ trả lời: bao nhiêu phần tham chiếu thực sự nhận được dữ liệu? Đó là tỉ lệ base được phủ ít nhất một lần — hoặc ít nhất mười, hai mươi lần — và là nơi mức phủ không đều thể hiện rõ nhất. Một mẫu có thể đạt độ sâu trung bình tốt mà vẫn bỏ trống exon hoặc cả contig, vì dữ liệu dồn vào các vùng lặp hoặc vùng dễ khuếch đại.

![Độ phủ từng base quanh vị trí khởi động chuyển mã và exon 1 của gene người NCS1](./imgs/ncs1-coverage-along-exon.jpg)

*Hình — Độ phủ từng base trên cửa sổ 2 kb quanh vị trí khởi động chuyển mã của gene người NCS1 (chromosome 9:132,933,910-132,935,910) trong dữ liệu shotgun toàn genome 198×: 72 base đầu của exon 1 không nhận được read nào, dù độ sâu trung bình của bộ dữ liệu là 198×. Nguồn: Wikimedia Commons, [File:Coverage graph.jpg](https://commons.wikimedia.org/wiki/File:Coverage_graph.jpg); Ross và cộng sự, Genome Biology 2013, CC BY 2.0.*

## Các con số được tính ra sao

Độ sâu từng base được đếm trực tiếp từ alignment, ví dụ bằng `samtools depth` của gói SAMtools, hoặc được tóm tắt bằng các công cụ như Qualimap và mosdepth. Kết quả phụ thuộc vào những lựa chọn cần được nêu rõ: có loại bỏ read đã đánh dấu duplicate hay không, ngưỡng mapping quality ([MAPQ nghĩa là gì](/blogs/mapping-quality-mapq)) áp dụng là bao nhiêu, và phép tính chạy trên toàn bộ tham chiếu hay trên tệp BED đích. Cùng một BAM chạy với bộ lọc khác nhau có thể làm thay đổi đáng kể cả độ sâu trung bình lẫn độ rộng phủ, nên các con số chỉ so sánh được khi thông số so sánh được.

![Các read đã align xếp chồng trên một chuỗi tham chiếu](./imgs/aligned-reads-pileup.png)

*Hình — Read đã align xếp chồng trên reference: độ sâu tại một cột là số hàng bao phủ cột đó, chính là thứ bộ đếm từng base như `samtools depth` trả về; trong ví dụ này một số read mang G tại một vị trí trong khi phần còn lại mang A của reference. Nguồn: Wikimedia Commons, [File:Heterozygous SNV call, from aligned NGS reads.png](https://commons.wikimedia.org/wiki/File:Heterozygous_SNV_call,_from_aligned_NGS_reads.png); tác giả Benno89, CC BY-SA 3.0.*

## Cần báo cáo gì

Báo cáo hữu ích hơn khi tách hai câu hỏi trên. Theo trải nghiệm của chúng tôi, đây là những con số trả lời được các câu hỏi mọi người thực sự đặt ra về một lần chạy:

| Chỉ số | Trả lời câu hỏi nào | Nguồn tính điển hình |
|---|---|---|
| Độ sâu trung bình | Trung bình bao nhiêu dữ liệu cho mỗi base | `samtools depth` / tóm tắt mosdepth |
| Độ rộng phủ ở 1×, 10×, 20× | Bao nhiêu phần đích đạt ngưỡng dùng được | Ngưỡng mosdepth / Qualimap |
| Base hoặc contig không được phủ | Khoảng trống nằm ở đâu, theo tên | Độ sâu từng base lọc về zero |
| Độ lệch chuẩn độ sâu | Dữ liệu phân bố không đều đến mức nào | mosdepth / Qualimap |

*Bảng 1 — Các chỉ số coverage đáng báo cáo và câu hỏi mà mỗi chỉ số trả lời.*

Chỉ báo độ sâu trung bình là nơi cách hiểu sai phổ biến bắt đầu: độ sâu trung bình tăng gấp đôi có thể đến từ dữ liệu tăng gấp đôi, hoặc từ read dồn vào cùng các vùng trong khi những vùng mới vẫn trống. Các con số độ rộng phủ là thứ phân biệt được hai trường hợp đó.

## Thực hành

Ví dụ độ phủ là tổng hợp có chủ đích: một reference 1 kb và 300 read 100 bp trải đều mỗi 10 bp, nên độ phủ trung bình tính được trước khi chạy — 300 × 100 / 1000 = 30x.

![Quy trình: reference và read, samtools sort/index, tổng hợp mosdepth](./imgs/coverage-workflow.svg)

*Hình — Read trải đều trên reference, nên mosdepth phải trả về đúng trung bình số học, không phải ước lượng.*

Dữ liệu thử:

```text
>ref
CCGTAATGCCTTTCCCTAACAGAGTTTTTCGAACTCGTGTTGTCGAGCGACGGAATTAGA

read_0  0  ref  1   60  100M  *  0  0  CCGTAATGCCTTTCCCTAACAGAGTTTTTCGAACTCGTGTTGTCGAGCGACGGAATTAGAT
read_1  0  ref  4   60  100M  *  0  0  TAATGCCTTTCCCTAACAGAGTTTTTCGAACTCGTGTTGTCGAGCGACGGAATTAGATCAG
```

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
python bin/make_example.py --ref data/ref.fa --sam data/reads.sam
samtools view -b data/reads.sam | samtools sort -o results/reads.bam
samtools index results/reads.bam
mosdepth results/coverage results/reads.bam
```

Tóm tắt dự kiến:

```text
chrom  length  bases   mean  min  max
ref    1000    30000   30.00 0    34
total  1000    30000   30.00 0    34
```

`min 0` là thật: read bắt đầu mỗi 10 bp và dài 100 bp, nên các vị trí đầu và cuối được phủ ít hơn. Độ phủ trung bình che mất điều đó; breadth và phân bố mới là thứ báo cáo nên có.

Ví dụ đầy đủ: [coverage-mosdepth](https://github.com/vieomics/solutions/tree/main/coverage-mosdepth).

## Trên nền tảng

`nf-core/sarek` tính tóm tắt alignment và biểu đồ độ phủ từng base bằng samtools stats và mosdepth ở các bước mark-duplicates và recalibration, và gom cả hai vào báo cáo MultiQC, nên độ sâu trung bình và độ rộng phủ được tạo ra trong cùng lần chạy với kết quả gọi biến thể. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, các tóm tắt coverage này xuất hiện trong báo cáo QC của lần chạy, cạnh các chỉ số duplication đã bàn ở bài trước.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Lander & Waterman (1988), *Genomics* — [doi:10.1016/0888-7543(88)90007-9](https://doi.org/10.1016/0888-7543(88)90007-9)
- Sims và cộng sự (2014), *Nature Reviews Genetics* — [doi:10.1038/nrg3642](https://doi.org/10.1038/nrg3642)
- Okonechnikov và cộng sự (2016), *Bioinformatics* — [doi:10.1093/bioinformatics/btw115](https://doi.org/10.1093/bioinformatics/btw115)
- Li và cộng sự (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
