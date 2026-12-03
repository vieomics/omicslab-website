---
slug: amr-gene-detection
title: "Phát hiện gene kháng kháng sinh từ bộ genome đã lắp ráp"
description: "AMRFinderPlus và các công cụ tương tự so sánh bộ genome với cơ sở dữ liệu kháng thuốc có kiểm duyệt. Bài viết mô tả cách một kết quả được tạo ra, vì sao gene được phát hiện không phải kiểu hình, và khi nào chúng tôi kiểm tra lại ở mức read."
tags: [bacterial-genomics, antimicrobial-resistance, functional-annotation, article]
authors: [vieomics]
image: ./imgs/amr-gene-detection-cover.jpg
---

:::info
Các công cụ phát hiện gene kháng kháng sinh so sánh protein dự đoán hoặc contig với cơ sở dữ liệu kháng thuốc có kiểm duyệt. Chúng nhanh và hữu ích cho giám sát, nhưng gene được phát hiện chỉ là nhận định về tương đồng trình tự, không phải nồng độ ức chế tối thiểu của chủng. Bài viết mô tả cách tìm kiếm hoạt động và khi nào chúng tôi kiểm chứng lại.
:::

## Các công cụ tìm kiếm gì

AMRFinderPlus tìm trong Reference Gene Catalog của NCBI và báo một số đột biến điểm, với ngưỡng tương đồng và độ phủ đã được kiểm duyệt. ResFinder 4.0 ánh xạ gene thu nhận và đột biến nhiễm sắc thể sang kiểu hình kháng thuốc dự kiến. CARD và RGI là nguồn được dùng rộng rãi khác. Các cơ sở dữ liệu khác nhau về phạm vi và mức kiểm duyệt, nên tên công cụ không cho biết đã tìm trong đâu; cần ghi phiên bản vào kết quả.

## Đọc một kết quả

Kết quả khớp toàn chiều dài, tương đồng cao có thể được hiểu là gene mang chức năng đã chú giải. Kết quả khớp một phần ở đầu contig thì không: gene có thể nguyên vẹn trong hệ gen và bị cắt bởi lắp ráp. Codon kết thúc nội tại và lỗi dịch khung gợi ý pseudogene, dù lỗi đọc ngắn cũng tạo kiểu mẫu tương tự. Gene nội tại, như *ampC* nhiễm sắc thể ở một số loài, là kết quả dự kiến và không nên báo là kháng thuốc thu nhận.

| Kết quả | Cách hiểu hợp lý |
|---|---|
| Toàn chiều dài, tương đồng cao | Có khả năng gene còn chức năng |
| Một phần, ở ranh giới contig | Chưa kết luận; cần kiểm tra read |
| Gene nội tại của loài | Dự kiến, không phải bằng chứng thu nhận |

*Bảng 1 — Cách chúng tôi đọc các nhóm kết quả tìm kiếm AMR thường gặp.*

## Điều tìm kiếm gene không cho biết

Sự hiện diện của gene không phản ánh biểu hiện, mất porin, điều hòa bơm thải hay allele mới dưới ngưỡng báo cáo. Nó cũng không cho biết gene nằm trên plasmid hay nhiễm sắc thể, yếu tố quan trọng cho nguy cơ lan truyền, vốn cần phân tích plasmid riêng. Khi có kháng sinh đồ, chúng tôi đối chiếu với kiểu gene và báo điểm không khớp như một phát hiện.

## Trên nền tảng

Có thể chạy sàng lọc AMR cùng yếu tố độc lực và cụm gene sinh tổng hợp bằng [nf-core/funcscan](https://nf-co.re/funcscan). Trên Omicslab, quy trình chạy như tác vụ phân tích, phiên bản cơ sở dữ liệu lưu cùng kết quả để tái lập.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Feldgarden M và cộng sự (2021), *Scientific Reports* 11(1):12728 — [doi:10.1038/s41598-021-91456-0](https://doi.org/10.1038/s41598-021-91456-0)
- Bortolaia V và cộng sự (2020), *Journal of Antimicrobial Chemotherapy* 75(12):3491–3500 — [doi:10.1093/jac/dkaa345](https://doi.org/10.1093/jac/dkaa345)
- Alcock BP và cộng sự (2023), *Nucleic Acids Research* 51(D1):D690–D699 — [doi:10.1093/nar/gkac920](https://doi.org/10.1093/nar/gkac920)
- `nf-core/funcscan` — [nf-co.re/funcscan](https://nf-co.re/funcscan)
