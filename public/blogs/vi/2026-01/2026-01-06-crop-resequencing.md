---
slug: crop-resequencing
title: "Resequencing cây trồng: từ reads đến bảng biến thể"
description: "Một dự án resequencing cây trồng biến reads thô thành bảng biến thể cho toàn panel như thế nào: lựa chọn reference, calling từng mẫu, và các bước gộp và lọc nơi chất lượng hay mất nhất."
authors: [vieomics]
tags: [plant-genomics, crop-resequencing, article]
image: ./imgs/crop-resequencing-cover.jpg
---

:::info
Resequencing một panel dòng cây trồng cho ra biến thể từng mẫu; các phân tích theo sau — GWAS, đa dạng, phát hiện marker — đều cần một bảng biến thể ở mức quần thể. Dự án 3.000 hệ gen lúa và nghiên cứu resequencing đậu tương của Lam và cộng sự đặt khuôn mẫu cho các panel cây trồng: align từng mẫu lên reference, gọi biến thể từng mẫu, rồi gộp và lọc. Những vấn đề chất lượng quan sát thường nhất được đưa vào ở bước gộp hoặc sớm hơn, ngay khâu chọn reference, chứ không phải trong phân tích phía sau. Bài viết đi qua các quyết định trên con đường đó.
:::

## Lựa chọn reference quyết định kết quả gọi biến thể

Reads align lên một reference, nên reference quyết định những trạng thái biến thể nào có thể được biểu diễn. Một accession đơn — cultivar được giải trình tự quốc tế của loài — là mặc định, nhưng panel thường chứa landrace và loài dại đã tách khỏi reference hàng triệu năm ở một số vùng hệ gen. Các insertion phân kỳ không có chỗ để align và hiện ra dưới dạng mismatch hoặc gap; pan-genome và graph reference làm giảm lệch này nhưng thay đổi cách đọc tọa độ. Bất kể chọn gì, dùng cùng một reference cho toàn bộ chương trình mới là điều giữ bảng biến thể so sánh được giữa các lô.

## Alignment và calling từng mẫu

Align bằng BWA-MEM rồi đánh dấu duplicate và hiệu chỉnh chất lượng base vẫn là con đường chuẩn cho dữ liệu Illumina. Gọi biến thể bằng GATK HaplotypeCaller cho ra calls từng mẫu tôn trọng haplotype cục bộ, điều có ý nghĩa trong hệ gen cây trồng nơi indel ngắn phổ biến. Hai thông số đáng chú ý ở cây trồng: heterozygosity cao hơn dữ liệu người ở nhiều loài thụ phấn chéo, và độ phủ dao động mạnh giữa các accession, nên ngưỡng căn chỉnh trên sinh vật khác hiếm khi dùng được nguyên bản.

| Bước | Kết quả | Lỗi thường gặp |
|---|---|---|
| Alignment | BAM đã sort, đánh dấu duplicate | Insertion phân kỳ bị tính là mismatch so với reference quá xa |
| Calling từng mẫu | File biến thể từng mẫu | Cấu hình mặc định bỏ sót allele tần số thấp ở accession dị hợp |
| Joint genotyping | Callset mức quần thể | Missingness tập trung vào các accession phân kỳ |
| Lọc | Bảng biến thể sẵn sàng phân tích | Bộ lọc căn cho dữ liệu người áp dụng nguyên sang panel cây trồng |

*Bảng 1 — Quy trình resequencing, kết quả từng bước, và các lỗi quan sát thường nhất tại mỗi bước.*

## Từ calls từng mẫu đến bảng biến thể quần thể

Gộp calls từng mẫu thành một callset chung là nơi hầu hết dự án resequencing nhận hoặc mất giá trị của mình. Site chỉ xuất hiện trong output của một mẫu phải được đối chiếu, nếu không bảng sẽ trộn lẫn lỗi genotyping với biến thể hiếm thật. Một bảng biến thể quần thể nên mang, cho từng site và từng mẫu, một kiểu gene hoặc một giá trị missing tường minh, kèm độ phủ và điểm chất lượng đã dùng để ra kết luận — bộ lọc bỏ site mà không ghi nhận không thể được kiểm tra về sau. Trong phân tích 3.000 hệ gen lúa, độ phủ từng mẫu và sự phân kỳ giữa accession là hai động lực chính của missingness trong bảng đã gộp — một quy luật lặp lại ở hầu hết panel cây trồng.

## Trên nền tảng

Gọi biến thể ở quy mô này chạy được bằng [nf-core/sarek](https://nf-co.re/sarek), pipeline viết quanh dữ liệu người và chuột nhưng hoạt động với bất kỳ loài nào có thể cung cấp reference genome, và phân bổ alignment với calling trên cả cụm máy. Trên Omicslab nó chạy dưới dạng công việc phân tích cạnh các mẫu nó xử lý, với output từng mẫu được giữ lại để các quyết định gộp vẫn kiểm tra được.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics thực vật và nông nghiệp trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- The 3,000 rice genomes project (2014), *GigaScience* — [doi:10.1186/2047-217X-3-7](https://doi.org/10.1186/2047-217X-3-7)
- Lam và cộng sự (2010), *Nature Biotechnology* — [doi:10.1038/nbt.1709](https://doi.org/10.1038/nbt.1709)
- Li & Durbin (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp324](https://doi.org/10.1093/bioinformatics/btp324)
- McKenna và cộng sự (2010), *Genome Research* — [doi:10.1101/gr.107524.110](https://doi.org/10.1101/gr.107524.110)
