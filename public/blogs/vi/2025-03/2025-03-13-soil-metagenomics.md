---
slug: soil-metagenomics
title: "Metagenomics đất: lấy mẫu, độ sâu và diễn giải"
description: "Đất là một trong những môi trường không đồng nhất nhất trong giải trình tự. Bài viết mô tả cách thiết kế lấy mẫu, độ sâu và DNA tồn lưu định hình một metagenome đất, và hồ sơ thu được đỡ được những phát biểu nào."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/soil-metagenomics-cover.jpg
---

:::info
Đất chứa một phần lớn đa dạng vi sinh vật trên cạn, và metagenomics là một trong số ít phương pháp tiếp cận được mà không cần nuôi cấy. Chính những tính chất làm đất thú vị cũng làm nó khó: cấu trúc ở mức centimet, gradient mạnh theo độ sâu, và một lượng lớn DNA từ những sinh vật không còn hoạt động. Bài viết mô tả biến thiên đó đi vào phân tích ở đâu và một metagenome đất có thể dùng để khẳng định điều gì.
:::

## Vì sao đất khó thiết kế đơn giản

Một mẫu đất không phải dung dịch được trộn đều. Lỗ rỗng, hạt kết và bề mặt rễ tạo ra các vi sinh cảnh có quần xã khác nhau trong khoảng vài milimet, và sinh vật bám trên một hạt không giống sinh vật trong màng nước quanh hạt đó. Một ống khoan vì thế là trung bình của một hệ không đồng nhất, và hai ống cùng một ô có thể khác nhau nhiều hơn hai ô cách nhau vài mét. Thiết kế phải xác định câu hỏi nói về thang đo nào trước khi lên kế hoạch giải trình tự.

## Lấy mẫu là nguồn biến thiên đầu tiên

Trong phần lớn nghiên cứu đất, nguồn biến thiên lớn nhất là lấy mẫu, không phải giải trình tự. Khoảng độ sâu, khoảng cách tới thân cây, vị trí trên sườn và thời gian từ trận mưa gần nhất đều làm quần xã dịch chuyển, và trong nhiều thí nghiệm đồng ruộng chúng dịch chuyển mạnh hơn cả nghiệm thức. Tầng hoặc độ sâu, tọa độ GPS, loại hình sử dụng đất, thảm thực vật và ngày lấy mẫu được ghi lại cho từng mẫu, và nhiều ống khoan được trộn mỗi ô khi câu hỏi là về ô chứ không phải về lỗ rỗng. Một bố cục lồng nhau — nhiều ô phụ trong mỗi ô — làm thành phần biến thiên trong ô hiện ra; Carini và cộng sự dùng chín ô phụ 3 × 3 m mỗi ô để định lượng thành phần này (Carini và cộng sự, 2020).

Lặp lại là nửa còn lại. Lập luận của Prosser rằng lặp lại là điều kiện tiên quyết cho suy luận chứ không phải phần thêm tùy chọn đặc biệt đúng với đất, nơi biến thiên trong cùng một ô rất lớn. Một thiết kế ba lần lặp mỗi nhóm chỉ phát hiện được hiệu ứng rất lớn, và một thiết kế không có mốc so sánh ghép cặp không tách được nghiệm thức khỏi vị trí.

![Sơ đồ bố cục lấy mẫu lồng nhau: hai ô trên hai sườn đối diện, mỗi ô là một ô 9 m × 9 m chia thành chín ô phụ 3 m × 3 m](./imgs/soil-plot-design-carini2020.jpg)

*Hình 1 — Bố cục lấy mẫu lồng nhau cho một ô đất. Nghiên cứu so sánh sườn hướng bắc (NFS) và sườn hướng nam (SFS), và trong mỗi ô lấy chín ô phụ 3 × 3 m, cùng nhau phủ một ô 9 × 9 m (hình chèn), để có thể tách biến thiên giữa các ô phụ khỏi biến thiên giữa các ô. Panel b và c của hình gốc, báo cáo độ ẩm và nhiệt độ đất ở hai ô, không được hiển thị. Từ Carini P, Delgado-Baquerizo M, Hinckley ES, Holland-Moritz H, Brewer TE, Rue G, Vanderburgh C, McKnight D và Fierer N, "Effects of Spatial Variability and Relic DNA Removal on the Detection of Temporal Dynamics in Soil Microbial Communities", *mBio* 11(1) (2020), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1128/mBio.02776-19](https://doi.org/10.1128/mBio.02776-19); cắt còn panel a, các phần còn lại không đổi.*

## Độ sâu thay đổi quần xã và cả DNA

Trong đất, độ sâu không phải biến gây nhiễu mà là một trong những gradient mạnh nhất của phẫu diện. Carbon hữu cơ giảm mạnh dưới tầng mặt, oxy giảm và vi sinh cảnh yếm khí trở nên phổ biến hơn, quần xã dịch chuyển về phía các taxon thích nghi với nguồn cơ chất thấp. Các bài tổng quan về phẫu diện đất mô tả thay đổi đáng kể của quần xã vi khuẩn và archaea giữa tầng mặt và tầng sâu trong cùng một phẫu diện, nên một mẫu chỉ ghi "đất" mà không có độ sâu rất khó so sánh với bất cứ thứ gì. Ở đất nông nghiệp tại Iowa, trung vị số ASV quan sát giảm từ khoảng 8.000 ở tầng 0–15 cm xuống khoảng 300 ở tầng 150–180 cm, và chỉ số Shannon cùng Simpson đi theo cùng hướng (Hao và cộng sự, 2021).

![Box plot số ASV quan sát, chỉ số Shannon, Simpson và đa dạng phát sinh loài Faith theo sáu khoảng độ sâu từ 0–15 cm tới 150–180 cm, tất cả đều giảm theo độ sâu](./imgs/soil-depth-diversity-hao2021.jpg)

*Hình 2 — Độ đa dạng alpha theo độ sâu ở đất nông nghiệp tại Iowa: số ASV quan sát (A), chỉ số Shannon (B), Simpson (C) và đa dạng phát sinh loài Faith (D), theo khoảng độ sâu. Trung vị số ASV quan sát giảm từ khoảng 8.000 ở tầng 0–15 cm xuống khoảng 300 ở tầng 150–180 cm, và độ phân tán trong một khoảng độ sâu rộng nhất ở mức 90–120 cm. Các chữ cái đánh dấu những khoảng độ sâu khác biệt có ý nghĩa. Từ Hao J, Chai YN, Lopes LD, Ordóñez RA, Wright EE, Archontoulis S và Schachtman DP, "The Effects of Soil Depth on the Structure of Microbial Communities in Agricultural Soils in Iowa, USA", *Applied and Environmental Microbiology* 87(4) (2021), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1128/AEM.02673-20](https://doi.org/10.1128/AEM.02673-20); giữ nguyên.*

Độ sâu cũng thay đổi chính DNA. Tầng sâu có ít sinh khối hơn và tỉ lệ DNA ngoại bào, tồn lưu bám trên bề mặt khoáng cao hơn. Carini và cộng sự ước tính một phần đáng kể DNA trong đất là DNA tồn lưu, và nó làm phóng đại ước lượng độ giàu khi bị đồng chiết. Đây là một lý do khiến một mẫu sâu có thể trông đa dạng trong khi hoạt động sinh học rất thấp.

| Yếu tố | Thay đổi theo độ sâu | Hệ quả cho thiết kế |
|---|---|---|
| Carbon hữu cơ | Giảm mạnh dưới tầng A | Mẫu sâu trả lời một câu hỏi khác |
| Oxy | Giảm; vi sinh cảnh yếm khí tăng | Taxon hiếu khí ít được đại diện trong DNA |
| Sinh khối và lượng DNA | Thấp hơn, nhiều DNA tồn lưu hơn | Cần khối lượng mẫu lớn hơn và kiểm soát ức chế |
| Thành phần quần xã | Dịch chuyển về taxon dinh dưỡng thấp | Phải báo cáo và ghép độ sâu giữa các nhóm |

*Bảng 1 — Độ sâu tác động đồng thời lên quần xã, DNA và cách diễn giải.*

## Chiết tách, ức chế và DNA tồn lưu

Đất có tính hóa học bất lợi với phương pháp phân tử. Chất mùn đồng tinh sạch cùng DNA và ức chế polymerase, và mức ức chế khác nhau giữa các mẫu theo cách tạo ra độ sâu phủ không đều chứ không phải thất bại rõ ràng. Thử ức chế được chạy trên một tập con, dịch chiết được pha loãng hoặc làm sạch khi cần, và kit chiết tách cùng khối lượng đầu vào được ghi lại, vì kit ảnh hưởng tới quần xã thu được nhiều hơn phần lớn người đọc hình dung.

DNA tồn lưu là vấn đề riêng. Nó không mất đi khi chiết tốt hơn, và không phân biệt được với DNA của tế bào đang sống trong một metagenome tiêu chuẩn. Khi câu hỏi là về quần xã đang sống, xử lý propidium monoazide hoặc cách tiếp cận dựa trên RNA có thể giúp, dù cả hai đều có thiên lệch riêng. Khi câu hỏi là về nội dung gene trong môi trường, DNA tồn lưu là một phần của tín hiệu và cần được mô tả như vậy.

## Một metagenome đất đỡ được điều gì

Một metagenome đất đỡ được các phát biểu về nội dung gene của quần xã đã được lấy mẫu, ở thang đo và độ sâu đã lấy. Nó đỡ được so sánh tiềm năng chức năng giữa các nghiệm thức và đỡ được việc thu hồi MAG từ những taxon phong phú hơn. Nó không đo hoạt động và không chứng minh một gene đang được biểu hiện. Việc lắp ráp cũng khó hơn ở ruột hay nước: đa dạng cao, độ phủ không đều, nhiều genome còn phân mảnh.

Các phát biểu về đa dạng đất toàn cầu, như các taxon trội do Delgado-Baquerizo và cộng sự mô tả hay cấu trúc chức năng do Bahram và cộng sự báo cáo, đến từ lấy mẫu phối hợp ở nhiều địa điểm. Một nghiên cứu đồng ruộng đơn lẻ là một đóng góp cho bức tranh đó, không phải một phép kiểm định nó.

## Trên nền tảng

Lắp ráp, phân nhóm và chú giải cho metagenome đất chạy qua [nf-core/mag](https://nf-co.re/mag), quy trình gồm kiểm soát chất lượng, lắp ráp, phân nhóm và đánh giá chất lượng MAG. Trên Omicslab, quy trình chạy như một tác vụ phân tích, metadata từng mẫu và thống kê lắp ráp được lưu cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích microbiome trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Fierer N (2017), *Nature Reviews Microbiology* 15(10):579–590 — [doi:10.1038/nrmicro.2017.87](https://doi.org/10.1038/nrmicro.2017.87)
- Carini P và cộng sự (2016), *Nature Microbiology* 2:16242 — [doi:10.1038/nmicrobiol.2016.242](https://doi.org/10.1038/nmicrobiol.2016.242)
- Delgado-Baquerizo M và cộng sự (2018), *Science* 359(6373):320–325 — [doi:10.1126/science.aap9516](https://doi.org/10.1126/science.aap9516)
- Bahram M và cộng sự (2018), *Nature* 560:233–237 — [doi:10.1038/s41586-018-0386-6](https://doi.org/10.1038/s41586-018-0386-6)
- Prosser JI (2010), *Environmental Microbiology* 12(7):1806–1810 — [doi:10.1111/j.1462-2920.2010.02201.x](https://doi.org/10.1111/j.1462-2920.2010.02201.x)
- Carini P và cộng sự (2020), *mBio* 11(1):e02776-19 — [doi:10.1128/mBio.02776-19](https://doi.org/10.1128/mBio.02776-19)
- Hao J và cộng sự (2021), *Applied and Environmental Microbiology* 87(4):e02673-20 — [doi:10.1128/AEM.02673-20](https://doi.org/10.1128/AEM.02673-20)
