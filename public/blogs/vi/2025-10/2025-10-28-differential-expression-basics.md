---
slug: differential-expression-basics
title: "Biểu hiện khác biệt: thiết kế, lặp sinh học và cách đọc kết quả"
description: "Kiểm định biểu hiện khác biệt so sánh khác biệt giữa các nhóm với biến động bên trong mỗi nhóm. Vì sao thiết kế quan trọng hơn phần mềm, nên chạy bao nhiêu lặp, và đọc bảng kết quả thế nào."
authors: [vieomics]
tags: [genomics, statistics, article]
image: ./imgs/differential-expression-basics-cover.jpg
---

:::info
Kiểm định biểu hiện khác biệt hỏi liệu khác biệt số đếm giữa hai nhóm có lớn hơn biến động bên trong mỗi nhóm hay không. Câu trả lời phụ thuộc vào thiết kế — mẫu được xếp vào nhóm thế nào, chạy bao nhiêu lặp, còn điều gì khác giữa hai nhóm — nhiều hơn là vào phần mềm. DESeq2 và edgeR dùng những mô hình nhị thức âm tương tự nhau, và đầu ra chỉ diễn giải được trong giới hạn mà thiết kế cho phép.
:::

## Kiểm định so sánh điều gì

Số đếm được mô hình hoá bằng phân bố nhị thức âm với phương sai gồm hai phần: nhiễu đếm Poisson và một số hạng dispersion ước lượng từ các lặp. Kiểm định so sánh khác biệt quan sát được giữa nhóm với dispersion đó, sau khi kích thước thư viện được tính đến qua size factor (Love và cộng sự, 2014; Robinson và cộng sự, 2010). Khi ít lặp, ước lượng dispersion không ổn định, nên cả hai công cụ mượn thông tin giữa các gene; kết quả vì thế phụ thuộc vào toàn bộ dữ liệu, không phải từng gene riêng lẻ.

## Lặp sinh học và năng lực phát hiện

Ba lặp mỗi nhóm là phổ biến, và thường không đủ cho những hiệu ứng khiêm tốn. Một so sánh có hệ thống cho thấy cần ít nhất sáu lặp mỗi nhóm để phát hiện đáng tin cậy mức thay đổi gấp đôi với các công cụ được thử, và công cụ nào ít quan trọng hơn số lặp (Schurch và cộng sự, 2016). Tăng độ sâu giải trình tự không thay thế được: nó làm số đếm sắc nét hơn mà không thêm biến động sinh học, nên chỉ giảm nhiễu kỹ thuật và để nguyên nhiễu sinh học.

## Những lựa chọn làm thay đổi danh sách

Bốn thiết lập đưa gene vào hoặc ra khỏi tập có ý nghĩa: hiệu chỉnh đa kiểm định, lọc độc lập, co mức thay đổi và bản thân kiểm định. Co mức thay đổi thay giá trị nhiễu của gene ít đếm bằng một ước lượng kéo về 0, làm đổi thứ hạng nhưng không đổi kiểm định bên dưới (Zhu và cộng sự, 2019). Kiểm định tỉ số hợp lý trả lời câu hỏi khác kiểm định Wald — so sánh mô hình thay vì một hệ số — và hai loại không nên trộn trong cùng một bảng.

![Hai MA plot của cùng một so sánh: trung bình biểu hiện trên trục x và log2 mức thay đổi trên trục y, đường ngưỡng đứt nét tại cộng và trừ một, các gene có p-value hiệu chỉnh dưới 0,1 được tô đỏ](./imgs/de-ma-plot-thresholds.png)

*Hình 1 — Ngưỡng là một phần của giả thuyết. Cả hai panel trình bày cùng một so sánh mười so với mười một mẫu giữa hai dòng chuột (bộ dữ liệu Bottomly và cộng sự): trung bình biểu hiện trên trục x, log2 mức thay đổi ước lượng trên trục y, đường đứt nét tại ±1, và các gene có p-value hiệu chỉnh < 0,1 tô đỏ. Ở (A), kiểm định hỏi liệu |log2 mức thay đổi| > 1, nên các gene đỏ nằm ngoài dải đứt nét; ở (B), kiểm định hỏi liệu |log2 mức thay đổi| < 1, và tập được tô chuyển vào trong dải — cùng dữ liệu, câu hỏi khác và danh sách khác. Hình 4 từ [Love, Huber & Anders (2014), *Genome Biology* 15:550](https://doi.org/10.1186/s13059-014-0550-8), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); ảnh qua [PMC4302049](https://pmc.ncbi.nlm.nih.gov/articles/PMC4302049/), trích từ PDF bài báo, không cắt, rộng 1181 px.*

## Đọc bảng kết quả

Đọc `baseMean` trước: một mức thay đổi lớn trên gene có trung bình năm count không phải bằng chứng ngang với cùng mức thay đổi trên trung bình năm trăm. Sau đó đọc p-value đã hiệu chỉnh, không phải p-value thô, và xem mức thay đổi là một ước lượng kèm khoảng tin cậy, không phải con số cố định. Cuối cùng, tách gene đã được kiểm định và không có ý nghĩa khỏi gene bị lọc trước khi kiểm định; hai điều đó không phải cùng một khẳng định.

| Cột | Cho biết điều gì | Cách hiểu sai thường gặp |
|---|---|---|
| `baseMean` | Số đếm chuẩn hoá trung bình | Đọc như mức biểu hiện |
| `log2FoldChange` | Độ lớn hiệu ứng ước lượng | Đọc như một tỉ lệ chính xác |
| `padj` | P-value đã hiệu chỉnh theo FDR | Đọc như xác suất gene không đổi |

*Bảng 1 — Ba cột mang phần lớn việc diễn giải.*

## Trên nền tảng

Số đếm từ `nf-core/rnaseq` ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)) đưa thẳng sang bước phân tích khác biệt, và samplesheet của pipeline xác định các nhóm. Giữ thiết kế trong một tệp, thay vì trong script và một ghi chú riêng, là điều làm kết quả tái lập được.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích RNA-seq trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Love, M. I., Huber, W. & Anders, S. (2014). Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2. *Genome Biology*, 15, 550. https://doi.org/10.1186/s13059-014-0550-8
2. Robinson, M. D., McCarthy, D. J. & Smyth, G. K. (2010). edgeR: a Bioconductor package for differential expression analysis of digital gene expression data. *Bioinformatics*, 26, 139–140. https://doi.org/10.1093/bioinformatics/btp616
3. Schurch, N. J. và cộng sự (2016). How many biological replicates are needed in an RNA-seq experiment and which differential expression tool should you use? *RNA*, 22, 839–851. https://doi.org/10.1261/rna.053959.115
4. Zhu, A., Ibrahim, J. G. & Love, M. I. (2019). Heavy-tailed prior distributions for sequence count data: removing the noise and preserving large differences. *Bioinformatics*, 35, 2084–2092. https://doi.org/10.1093/bioinformatics/bty895

- Ảnh bìa: [A cell culture plate with induced pluripotent stem cells](https://commons.wikimedia.org/wiki/File:A_cell_culture_plate_with_induced_pluripotent_stem_cells_(46291373491).jpg) — Daniel Soñé Photography / NCATS, Wikimedia Commons, Public domain
