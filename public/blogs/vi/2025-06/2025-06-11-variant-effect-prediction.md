---
slug: variant-effect-prediction
title: "Dự đoán ảnh hưởng của biến thể bằng máy tính: điểm số không phải bằng chứng"
description: "Các công cụ dự đoán missense như REVEL, CADD và AlphaMissense cho ra điểm số, không phải kết luận. Bài viết trình bày chúng ước lượng gì, ngưỡng được hiệu chuẩn ra sao, và vì sao điểm số chỉ hỗ trợ chứ không thay thế việc phân loại."
tags: [variant-calling, clinical-genomics, article, AI]
authors: [vieomics]
image: ./imgs/variant-effect-prediction-cover.jpg
---

:::info
Một biến thể missense thay đổi một acid amin, và một công cụ dự đoán có thể nói điều gì đó hữu ích về thay đổi ấy trong chưa đầy một giây. Điều hữu ích là một thứ hạng — biến thể này trông có hại hơn biến thể kia — rút ra từ bảo tồn, cấu trúc protein hoặc tần suất quần thể. Đó không phải phép đo ảnh hưởng, và khoảng cách giữa một điểm số với một khẳng định lâm sàng lớn hơn giao diện của phần lớn công cụ gợi ý.
:::

## Các công cụ ước lượng điều gì

Các phương pháp đã công bố không cùng ước lượng một đại lượng. SIFT so sánh vị trí bị thay thế với các trình tự tương đồng và báo liệu residue đó có khả năng được dung nạp. PolyPhen-2 kết hợp đặc điểm trình tự và cấu trúc trong một mô hình naive Bayes. CADD huấn luyện bộ phân loại để tách biến thể quan sát được ở người khỏi biến thể mô phỏng, rồi báo điểm theo thang PHRED. REVEL kết hợp mười ba công cụ đã huấn luyện trên biến thể hiếm. AlphaMissense dùng mô hình ngôn ngữ protein dẫn xuất từ AlphaFold, huấn luyện trên tần suất biến thể quần thể, rồi áp dụng cho mọi thay đổi missense có thể có trong proteome người.

Dự đoán mức độ có hại, mức độ gây bệnh và mất chức năng là ba mục tiêu khác nhau, và một điểm số huấn luyện cho mục tiêu này không tự động trả lời mục tiêu kia.

## Đọc một điểm số

Điểm thô chỉ có nghĩa thông qua hiệu chuẩn của nó. CADD biểu diễn thứ hạng so với điểm của mọi biến thể có thể có, nên PHRED 20 nghĩa là biến thể nằm trong một phần trăm cao nhất, không phải là nó gây bệnh. AlphaMissense báo giá trị từ 0 đến 1 với ngưỡng công bố khoảng 0,34 và 0,56 cho khả năng lành tính và khả năng gây bệnh. REVEL thường được dùng với ngưỡng 0,5 trong tài liệu, nhưng hiệu chuẩn của ClinGen gán mức độ bằng chứng ở các khoảng điểm khác.

Vì vậy cùng một con số mang nghĩa khác nhau ở các công cụ khác nhau, và một ngưỡng lấy từ tài liệu này hiếm khi chuyển nguyên vẹn sang gen khác hay kiểu hình khác.

![Các biến thể xếp theo điểm dự đoán, với xác suất hậu nghiệm và mức bằng chứng PP3/BP4 được ánh xạ lên các khoảng điểm](./imgs/vep-score-calibration.jpg)

*Hình — Cách một điểm số trở thành một mức bằng chứng. Các biến thể được xếp hạng theo điểm (trái); trong mỗi khoảng điểm, xác suất hậu nghiệm gây bệnh được ước lượng từ tỉ lệ biến thể gây bệnh so với biến thể lành tính (giữa); khoảng đó sau đó được ánh xạ sang mức bằng chứng PP3 hoặc BP4 (phải). Việc ánh xạ phụ thuộc vào công cụ, loại biến thể và tập hiệu chuẩn, nên điểm thô là một thứ hạng chứ không phải xác suất. Từ [Pejaver và cộng sự (2022)](https://doi.org/10.1016/j.ajhg.2022.10.013), *American Journal of Human Genetics*, CC BY 4.0 (Hình 2).*

## Nhãn huấn luyện đến từ đâu

Công cụ có giám sát cần biến thể đã được gán nhãn, và nhãn thường đến từ ClinVar, cơ sở dữ liệu theo locus hoặc deep mutational scanning. ClinVar chứa những diễn giải mà bản thân chúng đã được đưa ra với sự hỗ trợ của máy tính, nên một mô hình huấn luyện trên đó có thể thừa hưởng thiên lệch sẵn có của lĩnh vực. Cách chọn mẫu cũng quan trọng: biến thể vào được cơ sở dữ liệu lâm sàng vì có ai đó đã xét nghiệm một bệnh nhân, điều này làm quá đại diện cho bệnh nặng, khởi phát sớm và một số ít gen được nghiên cứu kỹ.

Deep mutational scanning cung cấp nhãn sạch hơn, nhưng mỗi assay chỉ đo một chức năng trong một loại tế bào. Một biến thể làm mất khả năng gắn trong thí nghiệm yeast display có thể vô hại trong tế bào gan người.

## Vấn đề benchmark

Con số hiệu năng phụ thuộc mạnh vào cách chia tập kiểm tra. Chia theo biến thể cho phép các biến thể gần trùng và biến thể cùng gen xuất hiện ở cả hai phía, làm độ chính xác bị thổi phồng; chia theo gen hoặc theo họ protein khắt khe hơn và thường cho con số thấp hơn. AlphaMissense được đánh giá với cách tách theo gen và theo quần thể, và hiệu năng được báo cáo vẫn khác nhau giữa các gen.

Với biến thể nằm trong gen không có trong phân bố huấn luyện, hoặc ở vùng không có dữ liệu cấu trúc, điểm số gần với một phỏng đoán có cơ sở. Một mô hình lớn hơn không xóa bỏ được tính chất đó.

## Báo cáo điểm số trong thực tế

Chúng tôi báo cáo công cụ, phiên bản, transcript, bản dựng hệ gen và ngưỡng, vì một điểm số thiếu những thông tin đó không thể tái lập. Chúng tôi coi PP3 và BP4 là bằng chứng hỗ trợ, theo khung ACMG/AMP và khuyến nghị hiệu chuẩn của ClinGen, và không dùng một điểm số để đưa biến thể ra khỏi trạng thái ý nghĩa chưa rõ chỉ dựa vào nó.

Khi một biến thể có ý nghĩa lâm sàng, bằng chứng giải quyết nó thường là tần suất trong quần thể phù hợp, phân ly trong gia đình, thử nghiệm RNA hoặc protein, hoặc một nghiên cứu chức năng đã được mô tả đầy đủ. Công cụ dự đoán có thể giúp ưu tiên biến thể nào cần kiểm tra; nó không thay thế được phép kiểm tra.

| Công cụ | Cơ sở | Đầu ra | Cách dùng và lưu ý |
|---|---|---|---|
| SIFT | Alignment tương đồng | Điểm dung nạp, ngưỡng 0,05 | Sàng lọc nhanh; không thấy vị trí không bảo tồn |
| PolyPhen-2 | Đặc điểm trình tự và cấu trúc | Từ lành tính đến có hại | Phổ biến; huấn luyện trên dữ liệu cũ hơn |
| CADD | Biến thể mô phỏng so với quan sát | Thứ hạng thang PHRED | Xếp hạng toàn hệ gen; không phải xác suất |
| REVEL | Kết hợp mười ba công cụ | 0–1 | Missense hiếm; hiệu chuẩn phụ thuộc gen |
| AlphaMissense | Mô hình ngôn ngữ từ AlphaFold | 0–1, ngưỡng gần 0,34 và 0,56 | Toàn proteome; tín hiệu từ tần suất quần thể |

*Bảng 1 — Năm công cụ dự đoán missense thường dùng và đại lượng mỗi công cụ báo cáo.*

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy chú giải và các phân tích dựa trên mô hình trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Trên nền tảng

`nf-variants` là pipeline production của Omicslab kết hợp gọi biến thể với chú giải và phân loại ACMG/AMP, trên mẫu normal, tumour, tumour-only và FFPE. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- Kircher M, Witten DM, Jain P, và cộng sự (2014). A general framework for estimating the relative pathogenicity of human genetic variants. *Nature Genetics*, 46, 310–315. [doi:10.1038/ng.2892](https://doi.org/10.1038/ng.2892)
- Ioannidis NM, Rothstein JH, Pejaver V, và cộng sự (2016). REVEL: an ensemble method for predicting the pathogenicity of rare missense variants. *American Journal of Human Genetics*, 99(4), 877–885. [doi:10.1016/j.ajhg.2016.08.016](https://doi.org/10.1016/j.ajhg.2016.08.016)
- Cheng J, Novati G, Pan J, và cộng sự (2023). Accurate proteome-wide missense variant effect prediction with AlphaMissense. *Science*, 381, eadg7492. [doi:10.1126/science.adg7492](https://doi.org/10.1126/science.adg7492)
- Pejaver V, Byrne AB, Feng BJ, và cộng sự (2022). Calibration of computational tools for missense variant pathogenicity classification and ClinGen recommendations for PP3/BP4 criteria. *American Journal of Human Genetics*, 109(12), 2163–2177. [doi:10.1016/j.ajhg.2022.10.013](https://doi.org/10.1016/j.ajhg.2022.10.013)
- Richards S, Aziz N, Bale S, và cộng sự (2015). Standards and guidelines for the interpretation of sequence variants. *Genetics in Medicine*, 17, 405–424. [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)

- Ảnh bìa: [DNA sequencing gels](https://commons.wikimedia.org/wiki/File:DNA_sequencing_gels.jpg) — John Crawford, National Cancer Institute, Wikimedia Commons, Public domain
