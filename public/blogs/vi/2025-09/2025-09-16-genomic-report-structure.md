---
slug: genomic-report-structure
title: "Cấu trúc của một báo cáo xét nghiệm di truyền"
description: "Một báo cáo di truyền lâm sàng có khung khá chuẩn — thông tin mẫu và xét nghiệm, phát hiện variant theo danh pháp HGVS, phân loại, phương pháp và giới hạn. Bài viết đi qua từng phần và mục đích của nó."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/genomic-report-structure-cover.jpg
---

:::info
Một báo cáo xét nghiệm di truyền được đọc bởi những người có nền tảng rất khác nhau — chuyên gia phòng xét nghiệm, bác sĩ, tư vấn di truyền, đôi khi là chính người được xét nghiệm. Để điều đó khả thi, báo cáo theo một khung khá thống nhất: ai và cái gì được xét nghiệm, phát hiện variant nào, phân loại thế nào, xét nghiệm được thực hiện ra sao, và nó không phát hiện được gì. Không một định dạng bắt buộc nào áp dụng ở mọi nơi, và các phòng xét nghiệm khác nhau về bố cục, nhưng các phần mô tả dưới đây xuất hiện trong phần lớn báo cáo, và biết tìm từng phần ở đâu giúp đánh giá một báo cáo dễ hơn đáng kể.
:::

## Phần đầu: người bệnh, mẫu và xét nghiệm

Khối đầu nhận diện mẫu và yêu cầu. Nó thường chứa các định danh người bệnh, loại mẫu, số hồ sơ, ngày lấy và ngày nhận mẫu, người ra chỉ định, và xét nghiệm được đặt. Lỗi danh tính mẫu là một nguồn lỗi phòng xét nghiệm đã được ghi nhận, nên việc đối chiếu tên và ngày sinh trên báo cáo với phiếu yêu cầu xứng đáng với một phút để làm. Bối cảnh chỉ định cũng quan trọng: panel được đặt cho chỉ định tim mạch có thể phủ một nhóm gene khác với panel cho ung thư, và kết quả chỉ đọc được khi đối chiếu với xét nghiệm thực sự được thực hiện.

## Phần kết quả và danh pháp variant

Các phát hiện được mô tả theo danh pháp HGVS: gene, transcript tham chiếu, thay đổi mã hóa và, khi liên quan, thay đổi protein dự đoán. Một dòng điển hình trông như `NM_000059.4:c.6266C>T (p.Thr2089Met)` ở gene BRCA2. Phiên bản transcript không phải chi tiết trang trí — cùng một thay đổi mã hóa có thể có hệ quả protein khác nhau trên các transcript khác nhau, nên một báo cáo bỏ qua nó để lại chỗ cho mơ hồ. Phần kết quả cũng nêu tính trạng zygosity (dị hợp, đồng hợp, bán hợp) và, với xét nghiệm khối u, tỷ lệ allele variant.

## Phân loại

Với biến thể trình tự, phần lớn phòng xét nghiệm phân loại mức gây bệnh thành gây bệnh, khả năng gây bệnh, ý nghĩa chưa xác định (VUS), khả năng vô hại hoặc vô hại, theo khung ACMG/AMP. Khung này quy định các nhóm bằng chứng — tần số quần thể, dự đoán tính toán, dữ liệu chức năng, phân ly — nhưng chừa chỗ cho nhận xét, và phân loại cùng một variant đã được ghi nhận khác nhau giữa các phòng xét nghiệm. Một thói quen hợp lý là xem phòng xét nghiệm dùng phiên bản khung nào và các nhóm bằng chứng đằng sau nhận định có được hiển thị không, chứ không chỉ nhãn cuối cùng. Với giải trình tự exome và genome, phòng xét nghiệm có thể báo cáo thêm một danh sách tối thiểu các secondary findings theo chính sách ACMG; việc tùy chọn này có được cung cấp hay không và xử lý ra sao được mô tả trong tài liệu đồng thuận của phòng xét nghiệm.

## Phương pháp, giới hạn và diễn giải

Phần phương pháp tóm tắt nền tảng, các vùng hoặc gene được nhắm, và hiệu năng phân tích phòng xét nghiệm đạt được trong validation của chính mình. Phần giới hạn là phần người đọc bỏ qua nhiều nhất và là phần ràng buộc mạnh nhất ý nghĩa của một kết quả âm tính: biến thể cấu trúc dưới độ phân giải của xét nghiệm, khảm mức thấp, vùng phủ kém, variant ngoài các gene được đặt, và giới hạn diễn giải với variant mới hoặc đang được phân loại lại. Phần diễn giải sau đó nối các phát hiện với chỉ định lâm sàng — liên quan bệnh, kiểu di truyền kỳ vọng, và các bước tiếp theo được đề xuất, có thể bao gồm xét nghiệm họ hàng hoặc xét nghiệm xác nhận bằng phương pháp khác.

| Phần báo cáo | Điều đáng kiểm tra |
|---|---|
| Phần đầu | Danh tính mẫu, loại mẫu, xét nghiệm được đặt khớp chỉ định |
| Kết quả | HGVS kèm phiên bản transcript, zygosity, tỷ lệ allele khi liên quan |
| Phân loại | Khung nào và các nhóm bằng chứng nào được áp dụng |
| Phương pháp và hiệu năng | Gene hoặc vùng được phủ, độ nhạy phân tích từ validation |
| Giới hạn | Xét nghiệm không phát hiện gì |
| Diễn giải | Liên quan bệnh, kiểu di truyền, bước tiếp theo được đề xuất |

*Bảng 1 — Các phần thường gặp của một báo cáo di truyền lâm sàng và điều mỗi phần hỗ trợ.*

![Mẫu ví dụ của một báo cáo giải trình tự lâm sàng: chi tiết mẫu, bảng kết quả với thay đổi nucleotide, thay đổi protein suy luận, độ sâu đọc và phân loại, tiếp theo là diễn giải, phương pháp, giới hạn, ghi chú và các khối ký duyệt](./imgs/example-clinical-report-template.jpg)

*Hình 1 — Các phần trong Bảng 1 dưới hình dạng người đọc nhận được: một mẫu ví dụ cho báo cáo giải trình tự panel amplicon lâm sàng, phần đầu là chi tiết mẫu, bảng variant mang thay đổi nucleotide và protein, độ sâu đọc và phân loại, tiếp theo là diễn giải, phương pháp, giới hạn và ghi chú, kết thúc ở khối người báo cáo và người ký duyệt. Bố cục thuộc về từng phòng xét nghiệm — mẫu này được dựng cho một xét nghiệm amplicon ung thư — nhưng chính các khối là bộ xương chung mô tả ở trên, gồm cả tuyên bố giới hạn rằng xét nghiệm được thiết kế cho biến thể đơn nucleotide và chèn/xóa trong các vùng được nhắm. Theo [Doig và cộng sự (2017), *Genome Medicine* 9:38](https://doi.org/10.1186/s13073-017-0427-z), CC BY 4.0; tệp hình từ [PMC5404673](https://pmc.ncbi.nlm.nih.gov/articles/PMC5404673/), dùng nguyên bản.*

Đọc một báo cáo với các phần này trong đầu mất vài phút thay vì hàng giờ, và nó tách các câu hỏi báo cáo được thiết kế để trả lời khỏi các câu hỏi nó không thể trả lời. Bài tổng quan này là một trợ giúp đọc, không thay thế các tiêu chuẩn báo cáo hay tư vấn từ phòng xét nghiệm phát hành báo cáo.

:::info
**Đang thiết lập quy trình lâm sàng?** Omicslab hỗ trợ validation và báo cáo trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Richards S và cộng sự (2015), *Genetics in Medicine* 17(5):405–424 — [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- den Dunnen JT và cộng sự (2016), *Human Mutation* 37(6):564–569 — [doi:10.1002/humu.22981](https://doi.org/10.1002/humu.22981)
- Miller DT và cộng sự (2023), *Genetics in Medicine* 25(8):100866 — [doi:10.1016/j.gim.2023.100866](https://doi.org/10.1016/j.gim.2023.100866)
- Landrum MJ và cộng sự (2016), *Nucleic Acids Research* 44(D1):D862–D868 — [doi:10.1093/nar/gkv1222](https://doi.org/10.1093/nar/gkv1222)
