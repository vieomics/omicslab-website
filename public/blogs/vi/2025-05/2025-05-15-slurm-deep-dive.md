---
slug: slurm-deep-dive
title: "Slurm từ phía người dùng: partition, QoS và fair share"
description: "Một job Slurm đang chờ là kết quả của tài nguyên xin, partition, QoS và mức sử dụng gần đây của tài khoản. Bài viết giải thích bốn tín hiệu đó và các lệnh hiển thị chúng."
tags: [nextflow, slurm, article]
authors: [vieomics]
image: ./imgs/slurm-deep-dive-cover.jpg
---

:::info
Slurm quyết định thời điểm job bắt đầu dựa trên tài nguyên job xin, partition job nhắm tới, quality of service và mức sử dụng gần đây của tài khoản. Một job nằm ở `PENDING` thường đang chờ tổ hợp các yếu tố này, không phải chờ scheduler để ý đến nó. Đọc hàng đợi với góc nhìn đó biến một lần chờ khó hiểu thành câu hỏi về tài nguyên.
:::

## Partition là các hàng đợi riêng

Partition là một nhóm node với quy tắc riêng: loại node, giới hạn thời gian, danh sách truy cập và thường cả mức ưu tiên. `sinfo` hiển thị các partition bạn được dùng, trạng thái và giới hạn thời gian. Hai partition có thể dùng chung phần cứng nhưng phục vụ mục đích khác nhau, ví dụ việc ngắn tương tác và batch dài. Chọn partition theo hàng đợi ngắn nhất là lỗi thường gặp; giới hạn và loại node quan trọng hơn số job đang thấy tại một thời điểm.

## Yêu cầu tài nguyên là một cam kết

`sbatch` giữ đúng phần bạn xin, không phải phần job dùng. `--cpus-per-task` đặt số CPU mỗi tác vụ, `--mem` mặc định là bộ nhớ mỗi node, `--gres=gpu:1` xin một GPU, và `--time` đặt giới hạn thời gian thực. Một job xin 64 GB nhưng chỉ dùng 8 GB vẫn giữ 64 GB đến khi kết thúc, làm chậm chính nó và những job phía sau. Job xin quá ít thì bị kill, thường sau nhiều giờ chạy. `seff` sau khi job xong cho thấy hiệu suất bộ nhớ và CPU, cách trực tiếp nhất để chỉnh yêu cầu cho lần sau.

## Giới hạn QoS và mức ưu tiên

Quality of service đặt các giới hạn như số job tối đa mỗi người dùng, số CPU tối đa hoặc thời gian ngắn hơn, và có thể thay đổi hệ số ưu tiên. Nhiều nơi có QoS ngắn cho job thử và QoS thường cho production. Vượt giới hạn QoS khiến job chờ với lý do như `QOSMaxJobsPerUser`, kể cả khi còn node trống. Vì vậy QoS là một phần của yêu cầu, không phải nhãn tùy chọn, và nên được ghi vào profile của pipeline.

## Fair share gắn với tài khoản

Fair share so sánh mức sử dụng gần đây của một tài khoản với shares được cấp. Dùng nhiều làm giảm ưu tiên của các job sau; một thời gian không dùng cho phép mức sử dụng suy giảm và ưu tiên hồi lại. Đơn vị thường là tài khoản hoặc dự án, không phải cá nhân, nên một array lớn của một người có thể làm chậm các job khác nộp dưới cùng tài khoản. `sshare` hiển thị shares, mức dùng và hệ số fair share; `sacct` cho thấy tài nguyên thực sự đã dùng.

## Đọc hàng đợi

`squeue -u $USER` cho trạng thái và lý do. `squeue --start` cho ước lượng khi scheduler đưa ra được, và `sprio -l` tách mức ưu tiên thành tuổi job, fair share, kích thước job, partition và QoS. Các lý do thường gặp là `Priority`, `Resources`, `PartitionTimeLimit` và giới hạn QoS. Job lặp lại việc bị kill ở giới hạn thời gian không phải lỗi scheduler; đó là yêu cầu không khớp với khối lượng công việc.

## Những thói quen rút ngắn thời gian chờ

Thử bằng job nhỏ trên QoS ngắn trước khi nộp array lớn. Dùng job array cho các mẫu thay vì một job mỗi mẫu, và checkpoint các công cụ chạy dài để lần khởi động lại không bắt đầu từ đầu. Ghi đầu ra vào hệ thống tệp scratch rồi chép kết quả cuối về. Tránh chạy lệnh nặng trên login node, và làm job idempotent nếu dùng requeue. Đây là thói quen phía người dùng; chúng không đổi scheduler, nhưng đổi lượng tài nguyên bạn cần.

| Thuật ngữ | Ý nghĩa | Ảnh hưởng thực tế |
|---|---|---|
| Partition | Hàng đợi với node và giới hạn xác định | Quyết định phần cứng và giới hạn thời gian |
| QoS | Tập giới hạn và điều chỉnh ưu tiên | Có thể giữ job chờ dù node đang rảnh |
| Fair share | Ưu tiên dựa trên mức dùng gần đây của tài khoản | Dùng nhiều gần đây làm giảm ưu tiên job sau |
| TRES | Tài nguyên theo dõi được như CPU, bộ nhớ, GPU | Thứ scheduler hạch toán và giới hạn |

*Bảng 1 — Các thuật ngữ Slurm giải thích phần lớn job đang chờ và điều mỗi thuật ngữ thay đổi.*

## Trên nền tảng

nf-core công bố các profile cấu hình theo cơ sở, gồm thiết lập Slurm, trong [bộ sưu tập config](https://nf-co.re/configs). Các profile này cho thấy executor, hàng đợi, bộ nhớ và giới hạn thời gian được diễn đạt thế nào cho một nơi. Omicslab chạy pipeline trên năng lực CPU và GPU được quản lý, để cùng một workflow Nextflow có thể chuyển giữa cụm Slurm nội bộ và nền tảng với phần tài nguyên vẫn được nêu rõ.

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành lượt chạy CPU và GPU với phiên bản và manifest được ghim. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Yoo AB, Jette MA, Grondona M (2003), *Job Scheduling Strategies for Parallel Processing*, Lecture Notes in Computer Science 2862:44–60 — [doi:10.1007/10968987_3](https://doi.org/10.1007/10968987_3)
- SchedMD, tài liệu Slurm Workload Manager — [slurm.schedmd.com/documentation.html](https://slurm.schedmd.com/documentation.html)
- SchedMD, trang man `sbatch` — [slurm.schedmd.com/sbatch.html](https://slurm.schedmd.com/sbatch.html)
- SchedMD, giới hạn tài nguyên và fair share — [slurm.schedmd.com/resource_limits.html](https://slurm.schedmd.com/resource_limits.html)
