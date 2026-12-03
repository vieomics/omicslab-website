---
slug: wastewater-surveillance
title: "Sequencing nước thải để giám sát tác nhân gây bệnh"
description: "Nước thải là mẫu gộp ở mức quần thể: sequencing nó có thể cho biết các biến thể tác nhân nào đang lưu hành trong cộng đồng mà không cần xét nghiệm từng người. Bài viết mô tả cách đo hoạt động và tín hiệu hỗ trợ được những gì."
tags: [viral-genomics, wastewater-epidemiology, article]
authors: [vieomics]
image: ./imgs/wastewater-surveillance-cover.jpg
---

:::info
Giám sát nước thải coi nước thải là mẫu gộp của một cộng đồng. RNA và DNA tác nhân gây bệnh thải vào cống được làm giàu và đo, ban đầu bằng PCR định lượng và ngày càng bằng sequencing. Tín hiệu vốn là mức quần thể, vừa là sức mạnh chính vừa là ranh giới của cách đọc nó. Bài viết mô tả chuỗi đo lường và sequencing bổ sung điều gì.
:::

## Vì sao nước thải mang tín hiệu

Quá trình thải trừ đưa vật chất di truyền của tác nhân vào nước thải vài ngày trước và sau khi nhiều ca được đếm ở nơi khác, vì sao các phép đo nước thải đã được chứng minh bám sát động lực nhiễm của cộng đồng trong đại dịch COVID-19 [1]. Hướng này không mới — virus đã được theo dõi trong nước thải hàng chục năm — nhưng giai đoạn COVID-19 đưa nó thành thường quy ở quy mô lớn và đưa các phương pháp vào so sánh giữa các phòng thí nghiệm. Một so sánh như vậy cho thấy mức biến động đáng kể giữa các phòng đo cùng mục tiêu, nên chuỗi đo lường quan trọng không kém phân tích phía sau [2].

## Từ mẫu đến tín hiệu

Chuỗi là: lấy mẫu theo thời gian hoặc mẫu chấm, làm giàu pha rắn hoặc pha lỏng, chiết acid nucleic, rồi đo. PCR định lượng cho một lượng gần tuyệt đối của trình tự nhắm tới; sequencing đọc những gì trong mẫu mà không chọn sẵn từng mục tiêu. Biến động bắt đầu từ sớm: thời điểm lấy mẫu, chuẩn hoá theo lưu lượng, hiệu suất chiết và ức chế đều làm dịch con số, nên kết quả thường được đọc là xu hướng trong một điểm lấy mẫu chứ không phải giá trị tuyệt đối so sánh giữa các điểm. Phát hiện SARS-CoV-2 lần đầu được xác nhận trong nước thải chưa xử lý ở Úc được báo như bằng chứng khái niệm cho giám sát cộng đồng chứ không phải số ca, và cách khung này vẫn phù hợp với phần lớn mục đích sử dụng [3].

## Sequencing bổ sung gì

Sequencing biến tín hiệu có/không thành tín hiệu thành phần. Với SARS-CoV-2, sequencing amplicon trên nước thải cho phép theo dõi lineage biến thể trong cộng đồng trước khi xét nghiệm cá nhân phát hiện được, đổi lại là bias từ làm giàu PCR và độ phủ genome khác nhau giữa các biến thể. Hướng metagenomic theo read phủ rộng hơn các sinh vật nhưng thu ít genome hơn của từng loại. Theo cách nào thì abundance tương đối trong nước thải cũng chịu tác động của tốc độ thải trừ khác nhau giữa các tác nhân và giữa các cá nhân, sự phân hủy khi vận chuyển, và những biến thể mà phân tích phân biệt được. Một biến thể được báo ở tần số thấp trong nước thải là dấu hiệu lưu hành có thể xảy ra, không phải mức nhiễm được đo.

| Kết quả | Hỗ trợ | Không hỗ trợ |
|---|---|---|
| Nồng độ RNA tăng ở một điểm | Xu hướng tải lượng cộng đồng tăng | Số ca cho lưu vực đó |
| Lineage được phát hiện trên nền | Lưu hành có thể trong cộng đồng | Ước tính số ca nhiễm |
| Không phát hiện | Không có trình tự vượt giới hạn xét nghiệm | Chứng minh không có |
| So sánh giữa các điểm | Kiểu hình không gian rộng | So sánh trực tiếp mức tuyệt đối |

*Bảng 1 — Cách chúng tôi đọc các kết quả giám sát nước thải thường gặp và giới hạn của chúng.*

## Trên nền tảng

nf-core/taxprofiler chạy phân loại taxonomic theo read cho dữ liệu sequencing metagenomic, đúng dạng phân tích phù hợp với sequencing nước thải không nhắm mục tiêu [4]. Trên Omicslab, quy trình chạy như tác vụ phân tích trên dữ liệu riêng, phiên bản database được lưu cùng kết quả profiling để kết quả có thể truy vết về những gì đã được tìm kiếm.

## Đọc tín hiệu một cách có trách nhiệm

Tín hiệu thuộc về quần thể, không thuộc về cá nhân; nó không gán ca nhiễm cho hộ gia đình hay địa điểm. Nó bổ sung cho giám sát lâm sàng ở nơi giám sát đó tồn tại, và cách đọc phụ thuộc vào việc biết đã đo gì, bằng phương pháp nào và có đối chứng nào. Khi những điều đó được báo cáo, sequencing nước thải có một vị trí hữu ích: cái nhìn thô, sớm, ở mức quần thể, có giá trị khi được đối chiếu với — chứ không thay thế — các dữ liệu khác.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics tác nhân gây bệnh trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Peccia J và cộng sự (2020), *Nature Biotechnology* 38(10):1164–1167 — [doi:10.1038/s41587-020-0684-z](https://doi.org/10.1038/s41587-020-0684-z)
- Chik AHS và cộng sự (2021), *Journal of Environmental Sciences* 107:218–229 — [doi:10.1016/j.jes.2021.01.029](https://doi.org/10.1016/j.jes.2021.01.029)
- Ahmed W và cộng sự (2020), *Science of the Total Environment* 728:138764 — [doi:10.1016/j.scitotenv.2020.138764](https://doi.org/10.1016/j.scitotenv.2020.138764)
- `nf-core/taxprofiler` — [nf-co.re/taxprofiler](https://nf-co.re/taxprofiler)
