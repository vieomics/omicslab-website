---
slug: amr-gene-detection
title: "Phát hiện gene kháng kháng sinh từ bộ genome đã lắp ráp"
description: "AMRFinderPlus và các công cụ tương tự so sánh bộ genome với cơ sở dữ liệu kháng thuốc có kiểm duyệt. Bài viết mô tả cách một kết quả được tạo ra, vì sao gene được phát hiện không phải kiểu hình, và khi nào một kết quả được kiểm tra lại ở mức read."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/amr-gene-detection-cover.jpg
---

:::info
Các công cụ phát hiện gene kháng kháng sinh so sánh protein dự đoán hoặc contig với cơ sở dữ liệu kháng thuốc có kiểm duyệt. Chúng nhanh và hữu ích cho giám sát, nhưng gene được phát hiện chỉ là nhận định về tương đồng trình tự, không phải nồng độ ức chế tối thiểu của chủng. Bài viết mô tả cách tìm kiếm hoạt động và khi nào một kết quả được kiểm chứng lại.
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

*Bảng 1 — Cách đọc các nhóm kết quả tìm kiếm AMR thường gặp.*

## Điều tìm kiếm gene không cho biết

Sự hiện diện của gene không phản ánh biểu hiện, mất porin, điều hòa bơm thải hay allele mới dưới ngưỡng báo cáo. Nó cũng không cho biết gene nằm trên plasmid hay nhiễm sắc thể, yếu tố quan trọng cho nguy cơ lan truyền, vốn cần phân tích plasmid riêng. Khi có kháng sinh đồ, kết quả được đối chiếu với kiểu gene và điểm không khớp được báo như một phát hiện.

## Thực hành

Mười bốn hit tìm kiếm trên bảng kháng thuốc nhỏ được lọc ở tương đồng 90% và độ phủ 80%, rồi rút về một kết quả cho mỗi gene.

![Quy trình: contig đã lắp ráp được tìm trong cơ sở dữ liệu AMR, các hit được lọc theo tương đồng và độ phủ, báo cáo một kết quả cho mỗi gene](./imgs/amr-detection-workflow.svg)

*Hình — Mọi bước từ contig đến kết quả báo cáo đều loại hit vì một lý do khác nhau, và lý do đó phải nằm cùng kết quả.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run amr
```

Đầu ra dự kiến:

```text
gene         contig     identity  coverage  intrinsic
-----------  ---------  --------  --------  ---------
blaTEM-1     contig_1   100.0     98        no
blaCTX-M-15  contig_2   97.5      96        no
tet(W)       contig_5   93.0      88        no
vanA         contig_7   99.8      95        no
ampC         contig_8   99.0      100       yes
mcr-1        contig_10  98.6      93        no
msrA         contig_11  94.4      90        no

rejected_gene  reason
-------------  ------------------
blaOXA-1       identity 72.4 < 90
tet(A)         coverage 62 < 80
mecA           identity 88.9 < 90
sul1           coverage 45 < 80
qnrS1          coverage 79 < 80
fosA           identity 84 < 90

summary: 14 raw hits -> 8 pass thresholds -> 7 reported (1 duplicate removed)
intrinsic, expected in this species: ampC
```

- Sáu hit trượt một ngưỡng, ba vì tương đồng và ba vì độ phủ, đó là lý do cả hai con số đều được ghi cho mỗi hit.
- `blaTEM-1` xuất hiện trên hai contig và chỉ được báo một lần, từ contig có tương đồng 100%; nếu thiếu bước đó, số gene sẽ bị thổi phồng bởi một sai sót lắp ráp.
- `ampC` vượt cả hai ngưỡng mà vẫn bị gắn cờ nội tại: một hit hoàn hảo không tự nó là bằng chứng về kháng thuốc thu nhận.
- Ngưỡng ở đây là mặc định của ví dụ. Kết quả thật phải ghi chúng cùng phiên bản cơ sở dữ liệu, vì ngưỡng khác sẽ làm danh sách gene thay đổi.

Ví dụ đầy đủ: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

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
