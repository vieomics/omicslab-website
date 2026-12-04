---
slug: viral-genomics-workflow
title: "Một quy trình genomics virus từ read đến consensus"
description: "Điều gì xảy ra giữa mẫu virus và genome consensus: xử lý read, ánh xạ, gọi variant và các quyết định ở giữa. Bài viết mô tả các giai đoạn và những điểm kiểm tra nơi kết quả có thể bị dẫn dắt sai."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/viral-genomics-workflow-cover.jpg
---

:::info
Biến read sequencing từ mẫu virus thành genome consensus đòi hỏi một loạt quyết định nhỏ — cắt adapter, chọn trình tự tham chiếu, tham số ánh xạ, ngưỡng variant — và mỗi quyết định đều để lại dấu vết trên kết quả. Bài viết đi qua một quy trình read-to-consensus điển hình và mô tả những điểm mà kết quả trung gian được xem xét trước khi chấp nhận một genome.
:::

## Từ mẫu đến read

Genome virus có thể được sequencing theo hai hướng chính: bộ amplicon làm giàu genome virus đã biết, hoặc cách metagenomic sequencing toàn bộ trong mẫu rồi lọc sau. Amplicon là hướng phổ biến khi tác nhân và mức đa dạng của nó đã được mô tả tương đối rõ; giao thức multiplex PCR cho sequencing MinION và Illumina trên Zika và các virus khác là một thiết kế được tái sử dụng rộng rãi [1]. Hai hướng khác nhau ở chỗ gì có thể sai. Trong run amplicon, vị trí gắn primer làm lệch vùng thu được; trong run metagenomic, phần read virus có thể chỉ là tỷ lệ nhỏ, nên việc trừ read ký chủ và độ phủ trở thành câu hỏi giới hạn. Ở mức read, hàm lượng adapter, chất lượng theo chu kỳ và tổng độ phủ được kiểm tra so với mục tiêu của giao thức đang dùng.

## Ánh xạ và lựa chọn trình tự tham chiếu

Read được align với genome tham chiếu bằng BWA-MEM hoặc minimap2 với read dài. Tham chiếu quan trọng hơn vẻ ngoài của nó: một tham chiếu cũ hoặc khác biệt sẽ xé alignment quanh indel và có thể đẩy caller về phía kết quả sai. Với dữ liệu amplicon, trình tự primer được cắt khỏi alignment bằng công cụ như ivar hay bamclipper, vì primer không cắt có thể tạo variant apparent tại vị trí primer [2]. Ở giai đoạn này, độ phủ đều khắp genome được xem xét thay vì chỉ độ phủ trung bình; genome có 1.000× trung bình nhưng thủng 500 base ở giữa chưa phải kết quả hoàn chỉnh.

## Gọi variant và consensus

Gọi variant thường làm từ pileup, báo các allele ở mỗi vị trí cùng tần số và độ phủ hỗ trợ. Genome consensus sau đó là allele đa số tại mỗi vị trí, với các vị trí dưới ngưỡng độ phủ hoặc chất lượng được che thành không xác định. Ngưỡng che này cần được chú ý: nó quyết định phần genome thực sự được khẳng định trong trình tự cuối. Các variant trong mẫu trên một ngưỡng tần số được báo cáo có thể xuất riêng, vì một chuỗi consensus vốn dĩ thu gọn đa dạng trong ký chủ [2]. Sau khi consensus được chấp nhận, công cụ gán lineage hoặc clade đặt nó vào phylogeny tham chiếu và cho một nhãn như lineage pango [3]. Hai bộ dữ liệu Việt Nam đã công bố cho thấy hình dạng read-to-phylogeny này trong thực tế: 44 genome SARS-CoV-2 từ Hà Nội được đặt vào một cây maximum-likelihood dựng từ alignment 1.056 trình tự, trong đó có 41 trình tự Việt Nam khác [5], và 72 genome DENV-1 hoàn chỉnh từ đợt dịch 2017 tại Hà Nội, tạo bằng NGS, được so sánh với các trình tự Việt Nam trước đó và từ nhiều nơi trên thế giới [6].

![Cây maximum-likelihood của 1.056 trình tự SARS-CoV-2, tô màu theo vùng, trong đó trình tự Việt Nam màu trắng và genome của chính nghiên cứu tại Hà Nội màu đen, với các nhãn clade từ A và B đến B.1.1.1 trên cành](./imgs/sars-cov-2-hanoi-phylogeny.jpg)

*Hình 1 — Việc "đặt consensus vào phylogeny tham chiếu" cho ra gì khi chạy ở quy mô: cây maximum-likelihood của alignment 1.056 trình tự SARS-CoV-2 (44 của nghiên cứu, 41 trình tự Việt Nam khác) tô màu theo vùng, trình tự Việt Nam màu trắng và genome của chính nghiên cứu màu đen, với các nhãn clade (A, B, B.1, B.1.1, B.1.1.1, B.2, B.2.1 …) đánh dấu nhóm ở cấp lineage trên cành — vị trí của mẫu là một nhãn trên cây của người khác, vì thế nó được đọc cùng dữ kiện dịch tễ học. Từ [Nguyen và cộng sự (2020), *PLOS ONE* 15(12):e0242537](https://doi.org/10.1371/journal.pone.0242537), CC BY 4.0, [giấy phép](https://creativecommons.org/licenses/by/4.0/); file hình qua [PMC7671498](https://pmc.ncbi.nlm.nih.gov/articles/PMC7671498/figure/pone.0242537.g001/); tác giả Nguyen TT và cộng sự; thu nhỏ còn 1500 px chiều rộng, các phần còn lại giữ nguyên.*

| Giai đoạn | Công cụ thường dùng | Kết quả kiểm tra |
|---|---|---|
| QC và cắt read | fastp, cutadapt | hàm lượng adapter, chất lượng theo chu kỳ, độ phủ |
| Cắt primer (amplicon) | ivar, bamclipper | variant apparent gần vị trí primer |
| Ánh xạ | BWA-MEM, minimap2 | độ phủ đều, khoảng trống coverage |
| Gọi variant | ivar variants, bcftools | tần số allele, độ phủ tại variant |
| Consensus | bcftools consensus, ivar consensus | base bị che, vùng không xác định |

*Bảng 1 — Các giai đoạn điển hình của quy trình read-to-consensus cho virus và các kết quả trung gian được xem lại.*

## Trên nền tảng

nf-core/viralrecon cài đặt quy trình dạng này — QC, cắt, ánh xạ, gọi variant và consensus — cho dữ liệu Illumina và Nanopore, phát triển quanh SARS-CoV-2 và cấu hình được cho các genome virus khác [4]. Trên Omicslab, quy trình chạy như tác vụ phân tích trên dữ liệu riêng, với tham chiếu, file primer bed và phiên bản tham số được lưu cùng kết quả để tái tạo genome sau này.

## Genome consensus không cho thấy điều gì

Genome consensus là một bản tóm tắt, không phải bản thân mẫu. Variant tần số thấp bị bỏ đi, mẫu lẫn có thể cho ra trình tự trông hợp lý nhưng là hợp xứ, và thống kê coverage che giấu phân bố lỗi giữa các vị trí. Khi đa dạng quan trọng, báo cáo ở mức tần số là kết quả trung thực hơn. Cuối cùng, genome chỉ đặt mẫu vào một phylogeny; suy luận lan truyền từ vị trí đó là giả thuyết phải kiểm tra bằng thông tin dịch tễ học, không phải kết luận nằm sẵn trong trình tự.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics tác nhân gây bệnh trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Quick J và cộng sự (2017), *Nature Protocols* 12(6):1261–1276 — [doi:10.1038/nprot.2017.066](https://doi.org/10.1038/nprot.2017.066)
- Grubaugh ND và cộng sự (2019), *Genome Biology* 20(1):8 — [doi:10.1186/s13059-018-1618-7](https://doi.org/10.1186/s13059-018-1618-7)
- O'Toole Á và cộng sự (2021), *Virus Evolution* 7(2):veab064 — [doi:10.1093/ve/veab064](https://doi.org/10.1093/ve/veab064)
- `nf-core/viralrecon` — [nf-co.re/viralrecon](https://nf-co.re/viralrecon)
- Nguyen TT và cộng sự (2020), *PLOS ONE* 15(12):e0242537 — [doi:10.1371/journal.pone.0242537](https://doi.org/10.1371/journal.pone.0242537)
- Dang TT, Pham MH, Bui HV, Van Le D (2020), *Virology Journal* 17(1):7 — [doi:10.1186/s12985-020-1280-z](https://doi.org/10.1186/s12985-020-1280-z)
