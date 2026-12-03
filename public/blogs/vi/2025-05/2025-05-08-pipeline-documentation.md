---
slug: pipeline-documentation
title: "Tài liệu hóa pipeline để người khác chạy lại được"
description: "Tài liệu pipeline thường mô tả cách chạy phần mềm chứ không mô tả cách tái lập một kết quả cụ thể. Bài viết tách các loại tài liệu mà pipeline cần — hướng dẫn dùng, hồ sơ chạy, nhật ký quyết định — và nội dung tối thiểu của từng loại."
tags: [bioinformatics, documentation, article]
authors: [vieomics]
image: ./imgs/pipeline-documentation-cover.jpg
---

:::info
Một pipeline có thể được tài liệu hóa mà vẫn không chạy lại được. README mô tả cài đặt và vài tham số trả lời câu "khởi động thế nào?", nhưng chạy lại sau vài tháng còn cần đúng đầu vào, giá trị tham số thực sự đã dùng, phiên bản phần mềm đã chạy, và lý do đằng sau các lựa chọn. Theo trải nghiệm của chúng tôi, bước hữu ích là coi tài liệu là nhiều tài liệu với người đọc khác nhau, thay vì một bài dài cố phục vụ mọi người và không phục vụ ai trọn vẹn.
:::

## Tách hướng dẫn dùng khỏi hồ sơ chạy

Hướng dẫn dùng nằm cùng code pipeline và thay đổi khi pipeline thay đổi. Hồ sơ chạy nằm cùng kết quả và thay đổi theo từng lần thực thi. Trộn hai thứ — ghi tham số chạy vào README, hoặc chỉ dẫn cài đặt vào thư mục kết quả — tạo ra các tài liệu vừa cũ vừa rối. Một cách tách đơn giản đã hiệu quả theo thử nghiệm của chúng tôi: repository giữ hướng dẫn và schema tham số, và mỗi thư mục chạy giữ hồ sơ những gì thực sự xảy ra, gồm cả tham số đã phân giải chứ không phải giá trị gõ trên dòng lệnh.

## Viết hợp đồng chạy lại trước

Tài liệu ngắn gọn nhất và hữu ích nhất cho một pipeline là hợp đồng chạy lại: cho những đầu vào này, với các tệp tham số này, ở các phiên bản này, đầu ra là những thứ này, và có thể so sánh theo cách này. Viết nó trước phần còn lại của tài liệu ép trả những câu hỏi quan trọng — người khác có thể lấy được dữ liệu tham chiếu ở cùng trạng thái không? checksum của tệp đầu vào có được ghi không? có bộ dữ liệu kiểm thử nhỏ đi hết toàn bộ đường chạy không? Chương về môi trường tái lập của The Turing Way mô tả cùng yêu cầu này từ phía môi trường; hợp đồng mở rộng nó sang dữ liệu và đầu ra mong đợi.

## Manifest và log đánh bại trí nhớ

Lượt chạy kiểu Nextflow đã tự tạo phần lớn hồ sơ chạy như một sản phẩm phụ: trace từng tác vụ, report, timeline, và phiên bản phần mềm. Giữ các tệp này cạnh kết quả, kèm ghi chú về máy đã chạy, tốn rất ít khi chạy và là ranh giới giữa một lần chạy lại có thể kiểm chứng và một lần chạy lại chỉ có thể khẳng định. Framework nf-core công bố manifest phiên bản liệt kê công cụ và container của một lượt chạy; cùng ý tưởng áp dụng cho pipeline ở mọi quy mô, và manifest nên nêu bản dựng tham chiếu đã dùng, vì dữ liệu tham chiếu trôi kể cả khi code được ghim.

## Tài liệu hóa quyết định, không chỉ các bước

Lệnh có thể đọc từ code; lý do thì không. Vì sao ngưỡng lọc được đặt ở giá trị đó, vì sao một phiên bản công cụ bị giữ lại, vì sao một bước được bỏ qua với một số kiểu mẫu — những điều này thuộc về một nhật ký quyết định ngắn hoặc chú thích ngay tại bước đó. Các quy tắc của Lee cho tài liệu hóa phần mềm khoa học nêu cùng điểm ở mức tổng quát: tài liệu hóa mục đích và giả định, không chỉ cách dùng. Thiếu lý do, người bảo trì kế tiếp phải chọn giữa giữ một bước không ai giải thích được và gỡ nó ra xem chuyện gì xảy ra, và cả hai đều rủi ro.

## Kiểm tra tài liệu với thực tế

Tài liệu trôi, và sự trôi không hiện ra cho đến khi ai đó làm theo tài liệu và thất bại. Bài kiểm tra rẻ: trên một checkout sạch, làm theo quick start đúng từng chữ. Nếu một lệnh trong README cần biến môi trường mà tài liệu không hề nhắc, hoặc tên tham số ghi trong tài liệu không còn khớp schema, bài kiểm tra sẽ bắt được. Ở nơi nhóm đủ điều kiện, chạy kiểm tra đó trong tích hợp liên tục giữ hướng dẫn trung thực theo mặc định chứ không phải nhờ sự siêng năng.

| Tài liệu | Người đọc | Nội dung điển hình |
|---|---|---|
| Quick start | Người dùng mới | Cài đặt, dữ liệu kiểm thử nhỏ, một lệnh |
| Hướng dẫn tham số | Người dùng | Từng tham số, giá trị mặc định, tác động |
| Hợp đồng chạy lại | Người tái lập | Đầu vào, checksum, phiên bản, đầu ra mong đợi |
| Hồ sơ chạy | Người kiểm toán | Manifest, trace, ghi chú môi trường |
| Nhật ký quyết định | Người bảo trì | Vì sao mỗi lựa chọn được đưa ra và khi nào |

*Bảng 1 — Các tài liệu mà một pipeline thường cần, ai đọc chúng, và mỗi tài liệu chứa gì.*

:::info
**Đang xây quy trình cho nhóm?** Omicslab vận hành và tài liệu hóa pipeline cho dự án riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- The Turing Way Community (2022), *The Turing Way: A handbook for reproducible, ethical and collaborative research* — [doi:10.5281/zenodo.3233853](https://doi.org/10.5281/zenodo.3233853)
- Lee BD (2018), *PLoS Computational Biology* 14(12):e1006561 — [doi:10.1371/journal.pcbi.1006561](https://doi.org/10.1371/journal.pcbi.1006561)
- Ewels PA và cộng sự (2020), *Nature Biotechnology* 38(3):276–278 — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Sandve GK và cộng sự (2013), *PLoS Computational Biology* 9(10):e1003285 — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
