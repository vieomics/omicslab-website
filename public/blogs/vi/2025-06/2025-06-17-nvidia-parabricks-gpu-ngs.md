---
slug: nvidia-parabricks-gpu-ngs
title: "NVIDIA Parabricks: GPU thay đổi điều gì trong một lượt gọi biến thể"
description: "Parabricks thay một số công cụ short-read quen thuộc bằng bản chạy trên GPU với cùng định dạng đầu ra. Bài ngắn về phạm vi, khi nào đáng dùng và những giới hạn cần kiểm tra."
tags: [gpu, pipelines, article]
authors: [vieomics]
image: ./imgs/nvidia-parabricks-gpu-ngs-cover.jpg
citations:
  - "https://docs.nvidia.com/clara/parabricks/latest/"
  - "https://doi.org/10.1101/gr.107524.110"
  - "https://doi.org/10.1038/nbt.4235"
---

:::info
Parabricks là bộ công cụ short-read chạy trên GPU — căn chỉnh, đánh dấu duplicate, gọi biến thể — được thiết kế để cho kết quả giống bản CPU. Cái được là thời gian chạy, không phải một phân tích khác. Nó có lợi nhất với cohort, nơi cùng một pipeline chạy hàng trăm lần.
:::

## Nó thay những bước nào

Bộ công cụ bao phủ các bước tốn thời gian của quy trình germline short-read: căn chỉnh BWA-MEM, sort và đánh dấu duplicate, BQSR, và HaplotypeCaller hoặc DeepVariant [1]. Lệnh có thể thay trực tiếp trong workflow Nextflow hoặc shell; đầu ra vẫn là BAM, VCF và metrics quen thuộc.

Vì phân tích không đổi, kiểm định so sánh tệp đầu ra chứ không so sánh phương pháp.

## Khi nào đáng dùng

- **Cohort và các lượt chạy lặp lại.** Chi phí dựng node GPU được chia đều cho nhiều mẫu.
- **Dữ liệu short-read với workflow chuẩn.** Căn chỉnh và gọi biến thể là nơi tốn thời gian, và cả hai đều có bản GPU.
- **Hạn chót.** Một lượt chạy vài giờ trên CPU có thể xong trong một buổi.

Ít hữu ích khi nút thắt không phải tính toán: truyền dữ liệu lớn, xếp hàng, hay một bước không có bản GPU.

## Giới hạn cần kiểm tra

- **Bộ nhớ GPU.** Một số cấu hình cần nhiều VRAM hơn card nhỏ nhất; công cụ sẽ dừng hoặc lỗi chứ không tự chậm lại.
- **Phạm vi công cụ.** Long-read, lắp ráp và chú giải chuyên biệt nằm ngoài bộ này.
- **Kiểm định.** "Cùng đầu ra" phải được kiểm trên dữ liệu của bạn, cùng reference và interval, trước khi chuyển production.
- **Giấy phép và container.** Bản GPU phải có trong container mà workflow dùng; ghim phiên bản quan trọng như với công cụ CPU.

## Trên nền tảng

Instance GPU dùng chung luồng khởi chạy với job CPU, và container được truyền GPU tự động. Một lượt cohort vì thế giữ nguyên workflow Nextflow, chỉ đổi image và loại máy; khác biệt thực tế là ước tính chi phí và giới hạn thời gian.

Đánh đổi vẫn như mọi Accelerator: card rẻ nhất có thể chậm hơn trên mỗi mẫu so với card lớn, và một lượt chạy vừa một giờ trên CPU không tự động cần GPU. Hãy đo một mẫu đại diện trước.

## Trên nền tảng

Lượt chạy CPU và GPU dùng chung luồng khởi chạy; pipeline thường dùng là `nf-core/sarek`, có thể trỏ tới container bật GPU cho các bước căn chỉnh và gọi biến thể ([nf-co.re/sarek](https://nf-co.re/sarek)).

:::info
**Cần so sánh?** Omicslab benchmark và chạy workflow gọi biến thể trên CPU và GPU với dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Tài liệu NVIDIA Clara Parabricks — [docs.nvidia.com/clara/parabricks](https://docs.nvidia.com/clara/parabricks/latest/)
2. McKenna A, Hanna M, Banks E, et al. (2010). The Genome Analysis Toolkit. *Genome Research* 20:1297–1303. [doi:10.1101/gr.107524.110](https://doi.org/10.1101/gr.107524.110)
3. Poplin R, Chang PC, Alexander D, et al. (2018). A universal SNP and small-indel variant caller using deep neural networks. *Nature Biotechnology* 36:983–987. [doi:10.1038/nbt.4235](https://doi.org/10.1038/nbt.4235)
