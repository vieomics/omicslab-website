---
slug: library-preparation-basics
title: "Chuẩn bị thư viện: bước ở bàn thí nghiệm quyết định điều gì về dữ liệu"
description: "Cắt đoạn, gắn adapter, chọn kích thước và khuếch đại để lại dấu vết trong từng đọc. Những lựa chọn thư viện định hình độ phủ, mức trùng lặp và thiên lệch trước khi giải trình tự bắt đầu."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/library-preparation-basics-cover.jpg
---

:::info
Thư viện giải trình tự là dạng vật lý mà nucleic acid đi vào thiết bị: các đoạn có kích thước phù hợp, mang adapter để nền tảng bám vào và index để nhận diện mẫu. Lần chạy đọc đúng những gì thư viện chứa, nên các quyết định ở bàn thí nghiệm — DNA được cắt đoạn thế nào, giữ lại những đoạn nào, chạy bao nhiêu chu kỳ PCR — đã là một phần của kết quả. Bài này mô tả từng bước kiểm soát điều gì và hệ quả của nó xuất hiện trong các đọc ra sao.
:::

## Thư viện thực chất là gì

Thư viện chuyển nucleic acid đã tách chiết thành những phân tử mà máy giải trình tự đọc được. Với Illumina, đó là các đoạn sợi đôi gắn adapter P5 và P7, kèm index i5 và i7 khi nhiều mẫu được gộp. Thư viện Nanopore gắn protein motor và trình tự dẫn thay vào đó, và có thể đọc trực tiếp sợi tự nhiên. Trong mọi trường hợp, thư viện cố định kích thước đoạn chèn ([kích thước đoạn chèn nghĩa là gì](/blogs/insert-size)), định hướng mạch và việc phân tử gốc còn nhận diện được sau khuếch đại hay không.

## Cắt đoạn và chọn kích thước

Cắt cơ học, thường bằng siêu âm, bẻ DNA ở các vị trí gần như ngẫu nhiên và cho điểm khởi đầu ít thiên lệch nhất. Tagmentation bằng enzyme Tn5 vừa cắt đoạn vừa gắn adapter trong một phản ứng, phù hợp với lượng mẫu thấp nhưng mang sở thích vị trí chèn, có thể hiện ra thành độ phủ không đều (Head và cộng sự, 2014).

Bước chọn kích thước sau đó quyết định đoạn nào được đưa vào lần chạy. Chọn bằng hạt từ với tỉ lệ điều chỉnh loại bỏ đoạn quá ngắn và adapter; phân bố hẹp giúp tạo cụm và lắp ráp tốt hơn, còn phân bố rộng giữ được nhiều độ phức tạp hơn của mẫu gốc. Thư viện amplicon bỏ hẳn bước cắt đoạn, và độ phủ của chúng phản ánh vị trí primer chứ không phản ánh hệ gene.

![Gel agarose với thang DNA](./imgs/library-size-selection.jpg)

*Hình 1 — Gel với thang DNA: chọn kích thước giữ một dải đoạn hẹp và loại đoạn ngắn cùng adapter dimer. Ảnh: [Joseph Elsbernd](https://commons.wikimedia.org/wiki/File:Agarose_gel_with_DNA_ladders.jpg), Wikimedia Commons, CC BY 2.0.*

## Adapter, index và gộp mẫu

Adapter có hai vai trò: cho đoạn bám lên flow cell và tạo vị trí mồi để giải trình tự. Index được thêm trong hoặc sau khi gắn adapter để nhiều thư viện có thể chạy chung. Trên flow cell có mẫu (patterned), hiện tượng nhảy index có thể gán một tỉ lệ nhỏ đọc sang nhầm mẫu; index đôi duy nhất giảm rủi ro này, và hiệu ứng đáng được kiểm tra ở mọi lần chạy gộp nhiều mẫu (Kircher và cộng sự, 2012).

![Cấu trúc phân tử thư viện Illumina](./imgs/library-adapters.jpg)

*Hình 2 — Phân tử thư viện Illumina: đoạn DNA được kẹp giữa adapter, vị trí gắn mồi, index và trình tự đầu cuối. Sơ đồ: [DMLapato](https://commons.wikimedia.org/wiki/File:DNA_prep_for_illumina_sequencing.jpg), Wikimedia Commons, CC BY-SA 4.0.*

Gộp mẫu cũng là một phần của chất lượng thư viện. Thư viện thường được định lượng bằng qPCR thay vì đo hấp thụ, vì chỉ một phần phân tử tạo được cụm. Một pool mất cân bằng cho số đọc không đều, và việc cân lại sau đó tốn hơn đo trước.

## Khuếch đại và dấu vết để lại

PCR giúp thu hồi thư viện từ lượng mẫu nhỏ, nhưng mỗi chu kỳ thêm cơ hội tạo trùng lặp và thiên lệch GC, do đoạn giàu GC khuếch đại kém hiệu quả hơn ([hàm lượng GC và thiên lệch PCR](/blogs/gc-content-pcr-bias)). Tỉ lệ trùng lặp tăng theo số chu kỳ, và trùng lặp hiện ra trong dữ liệu thành những đọc có cùng tọa độ đầu và cuối (Aird và cộng sự, 2011). Không phải mọi trùng lặp đều do PCR: trùng lặp quang học xuất hiện khi thiết bị gọi cùng một cụm hai lần.

![Các chu kỳ polymerase chain reaction](./imgs/library-pcr-cycles.jpg)

*Hình 3 — Chu kỳ PCR: biến tính, gắn mồi và kéo dài nhân đôi đoạn đích sau mỗi chu kỳ; cùng phép khuếch đại hàm mũ đó cũng khuếch đại thiên lệch của thư viện. Sơ đồ: [Tpirojsi](https://commons.wikimedia.org/wiki/File:Polymerase_chain_reaction_diagram.jpg), Wikimedia Commons, phạm vi công cộng.*

Quy trình không PCR tránh được điều này nhưng đòi lượng mẫu đầu vào cao hơn — thường vài trăm nanogram — và vẫn không phù hợp khi vật liệu khan hiếm. Với lượng mẫu thấp, mã định danh phân tử duy nhất (UMI) gắn nhãn từng phân tử gốc trước khuếch đại, để có thể gộp trùng lặp theo phân tử thay vì theo tọa độ. Khuếch đại toàn hệ gene mở rộng thêm khoảng đầu vào, nhưng đưa vào các phân tử ghép và độ phủ không đều mà hiệu chỉnh phía sau không xóa bỏ hoàn toàn. Quy trình cho lượng mẫu picogram có tồn tại, nhưng cần xử lý thêm (Parkinson và cộng sự, 2012).

## Với RNA, lựa chọn thư viện là lựa chọn tập transcript

Với RNA, chuẩn bị thư viện bắt đầu bằng quyết định giữ lại những transcript nào. Chọn poly(A) làm giàu mRNA trưởng thành và phụ thuộc vào đuôi poly(A) còn nguyên; loại bỏ rRNA giữ tập rộng hơn, gồm cả transcript không polyadenyl hóa và transcript đã thoái hóa. Hai quy trình trả lời hai câu hỏi khác nhau, và lựa chọn này định nghĩa mẫu số cho mọi ước lượng biểu hiện về sau. Quy trình giữ định hướng mạch thêm một lớp nữa: chúng ghi lại mạch nào tạo ra transcript, điều có ý nghĩa với phiên mã antisense và các gene chồng lấn.

## Ghép thư viện với câu hỏi

| Bước | Lựa chọn thường gặp | Điều thay đổi trong dữ liệu |
|---|---|---|
| Cắt đoạn | Cắt cơ học, tagmentation, không cắt (amplicon) | Tính ngẫu nhiên của đầu đọc, lượng mẫu tối thiểu, kích thước đoạn chèn |
| Chọn kích thước | Tỉ lệ hạt từ, cắt gel, không chọn | Phân bố đoạn chèn, mức chồng lấn của đọc, độ liên tục khi lắp ráp |
| Gắn index | Index đơn hoặc index đôi duy nhất | Độ chính xác khi tách mẫu, hiện tượng nhảy index |
| Khuếch đại | Không PCR, 8–15 chu kỳ | Tỉ lệ trùng lặp, thiên lệch GC, ngưỡng mẫu đầu vào |
| Chọn RNA | Bắt poly(A), loại bỏ rRNA | Tập transcript nào được đại diện và định lượng |

*Bảng 1 — Các quyết định thư viện và những thuộc tính dữ liệu mà chúng ảnh hưởng.*

Thư viện nên khớp với phân tích, không chỉ với máy giải trình tự. Lắp ráp hưởng lợi từ đoạn chèn dài và độ phức tạp cao; nghiên cứu small RNA cần chọn đoạn ngắn thật hẹp; mẫu lâm sàng ít vật liệu cần khuếch đại và có thể cần UMI. Ghi lại quy trình, khối lượng đầu vào và số chu kỳ cùng với dữ liệu đọc là điều giúp một khác biệt về độ phủ hay trùng lặp về sau còn diễn giải được.

## Trên nền tảng

`nf-core/rnaseq` tính đến quy trình thư viện qua `--strandedness`, tham số phải khớp với cách thư viện được tạo; sai lệch sẽ làm thay đổi việc gán gene mà không báo lỗi. Pipeline, tham số và phiên bản container được mô tả tại [nf-co.re/rnaseq](https://nf-co.re/rnaseq). Trên Omicslab, thiết lập này là một phần cấu hình của tác vụ phân tích và được lưu cùng lần chạy.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Head, S. R., Komori, H. K., LaMere, S. A., Whisenant, T., Van Nieuwerburgh, F., Salomon, D. R. & Ordoukhanian, P. (2014). Library construction for next-generation sequencing: overviews and challenges. *BioTechniques*, 56, 61–77. [doi:10.2144/000114133](https://doi.org/10.2144/000114133)
- Aird, D. và cộng sự (2011). Analyzing and minimizing PCR amplification bias in Illumina sequencing libraries. *Genome Biology*, 12, R18. [doi:10.1186/gb-2011-12-2-r18](https://doi.org/10.1186/gb-2011-12-2-r18)
- Kircher, M., Sawyer, S. & Meyer, M. (2012). Double indexing overcomes inaccuracies in multiplex sequencing on the Illumina platform. *Nucleic Acids Research*, 40, e3. [doi:10.1093/nar/gkr771](https://doi.org/10.1093/nar/gkr771)
- Parkinson, N. J. và cộng sự (2012). Preparation of high-quality next-generation sequencing libraries from picogram quantities of target DNA. *Genome Research*, 22, 125–133. [doi:10.1101/gr.124016.111](https://doi.org/10.1101/gr.124016.111)

- Ảnh bìa: [DNA purification](https://commons.wikimedia.org/wiki/File:DNA_purification.jpg) — Mike Mitchell, Wikimedia Commons, Public domain
