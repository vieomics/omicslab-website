---
slug: slc25a13-c2t-c-vietnamese-acmg
title: "nf-variants ACMG/AMP v2026.1: SLC25A13 c.2T>C — Pathogenic hay VUS?"
description: "SLC25A13 c.2T>C được một bản gửi gọi là Pathogenic, trong khi nhiều phòng xét nghiệm quốc tế và pipeline ACMG/AMP v2026.1 nội bộ gọi là VUS. Bài viết so sánh hai cách đọc, xem xét tần suất 5,45% ở quần thể KHV, và những gì một đặc tả riêng cho Việt Nam cần thay đổi."
tags: [product, clinical-genomics, variant-calling, article]
date: 2026-12-06T12:00:00+07:00
authors: [vieomics]
image: ./imgs/slc25a13-c2t-c-vietnamese-acmg-cover.png
citations:
  - https://doi.org/10.1038/gim.2015.30
  - https://doi.org/10.1371/journal.pone.0074544
  - https://doi.org/10.1007/s10545-012-9543-5
  - https://doi.org/10.1038/s10038-022-01112-2
  - https://doi.org/10.1002/humu.23626
  - https://www.ncbi.nlm.nih.gov/clinvar/variation/193371/
  - https://gnomad.broadinstitute.org/
  - https://doi.org/10.1038/nature15393
  - https://doi.org/10.1038/538161a
  - https://doi.org/10.1016/j.cell.2019.02.048
  - https://www.clinicalgenome.org/tools/clingen-variant-classification-guidance
---

:::info
**Đây là một thảo luận nghiên cứu, không phải đánh giá năng lực của bất kỳ phòng xét nghiệm nào.** Cùng một biến thể có thể được phân loại khác nhau khi nguồn bằng chứng, nguồn tần suất và quần thể tham chiếu khác nhau. Mục tiêu của bài là làm rõ những khác biệt đó, không phải kết luận bên này đúng bên kia sai.

Một biến thể không được phân loại trong chân không. Cùng một biến thể start-loss ở **SLC25A13** — `c.2T>C (p.Met1_Phe34del)` — được Gene Solutions gọi là **Pathogenic**, nhưng nhiều phòng xét nghiệm quốc tế và pipeline ACMG/AMP v2026.1 nội bộ gọi là **VUS**. Mẫu quần thể KHV của 1000 Genomes mang allele thay thế ở tần suất **5,45% (11/202)**; nếu những người này khỏe mạnh, đó là một cân nhắc mạnh chống lại mô hình Pathogenic thấm hoàn toàn.

Bài viết so sánh hai cách đọc, giải thích cơ sở của kết quả VUS từ pipeline nội bộ, và những gì một đặc tả ACMG/AMP Việt Nam cần thay đổi — nếu dữ liệu địa phương ủng hộ. Đây là bài tiếp theo của [Vượt ra khỏi khuôn khổ ACMG/AMP](/blogs/acmg-amp-guideline-clinvar/), bài trình bày bản thân hướng dẫn.
:::

Một trẻ Việt Nam nhập viện vì vàng da ứ mật sơ sinh. Giải trình tự phát hiện `SLC25A13 c.2T>C`, một biến thể start-loss, cùng với `c.851_854del` phổ biến trên allele còn lại. Phòng xét nghiệm gọi biến thể là **Pathogenic**. Trên ClinVar, 15 phòng xét nghiệm có tiêu chí gọi cùng biến thể là **VUS**, một bản gửi gọi Pathogenic và bị gắn cờ, và kết luận tổng hợp là VUS. VarSome và Franklin trả về VUS; GeneBe trả về Pathogenic; pipeline v2026.1 nội bộ trả về **VUS**.

Sự bất đồng không phải là lỗi đơn giản của một bên. Đó là điều xảy ra khi một quy tắc **phụ thuộc quần thể** được áp dụng với dữ liệu quần thể khác nhau. Với một bệnh nhân Việt Nam, khác biệt đó có ý nghĩa.

## 1. Bằng chứng đằng sau bản gửi Pathogenic của Gene Solutions

### 1.1 Biến thể

`SLC25A13` gây bệnh thiếu hụt citrin, một bệnh di truyền lặn trên nhiễm sắc thể thường, bao gồm vàng da ứ mật sơ sinh (NICCD) và citrullinemia type II khởi phát ở người lớn. `c.2T>C` thay đổi base thứ hai của codon khởi đầu. Hậu quả dự đoán không phải là một thay thế amino acid đơn lẻ: transcript có thể dùng codon khởi đầu ở phía sau, tạo ra protein thiếu 34 residue đầu, `p.Met1_Phe34del` [Song và cộng sự, 2013](https://doi.org/10.1371/journal.pone.0074544).

Điều này quan trọng với cách đọc ACMG. Start-loss là ứng viên cho **PVS1** (mất chức năng), nhưng PVS1 không tự động: cây quyết định PVS1 của ClinGen yêu cầu kiểm tra xem có codon khởi đầu in-frame ở phía sau không, khung đọc có được giữ không, và protein rút ngắn có còn chức năng không [Abou Tayoun và cộng sự, 2018](https://doi.org/10.1002/humu.23626).

### 1.2 Bằng chứng chức năng

Wongkittichote và cộng sự đã thử biến thể trong mô hình AGC2 ở nấm men. Biến thể `p.Met1?` biểu hiện protein rút ngắn `p.Met1_Phe34del`, và protein này **không có chức năng**: đoạn cắt làm hỏng một EF-hand gắn calci và protein bị định vị sai trong tế bào [Wongkittichote và cộng sự, 2013](https://doi.org/10.1007/s10545-012-9543-5). Theo ACMG, đây là bằng chứng kiểu PS3, với lưu ý rằng nó đến từ một sinh vật mô hình.

### 1.3 Bằng chứng lâm sàng và di truyền

Trong một đoàn hệ 292 trẻ Việt Nam không có quan hệ huyết thống mắc NICCD, `c.2T>C` được tìm thấy ở **4 bệnh nhân**, tất cả đều dị hợp tử kép với `c.851_854del` phổ biến — tức là **in trans với một allele đã biết là gây bệnh** — và tất cả có kiểu hình NICCD phù hợp [Nguyen và cộng sự, 2023](https://doi.org/10.1038/s10038-022-01112-2). Bài báo xếp biến thể vào nhóm 12 đột biến SLC25A13 gây bệnh, dựa trên các báo cáo trước đó.

Báo cáo trước đó là Song và cộng sự 2013; Bảng 3 của bài này xếp `c.2T>C` là **pathogenic SNP** với hiệu ứng protein `p.Met1_Phe34del`, dẫn công trình transcript của Zhang và cộng sự 2012 và thử nghiệm nấm men của Wongkittichote và cộng sự.

### 1.4 Quy tắc ACMG/AMP nói gì

Nếu chấp nhận PVS1 (start-loss) và PS3 (chức năng), quy tắc tổ hợp 2015 dẫn trực tiếp đến **Pathogenic**: một tiêu chí very strong cộng ít nhất một strong là đủ cho P [Richards và cộng sự, 2015](https://doi.org/10.1038/gim.2015.30). Các quan sát in trans (PM3) và kiểu hình (PP4) bổ sung bằng chứng nhưng không cần thiết cho kết luận P một khi PVS1 và PS3 đã được chấp nhận.

Đây cũng là điều GeneBe báo cáo: `PVS1, PS1_Moderate, PS3, BS2`, với điểm gây bệnh 14 và điểm lành tính 4, net **10 → Pathogenic**.

Kết luận Pathogenic vì vậy không phải là một cách đọc lạ. Đó là kết quả được mong đợi khi chấp nhận start-loss và thử nghiệm chức năng, đồng thời xem bằng chứng lành tính như một khoản trừ thay vì một quyền phủ quyết. Điều đó làm cách đọc này dễ hiểu; nó không tự nó kết luận rằng biến thể thấm hoàn toàn ở mọi quần thể. Câu hỏi tần suất ở mục 2 là điều giữ phân loại còn mở.

## 2. Vì sao pipeline và các trung tâm quốc tế cùng đi đến VUS

### 2.1 Tần suất làm thay đổi bức tranh

Quan sát đáng chú ý nhất là dữ liệu từ dự án 1000 Genomes tại quần thể KHV (Kinh, TP.HCM): 11 allele mang biến thể trên tổng số 202 allele được khảo sát, tương ứng tần suất allele (AF) 5,45%. Đây là dữ liệu từ một mẫu quần thể người Kinh tại TP.HCM, không phải đoàn hệ bệnh nhân. Mặc dù quy mô mẫu còn hạn chế (khoảng 101 cá thể), kết quả này vẫn đáng lưu ý khi đối chiếu với tần suất ghi nhận ở quần thể Đông Á trong gnomAD.

| Nguồn | Tần suất allele | Đồng hợp tử |
| --- | --- | --- |
| gnomAD v4 exome, toàn cầu | 0,020% (277/1.389.128) | 1 |
| gnomAD v4 genome, toàn cầu | 0,058% (88/152.252) | 3 |
| gnomAD v4 exome, Đông Á | 0,714% (244/34.170) | — |
| gnomAD v4 genome, Đông Á | 1,63% (84/5.162) | — |
| 1000 Genomes, KHV (Kinh, TP.HCM) | 5,45% (11/202) | — |

Đối với một bệnh di truyền lặn trên nhiễm sắc thể thường có biểu hiện lâm sàng nặng và độ thấm cao như thiếu hụt citrin, tần suất allele ở mức này đặt ra nghi vấn đáng kể về khả năng gây bệnh của biến thể. Đặc biệt, việc gnomAD ghi nhận 4 cá thể đồng hợp tử càng làm tăng nhu cầu đánh giá lại giả thuyết biến thể gây mất chức năng hoàn toàn. Nếu biến thể thực sự là một biến thể mất chức năng (null) có độ thấm hoàn toàn, sự hiện diện của các cá thể đồng hợp tử trong quần thể không chọn lọc bệnh là một phát hiện khó giải thích. Tuy nhiên, cần lưu ý rằng việc không có thông tin kiểu hình đầy đủ không cho phép mặc định những cá thể này là người khỏe mạnh.

Do đó, khi áp dụng các ngưỡng tần suất allele đặc hiệu theo quần thể, biến thể có thể đáp ứng các điều kiện xem xét bằng chứng lành tính như BS1 hoặc BS2, tùy thuộc vào bản chất dữ liệu và tiêu chí áp dụng. Những bằng chứng này tạo ra sự đối nghịch với các bằng chứng gây bệnh hiện có, đặc biệt là PVS1 và PS3, dẫn đến khả năng phân loại VUS thay vì Pathogenic.

Kết quả từ các nguồn đánh giá độc lập cũng cho thấy xu hướng tương đồng: ClinVar ghi nhận 15 bản gửi có tiêu chí đánh giá với kết luận VUS và một bản gửi Pathogenic từ Gene Solutions bị ClinGen gắn cờ với nhận xét "Outlier claim with insufficient supporting evidence". Trong khi đó, VarSome và Franklin cũng đưa ra kết luận VUS.

Nhìn chung, những dữ liệu này không chứng minh biến thể là lành tính, nhưng cho thấy bằng chứng gây bệnh và bằng chứng từ tần suất quần thể đang tồn tại sự không nhất quán đáng kể. Vì vậy, kết luận VUS hiện là một hướng diễn giải thận trọng hơn, cho đến khi có thêm dữ liệu chức năng, phân ly di truyền và kiểu hình để giải quyết mâu thuẫn.

### 2.2 Cách đọc quốc tế là có cơ sở

Cần nói rõ: các kết luận VUS quốc tế không phải là bất cẩn. Họ áp dụng một ngưỡng tần suất thận trọng, có thể giảm trọng số thử nghiệm chức năng trên nấm men, và có thể xem start-loss là PVS1 cần thêm bằng chứng. Dưới một mô hình tần suất toàn cầu, VUS là kết quả hợp lý.

Bất đồng nằm ở **quần thể mà ngưỡng tần suất mô tả**, và ở câu hỏi **liệu một tần suất địa phương cao có thể cùng tồn tại với một allele gây bệnh có độ thấm giảm**. Đó là những câu hỏi thực nghiệm, không phải vấn đề nội dung hướng dẫn.

Pipeline v2026.1 nội bộ trả về **VUS**: pipeline cân bằng bằng chứng start-loss và chức năng với tần suất quần thể, và hai bên xung đột. Đó là kết quả đơn nhất, nhất quán của pipeline, đồng ý với tổng hợp ClinVar, VarSome và Franklin thay vì bản gửi của Gene Solutions.

Kết quả Pathogenic sẽ đòi hỏi bỏ qua bằng chứng tần suất quần thể và xem start-loss là very strong một mình; pipeline không làm vậy.

### 2.3 Cùng bằng chứng, khác quy tắc phân loại

Các công cụ phân loại biến thể SLC25A13 c.2T>C đưa ra những kết quả khác nhau:

| Công cụ / nguồn | Kết luận | Cơ sở chính |
| --- | --- | --- |
| ClinVar | VUS | 15 bản gửi có tiêu chí phân loại |
| VarSome / Franklin | VUS | Đánh giá tổng hợp bằng chứng |
| GeneBe | Pathogenic | PVS1, PS1_Moderate, PS3 và BS2; tính điểm ròng |
| Omicslab v2026.1 | VUS | Bằng chứng gây bệnh và tần suất quần thể xung đột |

Sự khác biệt này không nhất thiết xuất phát từ việc các công cụ sử dụng cùng một bộ bằng chứng nhưng đưa ra kết luận khác nhau. Nguồn dữ liệu, tiêu chí đầu vào và quy tắc kết hợp bằng chứng đều có thể ảnh hưởng đến kết quả.

Trong Omicslab, nếu chỉ xét PVS1, PS3, PM3, PM2 và PP4, biến thể đạt 16 điểm gây bệnh và được phân loại Pathogenic. Khi bổ sung BS2, tổng điểm bằng chứng lành tính đạt ngưỡng xung đột, khiến kết quả chuyển thành VUS.

Trong khi đó, GeneBe sử dụng cơ chế tính điểm ròng nên kết quả vẫn có thể nghiêng về Pathogenic.

Điều này cho thấy phân loại biến thể không chỉ phụ thuộc vào số lượng bằng chứng mà còn phụ thuộc vào cách diễn giải và kết hợp chúng.

## 3. Vì sao Việt Nam cần tiêu chí ACMG/AMP phù hợp với quần thể địa phương?

### 3.1 Tần suất allele phụ thuộc vào quần thể

Các tiêu chí PM2, BS1 và BA1 đều sử dụng dữ liệu tần suất allele, nhưng phục vụ những mục đích khác nhau:

- **PM2:** Hỗ trợ khả năng gây bệnh khi biến thể đủ hiếm.
- **BS1:** Tần suất cao hơn mức có thể chấp nhận đối với bệnh đang xét.
- **BA1:** Tần suất đủ cao để cung cấp bằng chứng mạnh về tính lành tính.

Các ngưỡng này cần được xác định dựa trên tỷ lệ mắc bệnh, cơ chế di truyền, độ thâm nhập và đặc điểm lâm sàng. Vì vậy, không nên mặc định tần suất toàn cầu luôn đại diện chính xác cho một quần thể cụ thể.

### 3.2 Dữ liệu người Việt vẫn còn hạn chế

Mặc dù gnomAD đã cải thiện mức độ đa dạng của dữ liệu hệ gen, sự mất cân bằng về đại diện tổ tiên vẫn là vấn đề được ghi nhận trong nghiên cứu di truyền học (Popejoy & Fullerton, 2016; Sirugo và cộng sự, 2019).

Đối với người Việt Nam, nhóm KHV trong dự án 1000 Genomes là một nguồn tham chiếu đáng chú ý, nhưng quy mô chỉ khoảng 101 cá thể.

Trường hợp SLC25A13 c.2T>C cho thấy sự khác biệt đáng kể giữa các nguồn dữ liệu:

| Nguồn dữ liệu | Tần suất allele |
| --- | ---: |
| gnomAD toàn cầu | 0,02–0,06% |
| gnomAD Đông Á | 0,7–1,6% |
| 1000 Genomes KHV | 5,45% (11/202) |

Nếu chỉ sử dụng tần suất toàn cầu, biến thể có vẻ rất hiếm. Nhưng dữ liệu Đông Á và KHV lại cho thấy biến thể phổ biến hơn đáng kể.

Đây là vấn đề quan trọng vì một biến thể có thể bị đánh giá quá cao mức độ hiếm nếu dữ liệu tham chiếu không đại diện tốt cho quần thể của bệnh nhân.

### 3.3 Nhìn lại trường hợp SLC25A13

Biến thể c.2T>C có nhiều bằng chứng ủng hộ khả năng gây bệnh: nằm tại codon khởi đầu dịch mã, có dữ liệu chức năng, được ghi nhận ở trạng thái trans với biến thể gây bệnh khác và xuất hiện ở bệnh nhân NICCD.

Tuy nhiên, tần suất 5,45% trong nhóm KHV đặt ra một câu hỏi quan trọng về mức độ thâm nhập và cơ chế gây bệnh.

Ngoài ra, gnomAD ghi nhận 4 cá thể đồng hợp tử. Đây là tín hiệu cần được điều tra thêm, nhưng không thể mặc định những cá thể này khỏe mạnh hoặc tự động xem đó là bằng chứng BS2 khi chưa có thông tin kiểu hình.

Một khả năng cần xem xét là biến thể chỉ làm giảm một phần chức năng protein (hypomorphic variant), hoặc có độ thâm nhập thấp hơn giả định ban đầu.

Vì vậy, không nên đơn giản điều chỉnh ngưỡng tần suất để biến kết quả thành Pathogenic hay Benign. Cần đối chiếu dữ liệu tần suất với tỷ lệ mắc bệnh, kiểu hình và độ thâm nhập thực tế trong quần thể Việt Nam.

Với bằng chứng hiện tại, VUS là kết quả thận trọng của pipeline Omicslab trước sự xung đột giữa các nhóm bằng chứng.

### 3.4 Hướng xây dựng tiêu chí phù hợp với Việt Nam

Một hệ thống diễn giải biến thể phù hợp với người Việt cần tập trung vào một số hướng:

1. **Dữ liệu quần thể:** Xây dựng cơ sở dữ liệu tần suất allele từ các chương trình sàng lọc và nghiên cứu hệ gen người Việt.
2. **Ngưỡng phân loại:** Xác định ngưỡng PM2, BS1 và BA1 dựa trên đặc điểm dịch tễ và di truyền của từng bệnh.
3. **Dữ liệu lâm sàng:** Bổ sung thông tin kiểu hình, độ tuổi khởi phát và độ thâm nhập để đánh giá chính xác hơn ý nghĩa của biến thể.
4. **Quy tắc diễn giải:** Chuẩn hóa cách kết hợp bằng chứng và xử lý trường hợp bằng chứng gây bệnh, lành tính xung đột.
5. **Chuyên gia và chia sẻ dữ liệu:** Xây dựng nhóm chuyên gia theo từng bệnh hoặc nhóm gene, đồng thời đóng góp dữ liệu đã kiểm chứng vào ClinVar và các cơ sở dữ liệu quốc tế.

Mục tiêu không phải thay thế ACMG/AMP mà là cụ thể hóa hướng dẫn quốc tế dựa trên đặc điểm di truyền của người Việt.

### 3.5 Không phải Việt Nam luôn đúng, hay quốc tế luôn sai

Một bộ tiêu chí địa phương chỉ có giá trị khi được xây dựng trên dữ liệu đủ lớn và phương pháp minh bạch. Không thể mặc định kết quả trong nước chính xác hơn các công cụ quốc tế.

Tuy nhiên, cũng không nên xem một nhãn phân loại là hoàn toàn độc lập với quần thể tham chiếu. Khi tần suất allele là một phần của bằng chứng, nguồn dữ liệu và nguồn gốc tổ tiên có thể ảnh hưởng trực tiếp đến kết quả.

Do đó, báo cáo biến thể nên thể hiện rõ bằng chứng, nguồn dữ liệu tần suất và những điểm còn chưa chắc chắn, thay vì chỉ đưa ra một nhãn phân loại cuối cùng.

## Kết luận

SLC25A13 c.2T>C có nhiều bằng chứng ủng hộ khả năng gây bệnh, nhưng dữ liệu tần suất ở quần thể Đông Á và đặc biệt là KHV đặt ra những câu hỏi quan trọng về mức độ thâm nhập và ảnh hưởng chức năng của biến thể.

Omicslab ACMG/AMP v2026.1 hiện phân loại biến thể này là VUS, tương đồng với ClinVar, VarSome và Franklin, nhưng khác với kết quả Pathogenic từ GeneBe và bản gửi của Gene Solutions.

VUS không có nghĩa biến thể không gây bệnh. Nó phản ánh việc bằng chứng hiện tại chưa đủ để giải quyết xung đột giữa khả năng gây bệnh và dữ liệu quần thể.

Trường hợp này cho thấy Việt Nam cần thêm dữ liệu hệ gen và kiểu hình của người bản địa để xây dựng các đặc tả ACMG/AMP phù hợp hơn.

**Một hệ thống phân loại biến thể tốt không chỉ cần hiểu biến thể ảnh hưởng đến protein như thế nào, mà còn phải biết biến thể đó phổ biến đến đâu và có ý nghĩa gì trong chính quần thể bệnh nhân.**

:::info
**Ghi chú dữ liệu.** Tần suất biến thể lấy từ gnomAD v4 và 1000 Genomes Project (truy cập tháng 12/2026); ClinVar và kết quả công cụ là ảnh chụp tại một thời điểm và thay đổi theo bản phát hành. Kết quả Omicslab v2026.1 là ảnh chụp và có thể thay đổi theo cập nhật. Thử nghiệm chức năng là mô hình nấm men; mẫu KHV nhỏ và không phải đoàn hệ bệnh; các thể đồng hợp tử trong gnomAD chưa được đánh giá kiểu hình. Kết quả hiện tại là VUS, không phải phân loại cuối cùng; bài viết không phải tư vấn y khoa hay phân loại đồng thuận.
:::
