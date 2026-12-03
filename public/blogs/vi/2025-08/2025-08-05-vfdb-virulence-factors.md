---
slug: vfdb-virulence-factors
title: "Chú giải yếu tố độc lực vi khuẩn bằng VFDB"
description: "VFDB là cơ sở dữ liệu tham chiếu có kiểm duyệt về các yếu tố độc lực của vi khuẩn. Bài viết mô tả nội dung cơ sở dữ liệu, cách tìm kiếm tương đồng gán chức năng và các bước kiểm tra trước khi báo cáo một kết quả."
tags: [bacterial-genomics, functional-annotation, virulence, article]
authors: [vieomics]
image: ./imgs/vfdb-virulence-factors-cover.jpg
---

:::info
VFDB là cơ sở dữ liệu có kiểm duyệt về yếu tố độc lực vi khuẩn, kèm liên kết tới cơ chế tương ứng. Tìm kiếm trên VFDB gán một chức năng khả dĩ cho protein, không phải kiểu hình cho chủng; bài viết mô tả cấu trúc, cách tạo kết quả khớp và các bước kiểm tra.
:::

## Cơ sở dữ liệu chứa gì

VFDB tách tập lõi đã kiểm chứng thực nghiệm khỏi tập tương đồng dự đoán. Các mục sắp theo cơ chế: bám dính, xâm nhập, di động, hệ tiết, độc tố. Bản 2022 bổ sung sơ đồ phân loại có cấu trúc, giúp tổng hợp theo chức năng thay vì theo tên gene.

## Cách tạo kết quả khớp

Phần lớn quy trình dự đoán protein từ contig rồi so sánh với VFDB bằng DIAMOND hoặc BLASTP; một số họ protein cần profile HMM. Tham số không trung tính: ngưỡng lỏng trả về tương đồng xa, ngưỡng chặt bỏ sót allele phân kỳ. Chúng tôi ghi lại phiên bản cơ sở dữ liệu, công cụ, độ tương đồng và độ phủ, vì thiếu chúng thì không thể tái lập. `nf-core/funcscan` chạy một số bước sàng lọc như vậy trong cùng quy trình.

| Trường | Lý do ghi lại |
|---|---|
| Mã và nhóm VFDB | Gắn kết quả với mục đã kiểm duyệt và cơ chế |
| Độ tương đồng, độ phủ | Phân biệt khớp gần với khớp một phần hoặc rất xa |
| Contig và tọa độ | Cho biết gene nguyên vẹn hay nằm ở ranh giới |
| Phiên bản | Giúp tái lập kết quả |

*Bảng 1 — Các trường chúng tôi lưu cho mỗi kết quả khớp yếu tố độc lực.*

## Đọc kết quả một cách thận trọng

Kết quả khớp cho biết gene có mặt và giống một yếu tố đã biết; nó không cho biết gene được biểu hiện, protein còn chức năng hay chủng gây bệnh. Gene roi và capsule phổ biến ở cả bộ genome không gây bệnh, nên không tự chúng là bằng chứng độc lực. Kết quả khớp một phần ở đầu contig thường gặp trong lắp ráp đọc ngắn, nên báo là chưa đầy đủ thay vì tính là gene nguyên vẹn. Cơ sở dữ liệu đầy đủ hơn với tác nhân được nghiên cứu nhiều, nên không có kết quả khớp là bằng chứng yếu hơn; khi có kiểu hình, chúng tôi nêu rõ điểm không khớp.

## Trên nền tảng

Có thể chạy bước sàng lọc VFDB qua [nf-core/funcscan](https://nf-co.re/funcscan), quy trình cũng bao gồm gene kháng kháng sinh và cụm gene sinh tổng hợp. Trên Omicslab, quy trình chạy như tác vụ phân tích, phiên bản cơ sở dữ liệu và tham số lưu cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Chen L và cộng sự (2005), *Nucleic Acids Research* 33(Database issue):D325–D328 — [doi:10.1093/nar/gki008](https://doi.org/10.1093/nar/gki008)
- Liu B và cộng sự (2022), *Nucleic Acids Research* 50(D1):D912–D917 — [doi:10.1093/nar/gkab1107](https://doi.org/10.1093/nar/gkab1107)
- Buchfink B, Xie C, Huson DH (2015), *Nature Methods* 12(1):59–60 — [doi:10.1038/nmeth.3176](https://doi.org/10.1038/nmeth.3176)
- `nf-core/funcscan` — [nf-co.re/funcscan](https://nf-co.re/funcscan)
