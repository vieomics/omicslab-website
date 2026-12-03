---
slug: reproducible-workflows
title: "Điều gì làm một workflow tái lập được trong thực tế"
description: "Tính tái lập phụ thuộc vào mã, tham số, container, dữ liệu tham chiếu và máy chạy, không chỉ ngôn ngữ workflow. Bài viết mô tả các lớp chúng tôi ghim và những kiểm tra trước khi gọi một kết quả là tái lập được."
tags: [nextflow, reproducibility, article]
authors: [vieomics]
image: ./imgs/reproducible-workflows-cover.jpg
---

:::info
Tính tái lập nghĩa là người khác, hoặc chính người làm sau vài tháng, có thể thu được cùng kết quả từ cùng đầu vào và một môi trường được ghi lại. Đó là thuộc tính của toàn bộ hồ sơ — mã, tham số, container, dữ liệu tham chiếu và máy chạy — không chỉ của ngôn ngữ workflow. Workflow manager giúp ích, nhưng không tự tạo ra hồ sơ đó.
:::

## Ghim phần mềm dưới cả chuỗi phiên bản

Phiên bản công cụ như `1.21` là nhãn do gói phần mềm hoặc bản build container gắn vào. Digest của image xác định manifest mà các lớp của nó đã thực sự chạy. Chúng tôi ghim revision của workflow, phiên bản Nextflow, phiên bản plugin và digest container cho từng process. Khi pipeline dùng công cụ biên dịch với một thư viện cụ thể, container cũng ghi thư viện đó. Mục tiêu không phải đóng băng mọi thứ mãi mãi, mà làm cho thay đổi hiện ra rõ và có chủ đích thay vì âm thầm.

## Ghi lại đầu vào và tham số

Samplesheet, đường dẫn tham chiếu và tệp tham số thuộc về kết quả. Một dòng lệnh là hồ sơ kém vì dễ thất lạc và khó dựng lại sau khi lịch sử shell bị xóa. Chúng tôi lưu tham số đã phân giải, gồm cả giá trị mặc định không được gõ, và checksum cho từng tệp đầu vào. Nếu đầu vào là bộ dữ liệu công khai, chúng tôi ghi accession và ngày tải, vì dữ liệu công khai được cập nhật.

## Ghi lại môi trường

Nextflow tạo trace, report và timeline ghi từng tác vụ, tài nguyên và mã thoát. Các tệp này hữu ích nhưng không ghi hệ điều hành, container runtime, scheduler hay kiểu GPU. Chúng tôi thêm một ghi chú môi trường ngắn vào thư mục chạy: host, kernel, runtime, partition của scheduler và phần cứng liên quan. Kết quả số có thể khác giữa các GPU và phiên bản thư viện, nên một lượt chạy không lặp lại được trên cùng phần cứng chưa phải là lượt chạy đã tái lập.

## Dữ liệu tham chiếu trôi

Bản dựng genome, bản chú giải và cơ sở dữ liệu thay đổi. Một đường dẫn như `/refs/latest` không phải một phiên bản. Chúng tôi ghi accession, ngày phát hành và checksum, đồng thời giữ một bản sao tham chiếu đã dùng. Khi cơ sở dữ liệu cập nhật theo quý, kết quả nên nêu rõ quý nào. Đây thường là phần hỏng sau nhiều năm, khi workflow và container vẫn còn nhưng tham chiếu đã dời chỗ.

## Thử chạy lại

Bài kiểm tra thực tế là một thư mục sạch, checkout mới, tham số đã ghi và container đã ghim, không dùng cache của lần chạy gốc. Chúng tôi so checksum đầu ra và một vài con số tổng hợp sinh học. Tích hợp liên tục và nf-test bắt thay đổi mã trước khi phát hành; chúng không chứng minh kết quả dựng lại được, vì CI thường chạy trên fixture nhỏ. Một danh sách kiểm tra phát hành có một lần chạy lại đầy đủ thuyết phục hơn một bộ kiểm thử chỉ toàn màu xanh.

## Tái lập không bảo đảm điều gì

Một workflow tái lập được vẫn có thể sai. Cùng một thiên lệch, cùng một mẫu dán nhãn sai hay cùng một phép thống kê không phù hợp sẽ tái lập trung thành. Tái lập cũng không bảo đảm tính di động: workflow ghim vào một scheduler hay một kiến trúc GPU có thể không chạy nơi khác mà không sửa. Đó là các thuộc tính riêng, và gộp chúng lại dẫn đến những tuyên bố mà hồ sơ không đỡ được.

| Lớp | Cách chúng tôi ghim | Điều gì hỏng nếu thiếu |
|---|---|---|
| Mã | Revision Git và bản phát hành workflow | Commit sau đổi logic |
| Phần mềm | Digest container và phiên bản công cụ | Tag trỏ sang bản build khác |
| Tham số | Tệp tham số đã phân giải và checksum samplesheet | Giá trị mặc định hoặc đầu vào khác đi |
| Tham chiếu | Accession, ngày phát hành và checksum | Cơ sở dữ liệu dời dưới chân phân tích |
| Môi trường | Ghi chú runtime, scheduler và phần cứng | Kết quả khác trên máy khác |

*Bảng 1 — Các lớp chúng tôi ghi cho mỗi lượt chạy và lỗi mà mỗi lớp ngăn được.*

## Trên nền tảng

Pipeline nf-core công bố manifest phiên bản liệt kê công cụ và container đã dùng trong một lượt chạy, và [trang pipeline nf-core](https://nf-co.re/pipelines) ghi đầu vào, đầu ra mong đợi. Omicslab lưu cùng thông tin đó cho mỗi job, cùng tham số và digest image, để một kết quả có thể truy ngược về phần mềm đã tạo ra nó.

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành lượt chạy CPU và GPU với phiên bản và manifest được ghim. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Sandve GK và cộng sự (2013), *PLoS Computational Biology* 9(10):e1003285 — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
- Di Tommaso P và cộng sự (2017), *Nature Biotechnology* 35(4):316–319 — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels PA và cộng sự (2020), *Nature Biotechnology* 38(3):276–278 — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
- Wilkinson MD và cộng sự (2016), *Scientific Data* 3:160018 — [doi:10.1038/sdata.2016.18](https://doi.org/10.1038/sdata.2016.18)
- Kurtzer GM, Sochat V, Bauer MW (2017), *PLoS One* 12(5):e0177459 — [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
