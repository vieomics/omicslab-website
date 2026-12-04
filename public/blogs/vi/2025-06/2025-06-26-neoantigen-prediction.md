---
slug: neoantigen-prediction
title: "Dự đoán neoantigen: pipeline và mức bất định của nó"
description: "Từ biến thể u đến peptide ứng viên rồi đến dự đoán gắn MHC, dự đoán neoantigen là một chuỗi các ước lượng. Bài viết đi qua pipeline chuẩn và mô tả mức bất định xâm nhập ở từng bước."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/neoantigen-prediction-cover.jpg
---

:::info
Neoantigen là peptide bắt nguồn từ u có thể được trình diện bởi các phân tử HLA của bệnh nhân và được tế bào T nhận biết là khác bản thân. Vì không thể liệt kê trực tiếp các peptide này trong hầu hết bối cảnh, chúng được dự đoán từ dữ liệu giải trình tự. Chuỗi dự đoán — biến thể, peptide, trình diện, xếp hạng — hiện đã thành chuẩn, nhưng mỗi mắt xích đều là một ước lượng, và danh sách cuối cùng nên được đọc với ý thức đó.
:::

## Pipeline chuẩn

Điểm khởi đầu quen thuộc là giải trình tự u ghép cặp với máu mô bình thường (tumor–normal). Các biến thể soma — chủ yếu là SNV và indel làm đổi acid amin, đôi khi là fusion gen và biến thể cắt nối — được gọi từ u so với mẫu ghép cặp. Từ các biến thể đó, trình tự peptide được tạo ra: thường là mọi 8–11-mer có thể bao quanh một thay đổi missense cho HLA class I, và peptide dài hơn cho class II.

Tiếp theo là dự đoán gắn kết. Mỗi peptide ứng viên được chấm điểm với các allele HLA của bệnh nhân bằng các bộ dự đoán đã huấn luyện như NetMHCpan, NetMHCIIpan hay MHCflurry, và các peptide đạt ngưỡng affinity hoặc trình diện được giữ lại. Cuối cùng, các bộ lọc bổ sung được áp dụng — biểu hiện của gen nguồn trong u, tỷ lệ allele biến thể, tính bản sao (clonality) — và các peptide còn lại được xếp hạng. Các công cụ như pVACtools gói các bước này thành một workflow tái lập được.

![Quy trình dự đoán neoantigen chuẩn, với các loại biến thể và các nhóm công cụ phía sau](./imgs/neoantigen-prediction-pipeline.webp)

*Hình — Quy trình thường chạy: RNA-seq khối u và WES khối u–máu bình thường qua bước kiểm chất lượng dữ liệu, rồi năm nhánh chạy song song — gọi biến thể soma, định kiểu HLA, xử lý peptide, dự đoán gắn peptide–MHC và nhận diện tế bào T — trước khi các ứng viên được xếp hạng; các panel bên dưới cho thấy các loại biến thể các bộ gọi phải xử lý và các nhóm công cụ thường dùng cho các nhánh còn lại. Nguồn: Ting Fan, [File:Prediction of neoantigen candidates.webp](https://commons.wikimedia.org/wiki/File:Prediction_of_neoantigen_candidates.webp), qua Wikimedia Commons, giấy phép CC BY 4.0 (tải lên từ Signal Transduction and Targeted Therapy, doi:10.1038/s41392-023-01674-3).*

## Bộ dự đoán gắn kết làm được và không làm được gì

Các bộ dự đoán đã cải thiện đáng kể. NetMHCpan-4.1 và NetMHCIIpan-4.0 tích hợp dữ liệu khối phổ của peptide được rửa giải tự nhiên cùng với phép đo gắn kết, và hiệu năng báo cáo trên dữ liệu giữ riêng tốt hơn hẳn các phiên bản chỉ dùng affinity trước đó. Sự cải thiện đó áp dụng cho trình diện — peptide có xuất hiện trên bề mặt tế bào hay không — nhiều hơn là tính gây miễn dịch.

Gắn kết và trình diện là cần nhưng chưa đủ cho một neoantigen. Một peptide được trình diện vẫn phải được vận chuyển đúng cách, vượt qua các cơ chế dung nạp, và gặp được bản sao tế bào T gắn kết được với nó. Các nghiên cứu thực nghiệm thường xuyên cho thấy chỉ một phần số các peptide dự đoán gắn được mới gây ra đáp ứng tế bào T đo được, vì vậy điểm gắn kết nên được coi là công cụ xếp thứ tự, không phải phán quyết.

![Neoantigen được trình diện cho tế bào CD8 và việc bản sao đã kích hoạt tiêu diệt tế bào u](./imgs/neoantigen-cd8-t-cell-immunity.png)

*Hình — Bước mà điểm gắn kết không mô hình hóa: (a) tế bào trình diện kháng nguyên trình neoantigen trên MHC class I, thụ thể tế bào T và CD8 gắn vào nó cùng với tín hiệu đồng kích thích CD28–CD80/86, và bản sao tế bào CD8 được kích hoạt, tăng sinh; (b) tế bào hiệu lực sau đó nhận ra cùng peptide trên tế bào u và tiêu diệt nó qua perforin và granzyme B, con đường Fas/FasL và giải phóng cytokine. Nguồn: Li F, Wu H, Du X và cộng sự (2023), Vaccines 11:1460, [Figure 3](https://doi.org/10.3390/vaccines11091460), qua Wikimedia Commons, giấy phép CC BY 4.0.*

## Ứng viên bị mất hoặc bị thổi phồng ở đâu

Vài hiệu ứng đã biết đưa peptide vào và ra khỏi danh sách. Yêu cầu biểu hiện gen từ RNA-seq loại bỏ ứng viên khi dữ liệu phiên mã ồn hoặc thiếu. Mất một allele HLA trong u — sự kiện tái phát thường thấy — xóa bỏ ngữ cảnh trình diện cho các đột biến dự đoán với allele đó. Các nguồn phi chuẩn như cắt nối thay đổi hay vùng không mã hóa mở rộng không gian ứng viên, với bằng chứng yếu hơn tương ứng cho mỗi ứng viên. Và dự đoán với một kiểu gen HLA sai hoặc thiếu khiến các điểm phía dưới vô hiệu mà pipeline không nhất thiết phát cảnh báo.

Trình diện ở mô bình thường cũng đáng quan tâm: một peptide giống hệt protein bình thường có nguy cơ dung nạp hoặc phản ứng ngoài u, nên xếp hạng ứng viên trong các workflow cẩn thận có bước đối chiếu biểu hiện bình thường và cơ sở dữ liệu peptide tự thân.

## Bất định trong thực hành

Trong thực tế, đầu ra hữu ích không phải là một danh sách duy nhất mà là danh sách có chú thích: mỗi ứng viên kèm điểm gắn kết, bằng chứng biểu hiện, tính bản sao và ngữ cảnh HLA, để lý do xếp hạng nhìn thấy được. Khi peptide ứng viên được đưa vào phòng thí nghiệm, kiểm tra phản ứng tế bào T vẫn là bộ lọc quyết định. Vì vậy chúng tôi trình bày kết quả dự đoán như các giả thuyết xếp hạng cần được xác nhận, và tránh đóng khung chúng như mục tiêu đã xác nhận.

| Bước pipeline | Mục đích | Bất định chính |
|---|---|---|
| Gọi biến thể | Xác định thay đổi soma | Dương tính giả và bỏ sót ở vùng khó |
| Sinh peptide | Liệt kê trình tự ứng viên | Bao gồm nguồn biến thể nào |
| Dự đoán gắn MHC | Chấm điểm trình diện | Gắn kết không đồng nghĩa gây miễn dịch |
| Lọc và xếp hạng | Ưu tiên ứng viên | Chất lượng dữ liệu biểu hiện; lỗi định kiểu HLA |

*Bảng 1 — Pipeline dự đoán neoantigen chuẩn và bất định trội ở từng bước.*

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích immunogenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Hundal J, Kiwala S, McMichael J, và cộng sự (2020). pVACtools: a computational toolkit to identify and visualize cancer neoantigens. *Cancer Immunology Research*, 8, 409–420. [doi:10.1158/2326-6066.cir-19-0401](https://doi.org/10.1158/2326-6066.cir-19-0401)
- Reynisson B, Alvarez B, Nielsen M (2020). NetMHCpan-4.1 and NetMHCIIpan-4.0: improved predictions of MHC antigen presentation by comprehensive motif deconvolution. *Nucleic Acids Research*, 48, W449–W454. [doi:10.1093/nar/gkaa379](https://doi.org/10.1093/nar/gkaa379)
- O'Donnell TJ, Drews LR, Perlmann WR, và cộng sự (2018). MHCflurry: open-source class I MHC binding affinity prediction. *Cell Systems*, 7, 42–48.e4. [doi:10.1016/j.cels.2018.05.014](https://doi.org/10.1016/j.cels.2018.05.014)
- Yarchoan M, Johnson BA, Lutz ER, Laheru DA, Jaffee EM (2017). Targeting neoantigens to augment antitumour immunity. *Nature Reviews Cancer*, 17, 569. [doi:10.1038/nrc.2016.154](https://doi.org/10.1038/nrc.2016.154)

- Ảnh bìa: [Tế bào u hắc tố 3D](https://commons.wikimedia.org/wiki/File:3D_melanoma_cell.jpg) — National Cancer Institute, Wikimedia Commons, Public domain
