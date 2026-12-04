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
