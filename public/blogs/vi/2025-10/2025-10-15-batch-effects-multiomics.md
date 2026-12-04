---
slug: batch-effects-multiomics
title: "Batch effects trên các lớp omics"
description: "Trong nghiên cứu multi-omics, mỗi lớp mang batch riêng: lượt chạy máy, lô thuốc thử, lane giải trình tự. Bài ngắn về batch trong từng lớp, vì sao tích hợp có thể khuếch đại chúng, và những hiệu chỉnh nào giữ được độ vững."
authors: [vieomics]
tags: [genomics, statistics, article]
image: ./imgs/batch-effects-multiomics-cover.jpg
---

:::info
Batch effects là khác biệt có hệ thống, không do sinh học, giữa các nhóm mẫu được xử lý ở thời điểm khác nhau, trên máy khác nhau hoặc với lô thuốc thử khác nhau. Hiện tượng này được ghi nhận trên nhiều công nghệ throughput cao, và không mất đi khi đo nhiều hơn cùng một mẫu (Leek và cộng sự, 2010). Một nghiên cứu multi-omics nhân bài toán lên gấp bội: mỗi lớp có batch riêng, và các batch hiếm khi trùng nhau. Bài này mô tả batch đi vào từng lớp ở đâu, vì sao tích hợp các lớp có thể khuếch đại chúng, và những bước thiết kế cùng hiệu chỉnh nào được báo cáo là hiệu quả.
:::

## Batch là gì trong từng lớp

Định nghĩa batch là riêng của từng lớp. Trong transcriptomics, batch là ngày chuẩn bị thư viện, lane giải trình tự hoặc flow cell. Trong proteomics, đó là các lượt chạy LC-MS, trạng thái cột và lô thuốc thử, cộng thêm trôi máy ngay trong một lượt chạy dài. Trong metabolomics, đó là các batch chiết xuất, điều kiện sắc ký và độ nhạy của máy, vì vậy các nghiên cứu untargeted lớn xen kẽ mẫu kiểm soát chất lượng gộp chung vào thứ tự chạy. Ở mỗi lớp, tác động là có hệ thống — nó ảnh hưởng đến nhiều đặc trưng cùng lúc — và đây là điều phân biệt nó với nhiễu đo. Thuộc tính khó chịu là một batch có thể tương tác trùng với điều kiện quan tâm một cách ngẫu nhiên, và nghiên cứu càng lớn thì xác suất xuất hiện một tương tác như vậy ở đâu đó càng cao.

## Vì sao tích hợp có thể làm vấn đề tệ hơn

Hiệu chỉnh ở tầng đơn lớp vốn đã tinh vi; tích hợp mở thêm một con đường để biến thiên kỹ thuật đi vào. Các phương pháp multi-block và biến tiềm ẩn tìm nhân tố chia sẻ giữa các lớp, và một quy trình kỹ thuật tác động đến nhiều lớp — một lô hàng làm trễ cả giải trình tự lẫn chiết metabolite, một máy chạy cả hai lớp — trở thành một nhân tố chia sẻ mạnh. Vì các nhân tố như vậy giải thích phần lớn phương sai, chúng rất dễ bị diễn giải theo hướng sinh học. Ngược lại, một batch chỉ tồn tại ở một lớp có thể trông như sinh học riêng của lớp đó. Các bài tổng quan về thực hành multi-omics xếp hiện tượng này vào nhóm nguyên nhân lặp lại khiến kết quả không lặp lại được, và diễn giải "nhân tố chia sẻ" là điều cần kiểm tra đầu tiên bằng siêu dữ liệu.

| Cách tiếp cận | Khi nào có ích | Rủi ro chính |
|---|---|---|
| Thiết kế cân bằng, ngẫu nhiên hoá | Phân bố batch vào các điều kiện trước khi đo | Cần kế hoạch trước; không bổ sung được về sau |
| Mẫu QC gộp chung | Theo dõi trôi máy trong và giữa các lượt chạy | Trôi của QC có thể không bằng trôi của mẫu |
| Hiệu chỉnh kiểu ComBat | Biến batch đã biết, cỡ mẫu đủ lớn | Có thể xoá luôn tín hiệu nhóm thật khi batch tương tác với điều kiện |
| Báo cáo kèm và không hiệu chỉnh | Khi batch quyện với điều kiện | Kết quả trông kém sạch hơn |

*Bảng 1 — Bốn cách xử lý batch effects trong dữ liệu multi-omics, cùng rủi ro của mỗi cách.*

## Những gì được báo cáo là hiệu quả

Thiết kế là công cụ đầu tiên và ít đảo ngược nhất. Ngẫu nhiên hoá mẫu vào các lượt chạy và cân bằng điều kiện trong từng batch biến batch effect thành nhiễu không trùng với phép so sánh; phần lớn hướng dẫn thực dụng hội tụ ở đây (Leek và cộng sự, 2010). Với hiệu chỉnh sau khi đo, các phương pháp empirical Bayes như ComBat ước lượng tham số vị trí và thang theo từng batch rồi loại chúng (Johnson và cộng sự, 2007). Phương pháp này được dùng rộng rãi, nhưng một đánh giá có hệ thống cho thấy các quy trình loại batch có thể làm giảm hoặc thổi phồng chính khác biệt nhóm đang được kiểm định khi batch và nhóm không độc lập (Nygaard và cộng sự, 2016), còn các phép đánh giá trong proteomics label-free cho thấy riêng lựa chọn phương pháp chuẩn hoá đã thay đổi được phép so sánh nào đứng vững (Välikangas và cộng sự, 2018). Thực hành rút ra từ các kết quả này là thận trọng: ghi lại các biến batch, ước lượng tác động theo từng lớp thay vì xuyên lớp, và báo cáo phép so sánh trước và sau hiệu chỉnh, với kết quả chưa hiệu chỉnh được coi là đường cơ sở chứ không phải điều đáng xấu hổ.

:::info
**Đang lên kế hoạch multi-omics?** Omicslab chạy và tích hợp các lớp omics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Thực hành

Hai lớp — 10 đặc trưng biểu hiện và 15 metabolite — đo trên cùng 8 mẫu, cùng mang một dịch chuyển lô +1.0 và một hiệu ứng nhóm riêng của từng lớp. Điểm của mỗi lớp là trung bình các đặc trưng đã lấy tâm, còn chênh lệch là khác biệt về điểm trung bình giữa các lô (hoặc nhóm).

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run batch-effects-multiomics   # hoặc: python bin/batch_effects_multiomics.py
```

Kết quả dự kiến:

```text
layer        batch_gap before->after   group_gap before->after
expression     0.96 -> 0.00          1.03 -> 1.03
metabolites    0.91 -> 0.00          0.63 -> 0.63
```

- Chênh lệch lô xuất hiện trong cả hai lớp với cỡ tương đương: một nhân tố kỹ thuật chia sẻ giữa các lớp — đúng kiểu "nhân tố chia sẻ" mà phương pháp multi-block sẽ nhặt lên và bài khuyên kiểm tra bằng metadata trước tiên.
- Hiệu chỉnh theo lô ở từng lớp đưa chênh lệch lô về 0.00 ở cả hai lớp, trong khi chênh lệch nhóm giữ nguyên (1.03, 0.63), vì các lớp được cân bằng giữa các lô.
- Nếu không có metadata, cùng một mẫu đó sẽ được đọc thành sinh học xuyên lớp: một dịch chuyển hiện diện đồng thời trong biểu hiện và metabolite khả dĩ hơn là một lô hàng hay một chiếc máy hơn là hai cơ chế độc lập.
- Ước lượng tác động theo từng lớp, như script này làm, là thực hành thận trọng mà bài khuyên dùng trước bất kỳ diễn giải xuyên lớp nào.

Ví dụ đầy đủ: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## Tài liệu tham khảo

1. Leek, J. T. và cộng sự (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
2. Johnson, W. E. và cộng sự (2007). An adaptive model for removing batch effects in microarray expression data. *Biostatistics*, 8, 118–127. https://doi.org/10.1093/biostatistics/kxj037
3. Nygaard, V. và cộng sự (2016). Methods that remove batch effects while retaining group differences may lead to exaggerated confidence in downstream analyses. *Biostatistics*, 17, 29–39. https://doi.org/10.1093/biostatistics/kxv027
4. Välikangas, T. và cộng sự (2018). A systematic evaluation of normalization methods in quantitative label-free proteomics. *Briefings in Bioinformatics*, 19, 1–11. https://doi.org/10.1093/bib/bbw095

- Ảnh bìa: [Fluorescence Plate Reader (NIH BioArt 161)](https://commons.wikimedia.org/wiki/File:Fluorescence_Plate_Reader_(NIH_BioArt_161).png) — NIAID/Ryan Kissinger, Wikimedia Commons, Public domain
