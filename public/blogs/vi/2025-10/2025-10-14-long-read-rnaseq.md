---
slug: long-read-rnaseq
title: "RNA-seq đọc dài: những câu hỏi về isoform mà dữ liệu trả lời được"
description: "Read của Nanopore đi qua trọn một bản phiên mã, nên có thể gán read cho một cấu trúc đầy đủ thay vì một exon. Điều đó thay đổi câu hỏi, cách phân tích và giới hạn của dữ liệu."
authors: [vieomics]
tags: [sequencing, genomics, article]
image: ./imgs/long-read-rnaseq-cover.jpg
---

:::info
RNA-seq đọc ngắn đếm gene đáng tin cậy nhưng hiếm khi phân giải được bản phiên mã nào đã tạo ra tín hiệu. Giải trình tự Nanopore đọc qua trọn bản phiên mã, nên một read có thể được gán cho một cấu trúc đầy đủ — gồm điểm nối, intron giữ lại và đầu mút thay thế. Câu hỏi vì thế chuyển từ gene này có bao nhiêu sang isoform nào đang có mặt, và isoform đó đã được chú giải hay chưa. Cái giá là thông lượng và độ chính xác theo từng read, và cả hai quyết định dữ liệu chống đỡ được điều gì.
:::

## Read ngắn để lại điều gì chưa rõ

Một read 100–150 bp từ thư viện 3′ nhận diện được một gene và, nếu cẩn thận, một bản phiên mã đã chú giải. Read đó không bắc qua các điểm nối phân tách những isoform dùng chung phần lớn exon. Vì vậy việc định lượng phải chia các fragment nhập nhằng cho những mô hình đã biết; cách này ổn khi chú giải đầy đủ và kém hơn khi điều đáng quan tâm là một tổ hợp exon mới. Hình 1 cho thấy read dài thay đổi điều đó ở đâu: những read băng qua nhiều điểm nối được nhóm theo các điểm nối chung và gộp thành mô hình isoform, với intron đã chú giải và intron từ read ngắn được dùng để hiệu chỉnh vị trí nối (Tang và cộng sự, 2020).

![Read nanopore dài căn chỉnh qua nhiều điểm nối, được nhóm và gộp thành các mô hình isoform toàn chiều dài](./imgs/long-read-full-length-isoforms.png)

*Hình 1 — Từ read dài đến mô hình isoform. Read căn chỉnh vào hệ gen được hiệu chỉnh tại các điểm nối, nhóm theo những điểm nối chung rồi gộp thành cấu trúc isoform; bộ isoform lượt đầu sau đó được lọc theo độ phủ để cho bộ tham chiếu bản phiên mã có độ tin cậy cao dùng cho các so sánh tiếp theo (b). Mỗi thanh xám là một read dài, và khoảng trống trong một thanh là intron mà read băng qua, nên các điểm nối phân tách isoform được quan sát trong từng read thay vì suy ra từ cặp fragment ngắn. Các intron đã chú giải và intron từ read ngắn ở bên phải là tham chiếu dùng để hiệu chỉnh các điểm nối. Từ panel b của Hình 1 trong [Tang và cộng sự (2020), *Nature Communications* 11:1438](https://doi.org/10.1038/s41467-020-15171-6), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); cắt lấy panel đó. Panel a chứa một ảnh thiết bị mà bài báo nêu rõ không thuộc giấy phép CC BY của bài, nên được loại bỏ; các phần còn lại không đổi.*

## Giải trình tự RNA bằng Nanopore diễn ra thế nào

Thư viện cDNA phiên mã ngược RNA rồi khuếch đại, cho độ phủ toàn chiều dài với tỉ lệ lỗi vừa phải. Thư viện RNA trực tiếp giải trình tự bản phiên mã poly(A) tự nhiên, nhờ đó loại bỏ thiên lệch do phiên mã ngược và giữ được biến đổi base như m6A, đổi lại thông lượng thấp hơn (Workman và cộng sự, 2019). Khi so sánh RNA tự nhiên và cDNA trên cùng vật liệu, cả hai đều thu được các bản phiên mã đã biết, với độ nhạy khác nhau ở những bản phiên mã ít phổ biến và ngắn (Soneson và cộng sự, 2019).

## Phân tích thay đổi ở đâu

Read dài cần alignment có nhận biết điểm nối, và aligner phải chịu được indel chứ không chỉ mismatch. Từ đó, phát hiện và định lượng bản phiên mã thường được chạy cùng nhau, vì một isoform mới phải được lắp trước khi có thể đếm. Kết quả nên được đọc như hai sản phẩm: isoform đã biết, so sánh được với ước lượng từ read ngắn, và mô hình mới, vốn chỉ là giả thuyết. Trong một bộ dữ liệu bạch cầu, read toàn chiều dài cho thấy đột biến ở yếu tố nối kèm theo các intron giữ lại mà read ngắn không phân giải được (Tang và cộng sự, 2020).

| Thư viện | Đọc được gì | Cái giá chính |
|---|---|---|
| cDNA | Bản phiên mã đã phiên mã ngược, được khuếch đại | Bản sao PCR và thiên lệch chuyển đổi |
| RNA trực tiếp | RNA poly(A) tự nhiên, giữ cả biến đổi base | Thông lượng mỗi lượt chạy thấp hơn |

*Bảng 1 — Hai loại thư viện RNA của Nanopore và giới hạn của mỗi loại.*

## Giới hạn nằm ở đâu

Độ phủ theo isoform không đều: một bản phiên mã có vài bản sao mỗi tế bào có thể chỉ được vài read chống đỡ — đủ để phát hiện, không đủ để định lượng. Độ dài cũng gây thiên lệch thu nhận, nên bản phiên mã dài bị đại diện thấp hơn so với độ phổ biến của nó. So sánh giữa các điều kiện thừa hưởng tất cả những điều này, và một thay đổi về tỉ lệ isoform dễ bảo vệ hơn một thay đổi về số tuyệt đối.

## Trên nền tảng

Với mẫu đã có read ngắn, nhánh bulk chạy bằng `nf-core/rnaseq` ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)), cho kết quả định lượng mức gene để đối chiếu. Bộ transcriptome đọc dài chạy bằng `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), bao gồm kiểm tra chất lượng, alignment có nhận biết điểm nối và đầu ra mức bản phiên mã cho dữ liệu Nanopore.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích RNA-seq trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Workman, R. E. và cộng sự (2019). Nanopore native RNA sequencing of a human poly(A) transcriptome. *Nature Methods*, 16, 1297–1305. https://doi.org/10.1038/s41592-019-0617-2
2. Soneson, C. và cộng sự (2019). A comprehensive examination of Nanopore native RNA sequencing for characterization of complex transcriptomes. *Nature Communications*, 10, 3359. https://doi.org/10.1038/s41467-019-11272-z
3. Tang, A. D. và cộng sự (2020). Full-length transcript characterization of SF3B1 mutation in chronic lymphocytic leukemia reveals downregulation of retained introns. *Nature Communications*, 11, 1438. https://doi.org/10.1038/s41467-020-15171-6
4. Stark, R., Grzelak, M. & Hadfield, J. (2019). RNA sequencing: the teenage years. *Nature Reviews Genetics*, 20, 631–656. https://doi.org/10.1038/s41576-019-0150-2

- Ảnh bìa: [Oxford Nanopore Technologies Mk1c](https://commons.wikimedia.org/wiki/File:Oxford_Nanopore_Technologies_Mk1c.jpg) — Rojoxiii, Wikimedia Commons, CC0
