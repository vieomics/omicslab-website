---
slug: repeat-masking
title: "Che lấp trình tự lặp trước khi dự đoán gene: vì sao chữ thường quan trọng"
description: "Che lấp trình tự lặp đánh dấu vùng lặp để công cụ dự đoán gene không đọc nhầm thành vùng mã hóa. Thư viện và chế độ che lấp thay đổi lượng trình tự bị che, và kéo theo tập gene."
authors: [vieomics]
tags: [genome-assembly, article]
image: ./imgs/repeat-masking-cover.jpg
---

:::info
Che lấp trình tự lặp (repeat masking) đánh dấu những vùng trông có tính lặp để các bước sau xử lý khác đi. Công cụ dự đoán gene cho điểm tiềm năng mã hóa, và trình tự có nguồn gốc transposon chứa khung đọc mở được điểm cao; nếu không che lấp, những vùng đó tích lại thành gene. Bước này phổ biến trong chú giải sinh vật nhân thực và thường bị bỏ qua ở vi khuẩn, nơi trình tự lặp thuộc loại khác. Dù vậy, thư viện và chế độ che lấp đều làm thay đổi tập gene, nên cả hai cần được ghi trong phương pháp.
:::

## Vì sao trình tự lặp gây nhiễu

Công cụ dự đoán ab initio hỏi liệu một đoạn trình tự có giống gene mã hóa protein hay không. Transposon mang trình tự mã hóa của chính nó — transposase, resolvase, reverse transcriptase — và những mảnh ở nhiều mức thoái hóa rải khắp phần lớn bộ genome sinh vật nhân thực. Các mảnh đó có thể được dự đoán thành gene, và một họ có hàng nghìn bản sao có thể thêm hàng nghìn mục vào số gene.

Tính lặp còn làm hỏng bản lắp ráp trước khi chú giải bắt đầu. Các bản gần giống nhau bị gộp thành một, nên một gene nằm trong vùng lặp có thể chỉ còn một bản thay vì nhiều bản, hoặc bị cắt ngắn tại mối nối. Che lấp không sửa được điều đó; nó chỉ ngăn công cụ dự đoán xây tiếp trên nền sai.

![Sơ đồ một transposon mang LTR: gene cho transposition nằm giữa hai đầu cuối dài lặp lại](./imgs/retrotransposon-schematic.jpg)

*Hình 1 — Một transposon mang LTR: phần trình tự mã hóa cho việc transposition nằm giữa hai đầu cuối dài lặp lại (LTR). Chính phần mã hóa đó — transposase, reverse transcriptase và những enzym tương tự — mà công cụ dự đoán ab initio đọc thành gene, và những bản sao ở nhiều mức thoái hóa là thứ việc che lấp lấy ra khỏi tập gene. Sơ đồ retrotransposon của Sogeking, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Retrotransposon.jpg), public domain.*

## Che lấp cứng và che lấp mềm

Che lấp cứng thay vị trí lặp bằng `N`. Trình tự biến mất khỏi tầm nhìn của mọi công cụ phía sau, rõ ràng và không thể hoàn tác.

Che lấp mềm giữ nguyên base và viết chúng bằng chữ thường. Công cụ dự đoán tôn trọng chữ thường sẽ bỏ qua những vị trí đó khi xây mô hình nhưng vẫn có thể dùng chúng làm bằng chứng về sau; công cụ bỏ qua khác biệt chữ hoa - chữ thường sẽ xem vùng đó là trình tự bình thường. RepeatMasker mặc định ghi chữ thường và có thể thay bằng `N` khi được yêu cầu. Vì hai quy ước tạo ra hai tập gene khác nhau, chế độ phải được ghi lại.

## Xây thư viện

RepeatMasker so bộ genome với một thư viện trình tự lặp đồng thuận. Dfam cung cấp mô hình đã kiểm duyệt và là nguồn mặc định của nhiều quy trình; Repbase từng là bộ sưu tập tham chiếu trong thời gian dài nhưng không còn được phân phối tự do, điều này ảnh hưởng đến khả năng tái lập. RepeatModeler2 xây thư viện de novo từ chính bộ genome và thường được dùng kèm một tập đã kiểm duyệt.

Với thực vật và các bộ genome giàu trình tự lặp, EDTA kết hợp nhiều bộ phát hiện cấu trúc rồi lọc kết quả. Với vi khuẩn, bài toán hẹp hơn: yếu tố chèn, operon rRNA và vùng phức tạp thấp. ISfinder là bộ sưu tập tham chiếu cho yếu tố chèn, còn rRNA và tRNA nên do công cụ dự đoán chuyên dụng xử lý thay vì một thư viện lặp.

![Sơ đồ một yếu tố chèn của vi khuẩn: vùng gene cho transposition ở giữa bị hai đầu ngược chiều bao](./imgs/insertion-sequence-schematic.jpg)

*Hình 2 — Một insertion sequence của vi khuẩn: gene cho việc transposition nằm giữa hai đoạn lặp ngược chiều. Cấu trúc đó khiến thư viện như ISfinder nhận ra được phần tử, và cũng là lý do một bản sao không được che có thể di chuyển giữa plasmid và nhiễm sắc thể rồi để lại mảnh trong phần chú giải. Sơ đồ insertion sequence của Sogeking, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Insertion_sequence.jpg), public domain.*

## Cái giá của che lấp quá nhiều

| Thư viện | Nội dung | Phù hợp với | Rủi ro chính |
|---|---|---|---|
| Dfam | họ trình tự lặp và mô hình đã kiểm duyệt | sinh vật nhân thực, dùng chung | họ không có trong bản phát hành sẽ không được che |
| RepeatModeler2 | họ de novo từ bộ genome | bộ genome giàu trình tự lặp | gene bị phân loại nhầm lọt vào thư viện |
| EDTA | bộ phát hiện TE theo cấu trúc, có lọc | thực vật, bộ genome lớn | thời gian chạy, họ trùng lặp |
| ISfinder | yếu tố chèn | vi khuẩn, yếu tố di động | không có mô hình rRNA hay vùng phức tạp thấp |

*Bảng 1 — Bốn thư viện trình tự lặp, nội dung, và kiểu thất bại mà mỗi thư viện mời gọi.*

Che lấp mạnh tay loại bỏ gene thật. Họ gene nhiều bản, gene rRNA và đoạn phức tạp thấp nằm trong vùng mã hóa đều có thể bị che quá mức, và một họ mất thành viên sẽ cho số gene trông gọn hơn nhưng sai theo hướng ngược lại. So số gene có và không có che lấp, cùng việc kiểm tra các gene một bản đã biết còn sống, là một đối chứng ít tốn kém.

Kiểu thất bại ngược lại kín đáo hơn. Một yếu tố chèn không được che đóng góp các mảnh vượt qua bộ lọc độ dài và tiềm năng mã hóa, và phần chú giải phình thêm hàng chục gene không hoàn chỉnh mà không cơ sở dữ liệu nào ủng hộ.

## Báo cáo

Tên và phiên bản thư viện, che lấp cứng hay mềm, tỉ lệ bản lắp ráp bị che, và số gene trước và sau được ghi. Phiên bản công cụ đi kèm phần chú giải. Khi bỏ qua che lấp — thường gặp ở vi khuẩn — điều đó được nêu là một quyết định thay vì để ngầm hiểu, vì người đọc so sánh hai số gene cần biết hai bên có áp dụng cùng bước tiền xử lý hay không.

## Trên nền tảng

[nf-core/bacass](https://nf-co.re/bacass) chú giải bản lắp ráp bằng Prokka theo mặc định, hoặc bằng Bakta, DFAST hay LIFTOFF khi được yêu cầu, và các công cụ này tự dự đoán rRNA và tRNA. Che lấp trình tự lặp không phải một bước bên trong quy trình: khi bộ genome cần, che lấp được áp dụng trước khi chú giải và thư viện được ghi cùng lần chạy. Trên Omicslab, bước chú giải chạy như một tác vụ phân tích (Analysis job), và phiên bản cùng tham số đi theo kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy lắp ráp và chú giải trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Tempel S. Using and understanding RepeatMasker. *Methods in Molecular Biology.* 2012;859:29–51. [doi:10.1007/978-1-61779-603-6_2](https://doi.org/10.1007/978-1-61779-603-6_2)
- Flynn JM, Hubley R, Goubert C, và cộng sự. RepeatModeler2 for automated genomic discovery of transposable element families. *PNAS.* 2020;117(17):9451–9457. [doi:10.1073/pnas.1921046117](https://doi.org/10.1073/pnas.1921046117)
- Ou S, Su W, Liao Y, và cộng sự. Benchmarking transposable element annotation methods for creation of a streamlined, comprehensive pipeline. *Genome Biology.* 2019;20:275. [doi:10.1186/s13059-019-1905-y](https://doi.org/10.1186/s13059-019-1905-y)
- Siguier P, Perochon J, Lestrade L, Mahillon J, Chandler M. ISfinder: the reference centre for bacterial insertion sequences. *Nucleic Acids Research.* 2006;34(suppl_1):D32–D36. [doi:10.1093/nar/gkj014](https://doi.org/10.1093/nar/gkj014)
- Storer J, Hubley R, Rosen J, Wheeler TJ, Smit AF. The Dfam community resource of transposable element families, sequence models, and genome annotations. *Mobile DNA.* 2021;12:2. [doi:10.1186/s13100-020-00230-y](https://doi.org/10.1186/s13100-020-00230-y)
