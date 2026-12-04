---
slug: metagenomic-pathogen-detection
title: "Phát hiện tác nhân gây bệnh bằng metagenomics"
description: "Metagenomic sequencing có thể tìm cả tác nhân đã biết và ngoài dự kiến trong một lần chạy, nhưng một phát hiện trước hết là nhận định về tương đồng trình tự. Bài viết mô tả hai hướng chính — phân loại theo read và tái tạo theo assembly — và cách cân nhắc một kết quả."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenomic-pathogen-detection-cover.jpg
---

:::info
Metagenomic sequencing sequences toàn bộ trong mẫu rồi mới hỏi có gì, nên nó phát hiện được những tác nhân không được nhắm đến từ đầu. Bài viết mô tả hai hướng chính — phân loại theo read và tái tạo theo assembly — và các bước kiểm tra được áp dụng trước khi coi một báo cáo là phát hiện thay vì artefact.
:::

## Phát hiện theo read

Bước đầu thường là phân loại read theo cơ sở dữ liệu: các công cụ như Kraken 2 hay Centrifuge gán mỗi read cho một taxon, và độ phủ genome của một tác nhân được tóm tắt thành số read [4]. Kết quả phụ thuộc nhiều vào cơ sở dữ liệu, kích thước và nội dung của nó, nên phiên bản database cần đi kèm kết quả. Kết quả trá hình là chuyện thường gặp: vùng lặp phức tạp thấp, gene bảo thủ và trình tự tham chiếu gán nhãn sai đều tạo ra read phân loại trông hợp lý nhưng ít ý nghĩa. Một read hay vài read gán cho một chi là gợi ý, không phải phát hiện.

## Từ read đến genome

Khi read đủ nhiều, assembly có thể tái tạo contig và với đủ coverage, genome gần đầy đủ hoặc genome lắp ráp từ metagenome (MAG). Các công cụ binning như MetaBAT 2 nhóm contig thành genome theo coverage và thành phần [1], các quy trình như metaWRAP kết hợp binning, tinh chỉnh và đánh giá [2]. Việc phần mềm tái hiện thực tế tốt đến đâu không phải câu hỏi mở mà đã được benchmark — đánh giá CAMI đo lường các công cụ assembly, binning và profiling trên cộng đồng mô phỏng và thật có thành phần đã biết [3]. Đi từ read đến genome đổi loại bằng chứng: genome tái tạo cho phép kiểm tra gene, đột biến và độ đầy đủ theo cách mà số read không làm được.

## Cân nhắc một phát hiện

Một phát hiện metagenomic được coi là đáng tin hơn khi nhiều tín hiệu độc lập khớp nhau: read phủ phần lớn genome thay vì một locus duy nhất, coverage nhất quán với sinh vật thật thay vì nhiễm bẩn, và mức có trong đối chứng âm thấp hơn nhiều. Gán taxon không tự nói lên khả năng sống, mức độ dư thừa tương đối, hay liên quan đến câu hỏi lâm sàng. Những suy diễn đó cần bằng chứng riêng — xét nghiệm định lượng, nuôi cấy hoặc bối cảnh lâm sàng — và sequencing không thay thế được. Khoảng cách giữa một tín hiệu metagenomic và một phát hiện được xác nhận lớn đến đâu đã được đo: trong 204 mẫu dịch não tủy của bệnh nhân nghi nhiễm hệ thần kinh trung ương tại Việt Nam, metagenomic sequencing báo cáo một virus ở 107 mẫu, và 30 trong số 204 mẫu được xác nhận bằng PCR chuyên biệt [6].

![Sơ đồ luồng một nỗ lực phát hiện metagenomic: 841 bệnh nhân nghi nhiễm hệ thần kinh trung ương tại Việt Nam, chẩn đoán thường quy xác định được nguyên nhân ở 232 ca, 609 ca chưa rõ nguyên nhân, và 204 trong số đó được chọn cho mNGS](./imgs/metagenomic-csf-mngs-selection-flow.jpg)

*Hình 1 — Cách phía mẫu của một nỗ lực phát hiện metagenomic được dựng lên khi chẩn đoán thường quy dừng lại: trong 841 bệnh nhân nghi nhiễm hệ thần kinh trung ương nhập tại 4 trong 7 bệnh viện tỉnh ở Việt Nam (tháng 12/2012–tháng 10/2016), chẩn đoán thường quy — nuôi cấy, PCR vi khuẩn/virus và ELISA viêm não Nhật Bản/dengue — xác định được nguyên nhân ở 232 ca (28%) và 609 ca (72%) vẫn chưa rõ nguyên nhân, trong đó 204 ca (dịch trắng huyết >5 tế bào/mm³, ngày ốm ≤5) được chọn cho mNGS; bản đồ bên trong cho biết nơi lấy mẫu. Từ [Anh và cộng sự (2021), *Emerging Infectious Diseases* 27(1):205–213](https://doi.org/10.3201/eid2701.202723), file hình qua [PMC7774551](https://pmc.ncbi.nlm.nih.gov/articles/PMC7774551/figure/F1/); tác giả Anh NT và cộng sự; giấy phép ghi trong bài là tác phẩm của Chính phủ Hoa Kỳ, thuộc [giấy phép công cộng](https://pmc.ncbi.nlm.nih.gov/articles/PMC7774551/); giữ nguyên.*

| Tín hiệu | Cách đọc hợp lý |
|---|---|
| Read phân bố trên phần lớn genome | Phát hiện sinh vật đó là hợp lý |
| Vài read trên một locus | Gợi ý; kiểm tra database và vùng đó |
| Có ở mức tương đương trong đối chứng âm | Có khả năng nhiễm bẩn hoặc gắn với thuốc thử |
| Genome lắp ráp coverage đều | Bằng chứng trình tự mạnh; sinh học vẫn cần xét nghiệm khác |

*Bảng 1 — Cách đọc các nhóm kết quả phát hiện metagenomic thường gặp.*

## Trên nền tảng

nf-core/mag phủ hướng thứ hai — lọc read ký chủ, assembly, binning và tinh chỉnh genome — cho mẫu metagenomic [5]. Trên Omicslab, quy trình chạy như tác vụ phân tích trên dữ liệu riêng, phiên bản database được lưu cùng kết quả để một phát hiện có thể truy vết về những gì thực sự được tìm kiếm.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics tác nhân gây bệnh trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Kang DD và cộng sự (2019), *PeerJ* 7:e7359 — [doi:10.7717/peerj.7359](https://doi.org/10.7717/peerj.7359)
- Uritskiy GV, DiRuggiero J, Taylor J (2018), *Microbiome* 6(1):158 — [doi:10.1186/s40168-018-0541-1](https://doi.org/10.1186/s40168-018-0541-1)
- Sczyrba A và cộng sự (2017), *Nature Methods* 14(11):1063–1071 — [doi:10.1038/nmeth.4458](https://doi.org/10.1038/nmeth.4458)
- Chiu CY, Miller SA (2019), *Nature Reviews Genetics* 20(6):341–355 — [doi:10.1038/s41576-019-0113-7](https://doi.org/10.1038/s41576-019-0113-7)
- `nf-core/mag` — [nf-co.re/mag](https://nf-co.re/mag)
- Anh NT và cộng sự (2021), *Emerging Infectious Diseases* 27(1):205–213 — [doi:10.3201/eid2701.202723](https://doi.org/10.3201/eid2701.202723)
