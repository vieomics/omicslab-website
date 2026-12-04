---
slug: nf-test-pipelines
title: "Kiểm thử pipeline Nextflow với nf-test"
description: "nf-test chạy một process, workflow hoặc hàm với đầu vào xác định rồi so kết quả với assertion hoặc snapshot đã lưu. Bài viết mô tả những gì kiểm thử cho thấy, cách giữ snapshot có ý nghĩa và giới hạn của việc kiểm thử."
tags: [nextflow, reproducibility, article]
authors: [vieomics]
image: ./imgs/nf-test-pipelines-cover.jpg
---

:::info
nf-test là khung kiểm thử cho pipeline Nextflow. Một kiểm thử cấp đầu vào cho process, workflow hoặc hàm rồi so kết quả với assertion hay snapshot đã lưu. Kiểm thử đạt cho thấy hành vi chưa thay đổi kể từ lúc ghi snapshot; nó không cho thấy kết quả khoa học là đúng.
:::

## Kiểm thử có thể kiểm tra gì

Kiểm thử có thể xác nhận mã thoát, sự tồn tại và tên tệp đầu ra, một số giá trị bên trong tệp, đầu ra chuẩn và nội dung của kênh đầu ra. Phần lớn kiểm thử nf-test dùng snapshot: khung ghi hash hoặc dạng tuần tự hóa của kết quả ở lần chạy đầu và so với các lần sau. Assertion phù hợp hơn với giá trị có ý nghĩa, như số biến thể hay mã mẫu. Snapshot tiện cho đầu ra lớn, nhưng chỉ khi có người xem lại diff.

## Kiểm thử một process riêng lẻ

Kiểm thử process cấp một kênh, chạy riêng process đó và kiểm tra đầu ra. Đây là mức rẻ nhất và khoanh vùng lỗi tốt nhất: nếu kiểm thử process đạt mà pipeline lỗi, vấn đề thường nằm ở phần nối. Fixture nên nhỏ và được lưu cùng mã, không tải từ máy chủ phòng lab. Một BAM hoặc VCF rất nhỏ đủ để đi qua phần lớn nhánh, và giữ kiểm thử đủ nhanh để chạy sau mỗi thay đổi.

## Kiểm thử một workflow

Kiểm thử workflow chạy toàn bộ đồ thị với tập đầu vào thu gọn. Nó bắt kết nối thiếu, tham số không đến được process, và đầu ra được publish sai tên. Stub section cho phép bỏ qua các công cụ đắt tiền và kiểm tra phần logic xung quanh. Loại này chậm hơn kiểm thử process, nên chúng tôi gắn tag riêng và chạy toàn bộ trước khi phát hành thay vì sau mỗi lần lưu.

## Snapshot là một cam kết

`--update-snapshot` ghi lại bản tham chiếu. Việc này hợp lý khi thay đổi là có chủ đích và đã hiểu rõ; không hợp lý nếu dùng để làm build đỏ chuyển xanh. Chúng tôi đọc diff trước khi cập nhật và tránh snapshot chứa timestamp, đường dẫn tạm hay banner của công cụ, vì chúng thay đổi vì lý do không liên quan đến kết quả. Khi snapshot là một bảng, xác nhận vài cột ổn định thường có ích hơn lưu cả tệp.

## Nên kiểm thử gì và không nên gì

Các kiểm thử hữu ích bao phủ samplesheet rỗng, một mẫu, nhiều mẫu, đầu vào tùy chọn bị thiếu, một dòng sai định dạng, và kênh phiên bản báo đủ mọi công cụ. Kiểm thử rằng pipeline dừng gọn khi đầu vào sai có giá trị ngang với kiểm thử rằng nó chạy đúng khi đầu vào tốt. Điều kiểm thử không thay thế là đánh giá trên dữ liệu thật: pipeline có thể nối đúng mà vẫn cho kết quả lệch vì tham chiếu, tham số hoặc giả định sai.

## Chạy kiểm thử trước khi phát hành

Kiểm thử nên nằm trong tích hợp liên tục, cùng kho mã với pipeline. Trình tự thường dùng là kiểm thử process nhanh ở mỗi pull request, kiểm thử workflow ở nhánh chính, và một lượt chạy đầu-cuối trên bộ dữ liệu công khai nhỏ trước khi gắn tag phát hành. Khả năng lấy container cũng quan trọng: kiểm thử không kéo được image là lỗi hạ tầng, không phải lỗi mã, và cần được báo đúng như vậy.

| Mức kiểm thử | Bắt được gì | Thời gian thường dùng |
|---|---|---|
| Process | Lệnh hỏng, sai tên đầu ra, nội dung tệp thay đổi | Vài giây đến vài phút |
| Workflow | Thiếu kết nối, tham số không được truyền, sai đường dẫn publish | Vài phút |
| Đầu-cuối | Tích hợp với công cụ thật và dữ liệu tham chiếu | Hàng chục phút hoặc hơn |

*Bảng 1 — Ba mức kiểm thử, lỗi mà mỗi mức phát hiện và chi phí chạy.*

## Trên nền tảng

Nhiều [pipeline nf-core](https://nf-co.re/pipelines) có sẵn bộ kiểm thử nf-test đi cùng mã workflow, là tài liệu tham chiếu thực tế cho cấu trúc kiểm thử và kích thước fixture. Omicslab chạy kiểm thử của pipeline trước khi đưa một phiên bản mới vào dùng, sau đó chạy đúng phiên bản đó trên dữ liệu của khách hàng với container được ghim.

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành lượt chạy CPU và GPU với phiên bản và manifest được ghim. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Forer L, Schönherr S (2025), *GigaScience* 14:giaf130 — [doi:10.1093/gigascience/giaf130](https://doi.org/10.1093/gigascience/giaf130)
- Di Tommaso P và cộng sự (2017), *Nature Biotechnology* 35(4):316–319 — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels PA và cộng sự (2020), *Nature Biotechnology* 38(3):276–278 — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Wratten L, Wilm A, Göke J (2021), *Nature Methods* 18(10):1161–1168 — [doi:10.1038/s41592-021-01254-9](https://doi.org/10.1038/s41592-021-01254-9)
