---
slug: clinical-virome
title: "Virome lâm sàng: sequencing bổ sung điều gì"
description: "Sequencing mẫu lâm sàng không nhắm vào virus cụ thể cho thấy các virus đang hiện diện, gồm cả bacteriophage và các cư trú không triệu chứng vốn được chờ đợi, cùng những gì ngoài dự kiến. Bài viết mô tả cách tạo dữ liệu virome và một phát hiện đọc được xa đến đâu."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/clinical-virome-cover.jpg
---

:::info
Virome là tập hợp các virus liên quan đến một mẫu — từ tăm bông lấy bề mặt đến mẫu mô. Sequencing nó không qua xét nghiệm đặc hiệu virus chuyển câu hỏi từ "virus này có ở đây không?" thành "ở đây có gì?", hữu ích khi tác nhân chưa biết, và nhiễu khi phần lớn những gì tìm thấy vốn nằm trong dự đoán. Bài viết mô tả cách sequencing virome được thực hiện và các phát hiện của nó khẳng định được gì, không khẳng định được gì.
:::

## Một mẫu virome chứa gì

Sequencing virome thường xuyên phát hiện các virus không liên quan gì đến bệnh. Bacteriophage bám theo cộng đồng vi khuẩn của mẫu, virus gắn với thực vật phản ánh chế độ ăn, và các cư trú không triệu chứng phổ biến xuất hiện ở người không có biểu hiện. Các tổng quan về virome người mô tả thành phần này là phần bình thường của bức tranh, tích tụ theo thời gian và chịu tác động của tương tác với ký chủ [1]. Trên nền đó, một phát hiện liên quan đến bệnh thường là virus có abundance tương đối cao trong mẫu bệnh và vắng mặt hoặc hiếm ở đối chứng phù hợp — một kiểu mẫu cần nhiều hơn một mẫu để khẳng định.

## Dữ liệu được tạo ra như thế nào

Quy trình điển hình loại tế bào và acid nucleic ký chủ để làm giàu phần virus, rồi sequencing genome virus RNA và DNA, bằng metagenomic sequencing không định hướng hoặc qua bước thu giữ. Vì phần virus có thể chỉ chiếm tỷ lệ nhỏ trong read, độ phủ và cách chọn phương pháp khử ký chủ ảnh hưởng mạnh đến những gì thu hồi được. Metagenomic next-generation sequencing lâm sàng đã trở thành một phương pháp được định nghĩa với bộ tài liệu riêng về hiệu năng và báo cáo [2]; độ nhạy phụ thuộc loại mẫu, tải lượng của tác nhân và chất đối chứng chạy kèm. Một nghiên cứu tại Đồng Tháp và Đắk Lắk cho thấy luồng phân tích và kết quả đầu ra của nó: 91 mẫu tăm bông mũi–họng từ người làm việc với động vật được sàng lọc bằng RT-PCR đối với 15 virus hô hấp phổ biến rồi được sequencing, thu được trình tự của các virus nhắm tới ở 13/15 mẫu RT-PCR dương tính và trình tự của virus có hoặc không rõ tropism ở 16/76 mẫu RT-PCR âm tính, trong đó một phần kết quả metagenomic được kiểm tra sau đó bằng PCR với primer thiết kế từ contig đã lắp ráp [5].

![Sơ đồ luồng một nghiên cứu virome lâm sàng tại Việt Nam: 91 mẫu tăm bông mũi–họng từ một đội hình ba năm, sàng lọc RT-PCR thành 15 mẫu dương và 76 mẫu âm, sequencing metagenomic, số mẫu phát hiện được ở từng nhóm, và PCR xác nhận từ contig NGS](./imgs/virome-respiratory-mngs-workflow.jpg)

*Hình 1 — Phương pháp và kết quả của nó trong một hình: một đội hình giám sát ba năm (2013–2016) tại Đồng Tháp và Đắk Lắk cung cấp 91 mẫu tăm bông mũi–họng từ 91 đợt bệnh hô hấp trong năm nghiên cứu 2013; RT-PCR đối với 15 virus hô hấp phổ biến trước đó cho 15 mẫu dương và 76 mẫu âm, metagenomics thu hồi được virus nhắm tới ở 13/15 mẫu dương (86,7%) và trình tự của virus có hoặc không rõ tropism ở 16/76 mẫu âm (21,1%), và các phát hiện còn lại được kiểm tra sau đó bằng PCR với primer thiết kế từ contig NGS (7/13 virus được xác nhận, ở 10 mẫu). Từ [Thi Kha Tu và cộng sự (2020), *Viruses* 12(9):960](https://doi.org/10.3390/v12090960), CC BY 4.0, [giấy phép](https://creativecommons.org/licenses/by/4.0/); file hình qua [PMC7552073](https://pmc.ncbi.nlm.nih.gov/articles/PMC7552073/figure/viruses-12-00960-f001/); tác giả Thi Kha Tu N và cộng sự; giữ nguyên.*

## Từ phát hiện đến suy luận

Một phân loại trình tự là điểm khởi đầu. Metagenomic sequencing có thể xác định tác nhân ngoài dự kiến trong mẫu mà các xét nghiệm tiêu chuẩn âm tính, và các báo cáo ca được chẩn đoán theo cách này là thứ thu hút sự chú ý lâm sàng vào phương pháp [3]. Nhưng cách đọc phải được đạt tới: sự hiện diện của trình tự không xác lập nhân quả, khả năng sống hay ý nghĩa của một phát hiện mức thấp. Kết quả virome được coi là giả thuyết cho bác sĩ đang nắm bối cảnh người bệnh — phát hiện cần được xác nhận bằng xét nghiệm nhắm tới, đọc đối chiếu với đối chứng, và báo cáo cùng các lưu ý của phương pháp. Lưu ý này cũng đúng theo chiều ngược lại: vắng trình tự không loại trừ tác nhân có tải lượng dưới mức mà mẫu và quy trình có thể thu hồi.

| Phát hiện | Cách đọc hợp lý |
|---|---|
| Virus ở abundance tương đối cao, vắng mặt trong đối chứng | Ứng viên đáng xác nhận bằng xét nghiệm nhắm tới |
| Chỉ có read bacteriophage hoặc virus thực vật | Thành phần môi trường hoặc ăn uống được chờ đợi |
| Hit mức thấp tới tác nhân đã biết | Chưa kết luận; kiểm tra đối chứng và độ phủ |
| Không có read virus | Âm tính trong giới hạn thu hồi của phương pháp |

*Bảng 1 — Cách đọc các nhóm kết quả sequencing virome thường gặp.*

## Trên nền tảng

nf-core/viralrecon hỗ trợ gọi variant và lắp ráp cho dữ liệu sequencing virus, gồm cả mẫu virus metagenomic, và phù hợp trường hợp một genome virus chiếm ưu thế trong mẫu [4]. Trên Omicslab, quy trình chạy như tác vụ phân tích trên dữ liệu riêng, phiên bản tham chiếu và tham số được lưu cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics tác nhân gây bệnh trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Liang G, Bushman FD (2021), *Nature Reviews Microbiology* 19(8):514–527 — [doi:10.1038/s41579-021-00536-5](https://doi.org/10.1038/s41579-021-00536-5)
- Gu W, Miller S, Chiu CY (2019), *Annual Review of Pathology: Mechanisms of Disease* 14(1):319–338 — [doi:10.1146/annurev-pathmechdis-012418-012751](https://doi.org/10.1146/annurev-pathmechdis-012418-012751)
- Chiu CY, Miller SA (2019), *Nature Reviews Genetics* 20(6):341–355 — [doi:10.1038/s41576-019-0113-7](https://doi.org/10.1038/s41576-019-0113-7)
- `nf-core/viralrecon` — [nf-co.re/viralrecon](https://nf-co.re/viralrecon)
- Thi Kha Tu N và cộng sự (2020), *Viruses* 12(9):960 — [doi:10.3390/v12090960](https://doi.org/10.3390/v12090960)
