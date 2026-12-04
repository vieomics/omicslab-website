---
slug: tumor-mutational-burden
title: "Gánh nặng đột biến khối u: cách đo và giới hạn của con số"
description: "Gánh nặng đột biến khối u đếm đột biến sinh dưỡng trên mỗi megabase DNA có thể đánh giá. Bài viết giải thích những gì được đếm, vì sao các panel cho giá trị khác nhau và cách diễn giải con số cùng xét nghiệm và bối cảnh lâm sàng."
tags: [cancer-genomics, article]
authors: [vieomics]
image: ./imgs/tumor-mutational-burden-cover.jpg
---

:::info
Gánh nặng đột biến khối u (TMB) là số đột biến sinh dưỡng trên mỗi megabase DNA khối u có thể đánh giá. Giá trị phụ thuộc vùng được đếm, bộ lọc được áp dụng và xét nghiệm được dùng. TMB là một biomarker liên tục, và cách diễn giải gắn với xét nghiệm, loại khối u và câu hỏi lâm sàng.
:::

## Những gì được đếm

TMB thường đếm biến thể đơn nucleotide và chèn/xóa nhỏ sinh dưỡng trong vùng mã hóa, chia cho số megabase có thể đánh giá. Biến thể đồng nghĩa thường bị loại, biến thể dòng mầm phải được loại bỏ, và mẫu số là vùng có thể đánh giá chứ không phải kích thước danh nghĩa của panel: các vùng có độ phủ không đủ bị loại trước khi chia.

Vùng đánh giá khác nhau đáng kể giữa các xét nghiệm. Giải trình tự toàn bộ vùng mã hóa đánh giá khoảng 30 Mb trình tự mã hóa. Panel đích đánh giá khoảng 0,8–1,5 Mb, còn giải trình tự toàn hệ gen có thể đánh giá nhiều hơn, dù TMB thường được giới hạn trong vùng mã hóa.

## Con số được tạo ra như thế nào

Điểm khởi đầu là tập biến thể sinh dưỡng đã gọi. Mẫu khối u ghép cặp với mẫu bình thường được ưu tiên vì loại trực tiếp biến thể dòng mầm. Gọi chỉ từ khối u cần panel mẫu bình thường và bộ lọc tần suất dòng mầm. Một ngưỡng tần suất allele biến thể tối thiểu được áp dụng, thường khoảng 5% với panel mô, và biến thể ở vùng phủ thấp hoặc khó ánh xạ bị loại.

Các yếu tố tiền phân tích quan trọng. Cố định formalin làm đứt gãy DNA và có thể tạo tác khử amin trông như đột biến C>T, làm tăng số đếm. Độ tinh khiết khối u thấp pha loãng reads khối u và làm giảm TMB quan sát được. Trong mẫu huyết tương, tạo máu dòng vô tính có thể đóng góp biến thể không phải từ khối u, nên cần mẫu bạch cầu đối chứng. Giá trị cuối cùng nên đi kèm vùng có thể đánh giá và các chỉ số chất lượng.

## Vì sao các panel không đồng ý

Hai panel có thể báo giá trị khác nhau cho cùng một khối u vì chúng phủ các gene khác nhau, áp dụng bộ lọc khác nhau và dùng mẫu số khác nhau. Panel nhỏ đếm vài trăm đột biến, nên sai số lấy mẫu lớn; một giá trị gần ngưỡng có thể dịch chuyển đáng kể giữa các lần lặp. Panel lớn hoặc exome cho ước lượng ổn định hơn.

Dự án Hài hòa TMB của Friends of Cancer Research cho thấy ước lượng TMB thay đổi giữa các nền tảng chẩn đoán và đề xuất cách hiệu chuẩn. Một panel có thể được hiệu chuẩn theo exome tham chiếu, và kết quả có thể được báo dưới dạng percentile thay vì chỉ số đột biến trên megabase. Nếu không có hiệu chuẩn đó, không nên so trực tiếp TMB từ một xét nghiệm với ngưỡng xây dựng từ xét nghiệm khác.

## Diễn giải giá trị cao hoặc thấp

TMB cao có liên quan đến lợi ích từ thuốc ức chế điểm kiểm soát miễn dịch ở một số loại khối u. Trong phân tích KEYNOTE-158, ngưỡng 10 đột biến trên megabase được dùng để định nghĩa khối u đặc TMB cao, và mối liên quan không đồng nhất giữa các loại ung thư. Kết quả là liên quan thống kê ở mức nhóm, không phải dự đoán cho một cá nhân.

![Sơ đồ: đột biến trong hệ gen được phiên mã và dịch mã; một số peptide tạo ra được trình bày bởi phân tử MHC, và càng nhiều đột biến được trình bày thì tế bào T càng dễ nhận diện](./imgs/tmb-mhc-antigen-presentation.jpg)

*Hình 1 — Vì sao số đột biến có thể quan trọng với miễn dịch trị liệu: đột biến khối u được phiên mã và dịch mã, và một số peptide tạo ra được trình bày bởi phân tử MHC trên bề mặt tế bào; khi nhiều đột biến được trình bày hơn, tế bào T dễ nhận diện hơn. Đây là cơ sở sinh học của mối liên quan giữa TMB cao và đáp ứng với thuốc ức chế điểm kiểm soát miễn dịch ở một số loại khối u. Nguồn: Wikimedia Commons, [File:TMB-Antigen Association.jpg](https://commons.wikimedia.org/wiki/File:TMB-Antigen_Association.jpg); tác giả Ryanrile, CC BY-SA 4.0.*

Một số trạng thái sinh học làm tăng TMB mà không tương đương với nó. Thiếu hụt hệ sửa chữa bắt cặp sai và bất ổn định vi vệ tinh tạo ra số đột biến rất cao, và khiếm khuyết chức năng sửa lỗi sao chép của POLE cũng vậy. Hút thuốc và tia tử ngoại để lại chữ ký đột biến đặc trưng và làm tăng TMB. Khối u nhi khoa và nhiều ung thư phụ thuộc hormone thường có TMB thấp. Tính không đồng nhất trong khối u nghĩa là một sinh thiết có thể không đại diện cho toàn bộ khối u.

![Boxplot giá trị TMB (thang log, số đột biến trên megabase) theo các loại ung thư TCGA, từ u hắc tố da đến leukemia tủy cấp](./imgs/tmb-tcga-cancer-types-boxplot.png)

*Hình 2 — Phân bố TMB theo các loại khối u TCGA (thang log), tính theo phương pháp hài hòa của Friends of Cancer Research (Merino và cộng sự, 2020). Giá trị chênh nhau hàng cấp số giữa các loại khối u — một lý do khiến một ngưỡng duy nhất không thể chuyển dùng trực tiếp giữa các loại ung thư. Nguồn: Wikimedia Commons, [File:Tmb all samples.png](https://commons.wikimedia.org/wiki/File:Tmb_all_samples.png); tác giả FaezeKe, CC BY-SA 4.0.*

| Thành phần | Vì sao quan trọng | Cần báo cáo |
|---|---|---|
| Vùng có thể đánh giá | Quyết định mẫu số; panel nhỏ nhiễu hơn | Số megabase thực sự đánh giá |
| Ngưỡng tần suất allele | Thay đổi biến thể dưới dòng nào được đếm | Ngưỡng và lý do |
| Lọc dòng mầm và CHIP | Ngăn lời gọi sinh dưỡng giả | Mẫu bình thường ghép cặp hoặc panel mẫu bình thường |
| Độ tinh khiết khối u | Độ tinh khiết thấp pha loãng tín hiệu | Ước lượng và phương pháp |
| Thiết kế và phiên bản panel | Quyết định gene và vùng | Tên xét nghiệm, phiên bản, hiệu chuẩn |
| Lọc tạo tác | Tổn thương FFPE có thể làm tăng số đếm | Chiến lược lọc |

*Bảng 1 — Các yếu tố làm thay đổi giá trị TMB và thông tin báo cáo cần có.*

## Giới hạn của con số

TMB không phải xét nghiệm chẩn đoán hoặc dự đoán độc lập. Giá trị thấp không loại trừ lợi ích, và giá trị cao không bảo đảm đáp ứng. Ngưỡng gắn với xét nghiệm và cần được xác nhận cho loại khối u và phương pháp điều trị cụ thể. Sử dụng lâm sàng cũng cần xác nhận tại chỗ, phòng xét nghiệm được công nhận và tuân thủ quy định; một phép tính nghiên cứu chưa phải kết quả lâm sàng cho đến khi hoàn tất các bước đó.

Báo cáo hữu ích nêu xét nghiệm, phiên bản pipeline, vùng có thể đánh giá, ngưỡng và các chỉ số chất lượng, đồng thời cho biết giá trị là percentile hay số đếm thô. Báo cáo nên ghi độ tinh khiết khối u và việc có mẫu bình thường ghép cặp hay không.

## Trên nền tảng

`nf-core/sarek` thực hiện căn chỉnh và gọi biến thể sinh dưỡng, gồm cả cặp khối u–bình thường, và được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Bản thân TMB là một phép tính hạ nguồn: các biến thể sinh dưỡng đã lọc được đếm trên một vùng có thể đánh giá xác định. Trên Omicslab, sarek chạy như một tác vụ phân tích, và giá trị TMB chỉ được tạo ra sau khi quy tắc đếm và mẫu số đã được nêu rõ và xác nhận cho xét nghiệm.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Chalmers và cộng sự (2017), *Genome Medicine* — [doi:10.1186/s13073-017-0424-2](https://doi.org/10.1186/s13073-017-0424-2)
- Merino và cộng sự (2020), *Journal for ImmunoTherapy of Cancer* — [doi:10.1136/jitc-2019-000147](https://doi.org/10.1136/jitc-2019-000147)
- Marabelle và cộng sự (2020), *The Lancet Oncology* — [doi:10.1016/S1470-2045(20)30445-9](https://doi.org/10.1016/S1470-2045(20)30445-9)
- Samstein và cộng sự (2019), *Nature Genetics* — [doi:10.1038/s41588-018-0312-8](https://doi.org/10.1038/s41588-018-0312-8)
- Tate và cộng sự (2019), *Nucleic Acids Research* — [doi:10.1093/nar/gky1015](https://doi.org/10.1093/nar/gky1015)
