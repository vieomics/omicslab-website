---
slug: wastewater-surveillance
title: "Sequencing nước thải để giám sát tác nhân gây bệnh"
description: "Nước thải là mẫu gộp ở mức quần thể: sequencing nó có thể cho biết các biến thể tác nhân nào đang lưu hành trong cộng đồng mà không cần xét nghiệm từng người. Bài viết mô tả cách đo hoạt động và tín hiệu hỗ trợ được những gì."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/wastewater-surveillance-cover.jpg
---

:::info
Giám sát nước thải coi nước thải là mẫu gộp của một cộng đồng. RNA và DNA tác nhân gây bệnh thải vào cống được làm giàu và đo, ban đầu bằng PCR định lượng và ngày càng bằng sequencing. Tín hiệu vốn là mức quần thể, vừa là sức mạnh chính vừa là ranh giới của cách đọc nó. Bài viết mô tả chuỗi đo lường và sequencing bổ sung điều gì.
:::

## Vì sao nước thải mang tín hiệu

Quá trình thải trừ đưa vật chất di truyền của tác nhân vào nước thải vài ngày trước và sau khi nhiều ca được đếm ở nơi khác, vì sao các phép đo nước thải đã được chứng minh bám sát động lực nhiễm của cộng đồng trong đại dịch COVID-19 [1]. Hướng này không mới — virus đã được theo dõi trong nước thải hàng chục năm — nhưng giai đoạn COVID-19 đưa nó thành thường quy ở quy mô lớn và đưa các phương pháp vào so sánh giữa các phòng thí nghiệm. Một so sánh như vậy cho thấy mức biến động đáng kể giữa các phòng đo cùng mục tiêu, nên chuỗi đo lường quan trọng không kém phân tích phía sau [2].

## Từ mẫu đến tín hiệu

Chuỗi là: lấy mẫu theo thời gian hoặc mẫu chấm, làm giàu pha rắn hoặc pha lỏng, chiết acid nucleic, rồi đo. PCR định lượng cho một lượng gần tuyệt đối của trình tự nhắm tới; sequencing đọc những gì trong mẫu mà không chọn sẵn từng mục tiêu. Biến động bắt đầu từ sớm: thời điểm lấy mẫu, chuẩn hoá theo lưu lượng, hiệu suất chiết và ức chế đều làm dịch con số, nên kết quả thường được đọc là xu hướng trong một điểm lấy mẫu chứ không phải giá trị tuyệt đối so sánh giữa các điểm. Phát hiện SARS-CoV-2 lần đầu được xác nhận trong nước thải chưa xử lý ở Úc được báo như bằng chứng khái niệm cho giám sát cộng đồng chứ không phải số ca, và cách khung này vẫn phù hợp với phần lớn mục đích sử dụng [3]. Chuỗi đó được vẽ trọn vẹn bởi Jayme và cộng sự cho một so sánh giải trình tự read ngắn và read dài trên 248 mẫu nước thải lấy ở các thành phố thuộc Quebec và Ontario; bước làm giàu mà phần lớn quy trình đặt trước chiết tách không có trong hình vẽ của họ [5].

![Sơ đồ quy trình giải trình tự SARS-CoV-2 trong nước thải: các mũi tên cho lấy mẫu, chiết RNA và khuếch đại, giải trình tự và gọi đột biến, tích hợp kèm kiểm soát chất lượng, và phân tích biến thể, cùng ống mẫu, ống chiết, hai nền tảng giải trình tự, biểu đồ tần suất đột biến và ba biểu tượng biến thể](./imgs/wastewater-sequencing-workflow-jayme2024.jpg)

*Hình 1 — Chuỗi đo lường theo từng bước: (A) lấy nước thải tại địa điểm mục tiêu, (B) chiết RNA và khuếch đại genome SARS-CoV-2, (C) giải trình tự trên cả nền tảng Illumina và Nanopore kèm gọi đột biến bằng công cụ riêng của từng nền tảng, (D) gộp các đột biến phát hiện được ở hai tập dữ liệu cùng bước khử nhiễu nền, và (E) phân tích biến thể trên tập dữ liệu kết hợp. Phần dưới vẽ lại cùng đường đi từ ống mẫu qua chiết tách, hai nền tảng và biểu đồ tần suất đột biến dọc genome tới các kết luận về biến thể. So sánh mà hình này lấy từ phân tích 248 mẫu ở Quebec và Ontario, và hình không vẽ bước cô đặc vật liệu lấy mẫu hay chuẩn hoá theo lưu lượng đã bàn ở trên. Từ Jayme G, Liu JL, Galvez JH, Reiling SJ, Celikkol S, N'Guessan A, và cộng sự, "Combining Short- and Long-Read Sequencing Technologies to Identify SARS-CoV-2 Variants in Wastewater", *Viruses* 16(9) (2024), Hình 6, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.3390/v16091495](https://doi.org/10.3390/v16091495), [PMC11437403](https://pmc.ncbi.nlm.nih.gov/articles/PMC11437403/); giữ nguyên.*

## Sequencing bổ sung gì

Sequencing biến tín hiệu có/không thành tín hiệu thành phần. Với SARS-CoV-2, sequencing amplicon trên nước thải cho phép theo dõi lineage biến thể trong cộng đồng trước khi xét nghiệm cá nhân phát hiện được, đổi lại là bias từ làm giàu PCR và độ phủ genome khác nhau giữa các biến thể. Hướng metagenomic theo read phủ rộng hơn các sinh vật nhưng thu ít genome hơn của từng loại. Theo cách nào thì abundance tương đối trong nước thải cũng chịu tác động của tốc độ thải trừ khác nhau giữa các tác nhân và giữa các cá nhân, sự phân hủy khi vận chuyển, và những biến thể mà phân tích phân biệt được. Một biến thể được báo ở tần số thấp trong nước thải là dấu hiệu lưu hành có thể xảy ra, không phải mức nhiễm được đo. Hai nguồn dữ liệu cũng có thể đặt đối chiếu nhau: trong giai đoạn lan rộng của Omicron BA.1 ở Thụy Sĩ, tần số tương đối ước lượng từ 280 mẫu nước thải giải trình tự tăng lên trong cùng những tuần như ước lượng từ 8.525 sequence lâm sàng, và nhóm tác giả báo cáo các ước tính lợi thế tăng trưởng từ hai nguồn là nhất quán trong khoảng tin cậy của chúng [6].

![Hình bốn panel về SARS-CoV-2 Omicron BA.1 ở Thụy Sĩ: bản đồ sáu nhà máy xử lý nước thải, số genome copy trên mỗi ca mới theo thời gian, tần số tương đối của BA.1 ước lượng từ giải trình tự lâm sàng và từ nước thải, và ước tính lợi thế chọn lọc từ nước thải đặt cạnh ước tính lâm sàng](./imgs/wastewater-variant-abundance-dreifuss2025.jpg)

*Hình 2 — Nước thải đọc cạnh dữ liệu lâm sàng trong đợt sóng BA.1 (Thụy Sĩ, cuối 2021 đầu 2022). (A) sáu nhà máy xử lý nước thải được lấy mẫu, đĩa tròn vẽ theo dân số của lưu vực cống tương ứng; (B) log10 số genome copy SARS-CoV-2 trong nước thải trên mỗi ca xác nhận mới, cả hai là trung vị trượt 7 ngày, kèm đường khớp giảm khoảng 47% trong thời gian nghiên cứu; (C) tần số tương đối của BA.1 ước lượng từ sequence lâm sàng (đỏ, n = 8.525) và từ mẫu NGS nước thải (xanh, n = 280), kèm các đường khớp logistic và dải tin cậy 95%; (D) ước tính lợi thế chọn lọc theo từng lưu vực từ NGS nước thải và từ hai xét nghiệm ddPCR duplex, vẽ theo ước tính từ giải trình tự lâm sàng ở các canton xung quanh, với đường 1:1 nét đứt. Hai đường tần số ở (C) tăng trong cùng những tuần và các ước tính ở (D) nằm gần đường 1:1; đó là điều nhóm tác giả báo cáo như sự nhất quán giữa hai nguồn — về tần số của biến thể, không phải về mức độ nhiễm. Từ Dreifuss D, Huisman JS, Rusch JC, Caduff L, Ganesanandamoorthy P, Devaux AJ, và cộng sự, "Estimated transmission dynamics of SARS-CoV-2 variants from wastewater are unbiased and robust to differential shedding", *Nature Communications* 16 (2025), Hình 3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41467-025-62790-y](https://doi.org/10.1038/s41467-025-62790-y), [PMC12343795](https://pmc.ncbi.nlm.nih.gov/articles/PMC12343795/); thu nhỏ, các phần còn lại không đổi.*

| Kết quả | Hỗ trợ | Không hỗ trợ |
|---|---|---|
| Nồng độ RNA tăng ở một điểm | Xu hướng tải lượng cộng đồng tăng | Số ca cho lưu vực đó |
| Lineage được phát hiện trên nền | Lưu hành có thể trong cộng đồng | Ước tính số ca nhiễm |
| Không phát hiện | Không có trình tự vượt giới hạn xét nghiệm | Chứng minh không có |
| So sánh giữa các điểm | Kiểu hình không gian rộng | So sánh trực tiếp mức tuyệt đối |

*Bảng 1 — Cách đọc các kết quả giám sát nước thải thường gặp và giới hạn của chúng.*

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
- Jayme G và cộng sự (2024), *Viruses* 16(9):1495 — [doi:10.3390/v16091495](https://doi.org/10.3390/v16091495)
- Dreifuss D và cộng sự (2025), *Nature Communications* 16(1):7456 — [doi:10.1038/s41467-025-62790-y](https://doi.org/10.1038/s41467-025-62790-y)
