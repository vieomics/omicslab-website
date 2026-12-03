---
slug: code-review-bioinformatics
title: "Code review trong tin sinh học"
description: "Trong tin sinh học, những lỗi quan trọng nhất thường không hiện ra trong kiểm thử: samplesheet tráo nhầm, cấu trúc cặp ghép không khớp, một hiệp biến bị bỏ khỏi mô hình. Bài viết mô tả code review bổ sung gì cho kiểm thử trong mã phân tích, và thay đổi nhỏ cùng danh sách kiểm tra giúp ích thế nào."
tags: [bioinformatics, code-review, article]
authors: [vieomics]
image: ./imgs/code-review-bioinformatics-cover.jpg
---

:::info
Code review là chuẩn ở nhóm phần mềm và không đều ở nhóm phân tích, một phần vì lợi ích của nó ít rõ ràng hơn. Một unit test không phát hiện được hai nhóm mẫu bị tráo trong bảng metadata, hay một phân tích ghép cặp được chạy như không ghép — code đúng, và phép so sánh sai. Đó là chỗ review lấp vào: một người thứ hai đọc ý định, thiết kế và giả định, chứ không chỉ cú pháp. Các nghiên cứu về code review hiện đại, như nghiên cứu của Bacchelli và Bird, cho thấy người thực hành coi trọng nó chủ yếu vì những lợi ích mềm này — chia sẻ kiến thức và thiết kế tốt hơn — hơn là phát hiện lỗi đơn thuần, và mã phân tích khớp với mô hình đó.
:::

## Review thiết kế trước các dòng lệnh

Trong mã phân tích, những câu hỏi review giá trị nhất là câu hỏi thống kê và sinh học, không phải phong cách. Case và control có được ghép khớp đúng như thiết kế nêu không? Cấu trúc cặp ghép hay khối trong mô hình có nhất quán với cách mẫu được thu thập không? Phương pháp chuẩn hóa có phù hợp với dữ liệu này không, hay chỉ được kế thừa từ dự án trước? Người review hỏi những câu này ở samplesheet và công thức mô hình có thể bắt được những lỗi mà không phép kiểm thử nào bắt được, vì bài kiểm thử được viết dựa trên cùng giả định sai. Theo trải nghiệm của chúng tôi, một lượt review tài liệu thiết kế trước commit đầu tiên trả lãi hơn review script đã hoàn thành.

## Giữ thay đổi nhỏ

Người review đọc càng qua loa khi thay đổi càng lớn — hiệu ứng được ghi trong tài liệu về code review chứ không phải chuyện ý kiến cá nhân. Trong thực tế với mã phân tích, nhỏ nghĩa là một bước: một ngưỡng lọc đổi, một bước tổng hợp mới, một bảng thêm vào báo cáo. Thay đổi lớn gộp phương pháp mới với dữ liệu mới và hình mới nên được tách, để lựa chọn thống kê được review riêng. Cùng lập luận áp dụng cho pipeline: một pull request đổi tham số và một pull request đổi phiên bản công cụ không nên là một commit.

## Danh sách kiểm tra ngắn giữ các trường hợp nền

Danh sách kiểm tra không thay phán đoán; nó giải phóng phán đoán. Với mã tin sinh học, các mục lặp lại rất cụ thể: không có đường dẫn tuyệt đối hay thông tin xác thực nào bị commit; định danh mẫu được đối chiếu với samplesheet; seed ngẫu nhiên được đặt và ghi lại; đầu ra trung gian được đặt tên để truy ngược về đầu vào; có bump phiên bản hay mục changelog khi hành vi thay đổi. Phần lớn là việc máy móc, chính vì vậy danh sách kiểm tra lo được, và sự chú ý của người review để lại cho các câu hỏi thiết kế.

## Bình luận về code, và trả lời các bình luận

Kết quả về giọng điệu trong tài liệu review khá nhất quán: bình luận về code, diễn đạt thành câu hỏi hay gợi ý, dẫn đến ít tranh chấp hơn những phán xét về tác giả. Với mã phân tích có một điểm cộng thêm — khi người review chất vấn một lựa chọn thống kê, phần trả lời nên trích dẫn một nguồn nào đó, dù là vignette của gói, bài báo phương pháp hay một benchmark, để cuộc thảo hội tụ về bằng chứng thay vì sở thích. Bình luận review và câu trả lời của tác giả còn tạo thành một hồ sơ: sáu tháng sau, lý do mô hình có số hạng batch được ghi trong thread chứ không trong trí nhớ của ai đó.

## Làm cho review đủ rẻ

Review tranh với thời gian phân tích, và nó thua khi quá tốn kém. Hai thực hành giữ nó rẻ đủ để sống sót qua deadline: review tài liệu thiết kế sớm, tính bằng phút thay vì giờ, và tự động hóa những gì có thể tự động hóa — định dạng, linting, unit test — để người review không bao giờ dùng một bình luận cho việc mà máy kiểm tra được. Ở các nhóm vừa bảo trì phân tích vừa bảo trì pipeline, việc phân biệt hai đường review đã giúp ích theo thử nghiệm của chúng tôi: thay đổi pipeline nhận danh sách kiểm tra đầy đủ, notebook khám phá nhận một lượt nhẹ hơn tập trung vào kết luận của chúng.

| Lượt review | Câu hỏi chính |
|---|---|
| Thiết kế | Phép so sánh thống kê có khớp thiết kế nghiên cứu không? |
| Samplesheet | Định danh, cặp ghép và nhãn nhóm có khớp dữ liệu thô không? |
| Mã | Có đường dẫn tuyệt đối, mẫu bị lặng lẽ bỏ đi, hay ngẫu nhiên không seed không? |
| Đầu ra | Mỗi hình có thể truy ngược về tệp đầu vào và phiên bản không? |
| Thread | Các bình luận còn mở được giải quyết bằng bằng chứng hay quyết định đã ghi không? |

*Bảng 1 — Một lượt đi qua review, và câu hỏi mà mỗi lượt chịu trách nhiệm trả lời.*

:::info
**Đang xây quy trình cho nhóm?** Omicslab vận hành và tài liệu hóa pipeline cho dự án riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Bacchelli A, Bird C (2013), *Proceedings of the 35th International Conference on Software Engineering (ICSE)*:727–736 — [doi:10.1109/ICSE.2013.110](https://doi.org/10.1109/ICSE.2013.110)
- Wilson G và cộng sự (2014), *PLoS Biology* 12(1):e1001745 — [doi:10.1371/journal.pbio.1001745](https://doi.org/10.1371/journal.pbio.1001745)
- The Turing Way Community (2022), *The Turing Way: A handbook for reproducible, ethical and collaborative research* — [doi:10.5281/zenodo.3233853](https://doi.org/10.5281/zenodo.3233853)
- Sandve GK và cộng sự (2013), *PLoS Computational Biology* 9(10):e1003285 — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
