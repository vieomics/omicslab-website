---
slug: sample-contamination-screening
title: "Sàng lọc mẫu nhiễm trước khi giải trình tự"
description: "DNA từ thuốc thử, sự lan truyền giữa các giếng và môi trường đều để lại dấu vết trong dữ liệu giải trình tự, và ảnh hưởng tăng khi sinh khối mẫu giảm. Bài viết mô tả cách thiết kế batch và kiểm tra dịch chiết để nhiễm có thể luận giải được."
tags: [sample-quality, contamination, article]
authors: [vieomics]
image: ./imgs/sample-contamination-screening-cover.jpg
---

:::info
Nhiễm hiếm khi tự tỏ ra. Nó đến bằng DNA mang trong thuốc thử, lan giữa các giếng kề nhau, hoặc từ môi trường, và ảnh hưởng nhìn thấy được tăng lên khi sinh khối mẫu giảm. Sàng lọc trước khi giải trình tự chủ yếu là thiết kế batch sao cho về sau vẫn luận giải được, cộng thêm một vài phép kiểm tra trên chính dịch chiết.
:::

## Nhiễm đến từ đâu

Nguồn được mô tả rõ nhất là thuốc thử. Salter và cộng sự pha loãng liên tiếp một chủng Salmonella và thấy đến lần pha loãng thứ năm — sinh khối đầu vào cỡ một nghìn tế bào — các nhóm vi khuẩn nhiễm chiếm ưu thế trong thư viện, với thành phần thay đổi giữa các lô bộ chiết. "Microbiome thuốc thử" mà de Goffau và cộng sự mô tả nhất quán đến mức nhận ra được, vì vậy cùng những giống vi khuẩn cứ lặp lại trong các bộ dữ liệu sinh khối thấp. Vì ảnh hưởng tỉ lệ nghịch với sinh khối mẫu, mẫu phân có thể gạt đi thứ đủ để áp đảo một mẫu máu hay mẫu gạc.

## Thiết kế batch để sau này sàng lọc được

Việc sàng lọc chỉ khả thi nếu batch được thiết kế cho mục đích đó. Nghĩa là mỗi đĩa cần có đối chứng chiết âm, ô trống theo vị trí khi lo lan truyền giữa giếng, và một cộng đồng giả làm đối chứng dương cho toàn quy trình. Danh mục RIDE do Eisenhofer và cộng sự đề xuất tổng hợp quan điểm chung của lĩnh vực: báo cáo đối chứng, tách riêng các mẫu sinh khối thấp đã biết, và ghi rõ lô bộ chiết cùng batch xử lý. Ngẫu nhiên hóa vị trí mẫu cũng giúp hiện tượng giả theo hình dạng đĩa không bị lẫn thành cấu trúc sinh học.

| Loại đối chứng | Giám sát điều gì | Có thể bỏ sót gì |
|---|---|---|
| Đối chứng chiết âm | DNA trong thuốc thử và vật tư | Nhiễm phát sinh sau khi chiết |
| Đối chứng PCR không khuôn | Nhiễm từ thuốc thử PCR | Nhiễm ở khâu chiết |
| Cộng đồng giả | Độ lệch của toàn quy trình | Lô thuốc thử riêng của từng batch |
| Ô trống theo vị trí | Lan truyền giữa các giếng | Khuếch tán khí dung giữa các đĩa |

*Bảng 1 — Các đối chứng thông dụng, thứ mỗi loại phát hiện được, và điểm mù của nó.*

## Kiểm tra trên dịch chiết

Trước khi giải trình tự, vài phép kiểm tra đáng chạy: đối chiếu khối lượng DNA đo được với khối lượng kỳ vọng theo loại mẫu, vì năng suất thấp đi cùng hồ sơ phân loại rộng là dạng nhiễm kinh điển; chạy qPCR một đích đã biết khi có sẵn; và với dự án shotgun, lập hồ sơ một phần aliquot thí điểm thay vì toàn bộ pool. Không phép kiểm tra nào tự nó đủ kết luận — giá trị nằm ở sự kết hợp, vì vậy thiết kế batch nêu trên mới là điều kiện tiên quyết.

## Luận giải các dấu hiệu

Các chữ ký thống kê của nhiễm nay đã được mô tả khá đầy đủ: đặc trưng có độ phổ biến tương quan nghịch với nồng độ DNA mẫu, và đặc trưng xuất hiện ở đối chứng nhiều hơn ở mẫu thật, là ứng cử viên để loại bỏ. Gói decontam của Davis và cộng sự hiện thực cả hai chữ ký và được chứng minh củng cố các kết luận độc lập trên những bộ dữ liệu mà nhiễm từng gây nhiễu. Khi một taxon qua được sàng lọc nhưng sinh học của nó không khớp với mẫu, coi nó là nghi nhiễm và báo cả mức không chắc chắn thường là lựa chọn bảo đảm được.

## Trên nền tảng

Khi dữ liệu metagenomics shotgun được phân tích trên Omicslab, định danh phân loại chạy trong quy trình chuẩn (các bước dựa trên Kraken2 trong workflow nf-core), và báo cáo của chúng tôi giữ riêng mẫu đối chứng để chữ ký thuốc thử đối chiếu được với mẫu thật. Tuy vậy, khâu sàng lọc được thiết kế từ trước — ở khâu thu mẫu và chiết — là nơi quyết định phần lớn giá trị của nó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Salter SJ và cộng sự (2014), *BMC Biology* 12:87 — [doi:10.1186/s12915-014-0087-z](https://doi.org/10.1186/s12915-014-0087-z)
- de Goffau MC và cộng sự (2018), *Nature Microbiology* 3(7):851–853 — [doi:10.1038/s41564-018-0202-y](https://doi.org/10.1038/s41564-018-0202-y)
- Eisenhofer R và cộng sự (2019), *Trends in Microbiology* 27(2):105–117 — [doi:10.1016/j.tim.2018.11.003](https://doi.org/10.1016/j.tim.2018.11.003)
- Davis NM, Proctor DM, Holmes SP, Relman DA, Callahan BJ (2018), *Microbiome* 6:226 — [doi:10.1186/s40168-018-0605-2](https://doi.org/10.1186/s40168-018-0605-2)
