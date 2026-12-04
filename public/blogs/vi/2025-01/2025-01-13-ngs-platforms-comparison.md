---
slug: ngs-platforms-comparison
title: "So sánh nền tảng giải trình tự: Illumina, MGI, Element, Ion Torrent, Ultima và đọc dài"
description: "Độ dài đọc, kiểu sai số, thông lượng, thời gian chạy và cấu trúc chi phí phân biệt các nhóm nền tảng chính. Một so sánh đặt theo câu hỏi mà mỗi thiết kế nghiên cứu cần trả lời, gồm Element, Ion Torrent, Ultima, PacBio, CycloneSEQ và QNome."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/ngs-platforms-comparison-cover.jpg
---

:::info
Nền tảng giải trình tự được chọn hai lần: một lần khi thiết kế nghiên cứu và một lần khi chốt ngân sách. Các bảng so sánh thường liệt kê độ dài đọc và sản lượng mỗi lần chạy, nhưng những thuộc tính quyết định một dự án lại hẹp hơn — phép đo có bao được vùng quan tâm hay không, kiểu sai số nào chiếm ưu thế, cần bao nhiêu mẫu, và phân tích tốn bao nhiêu sau khi chạy xong. Các nhóm nền tảng dưới đây được so sánh theo các thuộc tính đó thay vì xếp hạng. Các con số là khoảng điển hình; hóa chất và phiên bản thiết bị sẽ làm chúng dịch chuyển.
:::

## Phép đo quyết định trước thiết bị

Không có nền tảng nào tốt nhất một cách tổng quát. Đọc ngắn lấy mẫu một phân tử thành nhiều đoạn; đọc dài đi theo phân tử từ đầu đến cuối. Phần lớn khác biệt còn lại bắt nguồn từ đó: độ phủ tích lũy có đều hay không, có vượt qua được vùng lặp hay không, sai số nào chiếm ưu thế, và kiểu lắp ráp hay gọi biến thể nào là có cơ sở từ dữ liệu.

Trong nhóm đọc ngắn, khác biệt hiện nay chủ yếu nằm ở kỹ thuật và nguồn cung chứ không phải ở phép đo. Trong nhóm đọc dài, khác biệt lớn hơn: độ chính xác, phân bố độ dài đọc và độ trưởng thành của hệ sinh thái basecalling và lắp ráp vẫn tách các nền tảng.

![Tổng quan các công nghệ giải trình tự theo độ dài đọc, chiến lược PCR và hóa học](./imgs/ngs-platform-overview.jpg)

*Hình 1 — Các nhóm nền tảng theo độ dài đọc, chiến lược PCR và hóa học giải trình tự. Từ [Satam và cộng sự (2023)](https://doi.org/10.3390/biology12070997), CC BY 4.0.*

## Illumina: đọc ngắn ở độ phủ sâu

Thiết bị Illumina giải trình tự bằng tổng hợp với terminator thuận nghịch. Một lần chạy điển hình trả về đọc 2×75–300 bp, sai số thay thế chiếm ưu thế, và phần lớn base đạt trên Q30 ([điểm đó nghĩa là gì](/blogs/phred-quality-scores)). Sản lượng dao động từ vài triệu đọc trên thiết bị để bàn đến hàng tỉ đọc trên thiết bị sản xuất, nhờ đó độ phủ sâu cho bộ gene lớn trở thành thường quy (Goodwin và cộng sự, 2016; Hu và cộng sự, 2021).

![Khuếch đại cầu và tạo cluster trên flow cell Illumina](./imgs/ngs-illumina-cluster.png)

*Hình 2 — Khuếch đại cầu: phân tử thư viện bám lên flow cell, gập lại, được sao chép và tạo thành một cluster dòng vô tính. Sơ đồ: [DMLapato](https://commons.wikimedia.org/wiki/File:Cluster_Generation.png), Wikimedia Commons, CC BY-SA 4.0.*

Hạn chế nằm ở hình học. Một đọc 150 bp không băng qua được vùng lặp dài hơn 150 bp, và đọc cặp chỉ kéo dài giới hạn đó đến kích thước đoạn. Vì vậy biến thể cấu trúc, vùng lặp nối tiếp, đoạn nhân bản và pha được suy luận từ độ phủ và các cặp bất hòa chứ không được quan sát trực tiếp. Với phát hiện SNP và indel ở quy mô lớn, suy luận này đã được mô tả kỹ; với tái sắp xếp trong vùng lặp, đây là chỗ các nghiên cứu đọc ngắn thường dừng lại.

## MGI: một hóa chất đọc ngắn thứ hai

Các nền tảng DNBSEQ của MGI tạo đọc ngắn bằng DNA nanoball và tổng hợp probe-anchor tổ hợp. Trong một so sánh toàn bộ hệ gene chạy song song với Illumina HiSeq 2500, Korostin và cộng sự (2020) báo cáo độ tương đồng cao cho các lời gọi SNP và indel, với khác biệt về phổ sai số và độ đều của độ phủ hơn là một khoảng cách rõ rệt về độ chính xác.

![Quy trình MGI DNBSEQ: tạo thư viện, tạo DNB, nạp DNB và giải trình tự](./imgs/ngs-mgi-dnanoball.png)

*Hình 3 — Quy trình MGI DNBSEQ: tạo thư viện, vòng hóa thành ssCirDNA, khuếch đại vòng lăn thành DNB, rồi nạp lên flow cell để giải trình tự. Nguồn: [MGI DNBSEQ workflow](https://framerusercontent.com/images/Ic0PepqcD55zsg5bb90CBiCjEuE.png).*

Với một nghiên cứu, khác biệt thực tế nằm ở nguồn cung, giá, cách gộp mẻ và việc bộ công cụ phân tích tại chỗ đã được kiểm chứng trên phổ sai số đó hay chưa. Đọc cùng một loại thường đi qua cùng các trình căn chỉnh và gọi biến thể, nhưng tham số và bộ lọc nên được kiểm tra lại trên một mẫu thử thay vì giả định dùng được nguyên trạng.

## Element Biosciences: giải trình tự avidity

AVITI của Element dùng hóa chất base avidity thay vì chu kỳ terminator thuận nghịch như Illumina. Polymerase giữ một avidite gắn thuốc nhuộm đặc hiệu base tại mỗi polony, và thuốc thử không gắn được rửa sạch trước khi chụp ảnh. Element mô tả hóa chất này là tạo polony không PCR với lượng thuốc thử thấp hơn; hệ quả thực tế với người dùng là thêm một thiết bị đọc ngắn với phổ sai số khác, không phải một loại dữ liệu khác.

![Chu trình giải trình tự avidity và liên kết avidite](./imgs/ngs-element-avidity.jpg)

*Hình 4 — Giải trình tự avidity: avidite gắn vào polony, chu trình được chụp ảnh và tách, polymerase bước sang base kế tiếp. Từ [Arslan và cộng sự (2024)](https://doi.org/10.1038/s41587-023-01750-7), CC BY 4.0.*

Thông số của hãng liệt kê độ dài đọc từ 2×75 đến 2×300 bp, tối đa khoảng 1 tỉ đọc và 300 Gb cho một lần chạy 2×150, với hơn 90% base trên Q30 (Element Biosciences, 2025). AVITI24 có cấu hình sản lượng cao hơn. Một so sánh độc lập với NovaSeq 6000 trên WGS, exome và panel đích ghi nhận chất lượng base cao hơn trên AVITI, độ tương đồng SNV tương đương, và khác biệt giữa nền tảng lớn hơn ở các lời gọi indel (Schmalz và cộng sự, 2026).

Các lưu ý là những lưu ý thường gặp với thiết bị mới hơn: ít đơn vị cung cấp dịch vụ hơn, ít pipeline đã kiểm chứng hơn, và hóa chất mà phòng xét nghiệm có thể cần tự mô tả trên mẫu của mình. Với phòng đang chạy Illumina, AVITI là nguồn đọc ngắn thứ hai; nó không loại bỏ nhu cầu chạy thử.

## Ion Torrent: giải trình tự bán dẫn cho panel tại chỗ

Thiết bị Ion Torrent phát hiện ion hydro giải phóng khi gắn nucleotide bằng cảm biến ion, thay vì chụp ảnh thuốc nhuộm. Cách này bỏ được hệ quang học và rút ngắn đường đi của thiết bị, nhưng các đoạn homopolymer khó phân giải hơn, nên lỗi indel là kiểu sai số đặc trưng.

Dòng Ion GeneStudio S5 cho khoảng 2–130 triệu đọc mỗi lần chạy với độ dài đọc tới khoảng 400 bp, và tới 600 bp với một số kit tạo khuôn. Thiết bị tích hợp Genexus tự động hóa chuẩn bị thư viện, tạo khuôn, giải trình tự và phân tích, với thời gian từ mẫu đến kết quả khoảng một ngày; một nghiên cứu khả thi lâm sàng dùng quy trình này cho panel ctDNA 50 gene và báo cáo kết quả trong 18 giờ cho bốn mẫu (Low và cộng sự, 2022). Đó là bối cảnh thiết bị được thiết kế cho: phòng xét nghiệm muốn một quy trình khép kín, tại chỗ, cho một panel xác định, chứ không phải chi phí trên mỗi gigabase thấp nhất.

Cái giá là thông lượng và tính linh hoạt. Các lần chạy Ion Torrent ở quy mô panel, phổ sai số khác Illumina, và việc dùng lâm sàng của bất kỳ xét nghiệm nào vẫn phụ thuộc validation tại chỗ và tình trạng pháp lý của xét nghiệm đó tại mỗi quốc gia. Thiết bị đặt tại chỗ không làm xét nghiệm trở nên đã validation.

## Ultima Genomics: đọc ngắn ở quy mô wafer

UG 100 của Ultima dùng hóa chất tổng hợp tự nhiên phần lớn trên một wafer có hoa văn và thiết kế vi lưu hở, nhằm giảm chi phí thuốc thử trên mỗi base thay vì thay đổi độ dài đọc. Đọc vẫn ngắn — thường 225–300 bp, với phân bố quanh khoảng đó — và một wafer có thể tạo ra hàng tỉ đọc và vài terabase mỗi lần chạy.

Đánh giá năm 2025 của Shean và cộng sự dùng UG 100 cho phát hiện tác nhân gây bệnh bằng metagenomics từ dịch não tủy, với đọc đơn đầu 300 bp, khoảng 190 triệu đọc mỗi mẫu và chất lượng base trung bình khoảng Q32. Nghiên cứu báo cáo 93% đồng thuận dương tính với các xét nghiệm đối chứng và phát hiện được gần giới hạn của các xét nghiệm so sánh, đồng thời lưu ý rằng chuẩn bị thư viện và phân tích vẫn cần điều chỉnh. Ultima vì thế đáng quan tâm khi chi phí giải trình tự trên mỗi mẫu là ràng buộc chính — WGS quần thể, metagenomics rất sâu, một số ứng dụng nông nghiệp — chứ không phải khi cần một độ dài đọc cụ thể hay một pipeline lâm sàng trưởng thành.

Các ràng buộc là thật: ít pipeline đã kiểm chứng hơn, phân bố độ dài đọc khác Illumina, và mô hình dịch vụ cùng chuẩn bị thư viện có thể không hợp với mọi phòng xét nghiệm. Chạy thử với đúng ứng dụng là cách duy nhất để biết lợi thế chi phí có còn sau bước phân tích hay không.

## Oxford Nanopore: độ dài là phép đo

Thiết bị nanopore ghi nhận thay đổi dòng điện khi một sợi nucleic acid đi qua lỗ nano. Độ dài đọc do phân tử quyết định chứ không do số chu kỳ: các lần chạy thường quy tạo ra đọc hàng chục kilobase, và có quy trình cho đọc trên 100 kb. Hóa chất và bộ basecaller hiện hành báo cáo độ chính xác thô phổ biến khoảng 99%, với sai số còn lại tập trung ở vùng homopolymer và indel (Jain và cộng sự, 2016).

Hai hệ quả có ý nghĩa ở bước thiết kế. Một đọc có thể bao trọn một vùng lặp, một điểm gãy hoặc một transcript đầy đủ, biến một số bài toán suy luận thành quan sát trực tiếp (Logsdon và cộng sự, 2020). Tín hiệu đó cũng có thể mang thông tin về biến đổi base, nên methyl hóa có thể được ước lượng mà không cần chuyển đổi bisulfite. Cái giá là chi phí trên mỗi gigabase cao hơn, sản lượng giữa các lần chạy biến động hơn, và tính toán nặng hơn cho basecalling và lắp ráp.

## PacBio: đọc dài HiFi

Hóa chất đọc dài hiện tại của PacBio xây dựng trình tự đồng thuận vòng từ nhiều lần đi qua một phân tử, tạo ra đọc HiFi vừa dài vừa chính xác. Trên Revio, đọc HiFi điển hình dài 15–20 kb với độ chính xác trung vị trên 99,9% (Q33), và một SMRT cell cho khoảng 70–120 Gb tùy quy trình độ dài đọc (Wenger và cộng sự, 2019; PacBio, 2025).

![So sánh tín hiệu PacBio SMRT và Oxford Nanopore](./imgs/ngs-pacbio-ont-signal.png)

*Hình 5 — Tín hiệu PacBio SMRT và nanopore cạnh nhau: xung huỳnh quang khi gắn nucleotide so với thay đổi dòng điện khi sợi đi qua lỗ nanopore. Sơ đồ: [Nivretta Thatra](https://commons.wikimedia.org/wiki/File:3rd_gen_Epigenetics.png), Wikimedia Commons, CC BY-SA 4.0.*

HiFi là lựa chọn đọc dài nên xem xét khi độ chính xác base quan trọng ngang với độ dài: lắp ráp de novo, biến thể cấu trúc, đoạn nhân bản và methyl hóa từ DNA tự nhiên. Cái giá là chi phí trên mỗi gigabase và quy trình thư viện kém dễ dãi với lượng mẫu đầu vào thấp hơn thư viện đọc ngắn. Với dự án cần cả cấu trúc tầm xa và độ chính xác cao trên từng base, HiFi thường thay thế một bản lắp ráp lai đọc ngắn chứ không chỉ bổ sung.

## CycloneSEQ và QNome: các nền tảng nanopore mới hơn

Hai nhóm nanopore nữa đáng biết, chủ yếu vì chúng thay đổi nguồn cung và chi phí chứ không thay đổi phép đo.

![Nguyên lý giải trình tự nanopore](./imgs/ngs-nanopore-schematic.png)

*Hình 6 — Nguyên lý nanopore: sợi nucleic acid đi qua lỗ nanopore và làm thay đổi dòng ion. ONT, CycloneSEQ và QNome đều dùng phép đo này. Sơ đồ: [Nova IC](https://commons.wikimedia.org/wiki/File:Nanopore_DNA_sequencing.png), Wikimedia Commons, CC BY 4.0.*

**CycloneSEQ** là nền tảng nanopore của MGI. Các đánh giá đã công bố báo cáo N50 độ dài đọc khoảng 7–12 kb cho hệ gene vi khuẩn, với một phần đọc trên 100 kb, và độ chính xác đọc đơn khoảng 92–96% tùy hóa chất; hóa chất cập nhật đạt độ chính xác đọc trung bình khoảng 96,2% và tạo bản lắp ráp hệ gene vi khuẩn chính xác 99,98% trong một nghiên cứu (Peng và cộng sự, 2025). Mức đó đủ cho đóng vòng hệ gene vi khuẩn và tái dựng plasmid, nhưng thấp hơn HiFi cho các ứng dụng mà độ chính xác từng base là mục tiêu.

**QNome** là nền tảng nanopore của QitanTech. QNome-3841 và các flow cell của nó đã được dùng cho ứng dụng vi khuẩn và virus, với độ dài đọc từ vài trăm base đến megabase và sản lượng khoảng 500 Mb trong 8 giờ trong một đánh giá ban đầu (Peng và cộng sự, 2022). Thông số của hãng cho hóa chất mới hơn tuyên bố độ chính xác đọc đơn gần 99%, nhưng các đánh giá đã công bố trên phiên bản cũ báo cáo giá trị thấp hơn đáng kể, và lượng bằng chứng công bố còn ít hơn ONT. Hãy coi thông số là điểm khởi đầu và kiểm chứng trên đúng loại mẫu.

Cả hai nền tảng đều dùng tín hiệu nanopore, nên hệ phân tích về khái niệm tương tự ONT: basecalling, QC mức read, căn chỉnh bằng minimap2 hoặc tương tự, rồi lắp ráp hoặc gọi biến thể. Khác biệt thực tế là basecaller, phổ sai số, tuổi thọ flow cell và độ trưởng thành của công cụ. Với phòng xét nghiệm cần nguồn nanopore thứ hai, chúng đáng chạy thử; với nền tảng đọc dài đầu tiên, ONT hoặc PacBio vẫn là lựa chọn được mô tả kỹ hơn.

## Ghép nền tảng với thiết kế nghiên cứu

| Nhóm nền tảng | Độ dài đọc điển hình | Kiểu sai số chiếm ưu thế | Phù hợp với | Hạn chế chính |
|---|---|---|---|---|
| Illumina (NovaSeq, NextSeq, MiSeq) | 2×75–300 bp | Thay thế | WGS, exome, RNA-seq, panel amplicon ở độ phủ sâu | Không bao được vùng lặp dài, không xác định pha trực tiếp |
| MGI DNBSEQ | 2×100–200 bp | Thay thế, phổ đặc thù theo nền tảng | Công việc đọc ngắn khối lượng lớn, đa dạng nguồn cung | Hóa chất và phổ sai số khác Illumina; cần kiểm tra lại tham số |
| Element AVITI | 2×75–300 bp | Thay thế | Đọc ngắn chất lượng cao trên thiết bị để bàn, nguồn thứ hai | Ít pipeline và đơn vị cung cấp dịch vụ đã kiểm chứng hơn |
| Ion Torrent (Genexus, S5) | 200–400 bp; tới 600 bp trên S5 | Indel ở homopolymer | Panel đích, quy trình lâm sàng tại chỗ | Thông lượng ở quy mô panel; phổ sai số đặc thù |
| Ultima UG 100 | 225–300+ bp | Thay thế | WGS quần thể, metagenomics sâu, công việc nhạy chi phí | Phân bố độ dài đọc và độ trưởng thành pipeline |
| Oxford Nanopore | Từ kilobase đến trên 100 kb | Indel, sai số homopolymer | Biến thể cấu trúc, vùng lặp, pha, methyl hóa, RNA toàn chiều dài | Chi phí mỗi Gb cao hơn, tính toán nặng hơn, sản lượng biến động hơn |
| PacBio Revio (HiFi) | 15–20 kb | Indel hiếm | Lắp ráp, biến thể cấu trúc, methyl hóa, đọc dài cần chính xác | Chi phí mỗi Gb, lượng mẫu đầu vào |
| CycloneSEQ | N50 khoảng 7–12 kb, một phần trên 100 kb | Indel, homopolymer | Hệ gene vi khuẩn, plasmid, cấu trúc AMR | Hệ sinh thái mới hơn; độ chính xác đọc đơn dưới HiFi |
| QNome | Vài trăm bp đến Mb | Indel, homopolymer | Plasmid, amplicon, hệ gene nhỏ | Bằng chứng công bố hạn chế; cần chạy thử |

*Bảng 1 — Những thuộc tính thường quyết định lựa chọn nền tảng, kèm hạn chế mà mỗi thuộc tính đặt ra.*

Một nghiên cứu quần thể định kiểu hàng triệu SNP là bài toán đọc ngắn: độ phủ rẻ và biến thể là thay thế. Vùng lặp giãn nở, tái sắp xếp cân bằng, biểu hiện đặc thù allele và cấu trúc isoform cần đọc băng qua khoảng giữa, nơi đọc dài trả lời trực tiếp điều đọc ngắn chỉ ước lượng. Nhiều dự án cuối cùng chạy kết hợp, dùng đọc ngắn cho độ phủ và đọc dài cho cấu trúc — đó là một quyết định thiết kế, không phải phương án dự phòng.

Các nền tảng mới hơn không thay đổi logic đó. Chúng thay đổi ai có thể cung cấp phép đo, chi phí bao nhiêu, và bao nhiêu công việc kiểm chứng nằm giữa một lần chạy và một kết quả.

## Trên nền tảng

Phân tích germline đọc ngắn chạy bằng `nf-core/sarek` ([nf-co.re/sarek](https://nf-co.re/sarek)), bao gồm căn chỉnh, gọi biến thể và lọc cho dữ liệu đọc ngắn. DNA và RNA đọc dài chạy bằng `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), từ đọc đã basecall qua kiểm soát chất lượng, căn chỉnh và đầu ra theo transcript. Trên Omicslab, cả hai là tác vụ phân tích (Analysis job), và hệ tham chiếu, nền tảng cùng tham số được ghi lại cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Goodwin, S., McPherson, J. D. & McCombie, W. R. (2016). Coming of age: ten years of next-generation sequencing technologies. *Nature Reviews Genetics*, 17, 333–351. [doi:10.1038/nrg.2016.49](https://doi.org/10.1038/nrg.2016.49)
- Hu, T., Chitnis, N., Monos, D. & Dinh, A. (2021). Next-generation sequencing technologies: an overview. *Human Immunology*, 82, 801–811. [doi:10.1016/j.humimm.2021.02.012](https://doi.org/10.1016/j.humimm.2021.02.012)
- Korostin, D. và cộng sự (2020). Comparative analysis of novel MGISEQ-2000 sequencing platform vs Illumina HiSeq 2500 for whole-genome sequencing. *PLOS ONE*, 15, e0230301. [doi:10.1371/journal.pone.0230301](https://doi.org/10.1371/journal.pone.0230301)
- Schmalz, D., Urbán, P., Herczeg, R. và cộng sự (2026). Comparative evaluation of Element BioSciences AVITI and Illumina NovaSeq 6000 sequencing platforms across diverse genomic applications. *BMC Genomics*. [doi:10.1186/s12864-026-13558-1](https://doi.org/10.1186/s12864-026-13558-1)
- Element Biosciences (2025). AVITI system specification sheet. [elementbiosciences.com](https://www.elementbiosciences.com/products/aviti/specs)
- Low, S.-K., Ariyasu, R., Uchibori, K. và cộng sự (2022). Rapid genomic profiling of circulating tumor DNA in non-small cell lung cancer using Oncomine Precision Assay with Genexus integrated sequencer. *Translational Lung Cancer Research*, 11, 711–721. [doi:10.21037/tlcr-21-981](https://doi.org/10.21037/tlcr-21-981)
- Shean, R. C., Tardif, K. D., Rangel, A. và cộng sự (2026). Evaluation of the Ultima Genomics UG 100 sequencer for low-cost, high-sensitivity metagenomic pathogen detection from cerebrospinal fluid. *Microbiology Spectrum*, 14, e01874-25. [doi:10.1128/spectrum.01874-25](https://doi.org/10.1128/spectrum.01874-25)
- Jain, M., Olsen, H. E., Paten, B. & Akeson, M. (2016). The Oxford Nanopore MinION: delivery of nanopore sequencing to the genomics community. *Genome Biology*, 17, 239. [doi:10.1186/s13059-016-1103-0](https://doi.org/10.1186/s13059-016-1103-0)
- Logsdon, G. A., Vollger, M. R. & Eichler, E. E. (2020). Long-read human genome sequencing and its applications. *Nature Reviews Genetics*, 21, 597–614. [doi:10.1038/s41576-020-0236-x](https://doi.org/10.1038/s41576-020-0236-x)
- Wenger, A. M., Peluso, P., Rowell, W. J. và cộng sự (2019). Accurate circular consensus long-read sequencing improves variant detection and assembly of a human genome. *Nature Biotechnology*, 37, 1155–1162. [doi:10.1038/s41587-019-0217-9](https://doi.org/10.1038/s41587-019-0217-9)
- PacBio (2025). Revio system specifications. [pacb.com](https://www.pacb.com/revio/)
- Peng, K., Tong, Z., Li, C. và cộng sự (2025). Rapid reconstruction of multidrug-resistant bacterial genomes using CycloneSEQ nanopore sequencing. *iMetaOmics*, 3, e70060. [doi:10.1002/imo2.70060](https://doi.org/10.1002/imo2.70060)
- Peng, K., Yin, Y., Li, Y. và cộng sự (2022). QitanTech nanopore long-read sequencing enables rapid resolution of complete genomes of multi-drug resistant pathogens. *Frontiers in Microbiology*, 13, 778659. [doi:10.3389/fmicb.2022.778659](https://doi.org/10.3389/fmicb.2022.778659)

- Ảnh bìa: [Illumina MiSeq sequencer](https://commons.wikimedia.org/wiki/File:Illumina_MiSeq_sequencer.jpg) — Konrad Förstner, Wikimedia Commons, CC0
