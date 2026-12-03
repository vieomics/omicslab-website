---
slug: tissue-handling-sequencing
title: "Cách xử lý mô làm thay đổi kết quả giải trình tự"
description: "Thời gian thiếu máu, quá trình cố định và lựa chọn phương pháp bảo quản đều để lại dấu vết phân tử mà giải trình tự phát hiện được. Bài viết tóm tắt những gì tài liệu biobank báo cáo và các quyết định xử lý quan trọng nhất với transcriptomics."
tags: [sample-quality, pre-analytical, article]
authors: [vieomics]
image: ./imgs/tissue-handling-sequencing-cover.jpg
---

:::info
Hai mảnh của cùng một khối u có thể cho kết quả giải trình tự khác nhau nếu chúng ở nhiệt độ phòng trong khoảng thời gian khác nhau. Tài liệu phân tích trước (pre-analytical) về xử lý mô không lớn, nhưng đủ nhất quán để lập kế hoạch: thời gian thiếu máu, cố định và phương pháp bảo quản mỗi thứ để lại dấu vết phân tử đo được, và các dấu vết này lớn nhất trong dữ liệu biểu hiện.
:::

## Thiếu máu ấm và thiếu máu lạnh

Thay đổi bắt đầu rất nhanh. Trong nghiên cứu trên mô đại trực tràng của Spruessel và cộng sự, khác biệt biểu hiện gene và protein được phát hiện 5–8 phút sau phẫu thuật cắt bỏ; sau 15 phút, 10–15% các phân tử phát hiện được, và sau 30 phút khoảng 20%, khác biệt đáng kể so với chuẩn đông lạnh tức thời. Quy mô hiệu ứng phụ thuộc mô và thời gian. Một tổng quan của Grizzle và cộng sự kết luận rằng ở hầu hết các mô, chỉ một phần nhỏ transcript — dưới 1% — thay đổi trong tối đa 3 giờ thiếu máu lạnh, với phần lớn transcript tăng chứ không giảm trong hai giờ đầu. Trên u vú, thí nghiệm của Aktas và cộng sự ghi nhận 41 transcript thay đổi đáng kể do thiếu máu lạnh kéo dài, trong nhóm được cảm ứng có các gene phản ứng stress và apoptosis, đủ để dựng một chỉ số stress thiếu máu từ chúng.

## Phương pháp bảo quản

Cùng nghiên cứu u vú đó so sánh đông lạnh tức thời với lưu trong RNAlater. Giữa các phương pháp, 481 transcript — khoảng 3% trong số đo được — khác biệt đáng kể, và mẫu bảo quản trong RNAlater cho độ tương hợp với chuẩn cao hơn một chút sau 40 phút chậm trễ. Các kết quả này gợi ý rằng hóa chất bảo quản ít quan trọng hơn việc giữ nó giống hệt nhau giữa mọi mẫu trong một phép so sánh: 3% transcript là nhiễu với hầu hết mục tiêu phân tích nhưng là tín hiệu với một số ít, và không cách nào biết trước là cái nào.

## Cố định và FFPE

Vật liệu cố định formalin mang một vấn đề khác: phân mảnh. Khảo sát có hệ thống các yếu tố quyết định chất lượng RNA từ FFPE của von Ahlfen và cộng sự cho thấy chất lượng RNA phụ thuộc điều kiện cố định và xử lý, gồm cả thời gian lưu và nhiệt độ, thời gian nhúng trong paraffin nóng, nên RNA từ FFPE bị phân hủy ở mức do giao thức quyết định chứ không do sinh học. Vì vậy chỉ số chất lượng với RNA FFPE thường dựa trên phân bố kích thước đoạn — DV200, tỉ lệ đoạn dài hơn 200 nucleotide — thay vì RIN, vốn giả định có đỉnh ribosome nguyên vẹn.

| Biến xử lý | Hiệu ứng phân tử được báo cáo | Bối cảnh nghiên cứu |
|---|---|---|
| Thiếu máu lạnh 5–30 phút | 10–20% gene và protein phát hiện được khác với chuẩn | Mô đại trực tràng (Spruessel và cộng sự) |
| Thiếu máu lạnh đến 3 giờ | 41 transcript thay đổi nhất quán; gene phản ứng stress được cảm ứng | Khối u vú (Aktas và cộng sự) |
| Phương pháp bảo quản | Khoảng 3% transcript khác nhau giữa RNAlater và đông lạnh tức thời | Khối u vú (Aktas và cộng sự) |
| Cố định và lưu FFPE | RNA phân mảnh theo điều kiện giao thức | FFPE chuột và người (von Ahlfen và cộng sự) |

*Bảng 1 — Các biến phân tích trước có hiệu ứng được báo cáo lên kết quả phân tử, cùng loại mẫu chúng được ghi nhận trên đó.*

## Lập kế hoạch xung quanh chúng

Không hiệu ứng nào trong số này lớn đến mức phải bỏ một loại mẫu, và tất cả đều quản lý được. Phần thực dụng của vấn đề là ghi lại thời gian thiếu máu và cố định cho từng mẫu, giữ phương pháp bảo quản giống hệt nhau trong mỗi phép so sánh, và coi các khác biệt xử lý còn sót lại là ứng cử viên hiệu ứng batch khi kết quả biểu hiện quay về — giống như cách một người xử lý ngày giải trình tự hay lô chuẩn bị thư viện. Vì các hiệu ứng được ghi nhận phụ thuộc mô và mục tiêu phân tích, nhật ký xử lý chính là thứ cho phép khẳng định hay loại trừ chúng về sau.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Spruessel A và cộng sự (2004), *BioTechniques* 36(6):1030–1037 — [doi:10.2144/04366RR04](https://doi.org/10.2144/04366RR04)
- von Ahlfen S, Missel A, Bendrat K, Schlumpberger M (2007), *PLoS One* 2(12):e1261 — [doi:10.1371/journal.pone.0001261](https://doi.org/10.1371/journal.pone.0001261)
- Aktas B và cộng sự (2014), *Molecular Oncology* 8(3):717–727 — [doi:10.1016/j.molonc.2014.02.002](https://doi.org/10.1016/j.molonc.2014.02.002)
- Grizzle WE, Otali D, Sexton KC, Atherton DS (2016), *Biopreservation and Biobanking* 14(6):548–558 — [doi:10.1089/bio.2016.0013](https://doi.org/10.1089/bio.2016.0013)
