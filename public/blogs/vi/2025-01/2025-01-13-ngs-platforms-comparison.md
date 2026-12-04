---
slug: ngs-platforms-comparison
title: "So sánh nền tảng giải trình tự: Illumina, Nanopore và MGI theo thiết kế nghiên cứu"
description: "Độ dài đọc, kiểu sai số, thông lượng và cấu trúc chi phí phân biệt ba nhóm nền tảng chính. Một so sánh đặt theo câu hỏi mà mỗi thiết kế nghiên cứu cần trả lời."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/ngs-platforms-comparison-cover.jpg
---

:::info
Nền tảng giải trình tự được chọn hai lần: một lần khi thiết kế nghiên cứu và một lần khi chốt ngân sách. Các bảng so sánh thường liệt kê độ dài đọc và sản lượng mỗi lần chạy, nhưng những thuộc tính quyết định một dự án lại hẹp hơn — phép đo có bao được vùng quan tâm hay không, kiểu sai số nào chiếm ưu thế, cần bao nhiêu mẫu, và phân tích tốn bao nhiêu sau khi chạy xong. Ba nhóm nền tảng dưới đây được so sánh theo các thuộc tính đó thay vì xếp hạng. Các con số là khoảng điển hình; hóa chất và phiên bản thiết bị sẽ làm chúng dịch chuyển.
:::

## Phép đo quyết định trước thiết bị

Không có nền tảng nào tốt nhất một cách tổng quát. Đọc ngắn lấy mẫu một phân tử thành nhiều đoạn; đọc dài đi theo phân tử từ đầu đến cuối. Phần lớn khác biệt còn lại bắt nguồn từ đó: độ phủ tích lũy có đều hay không, có vượt qua được vùng lặp hay không, sai số nào chiếm ưu thế, và kiểu lắp ráp hay gọi biến thể nào là có cơ sở từ dữ liệu.

## Illumina: đọc ngắn ở độ phủ sâu

Thiết bị Illumina giải trình tự bằng tổng hợp với terminator thuận nghịch. Một lần chạy điển hình trả về đọc 2×100–150 bp, sai số thay thế chiếm ưu thế, và phần lớn base đạt trên Q30 ([điểm đó nghĩa là gì](/blogs/phred-quality-scores)). Sản lượng dao động từ vài triệu đọc trên thiết bị để bàn đến hàng tỉ đọc trên thiết bị sản xuất, nhờ đó độ phủ sâu cho bộ gene lớn trở thành thường quy (Goodwin và cộng sự, 2016; Hu và cộng sự, 2021).

Hạn chế nằm ở hình học. Một đọc 150 bp không băng qua được vùng lặp dài hơn 150 bp, và đọc cặp chỉ kéo dài giới hạn đó đến kích thước đoạn. Vì vậy biến thể cấu trúc, vùng lặp nối tiếp, đoạn nhân bản và pha được suy luận từ độ phủ và các cặp bất hòa chứ không được quan sát trực tiếp. Với phát hiện SNP và indel ở quy mô lớn, suy luận này đã được mô tả kỹ; với tái sắp xếp trong vùng lặp, đây là chỗ các nghiên cứu đọc ngắn thường dừng lại.

## MGI: một hóa chất đọc ngắn thứ hai

Các nền tảng DNBSEQ của MGI tạo đọc ngắn bằng DNA nanoball và tổng hợp probe-anchor tổ hợp. Trong một so sánh toàn bộ hệ gene chạy song song với Illumina HiSeq 2500, Korostin và cộng sự (2020) báo cáo độ tương đồng cao cho các lời gọi SNP và indel, với khác biệt về phổ sai số và độ đều của độ phủ hơn là một khoảng cách rõ rệt về độ chính xác.

Với một nghiên cứu, khác biệt thực tế nằm ở nguồn cung, giá, cách gộp mẻ và việc bộ công cụ phân tích tại chỗ đã được kiểm chứng trên phổ sai số đó hay chưa. Đọc cùng một loại thường đi qua cùng các trình căn chỉnh và gọi biến thể, nhưng tham số và bộ lọc nên được kiểm tra lại trên một mẫu thử thay vì giả định dùng được nguyên trạng.

## Oxford Nanopore: độ dài là phép đo

Thiết bị nanopore ghi nhận thay đổi dòng điện khi một sợi nucleic acid đi qua lỗ nano. Độ dài đọc do phân tử quyết định chứ không do số chu kỳ: các lần chạy thường quy tạo ra đọc hàng chục kilobase, và có quy trình cho đọc trên 100 kb. Hóa chất và bộ basecaller hiện hành báo cáo độ chính xác thô phổ biến khoảng 99%, với sai số còn lại tập trung ở vùng homopolymer và indel (Jain và cộng sự, 2016).

Hai hệ quả có ý nghĩa ở bước thiết kế. Một đọc có thể bao trọn một vùng lặp, một điểm gãy hoặc một transcript đầy đủ, biến một số bài toán suy luận thành quan sát trực tiếp (Logsdon và cộng sự, 2020). Tín hiệu đó cũng có thể mang thông tin về biến đổi base, nên methyl hóa có thể được ước lượng mà không cần chuyển đổi bisulfite. Cái giá là chi phí trên mỗi gigabase cao hơn, sản lượng giữa các lần chạy biến động hơn, và tính toán nặng hơn cho basecalling và lắp ráp.

## Ghép nền tảng với thiết kế nghiên cứu

| Nhóm nền tảng | Độ dài đọc điển hình | Kiểu sai số chiếm ưu thế | Phù hợp với | Hạn chế chính |
|---|---|---|---|---|
| Illumina | 2×100–300 bp | Thay thế | WGS, exome, RNA-seq, panel amplicon ở độ phủ sâu | Không bao được vùng lặp dài, không xác định pha trực tiếp |
| MGI (DNBSEQ) | 2×100–200 bp | Thay thế, phổ đặc thù theo nền tảng | Công việc đọc ngắn khối lượng lớn, đa dạng nguồn cung | Hóa chất và phổ sai số khác Illumina; cần kiểm tra lại tham số |
| Oxford Nanopore | Từ kilobase đến trên 100 kb | Indel, sai số homopolymer | Biến thể cấu trúc, vùng lặp, pha, methyl hóa, RNA toàn chiều dài | Chi phí mỗi Gb cao hơn, tính toán nặng hơn, sản lượng biến động hơn |

*Bảng 1 — Những thuộc tính thường quyết định lựa chọn nền tảng, kèm hạn chế mà mỗi thuộc tính đặt ra.*

Một nghiên cứu quần thể định kiểu hàng triệu SNP là bài toán đọc ngắn: độ phủ rẻ và biến thể là thay thế. Vùng lặp giãn nở, tái sắp xếp cân bằng, biểu hiện đặc thù allele và cấu trúc isoform cần đọc băng qua khoảng giữa, nơi đọc dài trả lời trực tiếp điều đọc ngắn chỉ ước lượng. Nhiều dự án cuối cùng chạy kết hợp, dùng đọc ngắn cho độ phủ và đọc dài cho cấu trúc — đó là một quyết định thiết kế, không phải phương án dự phòng.

## Trên nền tảng

Phân tích germline đọc ngắn chạy bằng `nf-core/sarek` ([nf-co.re/sarek](https://nf-co.re/sarek)), bao gồm căn chỉnh, gọi biến thể và lọc cho dữ liệu đọc ngắn. DNA và RNA đọc dài chạy bằng `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), từ đọc đã basecall qua kiểm soát chất lượng, căn chỉnh và đầu ra theo transcript. Trên Omicslab, cả hai là tác vụ phân tích (Analysis job), và hệ tham chiếu, nền tảng cùng tham số được ghi lại cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Goodwin, S., McPherson, J. D. & McCombie, W. R. (2016). Coming of age: ten years of next-generation sequencing technologies. *Nature Reviews Genetics*, 17, 333–351. [doi:10.1038/nrg.2016.49](https://doi.org/10.1038/nrg.2016.49)
- Hu, T., Chitnis, N., Monos, D. & Dinh, A. (2021). Next-generation sequencing technologies: an overview. *Human Immunology*, 82, 801–811. [doi:10.1016/j.humimm.2021.02.012](https://doi.org/10.1016/j.humimm.2021.02.012)
- Korostin, D. và cộng sự (2020). Comparative analysis of novel MGISEQ-2000 sequencing platform vs Illumina HiSeq 2500 for whole-genome sequencing. *PLOS ONE*, 15, e0230301. [doi:10.1371/journal.pone.0230301](https://doi.org/10.1371/journal.pone.0230301)
- Jain, M., Olsen, H. E., Paten, B. & Akeson, M. (2016). The Oxford Nanopore MinION: delivery of nanopore sequencing to the genomics community. *Genome Biology*, 17, 239. [doi:10.1186/s13059-016-1103-0](https://doi.org/10.1186/s13059-016-1103-0)
- Logsdon, G. A., Vollger, M. R. & Eichler, E. E. (2020). Long-read human genome sequencing and its applications. *Nature Reviews Genetics*, 21, 597–614. [doi:10.1038/s41576-020-0236-x](https://doi.org/10.1038/s41576-020-0236-x)

- Ảnh bìa: [Illumina MiSeq sequencer](https://commons.wikimedia.org/wiki/File:Illumina_MiSeq_sequencer.jpg) — Konrad Förstner, Wikimedia Commons, CC0
