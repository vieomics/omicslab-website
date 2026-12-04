---
slug: polygenic-scores-basics
title: "Điểm đa gene: con số nói gì và không nói gì"
description: "Điểm đa gene cộng nhiều hiệu ứng nhỏ thành một con số. Con số đó có nghĩa gì, vì sao nó chuyển kém giữa các quần thể, và báo cáo thế nào để không nói quá."
authors: [vieomics]
tags: [clinical-genomics, article]
image: ./imgs/polygenic-scores-basics-cover.jpg
---

:::info
Điểm đa gene kết hợp nhiều biến thể phổ biến, mỗi biến thể có hiệu ứng ước lượng nhỏ, thành một con số duy nhất. Điểm này là bản tóm tắt khả năng di truyền so với một mẫu tham chiếu. Nó không phải chẩn đoán, không tự nó cho nguy cơ tuyệt đối, và ý nghĩa của nó phụ thuộc vào nghiên cứu liên kết toàn hệ gene (GWAS) đã tạo ra nó cùng quần thể mà nó được áp dụng.
:::

## Cách một điểm được xây dựng

Điểm xuất phát là một GWAS báo cáo hiệu ứng cho từng biến thể, thường là beta trên mỗi allele cho tính trạng định lượng hoặc log odds ratio cho tính trạng nhị phân. Mẫu đích được genotyping hoặc giải trình tự, biến thể được impute về một panel tham chiếu, và điểm là tổng của liều allele nhân với hiệu ứng đã công bố.

![Xây dựng điểm đa gene: các biến thể nguy cơ từ GWAS được nhân trọng số hiệu ứng rồi cộng lại, sau đó được đọc như một phân bố ở một cohort khác](./imgs/polygenic-score-construction.png)

*Hình — Khám phá và tính điểm như một dòng chảy: ở một cohort, các biến thể dưới một ngưỡng p-value được lấy từ GWAS, nhân với trọng số hiệu ứng rồi cộng thành một điểm; ở một cohort khác, cùng điểm đó được đọc như một phân bố, với đuôi trên được gắn nhãn nguy cơ cao. Panel chỉ trình bày bước xây dựng — imputation, lựa chọn tham chiếu LD và validation không được vẽ, nên hiệu năng vẫn phải được đo trên mẫu đích. Cắt về panel b của Hình 1 trong [Konuma & Okada (2021), *Inflammation and Regeneration* 41:18](https://doi.org/10.1186/s41232-021-00172-9), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); cắt về panel b, các phần khác giữ nguyên.*

Giữa GWAS và phép tổng có những lựa chọn. Phương pháp gom nhóm và ngưỡng giữ biến thể dưới một ngưỡng p-value và tỉa những biến thể mất cân bằng liên kết, nên kết quả phụ thuộc vào ngưỡng và cửa sổ tỉa. Các phương pháp Bayes như LDpred2 và PRS-CS co hiệu ứng bằng một tham chiếu LD bên ngoài, thường cải thiện dự đoán nhưng thêm một phụ thuộc nữa. Bộ biến thể, phương pháp và tham chiếu LD đều cần có trong báo cáo.

## Con số có nghĩa gì

Điểm thường được biểu diễn theo độ lệch chuẩn so với trung bình của một mẫu tham chiếu, hoặc theo percentile trong mẫu đó. Một tóm tắt phổ biến là odds ratio trên mỗi độ lệch chuẩn, hoặc phương sai được giải thích (R²) với tính trạng định lượng. Cả hai mô tả hành vi của điểm trong một nhóm; không cái nào mô tả xác suất mắc bệnh của một cá nhân.

Để đi từ điểm số đến nguy cơ tuyệt đối cần tỉ lệ mắc nền, khoảng tuổi và một mô hình kết hợp điểm với các yếu tố nguy cơ khác. Ngay cả khi đó, ước lượng vẫn là trung bình quần thể áp lên một cá nhân, với khoảng tin cậy thường rộng hơn hiệu ứng đang được bàn.

## Nơi điểm số di chuyển kém

Dự đoán yếu nhất khi mẫu đích khác mẫu khám phá. Tần suất allele, kiểu mất cân bằng liên kết và độ lớn hiệu ứng đều khác giữa các quần thể tổ tiên, và một điểm huấn luyện trên nhóm này thường mất độ chính xác ở nhóm khác. Đây không phải chi tiết hiệu chỉnh: nó ảnh hưởng đến tính công bằng của mọi ứng dụng lâm sàng, và đã có lập luận rằng các điểm hiện hành có thể làm rộng thêm chênh lệch sức khỏe nếu triển khai mà không điều chỉnh. Công trình trên mẫu người Việt cho thấy cả khoảng cách lẫn các biện pháp bù đắp một phần: một đánh giá so sánh 13 phương pháp PRS cho dữ liệu đích người Việt nhận thấy phương pháp cho kết quả tốt nhất phụ thuộc vào quần thể đích và các quần thể bổ trợ cho nhau chứ không thay thế nhau, nên việc kết hợp các quần thể có ích nhưng không loại bỏ được sự phụ thuộc vào mẫu đích (Pham và cộng sự, 2022); một GWAS thí điểm về đái tháo đường type 2 trên 997 người Kinh Việt Nam đạt diện tích dưới đường cong tốt nhất 0,70 (KTC 95% 0,62–0,77) với hỗn hợp thống kê tổng hợp từ nhiều tổ tiên (Mai và cộng sự, 2024).

Những mất mát khác mang tính thống kê. Một GWAS với cỡ mẫu khiêm tốn đánh giá quá cao hiệu ứng của các biến thể đạt ý nghĩa — vấn đề được gọi là lời nguyền của người thắng (winner's curse). Tinh chỉnh tham số của điểm trên chính cohort đích rồi báo cáo hiệu năng trên cohort đó làm kết quả bị phóng đại. Cách chọn ca bệnh–đối chứng và định nghĩa tính trạng cũng khác giữa các nghiên cứu, nên hai điểm cho cùng một tên tính trạng có thể không đo cùng một thứ.

| Báo cáo cần nêu | Vì sao quan trọng |
|---|---|
| Quần thể tổ tiên và cỡ mẫu của GWAS | Quyết định quần thể mà hiệu ứng được ước lượng |
| Số biến thể và phương pháp tính điểm | Hai điểm cho một tính trạng không thay thế nhau |
| Quần thể tham chiếu của percentile | Percentile vô nghĩa nếu thiếu nhóm so sánh |
| Định nghĩa tính trạng và khoảng tuổi | "Nguy cơ" ở người 40 tuổi khác ở người 80 tuổi |
| Bất định quanh ước lượng | Ước lượng điểm làm quá mức độ chính xác |

*Bảng 1 — Những thông tin tối thiểu để đọc được một báo cáo điểm đa gene.*

## Đọc một điểm số có trách nhiệm

Percentile thường được trích dẫn mà không nêu quần thể tham chiếu, khiến nó không thể diễn giải. Một điểm ở percentile 90 của một cohort thuộc quần thể này không phải percentile 90 của quần thể khác. Khoảng tin cậy cũng quan trọng tương tự: một điểm có R² 0,05 có thể có khoảng tin cậy bao gồm cả giá trị gần 0.

Cách diễn đạt quan trọng không kém thống kê. Một điểm số liên quan đến một tính trạng, hoặc làm thay đổi odds so với một nhóm tham chiếu; nó không quyết định kết cục. Với phần lớn bệnh phổ biến, thành phần đa gene là một đóng góp trong nhiều đóng góp.

## Sử dụng lâm sàng

Điểm đa gene đang được đưa vào dự đoán nguy cơ cho một số tình trạng, thường song song với các yếu tố nguy cơ lâm sàng chứ không thay thế chúng. Các chuẩn báo cáo đã được đề xuất chính vì lý do này, yêu cầu thông tin trong Bảng 1 cùng phần thảo luận giới hạn. Với tính trạng có thành phần đơn gene mạnh, điểm đa gene không thay thế việc diễn giải biến thể; hai cách trả lời hai câu hỏi khác nhau.

## Trên nền tảng

Trên Omicslab, kiểu gene dùng cho một điểm số được tạo bởi quy trình gọi thượng nguồn — `nf-core/sarek` cho WGS hoặc exome, hoặc một pipeline array cho dữ liệu genotyping — và bản thân điểm số được tính bằng một script riêng nhận thống kê tổng hợp GWAS cùng kiểu gene đích làm đầu vào. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Định nghĩa điểm công khai được phân phối qua [PGS Catalog](https://www.pgscatalog.org), nơi ghi lại bộ biến thể và nghiên cứu khám phá đi kèm mỗi điểm.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Dudbridge (2013), *PLoS Genetics* — [doi:10.1371/journal.pgen.1003348](https://doi.org/10.1371/journal.pgen.1003348)
- Torkamani, Wineinger & Topol (2018), *Nature Reviews Genetics* — [doi:10.1038/s41576-018-0018-x](https://doi.org/10.1038/s41576-018-0018-x)
- Choi, Mak & O'Reilly (2020), *Nature Protocols* — [doi:10.1038/s41596-020-0353-1](https://doi.org/10.1038/s41596-020-0353-1)
- Martin và cộng sự (2019), *Nature Genetics* — [doi:10.1038/s41588-019-0379-x](https://doi.org/10.1038/s41588-019-0379-x)
- Wand và cộng sự (2021), *Nature* — [doi:10.1038/s41586-021-03243-6](https://doi.org/10.1038/s41586-021-03243-6)
- Pham và cộng sự (2022), *Briefings in Bioinformatics* — [doi:10.1093/bib/bbac459](https://doi.org/10.1093/bib/bbac459)
- Mai và cộng sự (2024), *Journal of Cellular and Molecular Medicine* — [doi:10.1111/jcmm.18526](https://doi.org/10.1111/jcmm.18526)
