---
slug: nf-variants
title: "nf-variants: gọi biến thể amplicon long read cho sàng lọc thalassemia"
description: "Quy trình amplicon mục tiêu biến read dài ONT thành lệnh gọi biến thể nhỏ và số bản sao, chú giải ACMG/AMP và báo cáo người mang gen — và vì sao thiết kế toàn gen lại quan trọng trong sàng lọc thalassemia."
tags: [variant, product, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-hbb-panel-gap.png
updated: 2026-12-05
citations:
  - https://doi.org/10.7717/peerj.21605
  - https://doi.org/10.4084/mjhid.2026.002
  - https://doi.org/10.1007/s11033-021-07062-w
  - https://doi.org/10.1080/03630269.2022.2096461
  - https://doi.org/10.34297/AJBSR.2021.13.001842
---

:::info
`nf-variants` là pipeline một đầu mối cho phân tích biến thể mục tiêu. Pipeline làm việc với nhiều loại mẫu và thiết kế giải trình tự, từ panel short read đến amplicon long read, và đi từ gọi biến thể đến phân loại ACMG/AMP và báo cáo.

Trong bài này, chúng tôi giới thiệu ứng dụng của `nf-variants` trong sàng lọc thalassemia, tập trung vào khoảng trống mà long read có thể lấp: các biến thể intron, indel và mất đoạn ở những vùng mà short read khó hoặc không thể phân giải.
:::

## nf-variants là giải pháp end-to-end cho gọi biến thể với OMX-1

Trong một phòng thí nghiệm thông thường, quy trình vận hành khá đơn giản: kỹ thuật viên chuẩn bị mẫu, nạp vào máy giải trình tự, sau đó dữ liệu thô sẽ được xử lý tự động qua bộ phân tích đóng gói sẵn đi kèm máy để xuất ra báo cáo cuối cùng. Quy trình khép kín này rất quen thuộc và phát huy hiệu quả khi xét nghiệm, định dạng báo cáo cũng như nhu cầu thực tế tại đơn vị hoàn toàn khớp với những gì nhà cung cấp đã thiết kế sẵn.

Khi phòng lab cần mở rộng thêm assay hoặc phân tích mới, phần mềm đi kèm của hãng thường bộc lộ hai điểm nghẽn:

- **Chi phí phần mềm phát sinh ngoài hóa chất:** Các khoản phí bản quyền, pipeline hay gói phân tích có thể đội lên riêng biệt, không nằm gọn trong chi phí vật tư tiêu hao thường lệ.
- **Mã nguồn đóng, cập nhật chậm và khó tùy biến cho thị trường Việt Nam:** Phần mềm của hãng khó can thiệp sâu và cập nhật chậm, gây vướng khi lab muốn thêm phân tích mới hoặc đáp ứng nhu cầu đặc thù tại Việt Nam như xuất báo cáo tiếng Việt và tối ưu cho bối cảnh lâm sàng người Việt.

OMX-1 giải quyết trực tiếp hai điểm nghẽn này:

- **Nền tảng mở đa ứng dụng, kiểm soát chi phí phần mềm:** Là máy chủ đặt tại chỗ kết nối trực tiếp với máy giải trình tự và NAS, OMX-1 vận hành trọn bộ nền tảng phân tích mở trong mạng nội bộ — hỗ trợ đa dạng quy trình từ phân tích biến thể (`nf-variants`) đến các bài toán chuyên sâu khác. Lab chủ động mở rộng assay mới mà không bị khóa cứng hay đội phí bản quyền phần mềm theo từng xét nghiệm của hãng.
- **Tùy biến sát lâm sàng Việt Nam và hỗ trợ tận nơi:** Hệ thống tích hợp cơ sở dữ liệu biến thể bản địa, xuất trực tiếp báo cáo tiếng Việt theo chuẩn từng đơn vị. Với đội ngũ kỹ thuật của Omicslab tại Việt Nam, OMX-1 được cập nhật cơ sở dữ liệu định kỳ và tinh chỉnh cấu hình trực tiếp khi lab triển khai ứng dụng mới (Hình 1).

![nf-variants chạy cục bộ trên OMX-1](./imgs/nf-variants-omx1.png)

*Hình 1 — `nf-variants` chạy cục bộ trên OMX-1. Read từ máy giải trình tự đi vào NAS nội bộ, `nf-variants` tạo báo cáo trên OMX-1, và người dùng mở báo cáo trong giao diện platform từ laptop hoặc desktop trong mạng nội bộ của lab.*

## Ứng dụng gọi đột biến trong lâm sàng tại Việt Nam

Báo cáo biến thể chỉ thực sự có giá trị khi phục vụ trực tiếp cho quyết định lâm sàng. Điển hình là trường hợp hai vợ chồng hoàn toàn khỏe mạnh đang điều trị hiếm muộn (IVF), nhưng trong gia đình có người thân mắc bệnh di truyền; họ cần sàng lọc gen thể lặn ở cả hai người để đánh giá nguy cơ di truyền cho con, từ đó chủ động làm PGT chọn phôi khỏe mạnh nếu cả hai cùng mang gen bệnh.

Thalassemia di truyền theo kiểu lặn trên nhiễm sắc thể thường. Nếu cả bố và mẹ đều là người mang gen (dị hợp tử), mỗi người có một allele bệnh và một allele bình thường. Mỗi lần sinh, con có 25% khả năng nhận cả hai allele bệnh (mắc bệnh), 50% khả năng nhận một allele bệnh (người mang gen như bố mẹ) và 25% khả năng nhận cả hai allele bình thường. Khi cả hai vợ chồng cùng mang gen, PGT có thể giúp chọn phôi không mang cả hai allele bệnh để chuyển vào tử cung.

![Di truyền lặn trên nhiễm sắc thể thường](./imgs/autosomal-recessive-inheritance-niddk.jpg)

*Hình 2 — Di truyền lặn trên nhiễm sắc thể thường. Khi cả bố và mẹ đều là người mang gen, mỗi lần sinh con có 25% khả năng mắc bệnh, 50% khả năng mang gen và 25% khả năng không mang gen. Nguồn: National Institute of Diabetes and Digestive and Kidney Diseases, National Institutes of Health.*

Trong thực tế, gọi biến thể bắt đầu bằng việc align: read của bệnh nhân được map lên hệ gen tham chiếu, và các base tại mỗi vị trí được so sánh. Một base khác với tham chiếu là một SNP ứng viên; nếu thay đổi đó đã được biết là gây bệnh, nó trở thành biến thể gây bệnh trong báo cáo.

![Read được align lên hệ gen tham chiếu](./imgs/nf-variants-hbb-panel-gap.png)

*Hình 3 — Cách một biến thể được gọi từ read. Read của bệnh nhân (xanh) được align lên hệ gen tham chiếu; track xám là tập long read trên cùng vùng. Vị trí mà read khác tham chiếu là một biến thể ứng viên. Cùng khung nhìn này cũng cho thấy vùng mà panel chỉ phủ exon không có độ phủ.*

Ví dụ PGT cũng cho thấy vì sao một lệnh gọi biến thể chính xác lại quan trọng. Với một cặp có nguy cơ sinh con bị thalassemia thể nặng, phòng PGT cần biết chính xác biến thể của bố và mẹ để thiết kế xét nghiệm phôi. Nếu một người mang βIVS2-654 (HBB:c.316-197C>T) — biến thể nằm trong intron 2 — một panel chỉ phủ exon có thể không đọc tới vị trí này; biến thể có thể không có trong báo cáo, và nguy cơ của cặp vợ chồng có thể bị đánh giá thấp. Với long-read toàn gen HBB, biến thể được gọi trực tiếp, và báo cáo có thể cung cấp biến thể, kiểu hợp tử và pha cho phòng PGT.

Điều tương tự áp dụng cho mất đoạn α-globin: phòng PGT cần biết mất đoạn nào, kiểu hợp tử và điểm gãy để thiết kế phản ứng. Báo cáo biến thể đưa các thông tin này về cùng một chỗ, bằng tiếng Việt, để bác sĩ lâm sàng và phòng PGT cùng đọc.

Cần phân biệt vai trò: báo cáo biến thể là đầu vào cho quyết định lâm sàng; PGT là một quy trình riêng của phòng IVF/PGT, cần kiểm chứng và tư vấn di truyền độc lập. Báo cáo biến thể không thay thế quy trình PGT, nhưng nếu báo cáo bỏ sót biến thể thì quyết định phía sau cũng thiếu thông tin.

## nf-variants: sàng lọc thalassemia với long read ONT

Báo cáo nêu biến thể, không chỉ một biểu đồ độ phủ. Trong ví dụ, HBB:c.316-197C>T (βIVS2-654) được báo cáo là dị hợp tử và gây bệnh.

Panel short read chỉ phủ exon; tại vị trí intron này, độ phủ là 0×. Track long read toàn gen HBB phủ cùng vị trí ở 300× và đọc trực tiếp allele A. Đó là khác biệt mà báo cáo ghi lại: assay short read không phủ được intron, còn long read thì có.

| Chỉ số | Panel short read chỉ phủ exon | Long read toàn gen HBB |
| --- | ---: | ---: |
| Độ phủ tại HBB:c.316-197C>T | 0× | 300× |
| Allele | không đọc được | A |

![Phóng to tại HBB c.316-197C>T: short read dừng trước biến thể](./imgs/nf-variants-hbb-ivs2-654.png)

*Hình 4 — Phóng to tại HBB:c.316-197C>T (βIVS2-654). Độ phủ short read dừng ở ranh giới exon 3 và bằng 0× tại biến thể; track long read trải qua intron 2.*

Biến thể không mã hóa HBB không hiếm ở Việt Nam: HBB:c.-78A>G chiếm 57 allele (2,56%) và HBB:c.316-197C>T chiếm 18 allele (0,81%) trong 1.240 trẻ em ở miền Bắc Việt Nam (Nguyen et al., 2026). Một cohort ONT 63 mẫu trên HBA1, HBA2, HBB và G6PD báo cáo 100% tương đồng với gap-PCR, allele-specific PCR và Sanger sequencing (Rujirachaivej et al., 2026). Chúng tôi đã kiểm chứng quy trình trên bộ dữ liệu Thái Lan và thu được kết quả tương tự cohort đã công bố.

Bước tiếp theo là phân loại. `nf-variants` dùng tiêu chí ACMG/AMP v2026.1, được phát triển nội bộ. Cách triển khai được xây dựng để có thể so sánh với Varsome, Franklin và Genebe; [bài tiếp theo](/blogs) (sắp ra mắt) sẽ trình bày quy trình phân loại và phần so sánh. Trợ lý quyết định lâm sàng giữ phân loại ACMG/AMP theo tiêu chí của Omicslab và mức gây bệnh của ClinVar cạnh nhau, để khi hai bên khác nhau, bác sĩ thấy cả hai và bằng chứng phía sau thay vì một nhãn gộp duy nhất.

:::info
**Đánh giá nf-variants trên panel của bạn.** `nf-variants` đã sẵn sàng để đánh giá và triển khai. [Liên hệ](/contact) để trao đổi về vùng đích của panel, bộ gen tham chiếu và bộ kiểm chứng.
:::

## Tài liệu tham khảo

- Rujirachaivej P, Phermthong P, Rattanakoch P, Treeravatananon L, Saelee N, Chaweewattanaskul S, et al. Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing: genetic complexity and heterogeneity in Thailand. *PeerJ.* 2026;14:e21605. [doi:10.7717/peerj.21605](https://doi.org/10.7717/peerj.21605)
- Nguyen ND, Nguyen HT, Nguyen TC, Phi TNA, Nguyen TTH, Le TTH, et al. Subtype distribution and mutation spectrum of thalassemia in children under 10 years in Northern Vietnam. *Mediterranean Journal of Hematology and Infectious Diseases.* 2026;18(1):e2026002. [doi:10.4084/mjhid.2026.002](https://doi.org/10.4084/mjhid.2026.002)
- Xinh PT, Chuong HQ, Ha NTT, Tram HDB, Dong CV, Thanh LVH, et al. Spectrum of *HBB* gene mutations among 696 β-thalassemia patients and carriers in Southern Vietnam. *Molecular Biology Reports.* 2022;49(4):2601–2606. [doi:10.1007/s11033-021-07062-w](https://doi.org/10.1007/s11033-021-07062-w)
- Lam TT, Nguyen DT, Le QT, Nguyen DA, Hoang DTT, Nguyen HD, et al. Combined gap-polymerase chain reaction and targeted next-generation sequencing improve α- and β-thalassemia carrier screening in pregnant women in Vietnam. *Hemoglobin.* 2022;46(4):233–239. [doi:10.1080/03630269.2022.2096461](https://doi.org/10.1080/03630269.2022.2096461)
- Ngo TA, Ly TTH, Nguyen VH, Ngo DN, Nguyen TPM, Ngo TTN. A compound heterozygous *HBB*: c.79G>A associated with *HBB*: c.-78A>G mutation of the *HBB* gene leading to β-thalassemia intermedia in a Vietnamese patient: a case study. *American Journal of Biomedical Science & Research.* 2021;13(2):124–128. [doi:10.34297/AJBSR.2021.13.001842](https://doi.org/10.34297/AJBSR.2021.13.001842)

Để xem bối cảnh rộng hơn về gap-PCR, NIPT và giới hạn của panel thalassemia short read, xem [Amplicon panel cho thalassemia](/blogs/amplicon-panels).
