---
slug: amplicon-panels
title: "Panel amplicon cho thalassemia: gap-PCR, NIPT và giới hạn của reads ngắn"
description: "Thalassemia là một trong những trường hợp rõ nhất cho panel mục tiêu: một số ít đột biến mất đoạn và đột biến điểm giải thích phần lớn người mang gen, và cùng các locus đó có thể đọc từ DNA máu hoặc từ cell-free DNA đã lấy cho NIPT. Bài viết theo một chương trình sàng lọc tại Việt Nam, những biến thể mà reads ngắn xử lý kém, và nơi long read xứng đáng với chi phí cao hơn."
authors: [vieomics]
tags: [sequencing, clinical-genomics, article]
image: ./imgs/amplicon-panels-cover.jpg
---

:::info
Panel amplicon mục tiêu khuếch đại một tập locus xác định và chỉ giải trình tự các sản phẩm đó. Với thalassemia, thiết kế này thuận lợi một cách đặc biệt: một số ít đột biến mất đoạn và đột biến điểm giải thích phần lớn người mang gen, tần suất người mang gen đủ cao để biện minh cho sàng lọc quần thể, và cùng các locus đó có thể đọc từ DNA máu hoặc từ cell-free DNA đã lấy cho NIPT. Thiết kế này cũng cho thấy nơi reads ngắn dừng lại — các gene globin gần như giống hệt nhau, điểm gãy không điển hình, gene lai — và nơi giải trình tự long read giải quyết được điều panel không làm được, với chi phí mỗi mẫu cao hơn.
:::

## Vì sao thalassemia phù hợp với panel mục tiêu

Trong một nghiên cứu trên 5.880 thai phụ Việt Nam, 13,13% là người mang gen thalassemia: 7,82% mang α-thalassemia, 5,31% mang β-thalassemia và 0,63% mang cả hai (Lam và cộng sự, 2022). Phần lớn gánh nặng α-thalassemia là dạng mất đoạn — 80% số người mang α-thalassemia — và hai mất đoạn, --SEA (55,0% số người mang α-thalassemia) và -α3.7 (14,0%), chiếm phần lớn, tiếp theo là -α4.2 với 9,8%. Về phía β, Hb E giải thích 67,6% số người mang gen, sau đó là các biến thể ở codon 17, codon 41/42 và codon 71/72. Các biến thể này cũng chiếm ưu thế ở trẻ bệnh: trong 1.240 trẻ dưới 10 tuổi điều trị tại Hà Nội, --SEA chiếm 49,83% allele α0 và Hb CS chiếm 31,53% biến thể α+, với -α3.7 ở 8,47% (Nguyen và cộng sự, 2026). Một panel phủ các locus này tiếp cận được phần lớn người mang gen trong quần thể này, và đó là điều làm cho thiết kế mục tiêu có chi phí chấp nhận được ở quy mô lớn.

## Gap-PCR, multiplex và bước giải trình tự

Gap-PCR định type mất đoạn dựa trên điểm gãy. Primer nằm hai bên điểm nối: mất đoạn làm thay đổi khoảng cách giữa hai primer, nên kích thước sản phẩm nhận diện allele, và khi đoạn bình thường quá dài để khuếch đại thì chỉ allele bị mất mới cho sản phẩm. Có thể multiplex nhiều cặp primer trong một phản ứng, nên các mất đoạn phổ biến được đọc từ một gel. Giới hạn nằm ngay trong thiết kế: xét nghiệm chỉ nhận ra các điểm nối mà nó được tạo để nhận, và một mất đoạn với điểm gãy khác sẽ không cho sản phẩm, chứ không cho một sản phẩm khác.

Đột biến điểm cần trình tự. Chương trình tại Việt Nam kết hợp gap-PCR với giải trình tự thế hệ mới có mục tiêu: gel định type các mất đoạn, còn reads trên các gene globin định type Hb Westmead, Hb Constant Spring và các đột biến β-globin (Lam và cộng sự, 2022). Không nửa nào phủ nửa kia. Gap-PCR không đọc được đột biến điểm β-globin, và một panel reads ngắn không định type đáng tin cậy một mất đoạn làm mất vị trí primer. Trong nhóm trẻ bệnh, các mẫu âm tính hoặc chỉ mang một biến thể dị hợp sau PCR được chuyển sang giải trình tự Sanger — panel mục tiêu là bước đầu, không phải genotype hoàn chỉnh (Nguyen và cộng sự, 2026).

![Cụm gene α-globin trên nhiễm sắc thể 16, với phạm vi gần đúng của các mất đoạn --THAI, --SEA, -α4.2 và -α3.7 và 66 bin dùng cho mô hình cfDNA](./imgs/thalassemia-alpha-cluster-deletions.jpg)

*Hình 1 — Cụm α-globin và các mất đoạn mà một panel thalassemia phải định type. Các thanh đánh dấu phạm vi gần đúng của --THAI, --SEA, -α4.2 và -α3.7, kèm tần suất allele từ nhóm thai phụ Việt Nam; các đoạn màu xanh bên dưới là 66 bin mà mô hình cfDNA trong cùng nghiên cứu sử dụng. Vì các mất đoạn chồng lấn nhưng khác điểm gãy, chính điểm nối là thứ nhận diện từng loại. Từ Doan và cộng sự (2022), Hình 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC9363435](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363435/figure/Fig2/); giữ nguyên.*

## Tái sử dụng mẫu NIPT

NIPT đã tách cell-free DNA từ huyết tương mẹ. DNA đó chứa các locus globin của mẹ, nên một xét nghiệm mục tiêu trên cụm α-globin có thể hỏi liệu mẹ có mang một trong các mất đoạn phổ biến hay không — không phải liệu thai nhi có thừa hưởng hay không. Trong 68.885 thai phụ Việt Nam, 7,76% mang một mất đoạn α-thalassemia theo gap-PCR; một mô hình hai tầng huấn luyện trên giải trình tự mục tiêu cụm HBA trong cfDNA đạt F1 97,14–99,55% cho ba kiểu gene phổ biến và 94,74% cho các kiểu hiếm hơn (Doan và cộng sự, 2022). Lợi ích thực tế là tình trạng mang gen đến từ một mẫu vốn đã được lấy để sàng lọc lệch bội. Cả hai nghiên cứu đến từ cùng một nhóm tại Việt Nam (Gene Solutions), nên nghiên cứu sau mở rộng nghiên cứu trước chứ không phải một lần lặp lại độc lập.

Đó là phát hiện người mẹ mang gen, không phải định genotype thai nhi, và khác biệt này quan trọng. Suy ra genotype thai nhi từ cfDNA đòi hỏi liều haplotype tương đối hoặc một cách khác để tách phân tử của thai khỏi phân tử của mẹ, và vẫn là xét nghiệm nghiên cứu cần xác nhận xâm lấn. Một báo cáo trình bày kết quả thalassemia dựa trên NIPT như chẩn đoán thai nhi sẽ nói quá điều dữ liệu ủng hộ.

![Quy trình xét nghiệm cfDNA: DNA hệ gen cho gap-PCR và cell-free DNA cho giải trình tự mục tiêu, với mô hình huấn luyện trên 6.417 mẫu](./imgs/thalassemia-nipt-workflow.jpg)

*Hình 2 — Quy trình phía sau xét nghiệm đó: DNA hệ gen từ máu được sàng lọc bằng gap-PCR, cell-free DNA từ cùng mẫu được giải trình tự trên cụm α-globin, và hai kết quả đưa vào một mô hình huấn luyện trên 6.417 mẫu. Đầu ra là genotype của mẹ, và đó là lý do kết quả này là sàng lọc người mang gen chứ không phải chẩn đoán thai nhi. Từ Doan và cộng sự (2022), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC9363435](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363435/figure/Fig1/); giữ nguyên.*

## Nơi reads ngắn dừng lại

Ba tình huống đánh bại thiết kế reads ngắn. Thứ nhất là chính cụm α-globin: HBA1 và HBA2 gần như giống hệt nhau, nên reads ngắn map mơ hồ giữa hai gene, và một biến thể hay một gene lai có thể bị gán nhầm sang bản sao kia. Allele HKαα, một tái sắp xếp phức tạp mang cả điểm nối -α3.7 và αααanti4.2, bị đọc như -α3.7 thông thường bởi các xét nghiệm quy ước; một phân tích lại năm 2026 trên 58 ca trước đó được gọi là -α3.7/αα tìm thấy một allele HKαα, và một sàng lọc long read tiến cứu trên 3.534 người tìm thấy 15 ca (0,42%) (Lin và cộng sự, 2026). Thứ hai là điểm gãy không điển hình: primer gap-PCR khớp với các điểm nối phổ biến, và một mất đoạn mới sẽ không cho sản phẩm, bị đọc là "không phải mất đoạn đó" thay vì "một thứ khác". Một báo cáo ca trước sinh năm 2026 tìm thấy một mất đoạn HBB mới dài 3,4 kb bằng giải trình tự nanopore — loại mất đoạn mà không panel gap-PCR nào có cặp primer cho nó, và một panel reads ngắn chỉ có thể suy ra từ độ sâu nếu phủ vùng đó (Zhong và cộng sự, 2026). Thứ ba là pha và cụm β-globin: panel đọc được biến thể nhưng không biết biến thể nằm trên nhiễm sắc thể nào, và các mất đoạn lớn ở cụm β hay tái sắp xếp HPFH có thể làm mất vị trí primer hoặc nằm ngoài amplicon.

## Long read bổ sung gì

Một nghiên cứu Thái Lan năm 2026 đưa 63 mẫu đã biết genotype qua long-amplicon PCR multiplex và giải trình tự nanopore cho HBA1, HBA2, HBB và G6PD. Nghiên cứu báo cáo tương đồng 100% với PCR quy ước và Sanger, 39 biến thể riêng biệt, và phân giải đúng các vùng tương đồng HBA1/HBA2 cùng kiểu đồng thừa hưởng nhiều locus (Rujirachaivej và cộng sự, 2026). Một long read bắc qua cả đoạn lặp và điểm gãy, nên mất đoạn, gene lai và pha của biến thể được đọc từ một phân tử thay vì suy ra từ độ sâu hay từ một xét nghiệm điểm nối.

![Các alignment long read trên cụm α-globin: mất đoạn hiện thành khoảng trống, còn đột biến điểm trong HBA1 và HBA2 được đọc trực tiếp](./imgs/thalassemia-longread-igv.jpg)

*Hình 3 — Long read trên cụm α-globin. Ở panel A, các mất đoạn hiện thành khoảng trống trong các read đã align (--SEA, -α3.7, -α4.2, --THAI, --FIL), và độ dài mỗi khoảng trống cho thấy đoạn nào bị mất; panel B và C cho thấy các đột biến điểm trong HBA1 và HBA2 được đọc trực tiếp trên cùng các phân tử. Đây là độ phân giải mà một panel reads ngắn không thể cho tại locus tương đồng này. Từ Rujirachaivej và cộng sự (2026), Hình 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC13475388](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475388/); giữ nguyên.*

## Chi phí, và mỗi xét nghiệm phù hợp ở đâu

Sự đánh đổi không cân bằng ở quy mô quần thể. Gap-PCR và một panel NGS mục tiêu nhỏ có chi phí mỗi mẫu thấp, chạy multiplex và trả về các biến thể giải thích phần lớn người mang gen; giải trình tự long read tốn hơn mỗi mẫu và có thông lượng thấp hơn. Điều đó làm cho long read trở thành xét nghiệm phản xạ thay vì xét nghiệm đầu tay. Theo cách đọc ở đây, con đường hợp lý là gap-PCR cộng NGS mục tiêu cho sàng lọc người mang gen và cho mẫu NIPT, còn long read cho những ca mà tuyến đầu không giải quyết được: nghi ngờ gene lai, điểm gãy không điển hình, tái sắp xếp phức tạp, hoặc một ca trước sinh mà pha làm thay đổi cách diễn giải. Nghiên cứu Thái Lan ủng hộ việc dùng ở tuyến hai đó; nó không phải lập luận để thay thế tuyến đầu.

> **Cập nhật (tháng 12/2026).** Một thiết kế long read theo hướng gọi biến thể trước giờ đã có thể đánh giá cho khoảng trống coding-exon ở trên; quy trình amplicon long read được mô tả trong [nf-variants](/blogs/nf-variants). Lập luận về chi phí trong mục này vẫn đúng cho gap-PCR cộng panel NGS nhỏ ở quy mô quần thể.

## Trên nền tảng

Các panel mục tiêu được xử lý như job phân tích: độ sâu từng amplicon, biến thể ở vị trí primer và các lệnh gọi mất đoạn được giữ cùng metadata mẫu. Với panel mục tiêu, `nf-variants` bao phủ việc gọi SNV/indel, CNV và biến thể cấu trúc với chú giải ACMG/AMP trên dữ liệu Illumina, ONT và MGI; xem [nf-variants](/blogs/nf-variants) để biết quy trình amplicon long read và ứng dụng trong sàng lọc thalassemia.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Lam TT, Nguyen DT, Le QT, Nguyen DA, Hoang DTT, Nguyen HD, và cộng sự. Combined gap-polymerase chain reaction and targeted next-generation sequencing improve α- and β-thalassemia carrier screening in pregnant women in Vietnam. *Hemoglobin.* 2022;46(4):233–239. [doi:10.1080/03630269.2022.2096461](https://doi.org/10.1080/03630269.2022.2096461)
- Doan PL, Nguyen DA, Le QT, Hoang DTT, Nguyen HD, Nguyen CC, và cộng sự. Detection of maternal carriers of common α-thalassemia deletions from cell-free DNA. *Scientific Reports.* 2022;12:13581. [doi:10.1038/s41598-022-17718-7](https://doi.org/10.1038/s41598-022-17718-7)
- Rujirachaivej P, Phermthong P, Rattanakoch P, Treeravatananon L, Saelee N, Chaweewattanaskul S, và cộng sự. Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing: genetic complexity and heterogeneity in Thailand. *PeerJ.* 2026;14:e21605. [doi:10.7717/peerj.21605](https://doi.org/10.7717/peerj.21605)
- Lin R, Yu W, Wu Y, Wu A, Du Q, Lu Y, và cộng sự. Accurate genetic diagnosis of HKαα by using long read sequencing facilitates effective thalassemia carrier screening. *Frontiers in Genetics.* 2026;17:1960838. [doi:10.3389/fgene.2026.1960838](https://doi.org/10.3389/fgene.2026.1960838)
- Nguyen ND, Nguyen HT, Nguyen TC, Phi TNA, Nguyen TTH, Le TTH, và cộng sự. Subtype distribution and mutation spectrum of thalassemia in children under 10 years in Northern Vietnam. *Mediterranean Journal of Hematology and Infectious Diseases.* 2026;18(1):e2026002. [doi:10.4084/mjhid.2026.002](https://doi.org/10.4084/mjhid.2026.002)
- Zhong L, Huang X, Li Y, Zhang R. Nanopore long-read sequencing reveals a novel 3.4-kb HBB deletion causing β-thalassemia in prenatal diagnosis: a case report. *QJM.* 2026;119(5):428–429. [doi:10.1093/qjmed/hcag016](https://doi.org/10.1093/qjmed/hcag016)
