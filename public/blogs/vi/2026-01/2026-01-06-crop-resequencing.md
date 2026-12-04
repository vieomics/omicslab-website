---
slug: crop-resequencing
title: "Resequencing cây trồng: từ reads đến bảng biến thể"
description: "Một dự án resequencing cây trồng biến reads thô thành bảng biến thể cho toàn panel như thế nào: lựa chọn reference, calling từng mẫu, và các bước gộp và lọc nơi chất lượng hay mất nhất."
authors: [vieomics]
tags: [genomics, article]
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

Các panel ở tầm quốc gia đi cùng con đường đó. Một nghiên cứu trên 672 accession lúa Việt Nam — 616 accession giải trình tự mới, phần lớn là giống địa phương từ ngân hàng gene quốc gia Việt Nam, gộp với các accession Việt Nam của dự án 3.000 hệ gen lúa — đã tạo ra một bảng biến thể quần thể dạng này và dùng nó để phân biệt năm phân quần thể Indica và bốn phân quần thể Japonica trong phạm vi Việt Nam, đồng thời đặt chúng trong quan hệ với các phân quần thể của panel châu Á rộng hơn (Higgins và cộng sự, 2021). Một quét chọn lọc theo sau trên cùng bộ hệ gen dùng XP-CLR và FST để xác định các vùng được chọn lọc trong quá trình chọn giống ở Việt Nam (Higgins và cộng sự, 2022).

![PCA các phân quần thể lúa Việt Nam từ panel resequencing 672 accession](./imgs/vietnamese-rice-panel-pca.jpg)

*Hình 1 — Bảng biến thể đã gộp nuôi những phân tích gì: phân tích thành phần chính trên một panel resequencing lúa Việt Nam, 426 accession Indica ở (a) và 211 accession Japonica ở (b), phân biệt được năm phân quần thể Indica và bốn phân quần thể Japonica; vòng tròn rỗng là accession giải trình tự mới trong nghiên cứu, ô vuông rỗng là genotype Việt Nam lấy thêm từ dự án 3.000 hệ gen lúa. Phân quần thể I5 tách bạch rõ khỏi các phân quần thể Indica khác, một phần vì thế nó được xem là nguồn biến thể mới cho chọn giống. Theo [Higgins, Santos, Khanh và cộng sự (2021), *Rice* 14:52](https://doi.org/10.1186/s12284-021-00481-0), CC BY 4.0; tệp hình từ [PMC8192651](https://pmc.ncbi.nlm.nih.gov/articles/PMC8192651/), dùng nguyên bản.*

## Trên nền tảng

Gọi biến thể ở quy mô này chạy được bằng [nf-core/sarek](https://nf-co.re/sarek), pipeline viết quanh dữ liệu người và chuột nhưng hoạt động với bất kỳ loài nào có thể cung cấp reference genome, và phân bổ alignment với calling trên cả cụm máy. Trên Omicslab nó chạy dưới dạng công việc phân tích cạnh các mẫu nó xử lý, với output từng mẫu được giữ lại để các quyết định gộp vẫn kiểm tra được.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics thực vật và nông nghiệp trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- The 3,000 rice genomes project (2014), *GigaScience* — [doi:10.1186/2047-217X-3-7](https://doi.org/10.1186/2047-217X-3-7)
- Higgins và cộng sự (2021), *Rice* — [doi:10.1186/s12284-021-00481-0](https://doi.org/10.1186/s12284-021-00481-0)
- Higgins và cộng sự (2022), *Evolutionary Applications* — [doi:10.1111/eva.13433](https://doi.org/10.1111/eva.13433)
- Lam và cộng sự (2010), *Nature Biotechnology* — [doi:10.1038/nbt.1709](https://doi.org/10.1038/nbt.1709)
- Li & Durbin (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp324](https://doi.org/10.1093/bioinformatics/btp324)
- McKenna và cộng sự (2010), *Genome Research* — [doi:10.1101/gr.107524.110](https://doi.org/10.1101/gr.107524.110)
