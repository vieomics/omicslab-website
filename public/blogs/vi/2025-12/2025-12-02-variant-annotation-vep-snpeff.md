---
slug: variant-annotation-vep-snpeff
title: "Chú giải biến thể với VEP và SnpEff: hệ quả, mặc định và giới hạn của dự đoán"
description: "Chú giải biến thể chuyển một VCF thành hệ quả và mã định danh gene như thế nào, VEP và SnpEff khác nhau ở đâu theo mặc định, và vì sao hệ quả dự đoán không phải là đo lường."
authors: [vieomics]
tags: [variant-calling, genome-assembly, article]
image: ./imgs/variant-annotation-vep-snpeff-cover.jpg
---

:::info
Tệp gọi biến thể ghi lại những vị trí mẫu khác trình tự tham chiếu; tệp không cho biết những khác biệt đó có nghĩa gì. Chú giải ánh xạ từng biến thể lên transcript, gán hệ quả dự đoán và gắn mã định danh để các cơ sở dữ liệu khác tra cứu được. VEP và SnpEff thực hiện bước này với các mặc định khác nhau, và những mặc định đó tạo ra khác biệt khi hai phòng thí nghiệm so sánh danh sách của mình.
:::

## Từ tọa độ đến hệ quả

Chú giải phụ thuộc vào một mô hình gene: tệp GTF hoặc GFF3 mô tả exon, transcript và vùng mã hóa. Mỗi biến thể được đối chiếu với mọi transcript trong mô hình và gán một thuật ngữ trong bộ từ vựng có kiểm soát — `missense_variant`, `stop_gained`, `splice_donor_variant`, v.v.

![Các loại đột biến điểm: một thay đổi một base có thể là đồng nghĩa, missense (bảo thủ hoặc không bảo thủ) hoặc tạo codon kết thúc](./imgs/point-mutation-consequences.svg)

*Hình 1 — Bộ từ vựng có kiểm soát trong thực tế: cùng một kiểu thay đổi một base có thể là không đổi (đồng nghĩa), đổi một axit amin (missense, bảo thủ hay không) hoặc tạo codon kết thúc (nonsense). Đây là nhãn ở mức trình tự, không phải ảnh hưởng đo được trên protein. Nguồn: Wikimedia Commons, [File:Point mutations-en.svg](https://commons.wikimedia.org/wiki/File:Point_mutations-en.svg); bản vẽ gốc của Jonsta247, bản chuyển SVG của Mikey641, CC BY-SA 4.0.*

Một biến thể thường có nhiều hệ quả, mỗi transcript một hệ quả. Việc chọn hệ quả "nghiêm trọng nhất" là một quy ước, không phải thuộc tính của dữ liệu, và các pipeline xếp hạng thuật ngữ theo cách khác nhau.

![Một pre-mRNA có thể được cắt ghép thành các mRNA khác nhau, tạo ra các dạng protein khác nhau](./imgs/alternative-splicing-isoforms.jpg)

*Hình 2 — Vì sao một biến thể có thể mang nhiều hệ quả: cùng một pre-mRNA có thể được cắt ghép thành các mRNA và protein khác nhau, nên hệ quả của biến thể được đánh giá theo từng transcript, và hai công cụ có thể báo thuật ngữ khác nhau cho cùng một vị trí. Nguồn: Wikimedia Commons, [File:Splicing overview.jpg](https://commons.wikimedia.org/wiki/File:Splicing_overview.jpg); tác giả Agathman, CC BY-SA 3.0.*

## VEP và SnpEff: cùng công việc, mặc định khác nhau

| | VEP | SnpEff |
|---|---|---|
| Dữ liệu tham chiếu | Cache Ensembl, có phiên bản | Cơ sở dữ liệu dựng từ GTF/GFF |
| Transcript mặc định | Một transcript mỗi gene, thường là canonical | Báo cáo toàn bộ transcript |
| Bộ từ vựng | Thuật ngữ Sequence Ontology | Thuật ngữ riêng, ánh xạ sang SO |
| Dùng ngoại tuyến | Cần tải cache | Dựng cơ sở dữ liệu tại máy |

*Bảng 1 — Hành vi mặc định của hai công cụ cho cùng một bước chú giải.*

Khác biệt thực tế nằm ở việc transcript nào xuất hiện trong kết quả và thứ tự ưu tiên hệ quả. Một biến thể được gắn nhãn missense ở công cụ này có thể hiện là đồng nghĩa hoặc intron ở công cụ kia nếu hai bên chọn transcript khác nhau. Cả hai đều không sai; điều cần làm là ghi rõ bộ transcript đã dùng.

## Hệ quả dự đoán không phải là đo lường

Dự đoán missense chỉ nói codon thay đổi, không nói protein thay đổi. Các công cụ như SIFT và PolyPhen thêm một lớp dự đoán nữa, mỗi công cụ có tỉ lệ sai sót riêng, và điểm số của chúng tương quan với nhau nhưng không tương quan đơn giản với mức ảnh hưởng đo được.

Chú giải cũng phụ thuộc vào phiên bản assembly tham chiếu và mô hình gene. Chú giải bằng một bản phát hành khác với bản dùng để gọi biến thể sẽ tạo ra sai lệch khó phát hiện, nên cần ghi lại cả hai phiên bản.

## Thực hành

Ví dụ đọc tám biến thể đã chú giải và xếp hạng chúng theo độ nghiêm trọng của hệ quả — cùng thứ tự VEP dùng khi báo cáo hệ quả nghiêm trọng nhất cho mỗi biến thể.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run annotate
```

Dự kiến — xếp từ nghiêm trọng nhất tới nhẹ nhất:

| RANK | VARIANT | GENE | CONSEQUENCE | IMPACT | HGVS_C | HGVS_P |
|---|---|---|---|---|---|---|
| 2 | chr2:411800 G>T | GENE4 | splice_donor_variant | HIGH | c.499+1G>T | . |
| 3 | chr1:124500 AT>A | GENE2 | frameshift_variant | HIGH | c.215del | p.Gly73Valfs*4 |
| 4 | chr4:701233 C>T | GENE6 | stop_gained | HIGH | c.812C>T | p.Ser271* |
| 5 | chr1:100124 A>G | GENE1 | missense_variant | MODERATE | c.346A>G | p.Arg116Gly |
| 5 | chr5:950102 G>C | GENE8 | missense_variant | MODERATE | c.770G>C | p.Gly257Ala |
| 7 | chr2:305112 T>C | GENE3 | synonymous_variant | LOW | c.126T>C | p.Pro42= |
| 8 | chr4:812456 T>A | GENE7 | 5_prime_UTR_variant | MODIFIER | c.-42T>A | . |
| 10 | chr3:620099 A>G | GENE5 | intron_variant | MODIFIER | c.100+34A>G | . |

*Dự kiến của `pixi run annotate` — `8 annotated variants: HIGH=3, LOW=1, MODERATE=2, MODIFIER=2`.*

- `impact` và `rank` là hai thứ khác nhau: nhãn impact là một hộp bốn giá trị, còn rank là toàn bộ thứ tự nghiêm trọng, nên biến thể nối splice và biến thể frameshift đều là `HIGH` nhưng không phải cùng một dòng.
- Hai biến thể missense hòa nhau ở hạng 5 — thứ tự chỉ tách các lớp hệ quả; trong cùng một lớp, yếu tố khác (tần số, kiểu hình, điểm dự đoán) phải phá vỡ thế hòa.
- Các cột HGVS là thứ làm cho hệ quả có thể báo cáo, và chúng phụ thuộc vào transcript: cùng một biến thể có thể cho chuỗi `c.` và `p.` khác nhau trên phiên bản transcript khác.
- Xếp hạng là một dự đoán từ mô hình gene, không phải một đo lường hiệu ứng của biến thể — chính phần trên tồn tại vì lý do đó.

Ví dụ đầy đủ: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## Trên nền tảng

`nf-core/sarek` có bước chú giải chạy VEP và SnpEff trên VCF đã gọi, nên hệ quả được tạo ra trong cùng quy trình với bước gọi biến thể. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và công cụ chú giải được chọn bằng `--tools` (`vep`, `snpeff`, hoặc cả hai).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

`nf-variants` là pipeline production của Omicslab kết hợp gọi biến thể với chú giải và phân loại ACMG/AMP, trên mẫu normal, tumour, tumour-only và FFPE. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- McLaren và cộng sự (2016), *Genome Biology* — [doi:10.1186/s13059-016-0974-4](https://doi.org/10.1186/s13059-016-0974-4)
- Cingolani và cộng sự (2012), *Fly* — [doi:10.4161/fly.19695](https://doi.org/10.4161/fly.19695)
- Danecek và cộng sự (2011), *Bioinformatics* — [doi:10.1093/bioinformatics/btr330](https://doi.org/10.1093/bioinformatics/btr330)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
