---
slug: multi-omics-study-design
title: "Thiết kế một nghiên cứu multi-omics"
description: "Một nghiên cứu multi-omics được quyết định phần lớn ở giai đoạn thiết kế: chọn lớp nào, trên mẫu nào, với siêu dữ liệu và kế hoạch phân tích ra sao. Bài ngắn về những quyết định kéo theo toàn bộ phần phía sau."
authors: [vieomics]
tags: [multi-omics, study-design, article]
image: ./imgs/multi-omics-study-design-cover.jpg
---

:::info
Thêm một hoặc hai lớp omics vào nghiên cứu, tự nó, không làm nghiên cứu mạnh hơn. Điều nó thêm là nhiều phép đo hơn trên cùng một câu hỏi sinh học, và các phép đo đó trả lời được câu hỏi hay không phụ thuộc vào những lựa chọn đưa ra trước khi mẫu đầu tiên được thu. Bài này là một danh mục ngắn gồm các lựa chọn đó — câu hỏi, các lớp, mẫu, siêu dữ liệu, kế hoạch phân tích — nhấn vào những quyết định khó hoặc không thể sửa lại về sau.
:::

## Xuất phát từ câu hỏi

Tích hợp chỉ đáng trả cái giá của nó khi câu hỏi cần nhiều lớp. Một giả thuyết về cơ chế điều hoà đòi hỏi những lớp tham gia vào cơ chế đó; một nghiên cứu sàng lọc đòi hỏi độ phủ rộng nhất trong khả năng chi trả và một kế hoạch xác nhận trung thực. Các bài tổng quan về phương pháp multi-omics mô tả điển hình này nhiều lần: những nghiên cứu thành công nêu một câu hỏi sinh học và chọn lớp cho khớp với nó, trong khi các nghiên cứu thu thập mọi thứ có sẵn rồi mới tìm tín hiệu thường báo cáo kết quả yếu hơn, khó lặp lại hơn (Hasin và cộng sự, 2017). Nói trước kết quả nào được tính là câu trả lời là một bước thiết kế chứ không phải bước phân tích, và đây là bước rẻ nhất để thực hiện.

## Những quyết định kéo theo toàn bộ phần sau

Quyết định thứ nhất là cùng các mẫu có được đo ở mọi lớp hay không. Mẫu đo được ở tất cả các lớp cho phép tích hợp; các cohort kề nhau chỉ cho phép so sánh, và một lựa chọn duy nhất này ràng buộc mọi phân tích về sau (Misra và cộng sự, 2018). Thứ hai là thời điểm: nhiều lớp omics phản hồi trên các thang thời gian khác nhau, nên một thời điểm duy nhất có thể bỏ lỡ trạng thái mà lớp đó vốn thể hiện — các kế hoạch lấy mẫu nhìn nhiều thời điểm hoặc giai đoạn được mô tả trong phần lớn quy trình multi-omics, kể cả ở những lĩnh vực có chu trình đo dài (Pinu và cộng sự, 2019). Thứ ba là lặp và ngẫu nhiên hoá: số lặp sinh học và việc phân bố ngẫu nhiên mẫu vào các lượt chạy máy, lô thuốc thử, người vận hành quyết định bao nhiêu biến thiên kỹ thuật đi vào phân tích, và cấu trúc batch không thể ước lượng đầy đủ sau sự kiện. Thứ tư là kiểm soát chất lượng: mẫu tham chiếu gộp chung, lượt chạy trắng và tiêm lặp lại chính là những thứ khiến về sau phân biệt được trôi máy với sinh học.

| Quyết định | Điều nó thay đổi ở các bước sau |
|---|---|
| Cùng mẫu đo ở mọi lớp | Tích hợp có thể thực hiện hay chỉ có thể so sánh |
| Các thời điểm lấy mẫu | Trạng thái nhất thời nào một lớp nhìn thấy được |
| Lặp sinh học và thứ tự chạy ngẫu nhiên | Bao nhiêu biến thiên kỹ thuật đi vào phân tích |
| QC gộp chung và lượt trắng | Trôi máy có thể phân biệt được với sinh học hay không |

*Bảng 1 — Bốn quyết định thiết kế, và phần phân tích mà mỗi quyết định ràng buộc.*

## Siêu dữ liệu và kế hoạch phân tích

Nghiên cứu multi-omics làm số lượng siêu dữ liệu tăng gấp: điều kiện thu mẫu từng mẫu, batch xử lý từng lớp, trạng thái máy, lô thuốc thử. Ghi chúng dưới dạng có cấu trúc ngay khi thu được được nhắc đến trong phần lớn các chuẩn; dựng lại từ sổ ghi chép vài tháng sau là chỗ các thiết kế thường mất đi những trường vốn giải thích được một batch. Kế hoạch phân tích đáng được xử lý tương tự — lớp nào đưa vào mô hình nào, so sánh chính là gì, kết quả nào mang tính xác nhận và kết quả nào mang tính khám phá. Một kế hoạch không ràng buộc phân tích; nó ghi lại đường đi để phần khám phá có thể được dán nhãn đúng khi xuất hiện.

:::info
**Đang lên kế hoạch multi-omics?** Omicslab chạy và tích hợp các lớp omics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Hasin, Y. và cộng sự (2017). Multi-omics approaches to disease. *Genome Biology*, 18, 83. https://doi.org/10.1186/s13059-017-1215-1
2. Misra, B. B. và cộng sự (2018). Integrated omics: tools, advances, and future approaches. *Journal of Molecular Endocrinology*, 61, R21–R45. https://doi.org/10.1530/JME-18-0055
3. Pinu, F. R. và cộng sự (2019). Systems biology and multi-omics integration: viewpoints from plant omics leaders. *Trends in Plant Science*, 24, 688–702. https://doi.org/10.1016/j.tplants.2019.05.004

- Ảnh bìa: [Laboratory technician places a sample into a test tube rack, Grand Forks Air Force Base](https://commons.wikimedia.org/wiki/File:U.S._Air_Force_Staff_Sgt._Thomas_C._Sullivan_Jr.,_a_laboratory_technician_assigned_to_the_319th_Medical_Support_Squadron,_places_a_medical_sample_into_a_test_tube_rack_at_the_medical_laboratory_on_Grand_Forks_130522-F-JB669-061.jpg) — Staff Sgt. Luis Loza Gutierrez, U.S. Air Force, Wikimedia Commons, Public domain
