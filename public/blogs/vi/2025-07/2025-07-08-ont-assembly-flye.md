---
slug: ont-assembly-flye
title: "Flye và dữ liệu Oxford Nanopore: lắp ráp hệ gen mà short-read không đóng được"
description: "Read dài đi qua các vùng lặp khiến lắp ráp short-read đứt gãy. Flye biến chúng thành contig, nhưng hệ gen vẫn cần polishing và chất lượng phụ thuộc độ phủ và độ dài read."
tags: [sequencing, nextflow, article]
authors: [vieomics]
image: ./imgs/ont-assembly-flye-cover.jpg
citations:
  - "https://doi.org/10.1038/s41587-019-0072-8"
  - "https://doi.org/10.1038/s41592-020-00971-x"
  - "https://doi.org/10.1371/journal.pcbi.1007339"
---

:::info
Flye là trình lắp ráp de novo dành cho read dài. Nó dùng độ dài read Nanopore để băng qua vùng lặp rồi phân giải graph bằng độ phủ. Đầu ra là contig, không phải hệ gen hoàn chỉnh: polishing và kiểm định chất lượng là phần của quy trình, không phải tùy chọn.
:::

## Vì sao read dài đổi bài toán

Trình lắp ráp short-read coi các vùng lặp ngắn hơn chiều dài read là mơ hồ. Một read Nanopore 10–20 kb có thể đi xuyên qua và giữ hai bên liền nhau. Toàn bộ lập luận của lắp ráp long-read nằm ở đó: không phải độ chính xác từng base cao hơn, mà là tính liên tục.

Flye dựng graph từ overlap, đơn giản hóa rồi xuất contig [1]. Với metagenome, metaFlye mở rộng ý tưởng này cho quần xã [2].

## Hệ gen vẫn cần gì

- **Polishing.** Read Nanopore có lỗi indel. Polishing bằng chính read đó, hoặc bằng short-read nếu có, sửa phần lớn.
- **Độ phủ.** Quá thấp để lại khoảng trống; quá cao tốn chi phí mà không chắc graph tốt hơn.
- **Độ dài read.** Một lượt chạy nhiều mảnh ngắn sẽ hành xử gần với thư viện short-read hơn là độ dài danh nghĩa gợi ý.
- **Kiểm định.** Độ hoàn chỉnh, N50 ([N50 mô tả điều gì](/blogs/n50-and-assembly-metrics)) và số contig phải được báo cáo cùng phiên bản công cụ.

![Short-read được ánh xạ phía trên một bản lắp ráp từ read dài, lỗi nằm trong một trong hai bản sao vùng lặp bị bỏ không phủ khi mỗi read chỉ được đặt ở một vị trí tốt nhất](./imgs/polishing-read-alignments.png)

*Hình 1 — Short-read được ánh xạ vào một bản lắp ráp từ read dài: dòng trình tự chạy dọc phía dưới với ba lỗi được tô sáng, và hai ngoặc vuông đánh dấu hai bản sao của cùng một vùng lặp. Với mỗi read một ánh xạ (A), lỗi nằm trong vùng lặp không có độ phủ vì read dồn về bản không lỗi; với mọi ánh xạ của mỗi read (B), mọi lỗi đều được phủ. Vì vậy việc polish bản lắp ráp Nanopore cần cách ánh xạ biết đến vùng lặp, còn việc tự gỡ vùng lặp đó cần một read đủ dài để băng qua. Hình 1 từ [Polypolish: short-read polishing of long-read bacterial genome assemblies](https://doi.org/10.1371/journal.pcbi.1009802), Wick & Holt, PLOS Computational Biology, CC BY 4.0; thu nhỏ còn 1600 px chiều rộng, các phần còn lại không đổi.*

## Khi nào nên dùng

Lắp ráp long-read phù hợp khi câu hỏi phụ thuộc vào cấu trúc: hệ gen vi khuẩn đóng, plasmid, vùng lặp mở rộng, hoặc những đoạn short-read làm sập. Nó không phù hợp cho một phép kiểm tra loài nhanh, nơi marker hoặc bộ phân loại read-based rẻ hơn.

Quy trình thực tế ngắn: basecall, lọc theo chất lượng và độ dài, lắp ráp bằng Flye, polishing, rồi đánh giá. Mỗi bước là một container và có thể chạy trong một job Nextflow; bước tốn kém là lắp ráp, và bộ nhớ tăng theo graph.

## Trên nền tảng

Lắp ráp long-read được đóng gói trong `nf-core/bacass`, dùng Flye cho dữ liệu Nanopore và polishing trước bước kiểm định ([nf-co.re/bacass](https://nf-co.re/bacass)).

:::info
**Có dữ liệu Nanopore?** Omicslab chạy basecalling, lắp ráp và polishing trên instance GPU và CPU. [Liên hệ](/contact) để lên kế hoạch.
:::

## Tài liệu tham khảo

1. Kolmogorov M, Yuan J, Lin Y, Pevzner PA (2019). Assembly of long, error-prone reads using repeat graphs. *Nature Biotechnology* 37:540–546. [doi:10.1038/s41587-019-0072-8](https://doi.org/10.1038/s41587-019-0072-8)
2. Kolmogorov M, Bickhart DM, Behsaz B, et al. (2020). metaFlye: scalable long-read metagenome assembly using repeat graphs. *Nature Methods* 17:1103–1110. [doi:10.1038/s41592-020-00971-x](https://doi.org/10.1038/s41592-020-00971-x)
3. Wick RR, Holt KE (2019). Polypolish: short-read polishing of long-read bacterial genome assemblies. *PLOS Computational Biology* 18:e1009802. [doi:10.1371/journal.pcbi.1007339](https://doi.org/10.1371/journal.pcbi.1007339)
