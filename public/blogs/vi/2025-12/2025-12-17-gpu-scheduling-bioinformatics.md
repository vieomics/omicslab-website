---
slug: gpu-scheduling-bioinformatics
title: "Lập lịch job GPU cho bioinformatics: hàng đợi, bộ nhớ và GPU nhàn rỗi"
description: "Job GPU khác job CPU trong một hàng đợi dùng chung ở điểm nào: yêu cầu đúng phần tài nguyên, tránh lỗi hết bộ nhớ, và đo xem bộ tăng tốc có thực sự đáng chi phí hay không."
authors: [vieomics]
tags: [platform, gpu-computing, article]
image: ./imgs/gpu-scheduling-bioinformatics-cover.jpg
---

:::info
GPU là một đơn vị cấp phát đơn lẻ và đắt, trong khi phần lớn công việc bioinformatics dùng nó theo từng đợt: alignment, gọi biến thể, basecalling, dự đoán cấu trúc. Vì vậy lập lịch ở đây ít liên quan đến công bằng giữa người dùng hơn là giữ cho thiết bị không nhàn rỗi giữa các tác vụ ngắn. Ghi chú này trình bày những quyết định có ý nghĩa trong các hàng đợi chúng tôi đã vận hành: yêu cầu gì, đặt bộ nhớ thế nào, và đo chỉ số nào để biết bộ tăng tốc đang hoàn vốn.
:::

## Vì sao job GPU được lập lịch khác

Một job CPU có thể được xếp vào một core và chia sẻ node với hàng chục job khác. Job GPU hoặc nhận được thiết bị, hoặc chờ, và job đang chờ không giữ tài nguyên nào. Sự bất đối xứng đó định hình phần còn lại: cái giá của một lần xếp sai không phải là job chậm hơn mà là thiết bị nhàn rỗi, và thiết bị nhàn rỗi vẫn bị tính tiền dù có tính toán hay không.

Hệ quả thực tế là hàng đợi GPU ưu đãi các job ngắn, được chia đúng cỡ. Job dài giữ thiết bị trong lúc đọc từ lưu trữ mạng sẽ chặn công việc khác; nhiều job ngắn có cùng tổng thời gian chạy thường xong sớm hơn và để lại ít thời gian nhàn rỗi hơn.

## Yêu cầu đúng tài nguyên

Phần lớn hệ thống đưa GPU ra qua cơ chế tài nguyên chung của Slurm, với một partition dành riêng cho công việc dùng bộ tăng tốc. Yêu cầu một GPU là yêu cầu toàn bộ thiết bị, trừ khi hệ thống đã bật phân vùng. Trên phần cứng A100 và H100, các profile multi-instance GPU cho phép một job nhận một phần thiết bị, hữu ích với những công cụ không dùng nổi toàn bộ card.

| Loại công việc | Ràng buộc chính | Cách lập lịch |
|---|---|---|
| Alignment short-read (dùng GPU) | Bộ nhớ thiết bị và I/O đầu vào | Một GPU cho mỗi mẫu; đưa FASTQ về lưu trữ cục bộ |
| Gọi biến thể | Bộ nhớ thiết bị, sau đó là thời gian chạy | Kiểm tra mức bộ nhớ được ghi trong tài liệu theo bản genome |
| Basecalling | Thông lượng duy trì liên tục | Giữ thiết bị bận; gom flowcell theo lô |
| Dự đoán cấu trúc | Bộ nhớ cho mỗi mô hình | Xếp tuần tự các job dài; tránh cấp phát quá mức |

*Bảng 1 — Bốn loại công việc GPU, tài nguyên giới hạn chúng, và cách chúng tôi xếp hàng từng loại.*

Hai kiểu yêu cầu dễ sai. Xin nhiều GPU hơn mức công cụ dùng được không tạo ra tăng tốc và lấy đi năng lực của người khác. Xin thiếu bộ nhớ dẫn đến lỗi hết bộ nhớ vài phút sau khi bắt đầu, tệ hơn là phải chờ, vì suất trong hàng đợi đã bị dùng và công việc bị mất.

## Bộ nhớ là ràng buộc quyết định

Tài liệu của nhà sản xuất cho các công cụ genomics trên GPU liệt kê yêu cầu bộ nhớ theo từng công cụ, và các con số đó phụ thuộc vào kích thước genome, độ dài read và hệ thống tham chiếu. Trong kinh nghiệm của chúng tôi, lỗi tập trung ở hai cực: đầu vào whole-genome trên card chỉ phù hợp với exome, và nhiều job nhỏ chạy cùng lúc khiến bộ nhớ máy chủ, chứ không phải bộ nhớ thiết bị, trở thành giới hạn.

Một lần chạy hiệu chuẩn ngắn trên mẫu đại diện rẻ hơn việc phát hiện giới hạn đó trong production. Khi đã biết mức đỉnh, nên xin dư khoảng hai mươi phần trăm thay vì nhảy lên cỡ card tiếp theo, vì làm vậy sẽ bỏ trống năng lực.

## Giữ thiết bị bận

Bộ tăng tốc mất phần lớn lợi thế trong các khoảng trống. Ba biện pháp có ích với chúng tôi: giới hạn thời gian chạy trên partition GPU để một job bị treo không giữ thiết bị cả ngày, bật backfill để job ngắn lấp vào các cửa sổ đặt trước, và tách công việc tương tác khỏi công việc theo lô để một phiên notebook không chiếm card mà pipeline cần.

Tương thích phiên bản thuộc cùng câu chuyện. Một công cụ GPU gắn với phiên bản CUDA, phiên bản driver và thường với một ảnh container cụ thể. Ghim ảnh là một phần của lập lịch chứ không phải việc làm sau, vì một lần nâng cấp driver giữa tuần có thể vô hiệu hóa hàng đợi vẫn chạy tốt hôm thứ Hai.

## Chúng tôi đo gì

Chúng tôi theo dõi mức sử dụng thiết bị trong lúc chạy, thời gian chờ trong hàng đợi, thời gian chạy và chi phí trên mỗi mẫu. Mức sử dụng là chỉ số trung thực: một job chạy một giờ với mức sử dụng mười lăm phần trăm thường sẽ nhanh hơn trên CPU khi tính cả thời gian chờ. Chi phí trên mỗi mẫu là con số trụ lại được qua các lần xét ngân sách.

## Trên nền tảng

Omicslab chạy pipeline GPU và CPU sau cùng một giao diện, với ảnh container và phiên bản công cụ được ghi lại cho từng lần chạy. Danh mục pipeline gồm các workflow nf-core hỗ trợ chạy trên GPU, và mỗi lần chạy báo cáo tài nguyên đã dùng, nhờ đó có thể so sánh một lần chạy tăng tốc với baseline CPU trên cùng bộ dữ liệu.

:::info
**Đang chạy production?** Omicslab vận hành pipeline GPU và CPU với phiên bản ghim và ước tính chi phí. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Di Tommaso và cộng sự (2017), *Nature Biotechnology* — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels và cộng sự (2020), *Nature Biotechnology* — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Tài liệu NVIDIA Clara Parabricks — [docs.nvidia.com/clara/parabricks](https://docs.nvidia.com/clara/parabricks/)
- Tài liệu quản lý tài nguyên Slurm — [slurm.schedmd.com/gres.html](https://slurm.schedmd.com/gres.html)
