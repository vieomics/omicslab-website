---
slug: container-registries
title: "Chọn container registry cho bioinformatics"
description: "Registry lưu các lớp của container image và phân phối chúng theo tag hoặc digest. Bài viết so sánh registry công khai, riêng tư và nội bộ, cùng những chi tiết quyết định pipeline còn chạy được vào năm sau hay không."
tags: [nextflow, containers, article]
authors: [vieomics]
image: ./imgs/container-registries-cover.jpg
---

:::info
Container registry lưu các lớp của image và phân phối chúng theo tag hoặc digest. Registry là một phần của hồ sơ tái lập: một image không kéo được, hoặc một tag đã bị trỏ sang chỗ khác, làm pipeline hỏng ngay cả khi mã workflow không đổi. Việc chọn registry chủ yếu liên quan đến truy cập, truyền dữ liệu và thời hạn lưu, không phải tính năng.
:::

## Tag thay đổi, digest thì không

Một tag như `quay.io/biocontainers/fastqc:0.12.1` là nhãn có thể được gán lại. Digest như `sha256:...` định danh manifest theo nội dung, nên cùng digest trả về cùng các lớp. Tag thuận tiện để đọc và tìm phiên bản; digest là thứ nên đưa vào cấu hình production. Khi workflow ghim digest và digest biến mất khỏi registry, lỗi hiện ra ngay thay vì âm thầm đổi sang phiên bản công cụ khác.

## Registry công khai và giới hạn

Docker Hub là mặc định của nhiều image và áp giới hạn số lần kéo cho người dùng ẩn danh. Quay lưu dự án BioContainers và nhiều image nf-core. GitHub Container Registry và registry của nhà cung cấp cloud thuận tiện khi mã đã nằm trong cùng tài khoản. Registry công khai phù hợp với công cụ mở và dữ liệu mở, nhưng một cụm khởi động hai trăm tác vụ cùng lúc có thể dùng hết hạn mức và làm job lỗi vì lý do không liên quan đến phân tích.

## Registry riêng tư và nội bộ

Registry riêng tư thêm xác thực, phân quyền theo dự án, log kiểm toán và quy tắc lưu trữ. Registry nội bộ giữ image gần các node tính toán, giảm lưu lượng ra ngoài và thời gian kéo. Cả hai không thay thế được sao lưu: registry là một dịch vụ, và dự án đôi khi bị xóa hoặc đổi tên. Với một phòng lab, mức tối thiểu là registry có lưu trữ dài hạn, có người chịu trách nhiệm được ghi rõ, và token có thể xoay vòng mà không làm hỏng các workflow.

## Kích thước image và truyền dữ liệu

Kích thước image ảnh hưởng thời gian khởi động trên từng node. Một image vài gigabyte được một job array kéo về có thể chiếm phần lớn thời gian chạy. Các lớp dùng chung giúp ích, và mirror hoặc proxy cache nội bộ giảm việc truyền lặp lại. Apptainer và Singularity có thể kéo image Docker rồi chuyển thành một tệp SIF, thuận tiện trên hệ thống tệp dùng chung nhưng thêm một bước chuyển đổi cần được ghi lại. Dịch vụ build theo yêu cầu như Wave bớt được phần bảo trì image, đổi lại phụ thuộc thêm một dịch vụ bên ngoài.

## Nguồn gốc và kiến trúc

Một tag có thể trỏ đến manifest khác nhau cho amd64 và arm64. Nếu cụm trộn kiến trúc, cần ghim cả nền tảng lẫn digest, nếu không cùng một cấu hình có thể kéo về image khác. Chữ ký và software bill of materials ngày càng phổ biến, hữu ích khi cần truy image về kho mã nguồn và bản build. Chúng không thay thế digest, và chữ ký cho biết ai build image, không cho biết công cụ có đúng hay không.

## Danh sách kiểm tra trước khi chọn

Chúng tôi hỏi registry có hỗ trợ image OCI không, xác thực trên node tính toán hoạt động thế nào, giới hạn kéo và chi phí lưu lượng ra sao, dữ liệu được lưu ở đâu, image được giữ bao lâu, và có thể xuất image nếu dịch vụ đóng cửa hay không. Với pipeline sẽ được trích dẫn trong bài báo, chúng tôi ghi cả digest và URL registry trong phần phương pháp, không chỉ phiên bản công cụ.

| Loại registry | Phù hợp với | Hạn chế chính |
|---|---|---|
| Công khai (Docker Hub, Quay) | Công cụ mở và pipeline dùng chung | Giới hạn số lần kéo, tag có thể đổi |
| Nhà cung cấp cloud | Nhóm đã dùng cloud đó | Chi phí lưu lượng và gắn với tài khoản |
| Nội bộ | Cụm lớn và dữ liệu riêng | Tự bảo trì và sao lưu |
| Mirror nội bộ | Kéo lặp lại trên nhiều node | Dung lượng và đồng bộ |

*Bảng 1 — Các loại registry chúng tôi dùng và ràng buộc quan trọng nhất của mỗi loại.*

## Trên nền tảng

Cấu hình pipeline nf-core gán container cho từng module, và [trang pipeline nf-core](https://nf-co.re/pipelines) cho thấy lượt chạy sẽ kéo những image nào. Omicslab ghim các image đó bằng digest cho từng lượt chạy và ghi digest vào manifest, để lần chạy lại sau này không phụ thuộc vào việc tag còn trỏ đúng chỗ hay không.

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành lượt chạy CPU và GPU với phiên bản và manifest được ghim. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Kurtzer GM, Sochat V, Bauer MW (2017), *PLoS One* 12(5):e0177459 — [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
- da Veiga Leprevost F và cộng sự (2017), *Bioinformatics* 33(16):2580–2582 — [doi:10.1093/bioinformatics/btx192](https://doi.org/10.1093/bioinformatics/btx192)
- Boettiger C (2015), *ACM SIGOPS Operating Systems Review* 49(1):71–79 — [doi:10.1145/2723872.2723882](https://doi.org/10.1145/2723872.2723882)
- Open Container Initiative, Distribution specification — [github.com/opencontainers/distribution-spec](https://github.com/opencontainers/distribution-spec)
