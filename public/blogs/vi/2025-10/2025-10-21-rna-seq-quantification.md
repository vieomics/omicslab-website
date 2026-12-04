---
slug: rna-seq-quantification
title: "Từ read đến count: alignment và selective alignment"
description: "Định lượng RNA-seq đếm read theo gene hoặc bản phiên mã. Alignment có nhận biết điểm nối và selective alignment khác nhau ở đâu, số đếm biểu diễn điều gì, và nên kiểm tra gì trước khi phân tích biểu hiện khác biệt."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/rna-seq-quantification-cover.jpg
---

:::info
Định lượng biến read thành một con số cho mỗi gene hoặc mỗi bản phiên mã, và mọi bước sau đều thừa hưởng những con số đó. Có hai họ phương pháp: aligner nhận biết điểm nối đặt từng read lên hệ gen rồi đếm phần giao với chú giải, và selective alignment chấm điểm read trực tiếp trên trình tự bản phiên mã. Số đếm khác nhau ở những điểm nhỏ, hiếm khi làm đổi một kết quả mạnh và có thể làm đổi một kết quả ở ngưỡng, nên phương pháp, phiên bản và tham số cần được ghi lại.
:::

## Đếm bằng alignment

Aligner như STAR hoặc HISAT2 đặt từng read lên hệ gen tham chiếu, tách read qua điểm nối exon khi cần. Một công cụ đếm riêng như featureCounts hoặc HTSeq sau đó gán read cho gene theo một quy tắc cố định: read chồng lên nhiều gene có thể bị bỏ hoặc vẫn được gán, read paired có thể đếm một hoặc hai lần (Anders và cộng sự, 2015). Những quy tắc này không trung tính: một bảng đếm dựng với thiết lập khác là một bảng khác.

![RNA-seq từ gene đến count: phiên mã và cắt ghép in vivo, cắt đoạn, phiên mã ngược và giải trình tự in vitro, rồi căn chỉnh read về chuỗi hệ gen và dựng lại các biến thể điểm nối A và B in silico](./imgs/rna-seq-read-alignment.png)

*Hình 1 — Con đường mà một số đếm đi qua alignment: gene được phiên mã và cắt ghép, mRNA bị cắt đoạn, chuyển thành cDNA và giải trình tự, rồi các read được căn chỉnh về chuỗi hệ gen, nơi chúng dựng lại các biến thể điểm nối mà quy tắc đếm sau đó gán cho gene. Cắt từ Hình 4 của Lowe, Shirley, Bleackley, Dolan và Shafee, "Transcriptomics technologies", *PLOS Computational Biology* 13(5):e1005457 (2017), qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Transcriptomics_technologies_-_journal_pcbi.1005457.pdf), giấy phép CC BY 4.0; kết xuất ở 300 dpi từ tệp PDF và cắt lấy phần hình, không thay đổi gì khác.*

## Đếm mà không cần alignment đầy đủ

Selective alignment chấm điểm read trực tiếp trên transcriptome và dùng bước kỳ vọng–cực đại để chia các fragment dùng chung giữa những isoform. Salmon và kallisto đưa cách làm này vào thực hành thường quy, và việc hiệu chỉnh thiên lệch GC cùng thành phần trình tự cải thiện mức đồng thuận với số đếm từ alignment (Bray và cộng sự, 2016; Patro và cộng sự, 2017). Cái giá là phụ thuộc vào chú giải: bản phiên mã không có trong index thì không định lượng được, và index cần có decoy để các fragment hệ gen không gán được không làm phồng ước lượng.

## Mức gene hay mức bản phiên mã

Số đếm mức gene là lựa chọn an toàn hơn khi so sánh giữa các điều kiện, vì ước lượng theo isoform mang thêm bất định mà phần lớn mô hình đếm không biểu diễn. Đầu ra mức bản phiên mã vẫn hữu ích để xem chuyển đổi isoform, miễn là bất định được mang theo. RSEM và các công cụ tương tự báo cáo bất định đó một cách tường minh (Li & Dewey, 2011); bỏ qua nó khiến những khác biệt isoform nhỏ trông chắc chắn hơn thực tế.

## Kiểm tra trước khi phân tích khác biệt

Bốn kiểm tra bắt được phần lớn lỗi ở bước trên. Xác nhận thiết lập strandedness khớp với protocol thư viện, vì đặt ngược sẽ giảm một nửa tỉ lệ gán read. Xem tỉ lệ read được gán vào feature; mức giảm lớn thường là nhiễm rRNA, adapter còn sót hoặc sai phiên bản chú giải. So sánh phân bố số đếm giữa các mẫu để tìm mẫu tách nhóm. Cuối cùng, kiểm tra kích thước thư viện và phân bố số đếm có khớp với thiết kế hay không.

| Phương pháp | Điểm mạnh | Kiểu lỗi điển hình |
|---|---|---|
| Alignment nhận biết điểm nối | Đặt read tường minh, xem được read nhập nhằng | Chậm hơn; quy tắc đếm quyết định kết quả |
| Selective alignment | Nhanh; có sẵn hiệu chỉnh thiên lệch | Phụ thuộc index đầy đủ và có decoy |

*Bảng 1 — Mỗi cách làm mạnh ở đâu và thường hỏng ở đâu.*

## Trên nền tảng

`nf-core/rnaseq` chạy trọn quy trình từ read thô đến ma trận đếm, với STAR và Salmon là hai tuyến mặc định, có phát hiện strandedness và báo cáo MultiQC mang theo tỉ lệ gán read ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)). Số đếm trả về ở mức gene và có thể đưa thẳng sang bước phân tích khác biệt.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích RNA-seq trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Anders, S., Pyl, P. T. & Huber, W. (2015). HTSeq — a Python framework to work with high-throughput sequencing data. *Bioinformatics*, 31, 166–169. https://doi.org/10.1093/bioinformatics/btu638
2. Bray, N. L., Pimentel, H., Melsted, P. & Pachter, L. (2016). Near-optimal probabilistic RNA-seq quantification. *Nature Biotechnology*, 34, 525–527. https://doi.org/10.1038/nbt.3519
3. Patro, R., Duggal, G., Love, M. I., Irizarry, R. A. & Kingsford, C. (2017). Salmon provides fast and bias-aware quantification of transcript expression. *Nature Methods*, 14, 417–419. https://doi.org/10.1038/nmeth.4197
4. Li, B. & Dewey, C. N. (2011). RSEM: accurate transcript quantification from RNA-seq data with or without a reference genome. *BMC Bioinformatics*, 12, 323. https://doi.org/10.1186/1471-2105-12-323

- Ảnh bìa: [DNA sequencing](https://commons.wikimedia.org/wiki/File:DNA_sequencing.jpg) — Linda Bartlett, National Cancer Institute, Wikimedia Commons, Public domain
