---
slug: blast-alternatives
title: "Ngoài BLAST: khi nào DIAMOND, MMseqs2 hay HMMER phù hợp hơn"
description: "BLAST vẫn là chuẩn mực cho tìm kiếm trình tự. Với cơ sở dữ liệu lớn, truy vấn ngắn hay tương đồng xa, ba lựa chọn thay thế đổi cách đánh đổi — và mỗi lựa chọn đổi cả ý nghĩa của một hit."
tags: [sequence-search, blast, diamond, hmmer, article]
authors: [vieomics]
image: ./imgs/blast-alternatives-cover.jpg
---

:::info
BLAST đã là mặc định cho tìm kiếm trình tự hơn ba thập kỷ, và với một truy vấn đơn lẻ trên cơ sở dữ liệu vừa phải thì nó vẫn là lựa chọn hợp lý. Các phương án thay thế trong bài này không phải vật thay thế chung; chúng là những câu trả lời khác cho những ràng buộc khác. DIAMOND và MMseqs2 đổi lấy tốc độ cho tìm kiếm quy mô lớn, HMMER đổi lấy độ nhạy với tương đồng xa, và mỗi công cụ thay đổi cách diễn giải một hit theo những cách cần được ghi trong phần phương pháp.
:::

## BLAST làm gì và dừng ở đâu

BLAST+ tạo seed khớp giữa truy vấn và cơ sở dữ liệu, mở rộng chúng bằng ma trận thay thế, rồi báo alignment kèm E-value. Thống kê này được hiểu rõ, đầu ra quen thuộc, và phần mềm đã được duy trì qua nhiều thập kỷ.

Giới hạn nằm ở thực hành. Tìm hàng triệu protein trên một cơ sở dữ liệu hàng trăm triệu bản ghi là chậm ở độ nhạy protein–protein, và E-value phụ thuộc kích thước cơ sở dữ liệu, nên một ngưỡng sao chép từ lần tìm nhỏ hơn không chuyển được sang. BLAST cũng so sánh trình tự; nó không có mô hình về bảo tồn theo vị trí của một họ.

## DIAMOND: đánh chỉ mục cả hai phía

DIAMOND đánh chỉ mục cả truy vấn lẫn tham chiếu, nhờ đó tránh phải quét toàn bộ cơ sở dữ liệu cho mỗi truy vấn, và dùng bảng chữ cái acid amin rút gọn để seeding rẻ hơn. Báo cáo gốc mô tả tốc độ nhanh hơn BLASTX tới 20.000 lần trên read ngắn với độ nhạy tương đương, và các phiên bản sau thu hẹp thêm khoảng cách về độ nhạy.

Công cụ giữ đầu ra và chế độ tương thích BLAST (`blastp` và `blastx`), nên có thể thay vào pipeline sẵn có với ít thay đổi. Đánh đổi là thiết lập mặc định được chỉnh cho tốc độ; `--sensitive` và `--very-sensitive` lấy lại độ nhạy với chi phí cao hơn, và lựa chọn này cần được nêu rõ.

## MMseqs2: lọc trước, rồi align

MMseqs2 tách bài toán thành bước lọc trước nhanh và bước alignment chậm hơn, rồi lưu kết quả trong một định dạng cơ sở dữ liệu có thể tái sử dụng. Công cụ xử lý cả tìm kiếm protein và nucleotide, tìm kiếm lặp theo profile, và phân cụm. Linclust, chế độ phân cụm thời gian tuyến tính, khiến việc phân cụm hàng trăm triệu trình tự trở nên khả thi.

Cùng bộ máy này được dùng để dựng multiple sequence alignment cho dự đoán cấu trúc, một lý do khiến nó phổ biến ngoài metagenomics. Độ nhạy phụ thuộc thiết lập lọc trước, nên `--sensitivity` và số vòng lặp cần được ghi lại.

## HMMER: profile thay vì trình tự

Profile hidden Markov model biểu diễn một họ như phân bố acid amin theo từng vị trí cùng xác suất gap, được dựng từ một alignment. `hmmsearch` chấm điểm trình tự với mô hình đó, `phmmer` dựng profile từ một truy vấn đơn, và `jackhmmer` lặp. HMMER3 tăng tốc tìm kiếm bằng một chuỗi bộ lọc, và đó là điều khiến tìm kiếm profile đủ nhanh cho sử dụng thường quy.

Profile phát hiện tương đồng xa mà tìm kiếm từng cặp bỏ sót, vì mức bảo tồn được đánh trọng số theo vị trí. Cái giá là mô hình chỉ tốt bằng alignment đứng sau nó, và một họ được tuyển chọn kém sẽ cho ra những hit trông đáng tin nhưng ít ý nghĩa.

## Chọn giữa các công cụ

| Công cụ | Phương pháp chính | Phù hợp nhất với | Cần lưu ý |
|---|---|---|---|
| BLAST+ | Seed rồi mở rộng | Truy vấn đơn lẻ, thống kê quen thuộc | Chậm ở quy mô lớn; E-value phụ thuộc kích thước cơ sở dữ liệu |
| DIAMOND | Đánh chỉ mục hai phía, bảng chữ cái rút gọn | Tìm kiếm protein quy mô lớn, metagenomics | Mặc định thiên về tốc độ hơn độ nhạy |
| MMseqs2 | Lọc trước rồi alignment | Phân cụm, tìm kiếm lặp, tập dữ liệu rất lớn | Độ nhạy do tham số lọc trước quyết định |
| HMMER3 | Profile HMM | Tương đồng xa, họ domain | Phụ thuộc chất lượng alignment đầu vào |

*Bảng 1 — Bốn chiến lược tìm kiếm và điều kiện mà mỗi chiến lược phù hợp hơn.*

Nguyên tắc thực hành chúng tôi theo là chọn phương pháp từ câu hỏi: kiểm tra nhanh vài protein với một proteome tham chiếu là việc của BLAST hoặc DIAMOND, gán hàng triệu read là việc của MMseqs2 hoặc DIAMOND, và hỏi một protein có thuộc một họ đã biết hay không là việc của HMMER. Dù dùng công cụ nào, chúng tôi báo cáo công cụ và phiên bản, phiên bản cơ sở dữ liệu, ma trận thay thế hoặc mô hình, ngưỡng E-value và độ phủ, và việc tìm kiếm có lặp hay không. Những chi tiết này thay đổi danh sách hit nhiều hơn việc chọn công cụ thường làm.

## Trên nền tảng

Tìm kiếm profile bằng HMMER, cùng với chú giải và sàng lọc kháng thuốc, chạy qua [nf-core/funcscan](https://nf-co.re/funcscan). Trên Omicslab workflow chạy như một analysis job, và phiên bản cơ sở dữ liệu được giữ cùng đầu ra để có thể lặp lại tìm kiếm trên đúng phiên bản đó sau này.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy chú giải và các phân tích dựa trên mô hình trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Altschul SF, Gish W, Miller W, và cộng sự (1990). Basic local alignment search tool. *Journal of Molecular Biology*, 215(3), 403–410. [doi:10.1016/S0022-2836(05)80360-2](https://doi.org/10.1016/S0022-2836(05)80360-2)
- Camacho C, Coulouris G, Avagyan V, và cộng sự (2009). BLAST+: architecture and applications. *BMC Bioinformatics*, 10, 421. [doi:10.1186/1471-2105-10-421](https://doi.org/10.1186/1471-2105-10-421)
- Buchfink B, Xie C, Huson DH (2015). Fast and sensitive protein alignment using DIAMOND. *Nature Methods*, 12, 59–60. [doi:10.1038/nmeth.3176](https://doi.org/10.1038/nmeth.3176)
- Steinegger M, Söding J (2017). MMseqs2 enables sensitive protein sequence searching for the analysis of massive data sets. *Nature Biotechnology*, 35, 1026–1028. [doi:10.1038/nbt.3988](https://doi.org/10.1038/nbt.3988)
- Eddy SR (2011). Accelerated profile HMM searches. *PLoS Computational Biology*, 7(10), e1002195. [doi:10.1371/journal.pcbi.1002195](https://doi.org/10.1371/journal.pcbi.1002195)

- Ảnh bìa: [Cable racks at a grid computing center, Fermilab](https://commons.wikimedia.org/wiki/File:Cable_racks_at_grid_computing_center,_Fermilab_with_blue_lights.jpg) — U.S. Department of Energy, Wikimedia Commons, Public domain
