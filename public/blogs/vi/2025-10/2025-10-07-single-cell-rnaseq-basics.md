---
slug: single-cell-rnaseq-basics
title: "RNA-seq đơn tế bào: ma trận đếm đo được điều gì"
description: "RNA-seq đơn tế bào dựa trên droplet biến hàng nghìn tế bào riêng lẻ thành một ma trận đếm. Bài ngắn về ý nghĩa của các con số, nguồn bất định và một thứ tự phân tích hợp lý."
authors: [vieomics]
tags: [single-cell, rna-seq, transcriptomics, article]
image: ./imgs/single-cell-rnaseq-basics-cover.jpg
---

:::info
RNA-seq đơn tế bào đo các bản phiên mã thu được từ từng tế bào riêng lẻ, không phải giá trị trung bình của mô. Phần lớn bộ dữ liệu hiện nay đến từ thiết bị droplet bao gói tế bào cùng hạt mang barcode, và đầu ra là một ma trận thưa gồm số đếm theo tế bào và gene. Số đếm thường là tương đối, nên câu hỏi hữu ích là gene nào phân biệt nhóm tế bào này với nhóm khác, và phần khác biệt đó còn lại bao nhiêu sau nhiễu thu nhận.
:::

## Một thư viện đơn tế bào đo gì

Một lượt droplet trộn huyền dịch tế bào, hạt gel mang barcode và dầu. Khi giọt chứa một tế bào và một hạt, mRNA của tế bào được giữ trên hạt, gắn barcode tế bào và mã định danh phân tử duy nhất, rồi được phiên mã ngược (Macosko và cộng sự, 2015; Zheng và cộng sự, 2017). Sau giải trình tự, các read cùng barcode được gộp thành một tế bào, cùng mã định danh gộp thành một phân tử.

Giá trị đi vào ma trận đếm vì vậy là số phân tử thu được cho một gene đã chú giải trong một tế bào. Đó không phải số bản phiên mã trong tế bào: hiệu suất thu nhận, phiên mã ngược và khuếch đại đều làm thay đổi con số, còn thư viện 3′ chỉ đọc một đầu của mỗi phân tử.

## Bất định đến từ đâu

Bốn nguồn chi phối. RNA nền — bản phiên mã thoát ra từ tế bào bị ly giải — đi vào giọt và xuất hiện ở tế bào vốn không biểu hiện gene đó. Doublet, giọt chứa hai tế bào, tạo ra kiểu biểu hiện lai có thể trông như một trạng thái trung gian mới. Giọt rỗng góp những barcode ít read, và ranh giới giữa giọt rỗng với tế bào ít RNA là một phán đoán, không phải sự thật. Độ thưa là nguồn thứ tư: phần lớn ô trong ma trận bằng 0, nên một gene phát hiện ở tế bào này mà không thấy ở tế bào bên cạnh có thể chỉ do lấy mẫu.

## Một thứ tự phân tích hợp lý

Thứ tự có thể bảo vệ được là lọc, loại doublet, chuẩn hoá, chọn gene biến thiên, giảm chiều, phân cụm, chú giải, rồi kiểm định; mỗi bước ràng buộc bước sau. Nhãn cụm mô tả một đồ thị lân cận, không phải một danh tính được đo; gán nhãn theo marker là một giả thuyết. Kiểm định giữa các cụm dựng từ cùng một tập tế bào dùng dữ liệu hai lần và làm phồng mức ý nghĩa, nên so sánh giữa các điều kiện nên dựa vào lặp sinh học hơn là tăng số tế bào.

| Quyết định | Điều gì thay đổi ở các bước sau |
|---|---|
| Lọc barcode | Số tế bào còn lại, và việc có giữ tế bào ít RNA hay không |
| Alignment hay pseudoalignment | Việc read trong intron có được đếm hay không |
| Loại doublet | Độ tinh khiết của cụm và sự xuất hiện của trạng thái trung gian |

*Bảng 1 — Ba lựa chọn ở bước đầu mà các phân tích sau phụ thuộc vào.*

## Trên nền tảng

`nf-core/scrnaseq` phụ trách nửa đầu của quy trình: xử lý barcode, alignment hoặc pseudoalignment, và ma trận đếm kèm kiểm tra chất lượng cho 10x và các hoá học tương tự, với Cell Ranger, STARsolo hoặc Kallisto|Bustools làm backend ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Phân cụm và chú giải nên để ở một phiên riêng, vì những lựa chọn đó thay đổi thường xuyên hơn pipeline.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích RNA-seq trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Macosko, E. Z. và cộng sự (2015). Highly parallel genome-wide expression profiling of individual cells using nanoliter droplets. *Cell*, 161, 1202–1214. https://doi.org/10.1016/j.cell.2015.05.002
2. Zheng, G. X. Y. và cộng sự (2017). Massively parallel digital transcriptional profiling of single cells. *Nature Communications*, 8, 14049. https://doi.org/10.1038/ncomms14049
3. Hafemeister, C. & Satija, R. (2019). Normalization and variance stabilization of single-cell RNA-seq data using regularized negative binomial regression. *Genome Biology*, 20, 296. https://doi.org/10.1186/s13059-019-1874-1
4. Luecken, M. D. & Theis, F. J. (2019). Current best practices in single-cell RNA-seq analysis: a tutorial. *Molecular Systems Biology*, 15, e8746. https://doi.org/10.15252/msb.20188746

- Ảnh bìa: [Labonachip20017-300](https://commons.wikimedia.org/wiki/File:Labonachip20017-300.jpg) — Maggie Bartlett, NHGRI, Wikimedia Commons, Public domain
