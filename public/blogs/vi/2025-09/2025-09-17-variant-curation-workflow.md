---
slug: variant-curation-workflow
title: "Quy trình kiểm duyệt variant với các cổng soát xét"
description: "Biến danh sách variant được gọi thành một phân loại có thể báo cáo đòi hỏi chú giải, soát xét bằng chứng và ký duyệt. Bài viết mô tả quy trình kiểm duyệt với các cổng soát xét rõ ràng, và nơi quy trình đó thường chậm lại."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/variant-curation-workflow-cover.jpg
---

:::info
Kiểm duyệt variant là bước giữa danh sách variant được gọi và một phân loại có thể xuất hiện trên báo cáo. Công việc có cấu trúc nhưng hiếm khi tuyến tính: bằng chứng đến từ nhiều cơ sở dữ liệu với nhịp cập nhật khác nhau, một số variant cần tài liệu chức năng, và một phân loại là nhận xét mà ai đó phải đứng sau. Bài viết mô tả một quy trình kiểm duyệt với các cổng soát xét rõ ràng — các điểm mà một người thứ hai kiểm tra bằng chứng và phân loại trước khi nó được đưa tiếp. Chi tiết khác nhau giữa các phòng xét nghiệm; chính các cổng là thứ giữ cho quy trình kiểm tra được.
:::

## Vòng đầu: chú giải và phân loại ưu tiên

Một chu kỳ kiểm duyệt thường bắt đầu bằng chú giải tự động: từng variant được đối chiếu với cơ sở dữ liệu quần thể, cơ sở dữ liệu theo bệnh, các bộ dự đoán in silico và các quan sát cục bộ. Các công cụ ghép thành một bản tóm tắt, nhưng bản tóm tắt chỉ cập nhật ngang với nguồn bên dưới, nên việc ghi phiên bản cơ sở dữ liệu đã dùng và ngày dùng là một phần của chú giải, không phải sổ sách thêm sau. Phân loại ưu tiên sau đó quyết định variant nào cần kiểm duyệt đầy đủ — trật tự soát xét khác nhau giữa bối cảnh dòng mầm, thể xốm và dược gen.

## Hợp nhất bằng chứng

Với từng variant ứng viên, bằng chứng được gom vào các nhóm ACMG/AMP: dữ liệu quần thể, dữ liệu tính toán và dự đoán, dữ liệu chức năng, và dữ liệu phân ly hoặc allelic. Hai thói quen giúp giảm lỗi ở giai đoạn này. Thứ nhất là đọc nguồn sơ cấp khi một mục cơ sở dữ liệu mâu thuẫn với tài liệu — các mục cơ sở dữ liệu bản thân chúng cũng được kiểm duyệt bởi người khác và đi sau. Thứ hai là giữ mâu thuẫn hiển thị: nếu một nguồn nói có hại và nguồn khác nói vô hại, quy trình nên ghi cả hai, cùng lý giải cho mức trọng số cuối cùng áp dụng cho mỗi nguồn.

## Các cổng soát xét

Một cổng soát xét là điểm kiểm tra xác định, nơi một kiểm duyệt viên thứ hai xác minh bằng chứng và phân loại trước khi chúng được sử dụng. Trong thực tế, cổng thường xuất hiện ở ba điểm: sau khi hợp nhất bằng chứng (phân loại do kiểm duyệt viên thứ nhất đề xuất được đối chiếu với khung), trước khi variant được báo cáo (ký duyệt của một người soát xét đủ tiêu chuẩn, thường là giám đốc phòng xét nghiệm hoặc người soát xét được chỉ định), và khi một phân loại thay đổi khi tái kiểm duyệt. Với các variant khó — VUS, variant có các nhận định mâu thuẫn, hoặc variant nơi dữ liệu chức năng mỏng — một số phòng xét nghiệm thêm một vòng soát độc lập hoặc đưa trường hợp ra thảo luận. Cái cổng ghi lại quan trọng không kém cổng: ai đã soát, cái gì đã được kiểm, cái gì đã thay đổi.

![Quy trình kiểm duyệt variant trong ClinGen Variant Curation Interface: chọn variant, hợp nhất bằng chứng theo sáu nhóm, đánh giá theo quy tắc ACMG/AMP, chọn phân loại, soát xét chuyên gia và phân loại được ghi nhận](./imgs/clingen-variant-curation-workflow.jpg)

*Hình 1 — Một quy trình kiểm duyệt với các điểm kiểm được thể hiện rõ, như đã cài đặt trong ClinGen Variant Curation Interface: variant đi vào qua bản ghi ClinVar Variation ID hoặc Allele Registry, bằng chứng được gom theo sáu nhóm (quần thể, dự đoán, thực nghiệm, phân ly, mức trường hợp và mức gen), đánh giá theo quy tắc ACMG/AMP, và phần chọn phân loại đi qua một bước soát xét chuyên gia trước khi được ghi nhận và trả về ClinVar. Ô "Expert Review" ứng với cổng mô tả ở trên — người thứ hai kiểm tra bằng chứng và nhãn được đề xuất, và phân loại được ghi kèm hồ sơ về nguồn gốc của nó. Theo [Preston và cộng sự (2022), *Genome Medicine* 14:6](https://doi.org/10.1186/s13073-021-01004-8), CC BY 4.0; tệp hình từ [PMC8764818](https://pmc.ncbi.nlm.nih.gov/articles/PMC8764818/), dùng nguyên bản.*

| Cổng | Điều gì xảy ra | Hồ sơ điển hình |
|---|---|---|
| Sau khi hợp nhất bằng chứng | Kiểm duyệt viên thứ hai kiểm tra bằng chứng và phân loại đề xuất | Ghi chú soát xét, phiên bản khung |
| Trước khi báo cáo | Người soát xét đủ tiêu chuẩn ký duyệt phân loại cuối | Chữ ký duyệt, ngày, vai trò người soát |
| Khi tái kiểm duyệt | Phân loại thay đổi được soát lại | Nhật ký thay đổi kèm lý do |

*Bảng 1 — Các cổng soát xét trong quy trình kiểm duyệt và điều mỗi cổng tạo ra.*

## Phân loại lại và lưu hồ sơ

Các phân loại là nhận xét có đóng dấu thời gian, không phải sự thật vĩnh viễn. Dữ liệu quần thể tăng, các nghiên cứu chức năng xuất hiện, và một variant được xếp là chưa xác định hôm nay có thể được phân loại lại năm sau — điều này xảy ra đủ thường xuyên để các phòng xét nghiệm lập kế hoạch cho nó. Vì vậy quy trình giữ, cho mỗi phân loại, bằng chứng, phiên bản nguồn và ngày truy cập, danh tính người soát xét và ngày quyết định. Khi một phân loại lại xảy ra, thay đổi được ghi nhật ký kèm điều kiện kích hoạt tái soát, và các báo cáo chịu ảnh hưởng được đánh giá để theo dõi tiếp.

## Nơi quy trình chậm lại

Theo kinh nghiệm của chúng tôi, các điểm nghẽn là đoán được: variant có bằng chứng trải qua nhiều nghiên cứu nhỏ, thông tin gia đình không đầy đủ, và các mục cơ sở dữ liệu mâu thuẫn với nhau. Không điểm nào là bài toán công cụ một mình, và các cổng soát xét tồn tại đúng để các trường hợp chậm được xử lý theo cùng một cách mỗi lần thay vì tùy vào ai đang soát xét tuần đó. Quy trình mô tả ở đây là một mẫu phổ biến chứ không phải yêu cầu, và các phòng xét nghiệm điều chỉnh theo phạm vi và nhân sự của mình.

:::info
**Đang thiết lập quy trình lâm sàng?** Omicslab hỗ trợ validation và báo cáo trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Trên nền tảng

`nf-variants` là pipeline production của Omicslab kết hợp gọi biến thể với chú giải và phân loại ACMG/AMP, trên mẫu normal, tumour, tumour-only và FFPE. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- Richards S và cộng sự (2015), *Genetics in Medicine* 17(5):405–424 — [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- Rehm HL và cộng sự (2013), *Genetics in Medicine* 15(9):733–747 — [doi:10.1038/gim.2013.92](https://doi.org/10.1038/gim.2013.92)
- Landrum MJ và cộng sự (2016), *Nucleic Acids Research* 44(D1):D862–D868 — [doi:10.1093/nar/gkv1222](https://doi.org/10.1093/nar/gkv1222)
- den Dunnen JT và cộng sự (2016), *Human Mutation* 37(6):564–569 — [doi:10.1002/humu.22981](https://doi.org/10.1002/humu.22981)
