---
slug: rna-integrity-rin
title: "Tính toàn vẹn RNA (RIN) và những gì nó dự báo"
description: "RIN nén một điện di đồ RNA thành thang điểm 1–10. Bài viết mô tả cách điểm số được tạo ra, sự phân hủy RNA tác động thế nào lên dữ liệu RNA-seq và chỗ một con số đơn lẻ không còn đủ thông tin."
tags: [sample-quality, rna-integrity, article]
authors: [vieomics]
image: ./imgs/rna-integrity-rin-cover.jpg
---

:::info
RNA Integrity Number (RIN) đã trở thành cách chuẩn mà các cơ sở giải trình tự và tạp chí dùng để mô tả chất lượng RNA: điểm số 1–10 suy ra từ một điện di đồ. Con số này tiện dùng, nhưng là một dự báo từ một vệt điện di, không phải giấy chứng nhận cho thí nghiệm phía sau. Bài viết mô tả cách điểm được tạo ra, sự phân hủy RNA làm gì với dữ liệu RNA-seq, và chỗ một con số đơn lẻ mất ý nghĩa.
:::

## RIN được tạo ra như thế nào

Thuật toán đằng sau RIN được huấn luyện trên 1.208 điện di đồ RNA ghi bằng Agilent 2100 Bioanalyzer, kết hợp lựa chọn đặc trưng theo lý thuyết thông tin với học Bayes để chọn mô hình dự báo, nhờ đó điểm được gán độc lập với người dùng. Trước đó, đánh giá chất lượng dựa chủ yếu vào tỉ số diện tích đỉnh 28S/18S, mà nghiên cứu so sánh của Imbeaud và cộng sự cho thấy thiếu nhất quán giữa các thao tác viên và điều kiện đo. RIN thừa hưởng cả ưu điểm và giới hạn của nền tảng đó: nó mô tả một vệt điện di, và tuổi mao quản, hóa chất fluorophore cùng trạng thái máy đều có thể làm dịch vệt giữa các lần chạy.

## Sự phân hủy làm gì với RNA-seq

Sự phân hủy không tác động đồng đều lên các transcript, đó là lý do chuẩn hóa thông thường không loại bỏ được ảnh hưởng. Trong thí nghiệm phân hủy của Opitz và cộng sự, khác biệt biểu hiện do riêng sự phân hủy gây ra lặp lại nhất quán giữa các mốc thời gian, trong khi RNA u đã phân hủy với RIN trên 5 vẫn hỗ trợ được phân tích biểu hiện khi chỉ so với mẫu phân hủy tương đương. Nghiên cứu RNA-seq của Gallego Romero và cộng sự định lượng các sai lệch đặc hiệu transcript ở thư viện RIN thấp và cho thấy khi đưa RIN thành biến hiệp biến trong mô hình, phần lớn tín hiệu được khôi phục ở những trường hợp RIN không liên quan đến hiệu ứng sinh học cần xét. Cả hai quan sát cùng chỉ về một hướng: mẫu phân hủy vẫn có thể dùng được, nhưng nên so sánh với mẫu có RIN tương đương, và RIN của từng mẫu cần được ghi lại ngay khi chiết.

| Quy trình | Tiêu chí chất lượng thường được yêu cầu | Hệ quả khi không đạt |
|---|---|---|
| Bulk RNA-seq | RIN ≥ 7 | Nghiêng 3′, ít transcript được phát hiện hơn, hiện tượng giả theo nhóm |
| Phân tích biểu hiện trên RNA phân hủy | RIN tương đương trong cùng phép so sánh | Đưa RIN thành hiệp biến có thể giúp |
| RNA-seq 3′ tag hoặc FFPE | DV200 (tỉ lệ đoạn > 200 nt) | RIN ít thông tin hơn với RNA phân mảnh |
| RNA-seq đơn tế bào | Tính nguyên vẹn cao | Mất transcript nhiều; cần kiểm chứng cách tiếp cận |

*Bảng 1 — Tiêu chí chất lượng thường được yêu cầu theo từng quy trình RNA-seq, như được nêu trong các nghiên cứu dẫn nguồn.*

## Một con số không nắm được gì

RIN mô tả RNA trong ống, không phải mẫu mà ống lấy ra từ đó: hai mẫu cùng điểm có thể khác nhau ở phần transcript nào còn nguyên, và phân tích small-RNA tương tác với điểm số khác với quy trình polyA thông thường. Điểm số cũng phụ thuộc nền tảng đo, nên các giá trị ghi trên máy hay hóa chất khác nhau không tự động so sánh được. Báo thêm tỉ số 28S/18S thô và DV200 bên cạnh RIN tốn rất ít công nhưng giúp hồ sơ chất lượng đọc hiểu được về sau.

## Trên nền tảng

Khi dữ liệu RNA-seq được giao dưới dạng FASTQ, các tóm tắt QC theo mẫu trong báo cáo của chúng tôi — chất lượng theo vị trí base, trình tự xuất hiện quá mức và độ nghiêng bắt trên thân transcript — thường lộ ra sự phân hủy chưa được báo cáo ở khâu trước. Trên Omicslab, các tóm tắt này đi kèm mọi phân tích transcriptomics, nên sự lệch chất lượng RNA giữa các nhóm hiện ra trước khi diễn giải chứ không phải sau đó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Schroeder A và cộng sự (2006), *BMC Molecular Biology* 7:3 — [doi:10.1186/1471-2199-7-3](https://doi.org/10.1186/1471-2199-7-3)
- Imbeaud S và cộng sự (2005), *Nucleic Acids Research* 33(6):e56 — [doi:10.1093/nar/gni054](https://doi.org/10.1093/nar/gni054)
- Opitz L và cộng sự (2010), *BMC Medical Genomics* 3:36 — [doi:10.1186/1755-8794-3-36](https://doi.org/10.1186/1755-8794-3-36)
- Gallego Romero I, Pai AA, Tung J, Gilad Y (2014), *BMC Biology* 12:42 — [doi:10.1186/1741-7007-12-42](https://doi.org/10.1186/1741-7007-12-42)
