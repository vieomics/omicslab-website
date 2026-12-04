---
slug: forensic-microbiome
title: "Vi sinh vật trong định danh pháp y"
description: "Cộng đồng vi sinh vật da, mũi và môi trường đã được nghiên cứu như một bổ sung cho dấu vân tay và hồ sơ DNA trong điều tra. Bài viết mô tả những gì đã được chứng minh, những gì chưa, và vì sao bằng chứng vi sinh vật được xử lý thận trọng."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/forensic-microbiome-cover.jpg
---

:::info
Cơ thể người rơi vi sinh vật và DNA vi sinh vật liên tục, và những dấu vết này bền trên bề mặt lâu hơn các marker pháp y chuẩn trong một số môi trường. Quan sát đó đã dẫn tới một hướng nghiên cứu — đôi khi gọi là forensic microbiome — hỏi xem profile cộng đồng vi sinh vật có thể giúp gán vật thể, bề mặt hay dấu vết sinh học cho cá nhân, hoặc ước tính thông tin về thời gian cho hài cốt người hay không. Kết quả đã công bố có triển vọng trong vài ngữ cảnh cụ thể và mỏng ở chỗ khác, và gần như chưa có gì đi qua chế độ xác thực mà bằng chứng được chấp nhận tại tòa yêu cầu. Bài viết này mô tả những gì đã được chỉ ra và vì sao các phát biểu ở đây được giữ chặt chẽ một cách có chủ đích.
:::

## Vì sao vi sinh vật hấp dẫn làm bằng chứng

Cộng đồng vi sinh vật có ba tính chất phù hợp với pháp y về mặt nguyên lý. Thứ nhất, chúng dồi dào: một mẫu bề mặt cỡ dấu vân tay cho nhiều DNA vi khuẩn hơn nhiều so với DNA người, điều này quan trọng với các dấu vết ít vật liệu. Thứ hai, thành phần được cá thể hóa ở mức nào đó: các nghiên cứu dọc theo thời gian trên cộng đồng da cho thấy mỗi người mang những tổ hợp strain nhận ra được, ổn định tương đối trong nhiều tháng. Thứ ba, vi sinh vật bền và di chuyển cùng chủ, mở khả năng gắn một người với một bề mặt sau khi DNA tiếp xúc của người đã phân hủy.

Tuy nhiên, không tính chất nào làm suy luận trở nên dễ dàng. Một mẫu bề mặt chứa cộng đồng của người chạm vào nó, trộn với phông vi sinh của tòa nhà, những người từng ở đó và bất kỳ ai khác đã tiếp xúc vật thể. Tách các nguồn đó là vấn đề kỹ thuật cốt lõi, và nó mới chủ yếu được xử lý bằng các thí nghiệm đối chứng nhỏ.

## Dấu vết da và dịch cơ thể

Ứng dụng trực tiếp nhất là gán một vật thể cho một người qua các cộng đồng gắn với da. Các nghiên cứu trên bàn phím máy tính và điện thoại trong đầu thập niên 2010 báo cáo rằng cộng đồng da khớp được với chủ thiết bị trong phần lớn các trường hợp đối chứng. Đó là những thí nghiệm nhỏ với ít người tham gia; khả năng phân biệt chưa được thử với phạm vi những người thân quen có thể thật sự cùng không gian sống, và tỉ lệ lỗi đã báo cáo chưa có ý nghĩa xác lập nào cho công việc án lệ.

Xác định dịch cơ thể có profile tương tự. Profile metagenomic của da, miệng và âm đạo khác nhau nhất quán giữa các vị trí cơ thể, và công việc đã công bố cho thấy bộ phân loại machine-learning thu hồi được vị trí gốc từ tiêu bản pháp y với độ chính xác cross-validation đáng khích lệ. Phân biệt da với nước bọt hay dấu vết âm đạo có thể được chứng minh trong thiết lập đó. Phân biệt các cá thể trong cùng một dịch, hay gán một dấu vết trộn lẫn cho một người cụ thể, vẫn ít được chống đỡ hơn nhiều.

| Ứng dụng | Nghiên cứu đã chỉ ra | Tình trạng cho công việc án lệ |
|---|---|---|
| Gán bề mặt (điện thoại, bàn phím) | Khớp chủ trên mức ngẫu nhiên trong các thử nghiệm đối chứng nhỏ | Chứng minh ở mức nguyên lý; chưa xác thực ở quy mô quần thể |
| Nguồn gốc dịch cơ thể | Phân loại mức vị trí với độ chính xác đáng khích lệ | Có thể hữu ích như công cụ sàng lọc |
| Thời gian sau khi chết | Đồng hồ kế tiếp vi sinh tương quan với thời gian trôi qua trong nghiên cứu đối chứng | Dựa trên tương quan; không phải bộ ước lượng độc lập |
| Truy nguồn môi trường | Profile cộng đồng phân biệt phòng và người sử dụng | Có tính chỉ dẫn, không kết luận |

*Bảng 1 — Các minh chứng đã công bố tập trung ở mức nguyên lý, không ở mức xác thực cho tòa án.*

## Hai vụ việc đã dùng phân tích vi sinh

Một báo cáo ca ngắn của Quaak và cộng sự mô tả hai vụ điều tra hình sự trong đó cùng một mẫu dấu vết được phân tích bằng STR người và bằng profile quần xã vi sinh ([Quaak và cộng sự, 2018](https://doi.org/10.1016/j.fsigen.2018.08.018)). STR trả lời câu hỏi DNA là của ai; profile vi sinh trả lời đó là loại vật chất gì — đến từ bộ phận nào của cơ thể. Sự phân biệt này quan trọng khi danh tính không còn tranh cãi mà tranh cãi nằm ở hành vi.

Trong vụ thứ nhất, một miếng mô có vết nâu thu tại hiện trường vụ cướp cho một profile STR nam duy nhất, không có trong cơ sở dữ liệu nhưng sau đó khớp với một nghi phạm. Bên bào chữa lập luận rằng miếng mô có thể đã được dùng để hỉ mũi và đặt câu hỏi vết nâu có phải phân hay không. Phân tích vi sinh trên phần có vết và phần không có vết của cùng miếng mô phát hiện các nhóm gắn với phân — *Bacteroides*, *Prevotella*, *Collinsella*, *Ruminococcus* — trong mẫu có vết, và nhóm tác giả báo cáo các quan sát này có khả năng cao hơn nhiều nếu nguồn gốc là phân so với vật chất tế bào khác của nghi phạm. Trong vụ thứ hai, mẫu tăm bông vùng sinh dục của một nghi phạm trong điều tra tấn công tình dục cho profile STR hỗn hợp với nạn nhân là thành phần chính; profile vi sinh có khả năng cao hơn dưới giả thuyết vi khuẩn gắn với đường ruột so với giả thuyết chỉ có da, và cao hơn một chút so với giả thuyết âm đạo, trong khi một xét nghiệm định loại tế bào dựa trên RNA không cho kết quả.

Kết quả vi sinh thu hẹp cách diễn giải một dấu vết đã được quy cho một người. Nó không nhận diện ai, và không xác lập dấu vết được để lại như thế nào. Kết quả được báo cáo trong khung Bayes, nêu các quan sát có khả năng cao hơn bao nhiêu dưới một giả thuyết so với giả thuyết kia. Báo cáo là một ví dụ đã được triển khai, không phải một nghiên cứu xác nhận: microarray do chính phòng xét nghiệm phát triển, nhóm so sánh nhỏ, và không có tỉ lệ lỗi.

## Thời gian kể từ khi chết

Với hài cốt người, câu hỏi được nghiên cứu nhiều nhất là kế tiếp vi sinh trên xác đang phân hủy. Trong các thí nghiệm đối chứng với thi thể hiến được đặt trong điều kiện tương tự nhau, thành phần quần xã đi theo một hướng dự đoán được theo thời gian, và các mô hình dựa trên kế tiếp đó ước tính được một khoảng thời gian cho giai đoạn muộn. Tác giả của công việc đó nói rõ đồng hồ được xây cho hài cốt để trên bề mặt trong một khí hậu, và cần hiệu chuẩn lại cho chôn lấp, ngập nước và các môi trường khác. Vì vậy các đồng hồ kế tiếp nên được đọc là cách xếp thứ tự quan sát chứ không phải một thiết bị xuất ra một ngày tháng.

## Nhiễm, xác thực và báo cáo

Các vấn đề áp dụng cho nghiên cứu vi sinh nói chung được áp dụng mạnh hơn ở đây. Mẫu sinh khối thấp dễ tổn thương bởi nhiễm từ reagent và lôi khuẩn, và phông phòng thí nghiệm được cho thấy tích lũy và khác nhau giữa các lần chạy. Các thí nghiệm chuyển giao cho thấy cộng đồng có thể di chuyển giữa người và bề mặt theo cách khiến gán đơn giản trở nên mơ hồ. Và vấn đề thống kê là mang tính cấu trúc: khớp một dấu vết với một người đòi hỏi dữ liệu tham chiếu quy mô quần thể và tỉ lệ lỗi theo chuẩn của các ngành pháp y khác, mà bằng chứng vi sinh chưa tích lũy được.

Quan điểm đồng thuận trong văn liệu là dữ liệu vi sinh có thể hỗ trợ các bằng chứng khác và giúp sàng lọc, trong khi chưa có phương pháp nào đã công bố được xác thực để định danh cá nhân tại tòa. Theo quan điểm ở đây, các báo cáo từ phòng thí nghiệm nào chạy vật liệu này nên nêu quần thể huấn luyện, tỉ lệ lỗi và các đối chứng nhiễm, để người đọc thấy suy luận thực sự mở rộng tới đâu.

## Trên nền tảng

Với profile 16S hay shotgun từ dấu vết sinh khối thấp, kiểm soát chất lượng, denoise và gán phân loại chạy qua [nf-core/ampliseq](https://nf-co.re/ampliseq) cho dữ liệu amplicon, và profiling dựa trên assembly và reads qua [nf-core/mag](https://nf-co.re/mag) cho dữ liệu shotgun. Trên Omicslab đây là các job phân tích với QC theo từng mẫu và theo dõi đối chứng âm được lưu cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics môi trường trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Metcalf JL, Xu ZZ, Weiss S, Lax S, Van Treuren W, Hyde ER, et al. Microbial community assembly and metabolic function during mammalian corpse decomposition. *Science.* 2016;351(6269):158–162. [doi:10.1126/science.aad2646](https://doi.org/10.1126/science.aad2646)
- Oh J, Byrd AL, Deming C, Conlan S, Kong HH, Segre JA. Temporal stability of the human skin microbiome. *Cell.* 2016;165(4):854–866. [doi:10.1016/j.cell.2016.04.008](https://doi.org/10.1016/j.cell.2016.04.008)
- Lax S, Hampton-Marcell JT, Gibbons SM, Colares GB, Smith D, Eisen JA, et al. Forensic analysis of the microbiome of phones and shoes. *Microbiome.* 2015;3:21. [doi:10.1186/s40168-015-0082-9](https://doi.org/10.1186/s40168-015-0082-9)
- Dobay A, Haas C, Fucile G, Downey N, Morrison HG, Kratzer A, et al. Microbiome-based body fluid identification of samples exposed to indoor conditions. *Forensic Sci Int Genet.* 2019;40:105–113. [doi:10.1016/j.fsigen.2019.02.010](https://doi.org/10.1016/j.fsigen.2019.02.010)
- Weyrich LS, Farrer AG, Eisenhofer R, Arriola LA, Young J, Selway CA, et al. Laboratory contamination over time during low-biomass sample analysis. *Mol Ecol Resour.* 2019;19(4):982–996. [doi:10.1111/1755-0998.13011](https://doi.org/10.1111/1755-0998.13011)
- Quaak FCA, van de Wal Y, Maaskant-van Wijk PA, Kuiper I. Combining human STR and microbial population profiling: two case reports. *Forensic Sci Int Genet.* 2018;37:196–199. [doi:10.1016/j.fsigen.2018.08.018](https://doi.org/10.1016/j.fsigen.2018.08.018)
