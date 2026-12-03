---
slug: metadata-standards
title: "Tiêu chuẩn metadata cho dự án genomics: chọn bộ tối thiểu"
description: "Các checklist cộng đồng định nghĩa thông tin tối thiểu mà một bộ dữ liệu giải trình tự cần. Việc thực tế là chọn đúng tầng, ghi lại phiên bản chuẩn và giữ giá trị nhất quán đủ để tái sử dụng."
authors: [vieomics]
tags: [data-management, metadata, article]
image: ./imgs/metadata-standards-cover.jpg
---

:::info
Metadata là thứ biến một tệp thành bộ dữ liệu mà người khác có thể diễn giải. Với dự án giải trình tự, nó ghi sinh vật, mẫu, cách tạo thư viện, cách cấu hình lần chạy và mục đích của nghiên cứu. Các chuẩn cộng đồng định nghĩa một bộ tối thiểu; phần việc thực tế là chọn chuẩn phù hợp, ghi lại phiên bản và giữ giá trị nhất quán giữa các mẫu.
:::

## Ba tầng

Metadata dễ quản lý hơn khi tách thành ba tầng. Tầng nghiên cứu mang tiêu đề, người chủ trì, nhà tài trợ, phê duyệt đạo đức, điều kiện đồng thuận và giấy phép. Tầng mẫu mô tả những gì được thu: sinh vật, mô, giai đoạn phát triển, kiểu hình, môi trường, ngày và nơi thu. Tầng assay mô tả những gì được làm: kit tạo thư viện, chiến lược và cách chọn thư viện, mẫu thiết bị, cấu hình đọc và phiên bản pipeline. Tách tầng cho phép một mô tả mẫu phục vụ nhiều assay và làm rõ ai chịu trách nhiệm cho từng trường.

## Các chuẩn bao phủ gì

MIxS là một họ checklist thông tin tối thiểu cho marker gene, genome và metagenome, với phần mở rộng cho mẫu gắn vật chủ, môi trường và các loại khác (Yilmaz và cộng sự, 2011; Field và cộng sự, 2011). MIMARKS bao phủ khảo sát marker gene, còn MINSEQE bao phủ thí nghiệm giải trình tự thông lượng cao, gồm RNA-seq. ENA và SRA công bố checklist và mẫu nộp ánh xạ nhiều trường này sang accession của kho (Yuan và cộng sự, 2023; Katz và cộng sự, 2022). Các chuẩn này quy định thông tin tối thiểu, không phải một schema đầy đủ, và chúng chồng lấn. Chọn chuẩn nào ít quan trọng hơn việc áp dụng nhất quán và ghi lại phiên bản đã dùng.

## Một bộ tối thiểu có thể mang theo

Một bộ khả thi cho dự án giải trình tự gồm mã mẫu, tên sinh vật kèm mã NCBI Taxonomy, mô hoặc nguồn, giai đoạn phát triển, xử lý, ngày và nơi thu, chiến lược thư viện, nguồn thư viện, cách chọn thư viện, mẫu thiết bị, độ dài đọc, chỉ số toàn vẹn RNA khi phù hợp, và lô. Không phải dự án nào cũng cần mọi trường. Những trường làm thay đổi cách diễn giải dữ liệu — sinh vật, chiến lược thư viện, strandedness, genome tham chiếu — không nên là tuỳ chọn trên thực tế.

## Giá trị có kiểm soát và văn bản tự do

Dùng từ vựng cộng đồng khi có: NCBI Taxonomy cho sinh vật, ENVO cho môi trường, UBERON cho thuật ngữ giải phẫu, OBI cho assay. Giữ nhãn gốc của người nộp bên cạnh thuật ngữ ontology, vì thuật ngữ đã ánh xạ có thể mất chi tiết có lúc thu mẫu. Ghi đơn vị rõ ràng và dùng ngày ISO 8601. Phân biệt các kiểu thiếu: "không thu", "không áp dụng" và "hạn chế" mang nghĩa khác nhau, còn ô trống thì mơ hồ. Không thay giá trị gốc bằng ánh xạ; giữ cả hai cột.

## Kiểm tra và quản lý phiên bản

Một mẫu và một schema biến chính sách metadata thành thứ kiểm tra được. Khai báo trường bắt buộc, giá trị được phép và định dạng, rồi kiểm tra trước khi nộp thay vì sau khi người phản biện hỏi. Ghi tên và phiên bản checklist, giữ data dictionary, và lưu metadata cùng dữ liệu cũng như trong kiểm soát phiên bản khi nó thay đổi. Định dạng văn bản thuần như CSV và TSV dễ bảo tồn hơn bảng tính độc quyền, và cho diff rõ ràng. Khi nộp, ánh xạ trường nội bộ sang trường của kho và giữ accession tạo ra.

## Truy cập là một phần của hồ sơ

Điều kiện đồng thuận, phê duyệt đạo đức, ngày embargo, giấy phép và hội đồng truy cập dữ liệu thuộc tầng nghiên cứu, không phải một email riêng. Metadata công khai có thể song hành với dữ liệu có kiểm soát: ENA và SRA cho phép hồ sơ nghiên cứu và mẫu công khai trong khi quyền truy cập read được quản lý. Một bộ dữ liệu có thể tìm thấy và có điều kiện truy cập rõ ràng mà không cần tải xuống công khai; các nguyên tắc FAIR mô tả rõ sự tách biệt này (Wilkinson và cộng sự, 2016).

| Tầng | Trường ví dụ | Từ vựng hoặc chuẩn |
|---|---|---|
| Nghiên cứu | Tiêu đề, PI, nhà tài trợ, phê duyệt đạo đức, đồng thuận, giấy phép | Chính sách tổ chức; metadata DataCite |
| Mẫu | Sinh vật, mô, giai đoạn, môi trường, ngày thu | MIxS; NCBITaxon, UBERON, ENVO |
| Assay | Kit thư viện, chiến lược, cách chọn, thiết bị, độ dài đọc | MIxS; MINSEQE |
| Phân tích | Pipeline, phiên bản, genome tham chiếu, tham số | Tài liệu workflow; schema nf-core |

*Bảng 1 — Các tầng metadata và nguồn từ vựng của chúng.*

:::info
**Bạn có dữ liệu riêng?** Omicslab hỗ trợ tổ chức, lưu trữ và archive dữ liệu genomics. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Yilmaz, P., Kottmann, R., Field, D. và cộng sự (2011). Minimum information about a marker gene sequence (MIMARKS) and minimum information about any (x) sequence (MIxS) specifications. *Nature Biotechnology*, 29(5), 415–420. https://doi.org/10.1038/nbt.1823
2. Field, D., Amaral-Zettler, L., Cochrane, G. và cộng sự (2011). The Genomic Standards Consortium. *PLOS Biology*, 9(6), e1001088. https://doi.org/10.1371/journal.pbio.1001088
3. Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J. và cộng sự (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018. https://doi.org/10.1038/sdata.2016.18
4. Yuan, D., Ahamed, A., Burgin, J. và cộng sự (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
5. Katz, K., Shutov, O., Lapoint, R. và cộng sự (2022). The Sequence Read Archive: a decade more of explosive growth. *Nucleic Acids Research*, 50(D1), D387–D390. https://doi.org/10.1093/nar/gkab1053

- Ảnh bìa: [Engineering Societies Library Card Catalog](https://commons.wikimedia.org/wiki/File:Engineering_Societies_Library_Card_Catalog.jpg) — TheEngineerHistorian, Wikimedia Commons, CC0
