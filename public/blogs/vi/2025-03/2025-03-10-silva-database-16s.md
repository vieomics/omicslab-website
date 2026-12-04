---
slug: silva-database-16s
title: "SILVA và cơ sở dữ liệu tham chiếu cho định danh 16S"
description: "SILVA cung cấp trình tự tham chiếu và taxonomy cho phần lớn các phép định danh 16S. Bài viết mô tả cách cơ sở dữ liệu được xây dựng, cách bộ phân loại dùng nó và cách báo cáo một phép định danh mà không nói quá."
tags: [metagenomics, article]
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

Tính tái lập của bước tải dữ liệu quan trọng ngang với việc chọn phiên bản. Các công cụ như RESCRIPt ghi lại cách lọc trình tự, cách định dạng lại taxonomy và cách huấn luyện bộ phân loại, để sau này có thể dựng lại đúng cơ sở dữ liệu đó. Trong thực tế, nguồn gây khó tái lập thường gặp nhất ở bước này không phải phiên bản cơ sở dữ liệu mà là một bước định dạng tùy biến không được ghi lại sau khi tải.

Một cách hiện thực đã công bố cho thấy hình dạng của bản ghi đó: phiên bản SILVA được tải về, taxonomy của nó được phân tích thành kiểu taxonomy của QIIME 2, rồi được lọc, loại trùng lặp và đánh giá với một bộ phân loại đã huấn luyện trước khi dùng (Robeson và cộng sự, 2021).

![Sơ đồ quy trình quản lý cơ sở dữ liệu tham chiếu trong RESCRIPt: dữ liệu nguồn vào qua get-silva-data hoặc get-ncbi-data, được định dạng bằng degap-seqs, reverse-transcribe và parse-silva-taxonomy, lưu dưới dạng kiểu trình tự và taxonomy của QIIME 2, rồi được lọc, loại trùng lặp và đánh giá](./imgs/silva-rescript-robeson2021-fig1.jpg)

*Hình — Cơ sở dữ liệu là một quy trình trước khi là một tệp: RESCRIPt nhóm các thao tác tải, định dạng, lọc và đánh giá để biến một bản tải SILVA thành cặp trình tự và taxonomy mà bộ phân loại được huấn luyện từ đó. Hai điểm vào dành riêng cho SILVA là get-silva-data và parse-silva-taxonomy; evaluate-taxonomy, evaluate-seqs và evaluate-fit-classifier kiểm tra bộ nhãn và bộ phân loại đã huấn luyện, không chỉ riêng trình tự. Từ Robeson MS, O'Rourke DR, Kaehler BD, Ziemski M, Dillon MR, Foster JT, Bokulich NA, "RESCRIPt: reproducible sequence taxonomy reference database management", _PLoS Computational Biology_ 17(11):e1009581, 2021, Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC8601625](https://pmc.ncbi.nlm.nih.gov/articles/PMC8601625/figure/pcbi.1009581.g001/); thu nhỏ còn 1.400 px chiều rộng, ngoài ra không thay đổi.*

## Taxonomy là bản đồ dẫn đường, không phải cây phát sinh

SILVA duy trì taxonomy tách khỏi GTDB và NCBI, nên tên khác nhau ở hầu hết các bậc. GTDB xếp cùng những sinh vật đó vào Pseudomonadota trong khi SILVA ghi Proteobacteria; ranh giới giữa các bậc cũng khác. Không khung nào đơn giản là sai, nhưng trộn tên từ hai khung trong cùng một thảo luận dễ gây nhầm lẫn. Một số nhóm trong SILVA không đơn ngành theo cách xây dựng, và nên đọc taxonomy như công cụ định hướng hơn là một giả thuyết phát sinh loài.

Khi so sánh giữa các nghiên cứu, tên thường được ánh xạ ở bậc họ hoặc chi, sau khi kiểm tra rằng hai khung đồng thuận ở bậc đó. Từ bậc chi trở lên, hai khung đủ gần nhau cho phần lớn các phát biểu sinh thái; dưới bậc chi, nhãn thường phụ thuộc vào việc bộ genome tham chiếu nào tình cờ có mặt.

## Chọn vùng khuếch đại và bộ phân loại

Vùng V3–V4 và V4 là những đích phổ biến nhất, và lựa chọn này giới hạn những gì có thể thu được. Cách thường dùng là bộ phân loại naive Bayes huấn luyện trên đúng vùng đó, ví dụ cách hiện thực trong q2-feature-classifier; một bộ phân loại huấn luyện trên trình tự toàn chiều dài rồi áp lên đoạn đọc ngắn cho kết quả kém hơn. Ngưỡng tin cậy đánh đổi giữa độ nhạy và độ đặc hiệu, và một ngưỡng hợp lý cho môi trường này có thể để lại tỉ lệ lớn đoạn đọc đất hoặc biển không được gán.

Số bản sao gene là một giới hạn nữa. Gene 16S có từ một đến mười lăm bản sao mỗi genome tùy taxon, nên số đoạn đọc phản ánh cả độ phong phú lẫn số bản sao gene. Phép định danh cho một thành phần quần xã, không phải một cuộc kiểm đếm tế bào.

## Những chỗ định danh thất bại

Định danh thất bại ở những chỗ có thể đoán trước: nhánh không có họ hàng gần trong cơ sở dữ liệu, nhóm khuếch đại kém với cặp mồi đã chọn, và đoạn đọc nằm ở vùng mà phép gióng hàng tham chiếu thưa. Gán tới chi từ một khớp ở bậc họ là kiểu suy diễn quá mức thường gặp. Phần không gán được được coi là một kết quả theo nghĩa riêng và được báo cáo theo từng bậc, vì một nghiên cứu để 40% đoạn đọc không gán được ở bậc chi đang mô tả một quần xã khác với nghiên cứu chỉ để 5%.

| Cơ sở dữ liệu | Phạm vi | Khung taxonomy | Cách dùng thường gặp |
|---|---|---|---|
| SILVA | rRNA tiểu đơn vị nhỏ và lớn, cả ba giới | Duy trì tách khỏi GTDB và NCBI | Định danh amplicon 16S và 18S |
| Greengenes2 | Tham chiếu 16S và metagenome | Nhãn thống nhất với GTDB | Nghiên cứu đồng thời dùng công cụ GTDB |
| GTDB (16S) | 16S suy ra từ genome | Chuẩn hóa theo bậc, dựa trên genome | Đồng bộ với công việc dùng MAG |

*Bảng 1 — Ba khung tham chiếu thường dùng cho định danh 16S.*

## Báo cáo một phép định danh

Một đoạn phương pháp đủ chặt chẽ nêu tên cơ sở dữ liệu và phiên bản, vùng khuếch đại và cặp mồi, bộ phân loại cùng ngưỡng tin cậy, và tỉ lệ đoạn đọc không gán được ở mỗi bậc. Kết quả nên dừng ở bậc mà bộ phân loại thực sự hỗ trợ: một khớp ở bậc họ không nên được viết thành chi trong phần diễn giải. Giữ cơ sở dữ liệu, bộ phân loại đã huấn luyện và bảng định danh cùng nhau giúp người khác kiểm tra lại phân tích, và đó chính là mục đích của việc báo cáo chi tiết.

## Thực hành

Phép định danh là một phép so sánh với cơ sở dữ liệu tham chiếu, và một bảng tham chiếu nhỏ làm cho cơ chế đó hiện rõ. Ví dụ giữ sáu trình tự tham chiếu kiểu SILVA của cùng một vùng mô hình và sáu amplicon, báo cáo tham chiếu gần nhất cho từng amplicon, và cắt nhãn taxonomy về đúng bậc mà mức tương đồng hỗ trợ.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run assign
```

Kết quả dự kiến:

```text
asv	reads	best_ref	identity	assigned_at	taxonomy_assigned
ASV1	1200	REF01	1.000	species	Bacteria;Pseudomonadota;Gammaproteobacteria;Enterobacterales;Enterobacteriaceae;Escherichia;Escherichia coli
ASV2	800	REF02	0.988	genus	Bacteria;Pseudomonadota;Gammaproteobacteria;Enterobacterales;Enterobacteriaceae;Salmonella
ASV3	400	REF03	0.988	genus	Bacteria;Pseudomonadota;Gammaproteobacteria;Enterobacterales;Enterobacteriaceae;Enterobacter
ASV4	150	REF04	0.800	unassigned	Unassigned
ASV5	900	REF05	1.000	species	Bacteria;Bacteroidota;Bacteroidia;Bacteroidales;Bacteroidaceae;Bacteroides;Bacteroides fragilis
ASV6	300	REF06	0.988	genus	Bacteria;Bacillota;Bacilli;Lactobacillales;Lactobacillaceae;Lactobacillus

reads assigned	3600	150	unassigned	96.0%
```

- Khớp chính xác báo cáo nhãn đầy đủ kể cả loài; một khác biệt nucleotide duy nhất dừng ở bậc chi (0.988), và ngưỡng tương đồng quyết định bậc, không phải mong muốn.
- ASV4 không tìm được tham chiếu nào đạt ngưỡng nên giữ nguyên không gán, dù hit tốt nhất vẫn được báo cáo. Tỉ lệ không gán được là một phần của kết quả, đúng như bài viết lập luận.
- Nhãn chỉ tốt bằng bộ tham chiếu: với một phiên bản phát hành khác, một truy vấn không gán được có thể có tên mà quần xã không đổi gì. Số phiên bản phải nằm trong phần phương pháp.
- Bộ phân loại mô hình là một phép so trình tự; các bộ thật dùng phép gióng hàng và mô hình tin cậy — nhưng logic báo cáo, cơ sở dữ liệu, bậc, ngưỡng và tỉ lệ không gán, là như nhau.

Ví dụ đầy đủ: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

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
