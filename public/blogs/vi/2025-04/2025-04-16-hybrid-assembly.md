---
slug: hybrid-assembly
title: "Lắp ráp lai: kết hợp trình tự ngắn và trình tự dài"
description: "Trình tự ngắn cho độ chính xác, trình tự dài cho khả năng bắc qua vùng lặp. Lắp ráp lai dùng cả hai, và kết quả phụ thuộc vào thứ tự kết hợp cũng như mức tin cậy dành cho mỗi loại dữ liệu."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/hybrid-assembly-cover.jpg
---

:::info
Lắp ráp lai kết hợp hai tập read có kiểu sai khác nhau: read ngắn chính xác nhưng không bắc qua được vùng lặp, read dài bắc qua vùng lặp nhưng mang lỗi indel. Thứ tự dùng hai loại quyết định lỗi nào được sửa và lỗi nào đi vào trình tự cuối. Bài viết mô tả hai thứ tự thường dùng, những gì read dài thực sự sửa, và các bước kiểm tra trước khi chấp nhận kết quả.
:::

## Mỗi loại read đóng góp gì

Read Illumina ngắn, thường 100–250 bp, sai số mỗi base dưới 1% và tập trung ở hai đầu read. Hạn chế của chúng là độ dài: vùng lặp dài hơn read thì không bắc qua được, nên bộ lắp ráp dừng lại hoặc gộp vùng đó.

Read dài từ Oxford Nanopore hoặc PacBio dài từ vài nghìn đến vài chục nghìn base, sai số chủ yếu là indel nhỏ, đặc biệt trong vùng homopolymer. Độ chính xác của read thô đã tăng đáng kể với các hóa học mới, nhưng bản lắp ráp từ read dài thường vẫn được hiệu chỉnh (polish) trước khi báo cáo.

## Hai thứ tự kết hợp

Chiến lược read ngắn trước dựng đồ thị từ các read chính xác, dùng read dài để gỡ vùng lặp và nối qua chúng, rồi hiệu chỉnh bằng read ngắn. Unicycler thực hiện thứ tự này cho bộ genome vi khuẩn và là cách chịu được độ phủ read dài thấp tốt nhất, vì đồ thị read ngắn đảm nhận phần cấu trúc.

![Sơ đồ pipeline Unicycler: đồ thị lắp ráp read ngắn, gán số bản sao, bắc cầu bằng read ngắn và read dài, áp dụng cầu, gộp contig và hiệu chỉnh bằng read ngắn](./imgs/unicycler-pipeline.png)

*Hình 1 — Thứ tự "ngắn trước" trong một bức tranh: SPAdes dựng đồ thị ban đầu (A), số bản sao được gán cho từng contig (B), các cầu từ read ngắn và read dài sau đó gỡ vùng lặp giữa các contig một bản (C–D), cầu được áp dụng theo thứ tự chất lượng giảm dần (E), các contig được gộp (F) và bản lắp ráp cuối được hiệu chỉnh bằng read ngắn (G). Read dài chỉ đảm nhận phần cấu trúc sau khi đồ thị read ngắn đã tồn tại. Hình 1 từ [Unicycler: resolving bacterial genome assemblies from short and long sequencing reads](https://doi.org/10.1371/journal.pcbi.1005595), Wick và cộng sự, PLOS Computational Biology, CC BY 4.0; thu nhỏ còn 1600 px chiều rộng, các phần còn lại không đổi.*

Chiến lược read dài trước lắp ráp chỉ từ read dài — Flye là lựa chọn phổ biến — rồi hiệu chỉnh bằng read ngắn, ví dụ với Pilon hoặc Polypolish. Cách này đơn giản hơn, giữ được cấu trúc tầm xa mà đồ thị read ngắn có thể đã làm mất, và phụ thuộc vào độ phủ read dài đủ dày; với độ phủ mỏng, bản lắp ráp sẽ vỡ.

![Biểu đồ đường thể hiện độ liên tục của bản lắp ráp theo độ phủ read dài: NGA50 tăng nhanh khi độ phủ read dài vượt khoảng 4×, với một panel gộp và mười hai bộ genome tham chiếu riêng](./imgs/hybrid-nga50-vs-long-read-depth.png)

*Hình 2 — Độ liên tục (NGA50) của các bản lắp ráp lai đặt theo độ phủ read dài, lấy trung bình qua các độ dài read và độ chính xác read; panel trên gộp cả mười hai bộ genome tham chiếu, các panel bên dưới hiển thị từng bộ riêng. Dưới khoảng 4×, bản lắp ráp gần như đứng yên ở mức liên tục ban đầu, và các đường leo lên khi đủ độ phủ read dài — ý nghĩa của việc bản lắp ráp "dài trước" phụ thuộc vào độ phủ và vỡ ra khi độ phủ mỏng. Hình 5 từ [Unicycler: resolving bacterial genome assemblies from short and long sequencing reads](https://doi.org/10.1371/journal.pcbi.1005595), Wick và cộng sự, PLOS Computational Biology, CC BY 4.0; thu nhỏ còn 1600 px chiều rộng, các phần còn lại không đổi.*

| Chiến lược | Thứ tự các bước | Phù hợp khi | Rủi ro chính |
|---|---|---|---|
| Ngắn trước | đồ thị read ngắn → read dài nối và gỡ lặp → hiệu chỉnh bằng read ngắn | độ phủ read dài vừa phải | lỗi đồ thị còn lại nếu read dài quá ít |
| Dài trước | lắp ráp read dài → hiệu chỉnh bằng read ngắn | độ phủ read dài dày | lỗi homopolymer chưa hết, bản lắp ráp bị vỡ |
| Chỉ read dài | lắp ráp read dài → hiệu chỉnh bằng read dài | không có read ngắn | tỉ lệ indel còn lại cao hơn |

*Bảng 1 — Ba chiến lược lắp ráp trên cùng dữ liệu, và điều kiện để mỗi cách là hợp lý.*

## Read dài sửa được gì

Lợi ích đầu tiên là cấu trúc. Operon rRNA tồn tại thành nhiều bản gần giống nhau, yếu tố chèn (insertion sequence) rải rác khắp nhiễm sắc thể, và plasmid thường chia sẻ vùng lặp với nhiễm sắc thể. Bản lắp ráp chỉ từ read ngắn gộp hoặc tách những vùng này; một read dài vượt qua vùng lặp sẽ giải quyết chúng.

Lợi ích thứ hai nằm ở mức replicon. Read dài có thể giữ plasmid tách khỏi nhiễm sắc thể và đóng vòng các phân tử tròn, điều này thay đổi cả số contig lẫn tập gene gán cho mỗi replicon. Khác biệt độ phủ giữa nhiễm sắc thể và plasmid khi đó hiện ra thay vì bị lấy trung bình.

## Nơi vẫn thất bại

Lắp ráp lai không vá được vùng thiếu dữ liệu. Một vùng vắng trong cả hai tập read vẫn vắng, và plasmid có độ phủ thấp có thể bị bước lọc của bộ lắp ráp loại bỏ. Read dài thể khảm — hai đoạn nối với nhau ngay trong thư viện — có thể tạo mối nối mà không read ngắn nào ủng hộ; hiệu chỉnh không gỡ được chúng.

Vùng lặp gần giống nhau và dài hơn read dài vẫn mơ hồ, và bộ lắp ráp có thể chọn một cách sắp xếp tùy ý. Hiệu chỉnh quá tay là vấn đề riêng: sửa mạnh có thể đưa thay thế base vào những vùng read ngắn ánh xạ kém, nên cần ghi lại số vòng hiệu chỉnh.

## Đánh giá kết quả

Chúng tôi so bản lắp ráp lai với bản chỉ dùng read ngắn trên cùng dữ liệu: tổng độ dài, số contig, N50 ([N50 mô tả điều gì](/blogs/n50-and-assembly-metrics)) và NGA50 so với tham chiếu khi có, độ đầy đủ BUSCO, và tỉ lệ mỗi tập read ánh xạ ngược lại. Biểu đồ độ phủ dọc theo contig cho biết một mối nối có được ủng hộ trên toàn chiều dài hay không.

Xem đồ thị lắp ráp, ví dụ bằng Bandage, thường cho nhiều thông tin hơn bất kỳ chỉ số đơn lẻ nào: vùng lặp chưa gỡ hiện thành mớ rối, plasmid tròn hiện thành vòng kín. Khi có nhiều bản lắp ráp từ read dài, cách tiếp cận đồng thuận như Trycycler có thể giải quyết chỗ bất đồng giữa chúng trước khi hiệu chỉnh.

## Trên nền tảng

[nf-core/bacass](https://nf-co.re/bacass) nhận read ngắn, read dài hoặc cả hai, và tự nhận loại read cho từng mẫu. Ở chế độ lai, quy trình cung cấp Unicycler và Dragonflye; bản lắp ráp có read dài có thể được hiệu chỉnh bằng Medaka hoặc NanoPolish trước khi QUAST, BUSCO và chú giải chạy. Trên Omicslab, quy trình chạy như một tác vụ phân tích (Analysis job), nên bản lắp ráp, các chỉ số và phiên bản công cụ nằm cùng một chỗ.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy lắp ráp và chú giải trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Wick RR, Judd LM, Gorrie CL, Holt KE. Unicycler: resolving bacterial genome assemblies from short and long sequencing reads. *PLOS Computational Biology.* 2017;13(6):e1005595. [doi:10.1371/journal.pcbi.1005595](https://doi.org/10.1371/journal.pcbi.1005595)
- Kolmogorov M, Yuan J, Lin Y, Pevzner PA. Assembly of long, error-prone reads using repeat graphs. *Nature Biotechnology.* 2019;37(5):540–546. [doi:10.1038/s41587-019-0072-8](https://doi.org/10.1038/s41587-019-0072-8)
- Walker BJ, Abeel T, Shea T, và cộng sự. Pilon: an integrated tool for comprehensive microbial variant detection and genome assembly improvement. *PLOS ONE.* 2014;9(11):e112963. [doi:10.1371/journal.pone.0112963](https://doi.org/10.1371/journal.pone.0112963)
- Wick RR, Judd LM, Cerdeira LT, và cộng sự. Trycycler: consensus long-read assemblies for bacterial genomes. *Genome Biology.* 2021;22:266. [doi:10.1186/s13059-021-02483-z](https://doi.org/10.1186/s13059-021-02483-z)
