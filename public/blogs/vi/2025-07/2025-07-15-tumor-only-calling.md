---
slug: tumor-only-calling
title: "Gọi biến thể chỉ từ mẫu u: giới hạn và cách xử lý"
description: "Gọi biến thể không có mẫu normal vẫn thực hiện được, nhưng biến thể germline, độ tinh khiết và số bản sao trở nên khó tách bạch hơn. Các giải pháp thay thế đánh đổi những gì?"
authors: [vieomics]
tags: [variant-calling, cancer-genomics, article]
image: ./imgs/tumor-only-calling-cover.jpg
---

:::info
Gọi biến thể chỉ từ mẫu u ước lượng biến thể somatic từ một mẫu u duy nhất, không có mẫu normal ghép cặp. Cách này được dùng khi không có mô thường — khối lưu trữ, sinh thiết nhỏ, ctDNA — và là chế độ thường gặp ở một số panel gen mục tiêu. Công cụ gọi biến thể vẫn tạo ra danh sách ứng viên. Khó khăn nằm ở chỗ một phần danh sách đó là germline, và dữ liệu không có bằng chứng nội tại trực tiếp để tách hai lớp. Các giải pháp thay thế làm giảm vấn đề; chúng không xóa bỏ vấn đề.
:::

## Mất gì khi không có mẫu normal

Một mẫu normal ghép cặp trả lời bốn câu hỏi cùng lúc. Nó cho biết biến thể có trong bộ gene di truyền của bệnh nhân hay không, đo tỉ lệ lỗi cục bộ của cùng quy trình hóa học thư viện, phát hiện nhiễm chéo và nhầm mẫu, và làm mốc cho baseline số bản sao dùng để diễn giải tần suất allele. Gọi tumour-only thay mỗi câu trả lời bằng một giả định, và các giả định không tốt như nhau.

Mất mát hệ trọng nhất là điều đơn giản nhất: không có normal, một biến thể dị hợp germline và một biến thể dị hợp somatic trong khối u lưỡng bội tinh khiết đều nằm quanh tần suất allele 0,5, và không có gì trong mẫu phân biệt hai loại.

## Những biến thể germline trông như somatic

Giải pháp thay thế tiêu chuẩn là lọc theo tần suất quần thể. Biến thể có tần suất vượt ngưỡng trong gnomAD hoặc nguồn tương tự bị loại như germline, và một panel mẫu normal loại các artefact kỹ thuật lặp lại. Cách này hiệu quả với đa hình phổ biến và kém hiệu quả với biến thể hiếm. Một biến thể gây bệnh trong gene ung thư di truyền có thể vắng mặt trong cơ sở dữ liệu quần thể, hoặc có tần suất dưới mọi ngưỡng hợp lý, chính vì nó hiếm và có hại. Lọc tần suất không phân biệt được nó với biến thể somatic.

Ngữ cảnh hotspot giúp ích: đột biến lặp lại tại vị trí đã biết trong COSMIC có khả năng somatic cao hơn một thay đổi missense riêng lẻ trong cùng gene. Nhưng cơ sở dữ liệu hotspot được xây từ các mẫu u vốn đã được gọi so với normal, và việc một biến thể không có trong cơ sở dữ liệu không phải bằng chứng cho bất cứ điều gì.

## Độ tinh khiết làm tần suất allele mơ hồ

Trong phân tích ghép cặp, mẫu normal đặt tần suất allele germline kỳ vọng tại từng locus, kể cả locus có biến đổi số bản sao. Ở mẫu chỉ có u, tần suất quan sát là tích của độ tinh khiết, số bản sao cục bộ và tỉ lệ dòng tế bào, và không thể tách các thành phần này từ một phép đo. Một biến thể ở 0,5 có thể là vị trí dị hợp germline, biến thể somatic dòng trong vùng lưỡng bội tinh khiết, hoặc vị trí dị hợp germline bị đẩy lên do khuếch đại allele mang biến thể; một biến thể ở 0,2 có thể là dòng phụ trong mẫu tinh khiết hoặc biến cố dòng trong mẫu có độ tinh khiết thấp. Các công cụ copy number tumour-only thu hẹp khả năng, nhưng thừa hưởng cùng sự mơ hồ về độ tinh khiết.

![Tần suất allele kỳ vọng của biến thể germline, somatic dòng chính và somatic dưới dòng theo số bản sao và độ tinh khiết](./imgs/tumor-only-vaf-purity-copy-number.jpg)

*Hình — Vì sao một tần suất allele không đủ để xác định nguồn gốc biến thể. Mỗi cột là một tổ hợp số bản sao cục bộ (CN 1 hoặc 2) và độ tinh khiết khối u (25% hoặc 75%); các thanh là tần suất allele kỳ vọng cho kiểu gen germline (xanh), biến thể somatic dòng chính (đỏ) và somatic dưới dòng (vàng). Các khoảng này chồng lấn giữa các tổ hợp độ tinh khiết và số bản sao, nên một giá trị quan sát được có thể tương ứng với nhiều nguồn gốc. Cắt từ Hình 1C của [Sun và cộng sự (2018)](https://doi.org/10.1371/journal.pcbi.1005965), *PLOS Computational Biology*, CC BY 4.0.*

## Các cách xử lý và cái giá

| Câu hỏi | Khi có normal ghép cặp | Thay thế trong tumour-only | Rủi ro còn lại |
|---|---|---|---|
| Di truyền hay mắc phải? | So sánh trực tiếp tại vị trí | Tần suất quần thể và panel mẫu normal | Biến thể germline hiếm vẫn còn |
| Tỉ lệ lỗi cục bộ | Đo trên mẫu normal | Panel mẫu normal và mô hình lỗi | Lỗi đặc thù thư viện vẫn lọt |
| Nhiễm chéo | Thấy qua allele cấp thấp dùng chung | Ước lượng từ phân bố tần suất allele | Bị đọc thành dòng phụ |
| Số bản sao | Baseline log-ratio ghép cặp | Phân đoạn tumour-only | Độ tinh khiết và độ bội vẫn mơ hồ |

*Bảng 1 — Mẫu normal ghép cặp cung cấp gì và điều gì thay thế nó khi chỉ có mẫu u.*

Mỗi giải pháp dịch chuyển điểm cân bằng chứ không giải quyết vấn đề. Một bộ lọc tần suất chặt tăng độ đặc hiệu và đồng thời loại biến thể somatic thật. Một bộ lọc lỏng làm ngược lại. Giải trình tự sâu có mục tiêu cải thiện phát hiện biến thể tần suất thấp nhưng cũng làm tăng số artefact tần suất thấp vượt ngưỡng cố định, nên barcode phân tử và thư viện lặp lại thường được dùng trong bối cảnh này.

## Báo cáo trong giới hạn dữ liệu cho phép

Kết quả tumour-only nên được báo cáo theo mức độ tin cậy rõ ràng thay vì một danh sách phẳng. Biến thể tại hotspot đã biết, có tần suất phù hợp với độ tinh khiết ước lượng và không có trong panel mẫu normal có thể được báo là nhiều khả năng somatic. Phần còn lại là ứng viên. Trong bối cảnh lâm sàng, biến thể làm thay đổi hướng xử trí thường được xác nhận bằng xét nghiệm trực giao, và một phát hiện nghi germline được xác nhận từ mẫu chuyên biệt cho germline thay vì suy ra từ mẫu u.

Với ctDNA, vấn đề gay gắt hơn. Biến thể tần suất thấp chồng lấn với tạo máu dòng vô tính (clonal haematopoiesis), và mẫu máu không thể làm normal cho chính nó. Giải trình tự tế bào bạch cầu ghép cặp là đối chứng thường dùng khi xét nghiệm nhắm mục đích đó.

## Trên nền tảng

`nf-core/sarek` nhận samplesheet chỉ có một mẫu u cho mỗi bệnh nhân và chạy Mutect2 ở chế độ tumour-only, dùng panel mẫu normal và nguồn germline khi có. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job); panel mẫu normal và tệp nguồn là đầu vào của lần chạy, và báo cáo lưu chúng cùng các call.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

`nf-variants` đóng gói phân tích này cho production trên mẫu normal/tumour ghép cặp, tumour-only và FFPE, trên Illumina, ONT và MGI, với chú giải ACMG/AMP tích hợp. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- Sun và cộng sự (2018), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1005965](https://doi.org/10.1371/journal.pcbi.1005965)
- Jones và cộng sự (2015), *Science Translational Medicine* — [doi:10.1126/scitranslmed.aaa7161](https://doi.org/10.1126/scitranslmed.aaa7161)
- ICGC/TCGA Pan-Cancer Analysis of Whole Genomes Consortium (2020), *Nature* — [doi:10.1038/s41586-020-1969-6](https://doi.org/10.1038/s41586-020-1969-6)
- Tate và cộng sự (2018), *Nucleic Acids Research* — [doi:10.1093/nar/gky1015](https://doi.org/10.1093/nar/gky1015)
- Benjamin và cộng sự (2019), *bioRxiv* — [doi:10.1101/861054](https://doi.org/10.1101/861054)
