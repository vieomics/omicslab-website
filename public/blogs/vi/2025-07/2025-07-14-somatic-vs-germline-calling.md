---
slug: somatic-vs-germline-calling
title: "Gọi biến thể somatic và germline: vì sao hai quy trình khác nhau"
description: "Một biến thể germline khác biệt thế nào so với somatic, vì sao mẫu normal ghép cặp làm thay đổi thống kê, và hai quy trình còn dùng chung những bước nào."
authors: [vieomics]
tags: [variant-calling, cancer-genomics, article]
image: ./imgs/somatic-vs-germline-calling-cover.jpg
---

:::info
Biến thể germline là biến thể di truyền, được kỳ vọng có mặt trong mọi tế bào của cá thể, nên thường xuất hiện ở khoảng một nửa hoặc toàn bộ các read từ một vùng lưỡng bội. Biến thể somatic phát sinh trong một dòng tế bào và chỉ có trong các read đến từ dòng đó, mà dòng đó có thể chỉ chiếm một phần nhỏ của khối u. Cả hai loại đều được tìm từ cùng các alignment, thường bằng cùng một công cụ gọi biến thể, nhưng câu hỏi khác nhau: gọi germline hỏi liệu biến thể có mặt hay không, còn gọi somatic hỏi biến thể có vượt được ngưỡng nhiễu của một mẫu là hỗn hợp tế bào u và tế bào thường hay không. Phần lớn khác biệt thực tế giữa hai quy trình bắt nguồn từ đó.
:::

## Hai giả thuyết không giống nhau

Gọi germline kiểm định với giả thuyết không là không có biến thể, với kỳ vọng một vị trí dị hợp có tần suất allele gần 0,5 và vị trí đồng hợp gần 1,0. Sai lệch được giải thích bằng lỗi giải trình tự, mapping mơ hồ, biến đổi số bản sao hoặc nhiễm chéo, và các bộ lọc ở mức quần thể dùng quan hệ huyết thống cùng kỳ vọng Hardy–Weinberg để loại phần còn lại.

Gọi somatic có giả thuyết không khác. Mọi vị trí được kỳ vọng mang kiểu gene germline của bệnh nhân, và công cụ đang tìm một allele thứ hai, đặc trưng của u, nằm trên nền đó. Tần suất allele 0,02 có thể có nghĩa trong một mẫu u giải trình tự sâu, nhưng cùng giá trị đó ở mẫu germline thường là nhiễu. Vì vậy các ngưỡng không thể dùng thay cho nhau.

![Các kiểu đột biến: đột biến di truyền qua dòng mầm có mặt ở mọi tế bào; đột biến de novo xuất hiện ở con; đột biến sinh dưỡng phát sinh sau thụ tinh và chỉ ảnh hưởng một phần tế bào](./imgs/mutation-germline-de-novo-somatic.png)

*Hình — Đột biến di truyền, de novo và sinh dưỡng. Biến thể di truyền hoặc de novo có mặt ở mọi tế bào của con — tần suất allele gần 50% hoặc 100% mà bộ gọi germline kỳ vọng — còn đột biến sinh dưỡng phát sinh sau thụ tinh và chỉ có mặt trong một phần tế bào, tình huống mà bộ gọi chỉ từ u hay ghép cặp u–normal phải xử lý. Nguồn: Wikimedia Commons, [File:Mutation inherited, de novo, somatic.png](https://commons.wikimedia.org/wiki/File:Mutation_inherited,_de_novo,_somatic.png); Donald Freed, Eric L. Stevens và Jonathan Pevsner, CC BY-SA 4.0.*

## Vì sao mẫu normal ghép cặp làm thay đổi phép kiểm định

Khi có mẫu normal ghép cặp, công cụ so sánh cùng một vị trí ở hai mẫu của cùng một cá nhân. Biến thể có ở cả hai bị lọc như germline; biến thể chỉ có ở u là ứng viên somatic. Mẫu normal cũng cho ước lượng cục bộ về tỉ lệ lỗi, điều kiện để gọi được tần suất allele thấp, và hỗ trợ các bộ lọc thiên lệch hướng read cùng nhiễm chéo.

Không có mẫu normal, phép so sánh đó phải thay bằng một nguồn dữ liệu quần thể (ví dụ gnomAD), một panel mẫu normal dựng từ các mẫu khác, và một mô hình về phổ lỗi giải trình tự. Mỗi cách thay thế đều loại bớt một số call germline, đồng thời loại bớt một số call somatic thật.

## Độ tinh khiết, độ bội và tần suất allele

Với một SNV somatic dị hợp, tần suất allele kỳ vọng xấp xỉ ([VAF nghĩa là gì](/blogs/variant-allele-frequency))

`VAF ≈ độ tinh khiết / (độ tinh khiết × số bản sao cục bộ + 2 × (1 − độ tinh khiết))`

Ở độ tinh khiết 30% và locus lưỡng bội, giá trị này khoảng 0,15; ở 10% thì khoảng 0,05, gần ngưỡng nhiễu của nhiều quy trình chuẩn bị thư viện. Mất đoạn làm giảm mẫu số và tăng tỉ lệ; khuếch đại làm tăng cả hai số hạng; mất dị hợp tử có thể đẩy một vị trí dị hợp germline về phía 1,0. Vì vậy không thể diễn giải tần suất allele somatic mà không có ước lượng độ tinh khiết và số bản sao cục bộ — lý do các công cụ copy number ghép cặp như ASCAT hay FACETS thường được chạy song song với bước gọi biến thể.

## Hai quy trình còn dùng chung những gì

Tính đến bước gọi biến thể, các bước phần lớn giống nhau: alignment, đánh dấu duplicate, hiệu chỉnh chất lượng base và xác định vùng hoạt động. Khác biệt nằm ở genotyping và lọc. Quy trình germline genotype từng mẫu thành GVCF rồi gộp các mẫu trước khi lọc. Quy trình somatic gọi từng cặp độc lập, áp panel mẫu normal, ước lượng nhiễm chéo và thiên lệch hướng read, và thường lấy giao của hai công cụ để kiểm soát dương tính giả.

| Thuộc tính | Germline | Somatic |
|---|---|---|
| Tần suất allele kỳ vọng | Gần 0,5 hoặc 1,0 | Bất kỳ, thường 0,05–0,3 |
| Mẫu so sánh | Quần thể, để genotyping chung | Normal ghép cặp, hoặc panel mẫu normal |
| Yếu tố gây nhiễu chính | Quan hệ huyết thống, cấu trúc lô | Độ tinh khiết, độ bội, dòng phụ |
| Bộ lọc thường dùng | Hard filter hoặc VQSR; kiểm tra Mendel | Panel mẫu normal, thiên lệch hướng, artefact FFPE |
| Mục đích hạ nguồn | Trạng thái mang gene, di truyền quần thể | Biến cố driver và passenger, gánh nặng đột biến |

*Bảng 1 — Hai bài toán gọi biến thể khác nhau ở giả định và cách kiểm soát.*

## Đọc kết quả

Không thể so sánh từng dòng giữa VCF somatic và VCF germline. Tệp somatic thường mang các bộ lọc mô tả bằng chứng cho một allele đặc trưng của u, không phải xác suất vị trí đó biến đổi ở bệnh nhân. Hai pipeline somatic chạy trên cùng một cặp mẫu có thể cho danh sách chồng lấn nhưng không trùng khít, và mức chồng lấn phụ thuộc vào độ tinh khiết và độ sâu nhiều hơn vào tên công cụ.

Với diễn giải lâm sàng, một call somatic dùng để ra quyết định thường được xác nhận bằng phương pháp trực giao, và các phát hiện germline chỉ được báo cáo từ xét nghiệm được thiết kế cho mục đích đó. Danh sách tumour-only không nên được đọc như một sàng lọc germline.

## Trên nền tảng

`nf-core/sarek` chạy cả hai nhánh từ một samplesheet: gọi germline bằng HaplotypeCaller và genotyping chung, gọi somatic ghép cặp bằng Mutect2 hoặc Strelka khi samplesheet đánh dấu trạng thái u và normal. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và chế độ được quyết định bởi cột trạng thái mẫu.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

`nf-variants` đóng gói phân tích này cho production trên mẫu normal/tumour ghép cặp, tumour-only và FFPE, trên Illumina, ONT và MGI, với chú giải ACMG/AMP tích hợp. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- Cibulskis và cộng sự (2013), *Nature Biotechnology* — [doi:10.1038/nbt.2514](https://doi.org/10.1038/nbt.2514)
- Koboldt và cộng sự (2012), *Genome Research* — [doi:10.1101/gr.129684.111](https://doi.org/10.1101/gr.129684.111)
- Saunders và cộng sự (2012), *Bioinformatics* — [doi:10.1093/bioinformatics/bts271](https://doi.org/10.1093/bioinformatics/bts271)
- DePristo và cộng sự (2011), *Nature Genetics* — [doi:10.1038/ng.806](https://doi.org/10.1038/ng.806)
- Benjamin và cộng sự (2019), *bioRxiv* — [doi:10.1101/861054](https://doi.org/10.1101/861054)
