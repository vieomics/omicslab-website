---
slug: ffpe-sequencing-challenges
title: "Mẫu FFPE: suy giảm chất lượng ảnh hưởng thế nào đến kết quả gọi biến thể"
description: "Formalin cắt nhỏ DNA và để lại các tổn thương hóa học trông giống đột biến. Điều đó ảnh hưởng gì đến độ phủ, tần suất allele và những call nên tin."
authors: [vieomics]
tags: [clinical-genomics, cancer-genomics, article]
image: ./imgs/ffpe-sequencing-challenges-cover.jpg
---

:::info
Cố định bằng formalin bảo toàn cấu trúc mô nhưng làm hỏng DNA: tạo liên kết chéo giữa protein và nucleic acid, cắt nhỏ mạch xương sống và khử amin cytosine. Giải trình tự một khối paraffin (formalin-fixed, paraffin-embedded, FFPE) vì vậy bắt đầu từ những khuôn mẫu ngắn và đã bị biến đổi hóa học. Nhiều biến thể vẫn được gọi đúng, và giải trình tự toàn hệ gene từ FFPE trên mẫu thường quy đã được báo cáo là khả thi. Những call dễ sai nhất là các call sát ngưỡng phát hiện, nơi một biến thể thật tần suất thấp và một artefact từ tổn thương có mức ủng hộ tương đương.
:::

## Formalin làm gì với DNA

Hai tổn thương quan trọng nhất. Khử amin cytosine chuyển cytosine thành uracil, và polymerase đọc uracil như thymine, tạo đột biến thay C:G→T:A không phân biệt được với đột biến thật trừ khi uracil được loại bỏ hoặc mẫu hình đó được mô hình hóa. Oxy hóa tạo 8-oxoguanine, có thể bắt cặp với adenine và cho thay đổi G:C→T:A.

![Cấu trúc hóa học của cytosine chuyển thành uracil qua khử amin thủy phân](./imgs/cytosine-deamination-uracil.png)

*Hình — Khử amin cytosine. Phản ứng thủy phân thay nhóm amin ở vị trí 4 của cytosine bằng nhóm carbonyl, biến nó thành uracil; polymerase đọc uracil như thymine, nên cặp C:G ban đầu được sao chép thành T:A. Cùng phản ứng này trên 5-methylcytosine tạo ra thymine trực tiếp. Sơ đồ của Yikrazuul, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DesaminierungCtoU.png), phạm vi công cộng.*

Cố định cũng tạo liên kết chéo và đứt mạch một sợi. Các đoạn thu được thường dài vài trăm base pair hoặc ngắn hơn, và phân bố kích thước đoạn tự nó là một chỉ báo chất lượng: thư viện có insert trung vị dưới khoảng 100 bp để lại rất ít chỗ cho alignment và phân biệt duplicate.

## Đoạn ngắn và hành vi của thư viện

Insert ngắn thay đổi độ phủ theo cách ảnh hưởng đến việc gọi biến thể. Read dồn về hai đầu đoạn, nơi tổn thương tập trung và alignment kém chắc chắn nhất. Những vùng khó mapping hoặc giàu GC có thể mất hẳn, và một vùng mất phủ ở mẫu u có thể trông như mất đoạn đồng hợp với công cụ copy number.

Đánh dấu duplicate cũng kém hiệu quả hơn vì đoạn ngắn có ít vị trí bắt đầu phân biệt được. Barcode phân tử giảm bớt vấn đề này nhưng thêm độ phức tạp cho thư viện. Trên thực tế, thư viện FFPE thường cần nhiều đầu vào hơn, nhiều chu kỳ PCR hơn và cần xem kỹ đường phân bố kích thước đoạn hơn mẫu đông lạnh.

## Những artefact vượt qua bộ lọc

| Artefact | Nguyên nhân khả dĩ | Cách hạn chế thường dùng |
|---|---|---|
| C:G→T:A ở tần suất thấp | Khử amin cytosine | Uracil-DNA glycosylase, bộ lọc cho FFPE, normal ghép cặp |
| Cặp read chimeric | Template switching khi chuẩn bị thư viện | Lọc cặp read, insert dài hơn nếu có thể |
| Khoảng trống độ phủ | Liên kết chéo và cắt mạch | Tăng đầu vào, repair, ngưỡng độ phủ |
| Indel trong homopolymer | Polymerase trượt trên khuôn bị hỏng | Xác nhận trực giao, bộ lọc indel thận trọng |
| Biến thể tần suất thấp giả | Base bị hỏng và lỗi khuếch đại | Thư viện lặp (replicate), barcode, ngưỡng cao hơn |

*Bảng 1 — Các artefact FFPE thường gặp và cách hạn chế.*

Tín hiệu khử amin là loại thường vượt qua bộ lọc chuẩn nhất, vì nó tạo đúng lớp thay thế mà đột biến u thật tạo ra. Các công cụ gọi biến thể dành cho FFPE mô hình hóa tín hiệu này, nhưng mô hình chỉ có thể giảm trọng số; không phải lúc nào cũng tách được tổn thương khỏi đột biến.

## Tuổi khối và điều kiện lưu trữ

Khối càng cũ thường cho DNA càng phân mảnh, và thời gian cố định quan trọng không kém thời gian lưu trữ: cố định kéo dài trong formalin không đệm làm tăng tổn thương. Các nghiên cứu giải trình tự toàn hệ gene từ mẫu FFPE thường quy báo cáo dữ liệu dùng được với độ đồng đều độ phủ giảm, và các nghiên cứu exome cho thấy vẫn thu được biến thể có ý nghĩa lâm sàng. Không kết quả nào hàm ý mọi khối đều cho kết quả như nhau, và một thư viện thất bại thường là thuộc tính của khối hơn là của pipeline.

## Ghi lại gì và xác nhận gì

Ghi thời gian cố định, tuổi khối, chỉ số toàn vẹn DNA và hiệu suất thư viện cùng với lần chạy. Những biến số này giải thích phần lớn khác biệt giữa các mẫu FFPE và thường thiếu trong báo cáo cuối.

Khi có thể, dùng mẫu normal từ cùng khối hoặc lát cắt liền kề để trừ đi các artefact cố định mà cả hai mẫu cùng mang. Với biến thể làm thay đổi hướng xử trí, nên xác nhận bằng phương pháp trực giao thay vì dựa vào một thư viện duy nhất. Và nên thận trọng hơn với tần suất allele rất thấp ở FFPE so với cùng giá trị ở mẫu đông lạnh: xác suất tiên nghiệm của artefact cao hơn.

## Trên nền tảng

`nf-core/sarek` xử lý cặp u–normal FFPE giống như mẫu đông lạnh, với trimming, đánh dấu duplicate và các công cụ gọi somatic thông thường; mẫu normal ghép cặp vẫn là đối chứng artefact chính trong quy trình, còn các công cụ mô hình hóa thiên lệch hướng read được chạy ngoài đường mặc định. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và các chỉ số kích thước đoạn cùng độ phủ được lưu cùng báo cáo để nhận ra thư viện hiệu suất thấp trước khi diễn giải các call.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

`nf-variants` đóng gói phân tích này cho production trên mẫu normal/tumour ghép cặp, tumour-only và FFPE, trên Illumina, ONT và MGI, với chú giải ACMG/AMP tích hợp. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- Do & Dobrovic (2015), *Clinical Chemistry* — [doi:10.1373/clinchem.2014.223040](https://doi.org/10.1373/clinchem.2014.223040)
- Haile và cộng sự (2019), *Nucleic Acids Research* — [doi:10.1093/nar/gky1142](https://doi.org/10.1093/nar/gky1142)
- Robbe và cộng sự (2018), *Genetics in Medicine* — [doi:10.1038/gim.2017.241](https://doi.org/10.1038/gim.2017.241)
- Van Allen và cộng sự (2014), *Nature Medicine* — [doi:10.1038/nm.3559](https://doi.org/10.1038/nm.3559)
