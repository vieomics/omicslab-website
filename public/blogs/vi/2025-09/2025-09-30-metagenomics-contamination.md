---
slug: metagenomics-contamination
title: "Nhiễm tạp và đối chứng âm trong metagenomics sinh khối thấp"
description: "Khi mẫu chứa ít DNA, thuốc thử và phòng thí nghiệm có thể đóng góp nhiều trình tự hơn cả quần xã. Bài viết mô tả nơi nhiễm tạp xâm nhập, các đối chứng chúng tôi chạy và cách báo cáo hồ sơ sau khi loại bỏ."
tags: [metagenomics, sequencing, article]
authors: [vieomics]
image: ./imgs/metagenomics-contamination-cover.jpg
---

:::info
Trong một mẫu sinh khối thấp, DNA do kit tách chiết, thuốc thử và phòng thí nghiệm đưa vào có thể chiếm một phần đáng kể số read được giải trình tự. Nhiễm tạp vì vậy là vấn đề thiết kế nghiên cứu, không chỉ là vấn đề tính toán. Các đối chứng chạy song song với mẫu quyết định hồ sơ đáng tin đến đâu, và chúng cần được lên kế hoạch trước lần tách chiết đầu tiên thay vì bổ sung khi phản biện.
:::

## Nhiễm tạp xâm nhập từ đâu

Nhiễm tạp có thể vào ở mọi bước. Kit tách chiết và dung dịch đệm mang DNA vi khuẩn, và cùng những taxon đó lặp lại giữa các kit và các lô. Nước, chất bảo quản và vật tư dùng một lần đóng góp tín hiệu riêng. Chuẩn bị thư viện thêm thuốc thử và, với hiện tượng nhảy index, một lượng nhỏ read từ thư viện khác trên cùng flow cell. Môi trường phòng thí nghiệm, người xử lý mẫu và bề mặt họ làm việc cũng góp phần.

Salter và cộng sự cho thấy nhiễm tạp từ thuốc thử có thể chiếm ưu thế trong dữ liệu từ mẫu sinh khối thấp, và các taxon nhiễm không ngẫu nhiên: một số chi xuất hiện lặp lại giữa các kit và phòng thí nghiệm. Hệ quả là một taxon bất ngờ trong hồ sơ sinh khối thấp chưa đủ chứng cứ để kết luận nhiễm tạp, và một taxon quen thuộc cũng không tự động là thật.

## Các đối chứng cần chạy

Mẫu trắng hiện trường đi cùng quá trình lấy mẫu và ghi nhận nhiễm tạp từ khâu thu thập và vận chuyển. Mẫu trắng tách chiết đi qua cùng kit và quy trình mà không có vật liệu mẫu. Đối chứng PCR không có mẫu bao phủ thuốc thử chuẩn bị thư viện. Đối chứng dương, thường là quần xã mô phỏng xác định, cho thấy quy trình có thu hồi được những gì có mặt, và sai lệch của nó so với thành phần mong đợi cũng là một kết quả.

Đối chứng cần được giải trình tự cùng lúc với mẫu, với độ sâu tương đương khi có thể. Một mẫu trắng giải trình tự ở độ sâu bằng một phần nhỏ mẫu có thể trông sạch chỉ vì được đọc ít hơn. Lặp kỹ thuật, dù tốn kém, là cách kiểm tra trực tiếp nhất biến thiên giữa các phần mẫu.

## Phát hiện và loại bỏ nhiễm tạp

Bước kiểm tra đầu tiên là so sánh taxon giữa đối chứng và mẫu. Một taxon phong phú trong mẫu trắng và hiếm trong mẫu là ứng viên nhiễm tạp. decontam hình thức hóa việc này bằng hai mô hình: một dùng tần suất xuất hiện của taxon trong đối chứng âm, mô hình kia dùng quan hệ giữa số read và nồng độ DNA. Cả hai cho một điểm số, và quyết định loại bỏ vẫn là phán đoán cần được ghi lại.

![Mô hình tần suất: một lượng DNA nhiễm tạp thấp bằng nhau được thêm vào chuỗi mẫu có nồng độ DNA tổng tăng dần, và hành vi tần suất read dự kiến cho read tổng, read thật và read nhiễm tạp](./imgs/contamination-frequency-model.jpg)

*Hình 1 — Vì sao số read một mình là chưa đủ và nồng độ DNA giúp phân định: cùng một lượng DNA nhiễm tạp thấp chiếm phần lớn hơn trong read khi DNA tổng giảm. Từ Davis NM, Proctor DM, Holmes SP, Relman DA và Callahan BJ, "Simple statistical identification and removal of contaminant sequences in marker-gene and metagenomics data", *Microbiome* 6 (2018), Hình 1, CC BY 4.0, [PMC6298009](https://pmc.ncbi.nlm.nih.gov/articles/PMC6298009/figure/Fig1/); không chỉnh sửa.*

Cấu trúc lô quan trọng không kém hồ sơ đối chứng. Nếu các mẫu tách chiết trong một lô cùng có một taxon mà lô khác không có, lô là cách giải thích ứng viên. Việc loại bỏ có thể thận trọng, chỉ bỏ những đặc điểm vừa xuất hiện trong đối chứng vừa thấp trong mẫu, hoặc mạnh tay hơn. Cần nêu rõ lựa chọn, vì nó thay đổi ước lượng đa dạng phía sau.

![decontam áp dụng cho một bộ dữ liệu microbiome: biểu đồ từng đặc điểm giữa độ phong phú taxon và nồng độ DNA kèm điểm tần suất, tần suất xuất hiện và kết hợp, và phân bố điểm decontam của từng cách](./imgs/contamination-decontam-scores.jpg)

*Hình 2 — Điểm số được tạo ra thế nào và vì sao ngưỡng cắt vẫn là một phán đoán: ba cách của decontam trên cùng bộ dữ liệu, với từng đặc điểm ở trên và phân bố điểm ở dưới. Từ Davis NM, Proctor DM, Holmes SP, Relman DA và Callahan BJ, "Simple statistical identification and removal of contaminant sequences in marker-gene and metagenomics data", *Microbiome* 6 (2018), Hình 2, CC BY 4.0, [PMC6298009](https://pmc.ncbi.nlm.nih.gov/articles/PMC6298009/figure/Fig2/); không chỉnh sửa.*

## Cần báo cáo những gì

Chúng tôi báo cáo hồ sơ đối chứng cạnh kết quả mẫu, gồm số read, các taxon ưu thế và lô. Chúng tôi nêu những đặc điểm đã bị loại và theo quy tắc nào. Khi một mẫu cho ít read hơn mẫu trắng tách chiết của nó, chúng tôi xem hồ sơ là không thể diễn giải thay vì báo cáo kèm cảnh báo. Các khẳng định về sự vắng mặt được tránh: một taxon dưới giới hạn phát hiện không được chứng minh là không có mặt.

| Đối chứng | Điều nó ghi nhận | Giới hạn |
|---|---|---|
| Mẫu trắng hiện trường | Nhiễm tạp khi thu thập và vận chuyển | Không bao phủ kit tách chiết |
| Mẫu trắng tách chiết | DNA từ kit và thuốc thử | Một mẫu trắng mỗi lô có thể chưa đủ |
| Đối chứng PCR không mẫu | Thuốc thử chuẩn bị thư viện | Bỏ sót nhiễm tạp từ bước trước |
| Quần xã mô phỏng | Mức thu hồi và thiên lệch của quy trình | Thành phần xác định có thể khác mẫu |
| Lặp kỹ thuật | Biến thiên trong cùng mẫu | Tốn kém; không chỉ ra nguồn nhiễm |

*Bảng 1 — Các đối chứng chúng tôi dùng, điều mỗi loại ghi nhận và điều nó không thể chỉ ra.*

## Trên nền tảng

Đối chứng âm được phân tích trong cùng lần chạy [nf-core/taxprofiler](https://nf-co.re/taxprofiler) với mẫu, nên hồ sơ đối chứng và mẫu dùng chung tham số và phiên bản cơ sở dữ liệu. Trên Omicslab, kết quả đối chứng được lưu với lần chạy thay vì trong một tài liệu riêng, giúp bước loại bỏ có thể kiểm tra lại khi tập dữ liệu được xem xét về sau.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích metagenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Salter SJ và cộng sự (2014), *BMC Biology* 12:87 — [doi:10.1186/s12915-014-0087-z](https://doi.org/10.1186/s12915-014-0087-z)
- Davis NM và cộng sự (2018), *Microbiome* 6(1):226 — [doi:10.1186/s40168-018-0605-2](https://doi.org/10.1186/s40168-018-0605-2)
- Eisenhofer R và cộng sự (2019), *Trends in Microbiology* 27(2):105–117 — [doi:10.1016/j.tim.2018.11.003](https://doi.org/10.1016/j.tim.2018.11.003)
