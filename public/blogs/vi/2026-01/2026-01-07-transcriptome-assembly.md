---
slug: transcriptome-assembly
title: "Ghép transcriptome khi không có reference"
description: "Ghép transcriptome de novo cho cây trồng không có hệ gen tham chiếu: Trinity dựng transcript từ reads như thế nào, lựa chọn k-mer và độ phủ thay đổi gì, và cách đánh giá một assembly khi không có reference để so sánh."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/transcriptome-assembly-cover.jpg
---

:::info
Khi một loài chưa có hệ gen tham chiếu — nhiều cây trồng nhỏ, loài dại gần và các sinh vật không phải model nằm trong nhóm này — reads RNA-seq vẫn có thể được ghép thành một transcriptome. Trinity, do Grabherr và cộng sự công bố năm 2011, đã đưa việc này thành quy trình thường quy: reads được phân nhóm theo k-mer, ghép theo nhóm, và transcript được dựng lại từ thông tin đọc cặp. Phương pháp trả về một tập contig ứng với các transcript đang được biểu hiện, không có vị trí nhiễm sắc thể và không có thước đo trực tiếp cho mức độ hoàn chỉnh. Bài viết điểm qua những quyết định hình thành kết quả đó.
:::

## Những gì assembly quyết định trước khi nhìn kết quả

Ghép de novo dựng transcript từ thông tin chồng lấn của reads, nên chất lượng được quyết định bởi chính reads: lựa chọn mô quyết định gene nào xuất hiện, độ sâu quyết định phần nào của từng transcript có thể phục hồi, và chất lượng thư viện quyết định độ tin cậy của bằng chứng chồng lấn. Một pool nhiều mô — rễ, lá, hoa, quả trong cùng một lần chạy — thường là đích, vì không mô nào biểu hiện quá một phần nhỏ của transcriptome. Reads ghép nhưng cắt kém mang nhiều lỗi vào graph hơn mức assembler sửa được ở phía sau.

Pool nhiều mô và chạy assembler ở tham số mặc định vẫn là cách làm phổ biến khi loài chưa có hệ gen. Cui và cộng sự tạo ra cái mà nhóm tự mô tả là tập dữ liệu transcriptome đầu tiên cho *Camellia cucphuongensis*, một loài tràm vàng được ghi nhận ở Vườn quốc gia Cúc Phương (Ninh Bình) và các huyện Tân Lạc, Lạc Thuỷ (Phú Thọ), Việt Nam: RNA từ lá, thân và rễ của bốn cá thể hoang dã lấy tại Vườn quốc gia Cúc Phương được gộp trước khi chuẩn bị thư viện trên HiSeq 4000, Trinity 2.8.5 với tham số mặc định cho ra 1.731.255 contig với N50 contig 155 bp, và bước gộp giảm trùng lặp bằng TGICL rút xuống 118.552 unigene với N50 683 bp (Cui và cộng sự, 2026). Điều nghiên cứu đó dùng ở phần sau là chú giải và bộ marker rút từ unigene, không phải độ liền mạch của assembly.

## Graph, k-mer và độ phủ

| Lựa chọn | Thay đổi điều gì | Đổi lấy điều gì |
|---|---|---|
| Cắt reads và sửa lỗi | Số cấu trúc tip và bubble sai trong graph | Cắt mạnh có thể làm mất isoform tần số thấp |
| Chuẩn hóa in silico | Bộ nhớ và thời gian chạy | Hạ mẫu các transcript biểu hiện rất mạnh |
| Dựng lại isoform | Số isoform báo cáo cho mỗi locus | Gọi isoform là phần ít ổn định nhất của output |
| Cụm hóa isoform | Cách đếm "gene" phía sau | Cụm hóa quá chặt hoặc quá lỏng đều bóp méo bảng đếm |

*Bảng 1 — Các lựa chọn trong assembly, và điều mỗi lựa chọn thay đổi trong output.*

Khung de Bruijn graph nằm dưới Trinity dùng chung với các assembler hệ gen, như Compeau, Pevzner và Tesler đã tổng kết: reads được phân tách thành k-mer, và transcript được đọc ra từ các đường đi trên graph. Các module Inchworm, Chrysalis và Butterfly của Trinity lần lượt làm công việc này, và bước chuẩn hóa in silico là điều khiến các thư viện RNA-seq sâu chạy được trên phần cứng thông thường. Oases mở rộng cùng ý tưởng cho nhiều mẫu, giữ isoform từ các điều kiện khác nhau trong một assembly — hành vi có ý nghĩa với dữ liệu nơi biểu hiện thay đổi giữa các mô.

## Đánh giá một assembly không có reference

Không có reference thì không có thước đo hoàn chỉnh trực tiếp, nên việc đánh giá rơi vào các chỉ số thay thế. TransRate chấm điểm assembly từ chính bằng chứng trong reads — reads align ngược lại tốt thế nào, liền mạch ra sao, nhất quán về cấu trúc thế nào — và được thiết kế đúng cho bối cảnh không reference. Tỉ lệ reads align ngược về tập transcript, so sánh với protein của loài gần, và kiểm tra nhiễm vi khuẩn — mỗi cách trả lời một phần câu hỏi; không cách nào trả lời trọn. Trong thực tế, tỉ lệ mapping và phân bố độ dài transcript là hai con số bắt được phần lớn vấn đề sớm.

Độ dài read cũng dịch những con số đó. Yan và cộng sự đã so sánh ba assembler de novo dùng read dài (RATTLE, RNA-Bloom2, isONform) với Trinity chạy trên dữ liệu read ngắn tương ứng khi có sẵn, lấy một quy trình có reference làm mốc đúng, trên các tập read ONT mô phỏng, PCR-cDNA người ở ba độ sâu kèm sequin spike-in, direct RNA người, single-cell PacBio và PCR-cDNA ONT từ đậu Hà Lan (*Pisum sativum*). Nghiên cứu báo cáo read dài tạo transcript ghép dài hơn read ngắn khi phân tích không dùng reference, giới hạn so với cách có reference vẫn còn, và tập transcript ghép vẫn mang thành phần novel isoform cùng novel gene khi đối chiếu với reference dùng làm mốc đúng (Yan và cộng sự, 2026).

![Hai hàng chỉ số của một benchmark assembly: số gene và số transcript mỗi assembly báo cáo, chia theo chú giải sẵn, matched transcript, novel isoform và novel gene, và bên dưới là phân bố độ dài transcript ghép, cho cùng năm quy trình trên sáu tập dữ liệu](./imgs/transcriptome-assembly-metrics-yan2026.jpg)

*Hình 1 — Số gene và số transcript mỗi assembly báo cáo, chia theo nhóm chú giải (hàng trên) và phân bố độ dài transcript ghép (hàng dưới), cho quy trình có reference (bambu), ba assembler de novo read dài (rattle, rnabloom2, isonform) và assembler read ngắn trinity, trên sáu tập dữ liệu của benchmark: ONT mô phỏng, PCR-cDNA người kèm sequin spike-in, PCR-cDNA người ở 12, 30 và 60 triệu read, direct RNA người, single-cell PacBio và đậu Hà Lan (*Pisum sativum*). Panels A và B của [Figure 3, Yan và cộng sự (2026), *Genome Biology* 27:102](https://doi.org/10.1186/s13059-026-04001-5), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); ảnh qua [PMC13020369](https://pmc.ncbi.nlm.nih.gov/articles/PMC13020369/figure/Fig3/), cắt lấy hai hàng trên, thu nhỏ còn 1300 px chiều rộng.*

## Isoform, trùng lặp và việc dùng phía sau

Transcriptome ghép được thường chứa nhiều contig hơn số gene thật: các transcript paralog ghép tách riêng, và isoform thật khó phân biệt với artefact của assembly. Smith-Unna và cộng sự ghi nhận cách các chỉ số phản ứng với cả hai hiện tượng, và cách một assembly có thể trông liền mạch trong khi mang isoform bị cắt vụn hoặc nhân đôi. Phía sau, hệ quả thực tế là phân tích biểu hiện khác biệt nên được tính trên một cách cụm hóa gene có thể bảo vệ được, và một tập isoform dài hơn không tự động là tốt hơn. Assembly là một artefact xuất phát, và giới hạn của nó đi theo phân tích vào cả bước định lượng biểu hiện.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics thực vật và nông nghiệp trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Grabherr và cộng sự (2011), *Nature Biotechnology* — [doi:10.1038/nbt.1883](https://doi.org/10.1038/nbt.1883)
- Schulz và cộng sự (2012), *Bioinformatics* — [doi:10.1093/bioinformatics/bts094](https://doi.org/10.1093/bioinformatics/bts094)
- Compeau, Pevzner & Tesler (2011), *Nature Biotechnology* — [doi:10.1038/nbt.2023](https://doi.org/10.1038/nbt.2023)
- Smith-Unna và cộng sự (2016), *Genome Research* — [doi:10.1101/gr.196469.115](https://doi.org/10.1101/gr.196469.115)
- Yan và cộng sự (2026), *Genome Biology* — [doi:10.1186/s13059-026-04001-5](https://doi.org/10.1186/s13059-026-04001-5)
- Cui và cộng sự (2026), *Biodiversity Data Journal* — [doi:10.3897/bdj.14.e186683](https://doi.org/10.3897/bdj.14.e186683)
