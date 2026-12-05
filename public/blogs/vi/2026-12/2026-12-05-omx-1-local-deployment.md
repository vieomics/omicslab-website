---
slug: omx-1-local-deployment
title: "OMX-1: triển khai tại chỗ của Nền tảng Omicslab"
description: "Nền tảng công khai và OMX-1 chạy cùng một bộ phân tích; khác nhau ở nơi chạy, ai vận hành và loại dữ liệu được thiết kế để lưu. So sánh mô hình triển khai cho lab làm việc với dữ liệu hệ gen nhạy cảm."
tags: [platform, product, data-governance]
authors: [vieomics]
image: ./imgs/omx-1-local-deployment-cover.png
updated: 2026-12-05
---

:::info
OMX-1 là mô hình triển khai tại chỗ (in-house) của Nền tảng Omicslab. Nó chạy cùng nền tảng và pipeline trên một máy chủ trong lab, cạnh máy giải trình tự và NAS. Nền tảng công khai là lựa chọn cloud được quản lý. Bài này so sánh hai mô hình triển khai; không phải so sánh hai pipeline phân tích khác nhau.
:::

## Cùng một nền tảng, hai nơi chạy

Nền tảng công khai là lựa chọn được quản lý. Người dùng đăng nhập qua web, chạy phân tích trên hạ tầng do Omicslab vận hành, và trả theo gói thuê bao hoặc mức sử dụng. Nền tảng này dành cho dữ liệu phi người, dữ liệu mô phỏng hoặc benchmark, và dữ liệu đã được công bố hợp pháp hoặc đã ẩn danh hóa đúng cách. Omicslab quản lý nền tảng, các bản cập nhật và tài nguyên tính toán phía sau.

OMX-1 là lựa chọn tại chỗ. Nền tảng được cài trên một máy chủ trong lab, kết nối với máy giải trình tự và NAS của lab. Phân tích chạy trong mạng nội bộ, và báo cáo được mở từ laptop hoặc desktop trong lab. OMX-1 là mô hình triển khai dùng cho dữ liệu hệ gen và sức khỏe của người chưa được công bố công khai, theo một thỏa thuận riêng: khách hàng triển khai và vận hành toàn bộ hệ thống, còn Vieomics cung cấp phần mềm, bản cập nhật và hỗ trợ.

![OMX-1 trong lab](./imgs/nf-variants-omx1.png)

*Hình 1 — Máy giải trình tự → NAS → OMX-1 → mạng nội bộ → báo cáo. OMX-1 chạy nền tảng và pipeline trong lab.*

Cả hai chạy cùng một nền tảng và cùng một bộ phân tích — bao gồm `nf-variants`. Khác biệt nằm ở ranh giới dữ liệu, hạ tầng và người vận hành, không phải ở bộ gọi biến thể hay định dạng báo cáo.

## Điều gì thay đổi

| | Nền tảng công khai | OMX-1 |
| --- | --- | --- |
| Nơi chạy | Cloud do Omicslab quản lý | Máy chủ trong lab, mạng nội bộ |
| Dữ liệu | phi người, mô phỏng hoặc benchmark, đã công bố hợp pháp hoặc đã ẩn danh đúng cách | dữ liệu hệ gen và sức khỏe của người chưa công bố, theo thỏa thuận riêng; khách hàng tự quản lý |
| Vận hành | Omicslab quản lý nền tảng | Khách hàng triển khai và vận hành; Vieomics cung cấp phần mềm, cập nhật và hỗ trợ |
| Cập nhật nền tảng | do Omicslab quản lý | theo đường hỗ trợ đã thỏa thuận |
| Truy cập | web, tự phục vụ | mạng nội bộ của lab |
| Thương mại | thuê bao hoặc mức sử dụng | thỏa thuận riêng |

Ranh giới dữ liệu là khác biệt chính. Nền tảng công khai không phải nơi xử lý dữ liệu hệ gen hoặc sức khỏe của người chưa được công bố công khai. Nhóm dữ liệu đó được xử lý qua một mô hình triển khai tại chỗ theo hợp đồng riêng, trong đó khách hàng vận hành toàn bộ hệ thống trên hạ tầng do mình sở hữu hoặc kiểm soát và tự vận hành (self-host). Không có dữ liệu của khách hàng nào được tự động truyền từ môi trường đó tới Vieomics; khách hàng có thể chủ động chia sẻ log hoặc thông tin chẩn đoán cụ thể, hoặc cho phép truy cập, chỉ cho mục đích hỗ trợ và bảo trì đã thỏa thuận. Vieomics không phân tích dữ liệu nghiên cứu của khách hàng.

Phân chia trách nhiệm đi theo mô hình triển khai. Với nền tảng công khai, Omicslab vận hành ứng dụng, tính toán và lưu trữ. Với OMX-1, khách hàng vận hành hạ tầng, kiểm soát truy cập, sao lưu và cấu hình bảo mật; Vieomics cung cấp phần mềm, tài liệu, bản cập nhật và hỗ trợ trong phạm vi đã thỏa thuận. Vai trò xử lý dữ liệu cá nhân được xác định theo hoạt động xử lý thực tế, không theo nhãn của mô hình triển khai.

Vị trí dữ liệu cũng đi theo hạ tầng. Nền tảng công khai chạy trên hạ tầng do Omicslab quản lý. Với triển khai tại chỗ, lưu trữ và tính toán nằm ở nơi hạ tầng của lab đặt; Vieomics không kiểm soát vị trí đó và không tuyên bố rằng một triển khai do khách hàng quản lý lưu dữ liệu tại Việt Nam.

## Điều gì giữ nguyên

Giao diện nền tảng, các pipeline, QC và báo cáo là như nhau. Một lượt chạy biến thể trên OMX-1 dùng cùng quy trình `nf-variants` được mô tả trên blog này: cùng align, gọi biến thể, chú giải, phân loại ACMG/AMP và bố cục báo cáo. Triển khai tại chỗ không phải một bản fork của nền tảng, và không phải một sản phẩm phân tích riêng cho ra kết quả khác.

Điều đó quan trọng cho việc tái lập. Một phương pháp đã kiểm chứng trên một mô hình triển khai cần dễ nhận ra trên mô hình còn lại: cùng đầu vào, cùng định nghĩa vùng đích và cùng cấu trúc báo cáo. Mô hình triển khai thay đổi nơi làm việc và người chịu trách nhiệm về môi trường; nó không thay đổi bản chất của phân tích.

## Mô hình nào phù hợp

Nền tảng công khai là điểm bắt đầu đơn giản hơn khi dữ liệu được phép đưa lên đó: mẫu phi người, dữ liệu mô phỏng hoặc benchmark, và dữ liệu đã công bố hợp pháp hoặc đã ẩn danh đúng cách. Nền tảng tự phục vụ, và nền tảng, bản cập nhật cùng tài nguyên tính toán được quản lý sẵn.

OMX-1 phù hợp khi dữ liệu không thể rời khỏi môi trường kiểm soát của lab, khi lab cần báo cáo trong mạng nội bộ, hoặc khi công việc là dữ liệu hệ gen và sức khỏe của người chưa công bố và phải đi qua một thỏa thuận riêng. Mô hình này cũng phù hợp với lab muốn phân tích nằm cạnh máy giải trình tự và NAS, với hỗ trợ tại chỗ cho cập nhật và cấu hình.

Hai mô hình có thể cùng tồn tại. Một lab có thể dùng nền tảng công khai cho metagenomics hoặc benchmark và OMX-1 cho dữ liệu người nhạy cảm. Lựa chọn được xét theo từng dự án và từng loại dữ liệu, không phải một công tắc cho toàn bộ tổ chức.

## Về chữ “offline”

Triển khai tại chỗ giữ phân tích trong mạng nội bộ của lab, nhưng không đóng băng. Nền tảng, file tham chiếu và cơ sở dữ liệu chú giải vẫn cần được cập nhật. Câu hỏi thực tế là các bản cập nhật được đưa vào bằng cách nào và ai áp dụng. Điều này nên được ghi trong thỏa thuận hỗ trợ: cập nhật gì, bao lâu một lần, ai thực hiện, và lab kiểm tra kết quả sau cập nhật như thế nào. Một triển khai tại chỗ không có đường cập nhật sẽ trở thành một ảnh chụp, không phải một nền tảng được duy trì.

:::info
**Trao đổi về OMX-1 cho lab của bạn.** [Liên hệ](/contact) để trao đổi về ranh giới dữ liệu, hạ tầng và mô hình hỗ trợ. Về phân tích, xem [nf-variants: sàng lọc thalassemia với long read ONT](/blogs/nf-variants).
:::

## Tài liệu và chính sách

- [Chính sách bảo mật](/privacy) — dữ liệu được chấp nhận trên nền tảng công khai và mô hình tự vận hành.
- [Chính sách cung cấp dịch vụ](/policies/service-provision) — mô hình triển khai, phạm vi hỗ trợ và phân chia trách nhiệm.
- [Điều khoản Dịch vụ](/terms) — nền tảng công khai và triển khai do khách hàng quản lý.
