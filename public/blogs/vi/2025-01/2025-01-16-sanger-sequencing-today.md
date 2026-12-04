---
slug: sanger-sequencing-today
title: "Sanger vẫn có chỗ đứng ở đâu"
description: "Giải trình tự mao quản vẫn là cách nhanh, dễ kiểm tra để xác nhận một biến thể, kiểm tra cấu trúc plasmid hay lấp một khoảng trống nhỏ. Giới hạn của nó là thông lượng và độ nhạy, không phải mức độ liên quan."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/sanger-sequencing-today-cover.jpg
---

:::info
Giải trình tự Sanger đọc từng khuôn một, trả về sắc đồ dài khoảng 700–1000 base, và cho kết quả có thể kiểm tra từng đỉnh. So với bất kỳ nền tảng thế hệ mới nào, thông lượng của nó không đáng kể, nhưng phương pháp vẫn được dùng thường quy để xác nhận, kiểm tra cấu trúc và xử lý amplicon nhỏ. Bài này mô tả phương pháp đo cái gì, những việc nó còn là lựa chọn hợp lý, và chỗ nó không còn phù hợp.
:::

## Phương pháp đo cái gì

Giải trình tự Sanger kéo dài primer cho đến khi một nucleotide kết thúc chuỗi được gắn vào, và độ dài các đoạn tạo thành cho biết vị trí của từng base (Sanger và cộng sự, 1977). Thiết bị hiện đại gắn huỳnh quang khác nhau cho các terminator và tách sản phẩm bằng điện di mao quản (Smith và cộng sự, 1986).

![Hoá học kết thúc chuỗi: ddNTP gắn huỳnh quang kết thúc kéo dài primer, và các đoạn được tách bằng điện di mao quản](./imgs/sanger-chain-termination-method.png)

*Hình 1 — Phương pháp kết thúc chuỗi: primer được kéo dài cho đến khi một dideoxynucleotide gắn huỳnh quang được gắn vào, các đoạn được tách bằng điện di gel mao quản, và dò laser cho ra sắc đồ. Sơ đồ: [Estevezj](https://commons.wikimedia.org/wiki/File:Sanger-sequencing.svg), Wikimedia Commons, CC BY-SA 3.0 (bản PNG, đã thu nhỏ).*

Có hai tính chất đi kèm hóa học này. Mỗi phản ứng đọc một khuôn, nên một đọc ứng với một sản phẩm PCR hoặc một plasmid; và tín hiệu đến từ cả một quần thể phân tử, nên khuôn trộn sẽ cho đỉnh trộn thay vì một lời gọi sạch. Đầu ra là sắc đồ điện di, nơi chiều cao và khoảng cách đỉnh mang lượng thông tin không kém các base được gọi.

## Những việc nó vẫn làm tốt nhất

Công dụng rõ nhất là xác nhận trực giao một biến thể tìm thấy bằng giải trình tự hoặc định kiểu. Một đọc Sanger băng qua vị trí cho thấy base trực tiếp, không qua các bước căn chỉnh và lọc đã tạo ra lời gọi ban đầu, nên các quy trình lâm sàng và chẩn đoán thường giữ nó như phương pháp thứ hai (Crossley và cộng sự, 2020).

Kiểm tra cấu trúc là việc tiếp theo: một đọc băng qua điểm nối tạo dòng, vị trí đích CRISPR hay đoạn chèn tổng hợp xác nhận trình tự mong muốn có mặt và đúng khung. Amplicon nhỏ — một dòng 16S toàn chiều dài, một gene chỉ thị, một locus chẩn đoán — vừa gọn trong một đọc. Lấp khoảng trống và kiểm chứng lắp ráp trên một vùng ngắn cũng khả thi, vì có thể đặt primer gần vùng quan tâm.

## Đọc sắc đồ

Một sắc đồ tốt có đỉnh cách đều, đường nền phẳng và đỉnh đơn rõ ở từng vị trí. Đỉnh trộn tại một vị trí thường chỉ dị hợp tử hoặc khuôn trộn; đỉnh trộn từ một điểm trở đi thường chỉ có thêm hoặc mất đoạn, vì hai allele lệch nhau. Vệt thuốc nhuộm, nhiễu nền và đỉnh primer ở đầu là hiện tượng kỹ thuật, và chất lượng thường giảm sau vài trăm base.

![Trace còn đọc được (trên) bên cạnh một trace hỏng (dưới)](./imgs/sanger-chromatogram-good-and-failed-trace.jpg)

*Hình 2 — Trace còn đọc được (trên: đỉnh đơn cách đều ở từng vị trí) bên cạnh một trace hỏng (dưới: nhiễu nền, không còn tín hiệu diễn giải được). Ảnh chụp sắc đồ: [Tom David](https://commons.wikimedia.org/wiki/File:Chromatogram.jpg), Wikimedia Commons, Public domain.*

Đọc hai chiều đáng tốn thêm một phản ứng khi biến thể nằm gần cuối đọc hoặc khi cần xác định kích thước một đoạn mất. Trình tự được gọi nên được cắt về vùng sắc đồ còn diễn giải được, và nên lưu cả sắc đồ bên cạnh lời gọi, vì một trình tự trông đúng vẫn có thể che allele thứ hai ở mức thấp.

## Chỗ nó không còn phù hợp

Thông lượng là giới hạn rõ ràng: một phản ứng cho một khuôn không mở rộng được đến hàng trăm mẫu. Chi phí trên mỗi base cao dù chi phí mỗi phản ứng thấp. Giới hạn ít rõ hơn là độ nhạy. Sanger chỉ phát hiện đáng tin một allele thiểu số khi nó chiếm một phần đáng kể của khuôn, thường được nêu ở mức 15–20%, nên một biến thể somatic ở 5% có thể vô hình trong khi vẫn thu hồi được từ số đọc (Kircher & Kelso, 2010).

Các gene lớn nhiều exon, tần số allele định lượng và mẫu có hỗn hợp phức tạp vì thế không phù hợp. Với những trường hợp đó, giải trình tự đọc ngắn ở độ phủ sâu vừa cho quy mô vừa cho số đọc dạng số, và sắc đồ Sanger nên dùng để xác nhận một danh sách ngắn hơn là để phát hiện biến thể.

## Kiểm chứng trong thời đại NGS

Một phương pháp trực giao chỉ hữu ích khi kiểu sai của nó khác với phép thử ban đầu. Một đọc Sanger có thể không xác nhận được một lời gọi NGS đúng khi biến thể nằm dưới primer, khi vùng đó bị nhân bản và primer khuếch đại một paralog, hoặc khi tỉ lệ biến thể dưới ngưỡng phát hiện. Đó là giới hạn của bước xác nhận, không phải bằng chứng rằng lời gọi ban đầu sai.

Cách sắp xếp hợp lý là tuần tự: phát hiện bằng giải trình tự ở độ phủ sâu, xem lại căn chỉnh, rồi xác nhận đích danh những biến thể sẽ được báo cáo. Ghi lại trình tự primer và sắc đồ giúp bước xác nhận tái lập được.

| Việc | Vì sao Sanger phù hợp | Điều cần lưu ý |
|---|---|---|
| Xác nhận biến thể | Kiểm tra trực tiếp base tại vị trí | Primer chồng lấn và tỉ lệ biến thể |
| Kiểm tra cấu trúc và chỉnh sửa | Một đọc bao được điểm nối | Dòng trộn, lệch khung |
| Nhận diện amplicon nhỏ | 700–1000 base mỗi đọc | Khuôn trộn, đỉnh đôi |
| Lấp khoảng trống | Có thể đặt primer gần khoảng trống | Vùng lặp và hiện tượng nén đỉnh |

*Bảng 1 — Những việc một đọc Sanger còn phù hợp, kèm lưu ý cho từng việc.*

## Trên nền tảng

Sắc đồ Sanger được xem trong phần mềm chuyên dụng chứ không qua một quy trình Nextflow. Các lời gọi mà nó xác nhận thường đến từ một pipeline giải trình tự, và với DNA germline thì đó là `nf-core/sarek` ([nf-co.re/sarek](https://nf-co.re/sarek)), nơi ghi lại biến thể, bộ lọc và hệ tham chiếu đã dùng. Giữ sắc đồ Sanger và đầu ra pipeline gắn với cùng một mã mẫu là điều làm bước xác nhận kiểm toán được trên Omicslab.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Sanger, F., Nicklen, S. & Coulson, A. R. (1977). DNA sequencing with chain-terminating inhibitors. *Proceedings of the National Academy of Sciences*, 74, 5463–5467. [doi:10.1073/pnas.74.12.5463](https://doi.org/10.1073/pnas.74.12.5463)
- Smith, L. M. và cộng sự (1986). Fluorescence detection in automated DNA sequence analysis. *Nature*, 321, 674–679. [doi:10.1038/321674a0](https://doi.org/10.1038/321674a0)
- Crossley, B. M. và cộng sự (2020). Guidelines for Sanger sequencing and molecular assay monitoring. *Journal of Veterinary Diagnostic Investigation*, 32, 767–775. [doi:10.1177/1040638720905833](https://doi.org/10.1177/1040638720905833)
- Kircher, M. & Kelso, J. (2010). High-throughput DNA sequencing — concepts and limitations. *BioEssays*, 32, 524–536. [doi:10.1002/bies.200900181](https://doi.org/10.1002/bies.200900181)

- Ảnh bìa: [Checking the Genetic Analyzer](https://commons.wikimedia.org/wiki/File:Checking_the_Genetic_Analyzer_(5954411374).jpg) — U.S. Fish and Wildlife Service, Wikimedia Commons, Public domain
