---
slug: silva-database-16s
title: "SILVA và cơ sở dữ liệu tham chiếu cho định danh 16S"
description: "SILVA cung cấp trình tự tham chiếu và taxonomy cho phần lớn các phép định danh 16S. Bài viết mô tả cách cơ sở dữ liệu được xây dựng, cách bộ phân loại dùng nó và cách báo cáo một phép định danh mà không nói quá."
tags: [microbiome, 16s-rrna, article]
authors: [vieomics]
image: ./imgs/silva-database-16s-cover.jpg
---

:::info
Một nghiên cứu 16S thường kết thúc bằng một bảng tên, và phần lớn các tên đó được tạo ra bằng cách so sánh đoạn đọc ngắn với một cơ sở dữ liệu tham chiếu. SILVA là một trong những khung tham chiếu được dùng nhiều nhất cho bước này. Bài viết mô tả cơ sở dữ liệu đóng góp gì, taxonomy của nó quan hệ thế nào với các khung khác, và phần nào của một phép định danh nên được báo cáo. Tên có được theo cách này là suy luận từ một mô hình, không phải quan sát trực tiếp sinh vật.
:::

## Cơ sở dữ liệu quyết định điều gì

Bộ phân loại không đọc tên loài từ trình tự. Nó so amplicon với các trình tự tham chiếu đã gán nhãn rồi trả về nhãn gần nhất mà mô hình hỗ trợ, kèm một giá trị tin cậy. Vì vậy cơ sở dữ liệu quy định vốn từ của nghiên cứu: taxon nào có trong kết quả, ở bậc nào, và bao nhiêu phần của đa dạng đã biết được đại diện. Hai nghiên cứu dùng hai phiên bản phát hành khác nhau có thể mô tả cùng một quần xã bằng những tên khác nhau, và khác biệt đó đôi khi thuộc về taxonomy chứ không thuộc về sinh học.

## SILVA được tập hợp như thế nào

SILVA thu thập trình tự rRNA tiểu đơn vị nhỏ và lớn từ các kho trình tự công cộng, gióng hàng chúng và duy trì một taxonomy trên nền phép gióng hàng đó. Phép gióng hàng là phần bền vững: nó đặt truy vấn vào một hệ tọa độ chung, và chính điều này mới cho phép so sánh các trình tự cách xa nhau. Mỗi lần phát hành được đánh số và thay đổi cả trình tự lẫn nhãn, nên số phiên bản cần có trong phần phương pháp và trong chú thích hình.

Tính tái lập của bước tải dữ liệu quan trọng ngang với việc chọn phiên bản. Các công cụ như RESCRIPt ghi lại cách lọc trình tự, cách định dạng lại taxonomy và cách huấn luyện bộ phân loại, để sau này có thể dựng lại đúng cơ sở dữ liệu đó. Theo kinh nghiệm của chúng tôi, nguồn gây khó tái lập thường gặp nhất ở bước này không phải phiên bản cơ sở dữ liệu mà là một bước định dạng tùy biến không được ghi lại sau khi tải.

## Taxonomy là bản đồ dẫn đường, không phải cây phát sinh

SILVA duy trì taxonomy tách khỏi GTDB và NCBI, nên tên khác nhau ở hầu hết các bậc. GTDB xếp cùng những sinh vật đó vào Pseudomonadota trong khi SILVA ghi Proteobacteria; ranh giới giữa các bậc cũng khác. Không khung nào đơn giản là sai, nhưng trộn tên từ hai khung trong cùng một thảo luận dễ gây nhầm lẫn. Một số nhóm trong SILVA không đơn ngành theo cách xây dựng, và nên đọc taxonomy như công cụ định hướng hơn là một giả thuyết phát sinh loài.

Khi so sánh giữa các nghiên cứu, chúng tôi thường ánh xạ tên ở bậc họ hoặc chi, sau khi kiểm tra rằng hai khung đồng thuận ở bậc đó. Từ bậc chi trở lên, hai khung đủ gần nhau cho phần lớn các phát biểu sinh thái; dưới bậc chi, nhãn thường phụ thuộc vào việc bộ genome tham chiếu nào tình cờ có mặt.

## Chọn vùng khuếch đại và bộ phân loại

Vùng V3–V4 và V4 là những đích phổ biến nhất, và lựa chọn này giới hạn những gì có thể thu được. Cách thường dùng là bộ phân loại naive Bayes huấn luyện trên đúng vùng đó, ví dụ cách hiện thực trong q2-feature-classifier; một bộ phân loại huấn luyện trên trình tự toàn chiều dài rồi áp lên đoạn đọc ngắn cho kết quả kém hơn. Ngưỡng tin cậy đánh đổi giữa độ nhạy và độ đặc hiệu, và một ngưỡng hợp lý cho môi trường này có thể để lại tỉ lệ lớn đoạn đọc đất hoặc biển không được gán.

Số bản sao gene là một giới hạn nữa. Gene 16S có từ một đến mười lăm bản sao mỗi genome tùy taxon, nên số đoạn đọc phản ánh cả độ phong phú lẫn số bản sao gene. Phép định danh cho một thành phần quần xã, không phải một cuộc kiểm đếm tế bào.

## Những chỗ định danh thất bại

Định danh thất bại ở những chỗ có thể đoán trước: nhánh không có họ hàng gần trong cơ sở dữ liệu, nhóm khuếch đại kém với cặp mồi đã chọn, và đoạn đọc nằm ở vùng mà phép gióng hàng tham chiếu thưa. Gán tới chi từ một khớp ở bậc họ là kiểu suy diễn quá mức thường gặp. Chúng tôi coi phần không gán được là một kết quả theo nghĩa riêng và báo cáo theo từng bậc, vì một nghiên cứu để 40% đoạn đọc không gán được ở bậc chi đang mô tả một quần xã khác với nghiên cứu chỉ để 5%.

| Cơ sở dữ liệu | Phạm vi | Khung taxonomy | Cách dùng thường gặp |
|---|---|---|---|
| SILVA | rRNA tiểu đơn vị nhỏ và lớn, cả ba giới | Duy trì tách khỏi GTDB và NCBI | Định danh amplicon 16S và 18S |
| Greengenes2 | Tham chiếu 16S và metagenome | Nhãn thống nhất với GTDB | Nghiên cứu đồng thời dùng công cụ GTDB |
| GTDB (16S) | 16S suy ra từ genome | Chuẩn hóa theo bậc, dựa trên genome | Đồng bộ với công việc dùng MAG |

*Bảng 1 — Ba khung tham chiếu thường dùng cho định danh 16S.*

## Báo cáo một phép định danh

Một đoạn phương pháp đủ chặt chẽ nêu tên cơ sở dữ liệu và phiên bản, vùng khuếch đại và cặp mồi, bộ phân loại cùng ngưỡng tin cậy, và tỉ lệ đoạn đọc không gán được ở mỗi bậc. Kết quả nên dừng ở bậc mà bộ phân loại thực sự hỗ trợ: một khớp ở bậc họ không nên được viết thành chi trong phần diễn giải. Giữ cơ sở dữ liệu, bộ phân loại đã huấn luyện và bảng định danh cùng nhau giúp người khác kiểm tra lại phân tích, và đó chính là mục đích của việc báo cáo chi tiết.

## Trên nền tảng

Bước định danh amplicon chạy qua [nf-core/ampliseq](https://nf-co.re/ampliseq), quy trình này đưa cơ sở dữ liệu tham chiếu, bộ phân loại và ngưỡng tin cậy thành các tham số. Trên Omicslab, quy trình chạy như một tác vụ phân tích và phiên bản cơ sở dữ liệu được lưu cùng kết quả để lần chạy sau có thể tái lập.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích microbiome trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Quast C và cộng sự (2013), *Nucleic Acids Research* 41(D1):D590–D596 — [doi:10.1093/nar/gks1219](https://doi.org/10.1093/nar/gks1219)
- Glöckner FO và cộng sự (2017), *Journal of Biotechnology* 261:169–176 — [doi:10.1016/j.jbiotec.2017.06.1198](https://doi.org/10.1016/j.jbiotec.2017.06.1198)
- Robeson MS và cộng sự (2021), *PLoS Computational Biology* 17(11):e1009581 — [doi:10.1371/journal.pcbi.1009581](https://doi.org/10.1371/journal.pcbi.1009581)
- Bokulich NA và cộng sự (2018), *Microbiome* 6:90 — [doi:10.1186/s40168-018-0470-z](https://doi.org/10.1186/s40168-018-0470-z)
- McDonald D và cộng sự (2024), *Nature Biotechnology* 42(5):715–718 — [doi:10.1038/s41587-023-01845-1](https://doi.org/10.1038/s41587-023-01845-1)
