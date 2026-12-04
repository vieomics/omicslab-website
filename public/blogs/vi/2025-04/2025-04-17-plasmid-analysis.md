---
slug: plasmid-analysis
title: "Tìm và định kiểu plasmid trong bản lắp ráp vi khuẩn"
description: "Plasmid mang những gene mà nhiễm sắc thể không có, và một bản lắp ráp dạng draft hiếm khi cho biết contig nào là gì. Bài viết đi qua bước phát hiện, tái dựng và định kiểu, cùng những mơ hồ còn lại."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/plasmid-analysis-cover.jpg
---

:::info
Bộ genome vi khuẩn không phải một phân tử duy nhất. Plasmid sao chép riêng, có số bản khác nhau và có thể mất hoặc nhận thêm giữa các chủng phân lập, và bản lắp ráp biểu diễn chúng thành các contig phụ — nếu có biểu diễn. Việc gọi một contig là plasmid, và gán kiểu cho nó, là suy luận từ trình tự và độ phủ. Độ tin cậy của suy luận đó phụ thuộc vào cách bản lắp ráp được tạo ra.
:::

## Vì sao khó xác định plasmid trong bản lắp ráp

Khó khăn đầu tiên là độ phủ. Plasmid có mười bản trong một tế bào tạo ra nhiều read trên mỗi base hơn nhiễm sắc thể; plasmid lớn, số bản thấp tạo ra ít hơn. Thuật toán lắp ráp lọc theo độ sâu có thể bỏ mất replicon có độ phủ thấp, và đồ thị read ngắn thường làm plasmid vỡ thành vài contig.

Khó khăn thứ hai là trình tự lặp. Yếu tố chèn có mặt ở cả plasmid lẫn nhiễm sắc thể, nên bản lắp ráp read ngắn có thể gộp hai phân tử hoặc tách chúng sai chỗ. Lắp ráp read dài tách chúng đáng tin hơn, nhưng một plasmid đã tích hợp vào nhiễm sắc thể — ví dụ yếu tố tiếp hợp tích hợp — theo định nghĩa không còn là replicon riêng ở chủng đó.

## Phát hiện trình tự plasmid

Độ phủ là tín hiệu đơn giản nhất: contig có độ sâu khác biệt ổn định so với trung vị nhiễm sắc thể là ứng viên, và chỉ riêng độ sâu không cho biết khác biệt đến từ số bản, từ vùng lặp hay từ nhiễm tạp.

Các phương pháp dựa trên cơ sở dữ liệu đặc hiệu hơn. Bước tái dựng của MOB-suite so contig với một tập plasmid hoàn chỉnh đã kiểm duyệt, gán mỗi contig vào một plasmid tái dựng hoặc vào nhiễm sắc thể, và báo kết quả gần nhất. PlasmidFinder tìm trình tự replicon và gán nhóm Inc khi cơ sở dữ liệu hỗ trợ. Cả hai đều phụ thuộc phiên bản cơ sở dữ liệu và đều báo kết quả khớp tốt nhất, không phải một điều chắc chắn.

![Bốn bản lắp ráp của cùng một chủng Klebsiella pneumoniae: bản lai giữ nhiễm sắc thể tròn và cho thấy bốn plasmid là vòng riêng kèm độ dài, còn SPAdes, HGAP và Canu xuất contig thẳng, mỗi hàng có một biểu đồ độ phủ của plasmid](./imgs/plasmid-replicons-and-depth.png)

*Hình 1 — Cùng một chủng phân lập được lắp ráp bốn cách. Bản lai (Unicycler, phía trên) giữ nhiễm sắc thể tròn và cho thấy plasmid 1–4 là các replicon riêng với độ dài của chúng, trong khi plasmid 5 và 6 chưa hoàn chỉnh vì có trình tự dùng chung; các bản SPAdes, HGAP và Canu phía dưới xuất contig thẳng, và plasmid 3 bị vỡ hoặc thiếu. Biểu đồ ở bên phải mỗi hàng chính là tín hiệu độ phủ nói ở trên: độ phủ của plasmid nằm ở mức khác nhiễm sắc thể thay vì bị lấy trung bình. Hình 8 từ [Unicycler: resolving bacterial genome assemblies from short and long sequencing reads](https://doi.org/10.1371/journal.pcbi.1005595), Wick và cộng sự, PLOS Computational Biology, CC BY 4.0; thu nhỏ còn 1600 px chiều rộng, các phần còn lại không đổi.*

## Định kiểu

Định kiểu plasmid đã chuyển từ chỉ dựa vào replicon sang tổ hợp nhiều dấu hiệu. MOB-typer báo kiểu replicon, kiểu relaxase, hệ hình thành cặp giao phối và, khi tìm thấy, điểm khởi đầu chuyển; các dấu hiệu này đặt plasmid vào một cụm MOB và hỗ trợ dự đoán liệu nó có khả năng tiếp hợp, chỉ có thể được huy động, hay không thể huy động.

Dự đoán đó nói về bộ máy, không nói về hành vi. Một plasmid mang hệ tiếp hợp đầy đủ vẫn có thể không truyền được trong một vật chủ nhất định, và plasmid chỉ được huy động cần plasmid trợ giúp để di chuyển. Định kiểu Inc thêm một quy ước đặt tên hữu ích cho giám sát và không đáng tin như một phát biểu ở mức loài, vì cùng một kiểu replicon có thể gặp ở nhiều vật chủ.

![Bản đồ tròn plasmid R1: một vùng giao phối (tra) lớn gồm các gene màu xanh, điểm khởi đầu chuyển, và các gene hàng hóa như blaTEM-1 cùng operon mer ở những sector khác trên vòng tròn](./imgs/r1-plasmid-map.jpg)

*Hình 2 — Bản đồ của plasmid tiếp hợp R1. Các gene `tra` màu xanh của vùng giao phối phủ phần lớn vòng tròn, `oriT` đánh dấu chỗ bắt đầu chuyển, và hàng hóa như `blaTEM-1` cùng operon `mer` nằm ở những sector khác — đúng replicon, bộ máy chuyển và hàng hóa mà một kết luận định kiểu được ghép lại. Đó là tính chất của plasmid, không phải của vật chủ mà nó được tìm thấy. Bản đồ của Katherine E L Cox và Joel F Schildbach, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Figure_1._Map_of_the_R1_Plasmid_isolated_by_Katherine_E_L_Cox_and_Joel_F_Schildbach.jpg), CC BY-SA 4.0.*

## Một kết luận plasmid không xác lập được gì

| Câu hỏi | Bằng chứng dùng | Điều bằng chứng không cho biết |
|---|---|---|
| Contig này có phải plasmid? | độ phủ, tái dựng MOB-suite, tính tròn | có là replicon riêng trong mọi tế bào hay không |
| Thuộc kiểu nào? | replicon, relaxase, MPF, oriT | kiểu hình hay tần suất truyền |
| Có khả năng tiếp hợp? | sự có mặt của hệ MPF đầy đủ | truyền có xảy ra ở vật chủ này hay không |
| Mang gene gì? | chú giải các gene đi kèm | biểu hiện, hoặc chi phí thích nghi |

*Bảng 1 — Các câu hỏi đặt cho một contig plasmid, bằng chứng đứng sau mỗi câu trả lời, và giới hạn của nó.*

Phần gene đi kèm cần được xử lý riêng. Một gene kháng thuốc nằm trên contig plasmid là phát biểu về bản lắp ráp, không phải về kiểu hình kháng của chủng, và một gene bị cắt ở ranh giới contig có thể là hiện tượng của lắp ráp chứ không phải pseudogene.

## Báo cáo

Chúng tôi báo phương pháp lắp ráp trước, vì một bản draft từ read ngắn và một bản đóng từ read dài hỗ trợ những kết luận khác nhau. Với mỗi plasmid, chúng tôi ghi mã contig, độ dài, độ phủ trung bình, tính tròn nếu xác lập được, các dấu hiệu định kiểu tìm thấy, và kết quả khớp gần nhất trong cơ sở dữ liệu kèm phiên bản. Khi không tách được plasmid khỏi nhiễm sắc thể, chúng tôi nói rõ điều đó thay vì gán theo nét tương đồng.

## Trên nền tảng

[nf-core/bacass](https://nf-co.re/bacass) lắp ráp và chú giải chủng phân lập, và phần chú giải bao gồm cả contig plasmid lẫn nhiễm sắc thể, nên nội dung gene của từng contig có sẵn. Tái dựng và định kiểu plasmid không nằm trong quy trình đó và chạy ở bước riêng với MOB-suite. Khi phần gene đi kèm quan trọng, gene kháng thuốc trên contig plasmid có thể được sàng lọc bằng [nf-core/funcscan](https://nf-co.re/funcscan), trong đó có AMRFinderPlus cùng các công cụ khác. Trên Omicslab, mỗi bước chạy như một tác vụ phân tích (Analysis job) và kết quả vẫn gắn với cùng một mẫu.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy lắp ráp và chú giải trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Robertson J, Nash JHE. MOB-suite: software tools for clustering, reconstruction and typing of plasmids from draft assemblies. *Microbial Genomics.* 2018;4(8):e000206. [doi:10.1099/mgen.0.000206](https://doi.org/10.1099/mgen.0.000206)
- Carattoli A, Zankari E, García-Fernández A, và cộng sự. In silico detection and typing of plasmids using PlasmidFinder and plasmid multilocus sequence typing. *Antimicrobial Agents and Chemotherapy.* 2014;58(7):3895–3903. [doi:10.1128/AAC.02412-14](https://doi.org/10.1128/AAC.02412-14)
- Robertson J, Bessonov K, Schonfeld J, Nash JHE. Universal whole-sequence-based plasmid typing and its utility to prediction of host range and epidemiological surveillance. *Microbial Genomics.* 2020;6(10):000435. [doi:10.1099/mgen.0.000435](https://doi.org/10.1099/mgen.0.000435)
- `nf-core/funcscan` — [nf-co.re/funcscan](https://nf-co.re/funcscan)
