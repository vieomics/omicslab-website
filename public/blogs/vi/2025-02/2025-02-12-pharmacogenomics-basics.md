---
slug: pharmacogenomics-basics
title: "Dược di truyền: allele sao, diplotype và những gì báo cáo có thể nói"
description: "Xét nghiệm dược di truyền đặt tên cho các haplotype của gene chuyển hóa thuốc, ghép chúng thành diplotype và suy ra kiểu hình dự kiến. Bài viết giải thích cách đặt tên, điểm hoạt tính phía sau và những giới hạn kỹ thuật mà báo cáo cần nêu."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/pharmacogenomics-basics-cover.jpg
---

:::info
Dược di truyền dùng biến thể di truyền để dự đoán cách một người có thể đáp ứng với thuốc. Allele sao đặt tên cho các haplotype của một gene dược lý, diplotype ghép hai allele, và kiểu hình được suy ra từ điểm hoạt tính. Diễn giải chỉ đáng tin trong giới hạn của định nghĩa allele và khả năng phân giải của xét nghiệm.
:::

## Allele sao là haplotype, không phải một biến thể đơn lẻ

Allele sao là một haplotype được đặt tên của gene dược lý: một tổ hợp biến thể cùng nằm trên một nhiễm sắc thể. Danh pháp do PharmVar duy trì, và mỗi gene có một bộ biến thể lõi định nghĩa các allele. Allele phụ bổ sung thêm biến thể trong cùng haplotype.

`*1` thường là allele tham chiếu và theo quy ước được gán chức năng bình thường, nhưng đó là quy ước đặt tên chứ không phải phép đo. Một allele chỉ bị loại trừ nếu xét nghiệm phát hiện được biến thể định nghĩa của nó. Panel chỉ kiểm tra một vài vị trí không thể báo *1/*1 một cách chắc chắn, vì một allele chưa được kiểm tra vẫn có thể hiện diện. Báo cáo nên nêu rõ xét nghiệm phát hiện được và không phát hiện được những allele nào.

## Từ diplotype đến kiểu hình

Diplotype là cặp allele một người mang, một từ mỗi nhiễm sắc thể: ví dụ CYP2D6 *1/*4. Mỗi allele có một giá trị hoạt tính, và điểm hoạt tính là tổng của hai giá trị. Với CYP2D6, *1 và *2 được gán 1, còn *4 và *5 được gán 0. Vì vậy diplotype *1/*4 có điểm 1, *4/*4 có điểm 0 và *1/*1 có điểm 2. Nhân bản của một allele có chức năng, viết là *1xN, đẩy điểm lên trên 2.

CPIC ánh xạ các điểm này sang thuật ngữ kiểu hình như chuyển hóa kém, trung gian, bình thường và nhanh, rồi sang khuyến cáo theo từng thuốc. Các thuật ngữ hữu ích như cách viết tắt, nhưng chúng mô tả năng lực chuyển hóa dự kiến chứ không phải hoạt tính enzyme đo được. Một chất ức chế CYP2D6 mạnh có thể làm người chuyển hóa bình thường về mặt di truyền trở nên giống người chuyển hóa kém, hiện tượng gọi là chuyển đổi kiểu hình. Bệnh gan, tuổi và việc tuân thủ điều trị làm tăng thêm khác biệt.

![Quy trình pharmacogenomics lâm sàng từ kết quả kiểu gen qua diplotype và kiểu hình đến mức ưu tiên báo cáo](./imgs/pharmacogenomics-genotype-to-report.jpg)

*Hình — Con đường từ kết quả kiểu gen đến hành động lâm sàng. Biến thể được chuyển thành haplotype, diplotype được chuyển thành kiểu hình (CYP2D6 *1/*4 → chuyển hóa trung gian), và một quyết định ưu tiên xác định liệu kết quả được báo cáo kèm hướng dẫn liều và hỗ trợ quyết định, hay chỉ kèm thông tin gen–thuốc và giáo dục bệnh nhân. Bước kiểu gen sang kiểu hình phụ thuộc vào định nghĩa allele và vào những gì xét nghiệm có thể phân giải. Từ [Crews và cộng sự (2012)](https://doi.org/10.1038/clpt.2012.120), *Clinical Pharmacology & Therapeutics*, CC BY 3.0; tệp qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intermediate_Metabolizer_Genotype_to_Reporting_example.jpg).*

## Các gene và bối cảnh chúng cung cấp

Những gene thường được xét nghiệm minh họa các loại bằng chứng khác nhau. CYP2D6 và CYP2C19 ảnh hưởng hoạt hóa và thải trừ thuốc, DPYD và TPMT/NUDT15 dự đoán nguy cơ độc tính, còn allele HLA-B dự đoán quá mẫn qua trung gian miễn dịch.

| Gene | Allele ví dụ | Bối cảnh lâm sàng | Lưu ý kỹ thuật |
|---|---|---|---|
| CYP2D6 | *4, *5, *10, *1xN | Opioid, tamoxifen, một số thuốc chống trầm cảm | Thay đổi số bản sao và thể lai với CYP2D7/2D8 |
| CYP2C19 | *2, *3, *17 | Clopidogrel, ức chế bơm proton, voriconazole | Allele phổ biến; *17 ảnh hưởng biểu hiện |
| DPYD | *2A, c.2846A>T, c.1236G>A | Độc tính fluoropyrimidine | Không phải mọi allele nguy cơ đều là allele sao |
| TPMT, NUDT15 | *2, *3A, *3C; NUDT15 *2, *3 | Độc tính thiopurine | Cần diễn giải cả hai gene |
| HLA-B | *57:01, *15:02 | Abacavir, carbamazepine | Cần định typ HLA hoặc suy luận |

*Bảng 1 — Ví dụ về gene dược lý, các allele thường được xét nghiệm và lưu ý kỹ thuật chính.*

## Những điểm xét nghiệm reads ngắn còn yếu

CYP2D6 là ví dụ rõ nhất. Gene nằm cạnh các pseudogene rất giống là CYP2D7 và CYP2D8, và các allele gồm mất toàn bộ gene (*5), nhân bản và thể lai gene–pseudogene. Reads ngắn gặp khó khi ánh xạ vào gene, phân định biến thể thuộc bản sao nào và phân giải allele cấu trúc. Thu giữ exome có thể không phủ đều vùng này. WGS cải thiện độ phủ nhưng vẫn cần công cụ gọi được thiết kế cho locus, và một số allele được phân giải tốt nhất bằng reads dài, PCR tầm xa có đích hoặc MLPA.

Các giới hạn khác mang tính tổng quát hơn. Panel kiểm tra allele phổ biến và có thể bỏ sót biến thể mất chức năng hiếm. Các hướng dẫn khác nhau có thể đưa ra khuyến cáo khác nhau cho cùng một diplotype. Tần suất allele khác nhau giữa các quần thể, nên panel thiết kế cho một nhóm tổ tiên có thể hoạt động kém hơn ở nhóm khác. Định typ HLA-B từ reads ngắn là khả thi nhưng cần công cụ chuyên dụng.

## Báo cáo nên gồm những gì

Một báo cáo hữu ích nêu gene, phiên bản định nghĩa allele, diplotype, kiểu hình dự kiến và điểm hoạt tính. Báo cáo gọi tên thuốc và nguồn hướng dẫn, đưa khuyến cáo kèm mức bằng chứng, và liệt kê các allele xét nghiệm không kiểm tra. Báo cáo cũng nên đề cập chuyển đổi kiểu hình, thuốc tương tác và khả năng có một allele hiếm hoặc cấu trúc mà phương pháp không loại trừ được.

Báo cáo là công cụ hỗ trợ diễn giải, không phải đơn thuốc. Sử dụng lâm sàng cần phòng xét nghiệm được công nhận, ngưỡng đã xác nhận và tuân thủ quy định địa phương; tại Việt Nam, xét nghiệm được quản lý bởi Bộ Y tế, và công nhận ISO 15189 là tiêu chuẩn chất lượng được thừa nhận cho phòng xét nghiệm y khoa. Xét nghiệm xác nhận là phù hợp khi kết quả không khớp với bối cảnh lâm sàng hoặc khi nghi ngờ một allele cấu trúc.

## Thực hành

Ví dụ phân giải ba diplotype — `CYP2C19 *1/*2`, `CYP2D6 *4/*10` và `DPYD *1/*2A` — từ bảng star allele mười dòng thành tổng hoạt tính và kiểu hình chuyển hóa.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run pgx
```

Dự kiến — mỗi lời gọi một dòng:

| GENE | DIPLOTYPE | ALLELES | ACTIVITY | PHENOTYPE |
|---|---|---|---|---|
| CYP2C19 | *1/*2 | *1=normal, *2=loss_of_function | 1 | intermediate metabolizer |
| CYP2D6 | *4/*10 | *4=loss_of_function, *10=decreased_function | 0.5 | intermediate metabolizer |
| DPYD | *1/*2A | *1=normal, *2A=loss_of_function | 1 | intermediate metabolizer |

*Dự kiến của `pixi run pgx` — `activity = sum of the two allele activities (simplified CPIC-style)`.*

- Việc tra cứu là theo từng allele, không theo từng biến thể: `*10` được định nghĩa bởi tập biến thể riêng của nó, và diplotype là cặp star allele mà xét nghiệm báo cáo.
- Hoạt tính là cộng dồn: một bản sao mất chức năng làm giảm điểm một nửa, hai bản sao kém chức năng ở CYP2D6 để lại 0.5, và cùng một tổng có thể nảy sinh từ các cặp allele khác nhau.
- Ngưỡng kiểu hình là mô hình giảng dạy CPIC-style đơn giản — báo cáo thực tế dùng bảng CPIC/DPWG theo từng gene, và cùng một diplotype không được diễn giải giống nhau ở mọi gene.
- Cả ba ví dụ đều được gọi là `intermediate metabolizer`, đó là nhắc nhở rằng nhãn kiểu hình nén một dải hoạt tính, không phải một đo lường tốc độ enzyme.

Ví dụ đầy đủ: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## Trên nền tảng

`nf-core/sarek` tạo các lời gọi biến thể dòng mầm có thể làm đầu vào cho diễn giải dược di truyền, và pipeline được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Việc gán allele sao là một bước riêng, thực hiện bằng công cụ chuyên dụng như PharmCAT; allele cấu trúc ở CYP2D6 có thể cần xét nghiệm số bản sao hoặc reads dài. Trên Omicslab, sarek chạy như một tác vụ phân tích, và phần diễn giải dược di truyền được xem xét riêng thay vì báo cáo tự động.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Relling và Klein (2011), *Clinical Pharmacology & Therapeutics* — [doi:10.1038/clpt.2011.84](https://doi.org/10.1038/clpt.2011.84)
- Crews và cộng sự (2021), *Clinical Pharmacology & Therapeutics* — [doi:10.1002/cpt.2149](https://doi.org/10.1002/cpt.2149)
- Gaedigk và cộng sự (2020), *Clinical Pharmacology & Therapeutics* — [doi:10.1002/cpt.1643](https://doi.org/10.1002/cpt.1643)
- Mallal và cộng sự (2008), *New England Journal of Medicine* — [doi:10.1056/NEJMoa0706135](https://doi.org/10.1056/NEJMoa0706135)
- Scott và cộng sự (2013), *Clinical Pharmacology & Therapeutics* — [doi:10.1038/clpt.2013.105](https://doi.org/10.1038/clpt.2013.105)
