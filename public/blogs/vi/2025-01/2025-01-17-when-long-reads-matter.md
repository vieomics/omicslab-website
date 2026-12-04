---
slug: when-long-reads-matter
title: "Khi nào đọc dài đáng chi phí"
description: "Đọc dài gỡ được vùng lặp, biến thể cấu trúc và transcript toàn chiều dài mà đọc ngắn để lại mơ hồ. Lợi ích có xứng với chi phí hay không phụ thuộc vào hệ gene, câu hỏi và ngân sách phân tích."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/when-long-reads-matter-cover.jpg
---

:::info
Đọc dài thường được mô tả bằng độ dài, nhưng thuộc tính quan trọng là tính liên tục: một phân tử có thể được theo dõi bao xa mà không bị ngắt. Tính liên tục quyết định một vùng lặp có vượt qua được hay không, hai biến thể có được đặt trên cùng một haplotype hay không, và một transcript có được quan sát trọn vẹn hay không. Chi phí là có thật — giá mỗi gigabase cao hơn, yêu cầu đầu vào khác và tính toán nặng hơn — và chỉ đáng trả khi câu hỏi phụ thuộc vào tính liên tục.
:::

## Độ dài mang lại gì

Đọc ngắn quan sát một đoạn; đọc dài quan sát một phân tử. Mọi hệ quả khác đến từ khác biệt đó. Một đọc dài hơn vùng lặp có thể neo trình tự duy nhất ở hai bên, nên vùng lặp và biến thể trong đó trở thành đo được thay vì suy luận. Hai biến thể nằm trong cùng một đọc chắc chắn ở cùng một phân tử, tức là xác định pha bằng quan sát thay vì bằng ước lượng thống kê. Một đọc bao trọn transcript từ đầu đến cuối báo cáo cấu trúc exon trực tiếp (Logsdon và cộng sự, 2020).

Tín hiệu nanopore cũng thay đổi theo biến đổi base, nên methyl hóa có thể đọc từ DNA tự nhiên mà không cần chuyển đổi bisulfite, và được đặt trên cùng phân tử với trình tự.

## Những câu hỏi mà tính liên tục đổi kết quả

Biến thể cấu trúc là trường hợp rõ nhất. Các trình gọi đọc ngắn suy ra mất đoạn, nhân bản và đảo đoạn từ độ phủ, đọc tách và cặp bất hòa, và độ nhạy giảm trong đoạn nhân bản và vùng lặp nối tiếp. Một đọc dài có thể băng qua điểm gãy và báo cáo trình tự điểm nối, đó là lý do lắp ráp đọc dài đã đóng được những vùng còn dang dở trong nhiều năm (Nurk và cộng sự, 2022).

![Biến đổi cấu trúc được suy ra từ các cặp đọc gán ở khoảng cách hoặc hướng bất thường](./imgs/mate-pair-rearrangement-detection.svg)

*Hình 1 — Cách đọc ngắn suy ra biến thể cấu trúc: mất đoạn, chèn đoạn hoặc chuyển đoạn được nhận ra từ các cặp đọc mà khoảng cách hoặc hướng gán không còn khớp hệ tham chiếu — bước suy luận mà một đọc dài băng qua điểm gãy thay bằng quan sát trực tiếp. Sơ đồ: [Philippe Hupé](https://commons.wikimedia.org/wiki/File:Identification_of_genome_rearrangements_using_mate-pair_sequencing.svg), từ Barillot và cộng sự, "Computational Systems Biology of Cancer" (CRC Press, 2012), Wikimedia Commons, CC BY-SA 3.0.*

Vùng lặp giãn nở là trường hợp thứ hai: kích thước giãn nở là phép đo có ý nghĩa lâm sàng, và một đọc bao trọn vùng lặp đo nó trực tiếp. Xác định pha, biểu hiện đặc thù allele, cấu trúc isoform toàn chiều dài và việc gán methyl hóa cho một allele cụ thể đều dựa trên cùng thuộc tính đó.

## Nơi đọc ngắn vẫn thắng

Với phát hiện SNP và indel ở quy mô quần thể, đọc ngắn vẫn là phép đo rẻ hơn và được kiểm chứng tốt hơn. Độ phủ không đắt, độ chính xác mỗi đọc cao, và mô hình sai số đã được mô tả kỹ. Phát hiện biến thể somatic ở tần số allele thấp là bài toán độ phủ trước khi là bài toán độ dài: giải trình tự đọc dài đủ sâu để thấy biến thể 1% rất tốn kém, và sai số mỗi đọc làm việc phân biệt khó hơn.

Định lượng biểu hiện và định kiểu thường quy cũng tương tự: đọc dài làm được những việc này, nhưng không rẻ hơn, và phân tích ít chuẩn hóa hơn. Độ chính xác đồng thuận của đọc dài đã cải thiện, với đọc đồng thuận vòng tròn thường được báo cáo trên Q20, nhưng độ phủ vẫn quyết định việc phát hiện ở tần số thấp (Wenger và cộng sự, 2019).

## Chi phí không chỉ nằm ở mỗi gigabase

Giá niêm yết mỗi gigabase chỉ là số hạng đầu tiên. Thư viện đọc dài thường cần nhiều DNA đầu vào hơn, và một số quy trình không thể bắt đầu từ vài nanogram mà thư viện đọc ngắn chấp nhận. Flow cell có nhiều kích thước, nên việc gộp mẻ có ý nghĩa: một dự án nhỏ có thể phải trả cho công suất không dùng hết.

Tính toán là số hạng thứ hai. Gọi base cần GPU, lắp ráp cần bộ nhớ lớn, và căn chỉnh các đọc dài hàng chục kilobase chậm hơn trên mỗi đọc. Dung lượng lưu trữ tăng theo độ dài đọc, và bộ công cụ phân tích — trình gọi biến thể, lắp ráp theo pha, mô hình methyl hóa — thay đổi nhanh hơn bộ tương đương cho đọc ngắn (Amarasinghe và cộng sự, 2020). Cần dự trù kinh phí kiểm chứng trên một bộ dữ liệu chuẩn, không chỉ cho giải trình tự.

![Quy trình phân tích đọc dài điển hình: gọi base, kiểm soát chất lượng, hiệu chỉnh sai số, lắp ráp, căn chỉnh và các phân tích tiếp theo](./imgs/long-read-analysis-pipeline.jpg)

*Hình 2 — Quy trình phân tích đọc dài điển hình cho dữ liệu SMRT và nanopore: gọi base, kiểm soát chất lượng, hiệu chỉnh sai số, lắp ráp, căn chỉnh và các phân tích tiếp theo. Từ [Amarasinghe và cộng sự (2020)](https://doi.org/10.1186/s13059-020-1935-5), CC BY 4.0.*

## Một quy tắc quyết định thực dụng

Một câu hỏi bao được phần lớn trường hợp: câu trả lời có cần đi theo một đoạn dài hơn đọc ngắn, hoặc nối hai vị trí mà không đoạn ngắn nào bao được? Nếu không, đọc ngắn nhiều khả năng đủ và rẻ hơn. Nếu có, đọc dài đo trực tiếp đối tượng, và lựa chọn còn lại là công nghệ và độ sâu.

Với dự án cần cả hai, thiết kế hợp lý là kết hợp thay vì chọn một: đọc ngắn cho độ phủ và phát hiện biến thể, đọc dài cho cấu trúc, pha và lắp ráp. Chạy cả hai trên cùng mẫu, kể cả ở độ sâu đọc dài vừa phải, cho một phép đối chiếu mà không loại dữ liệu nào tự cung cấp được và làm giới hạn của mỗi loại hiện ra.

| Câu hỏi | Đọc ngắn | Đọc dài | Điều cần lưu ý |
|---|---|---|---|
| Phát hiện SNV và indel | Mạnh và rẻ ở độ phủ sâu | Làm được, chi phí mỗi lời gọi cao hơn | Độ chính xác đồng thuận và độ phủ |
| Biến thể cấu trúc | Suy luận; yếu trong vùng lặp | Điểm gãy được quan sát trực tiếp | Căn chỉnh qua vùng lặp |
| Vùng lặp giãn nở | Định kích thước không đáng tin | Vùng lặp được bao và đo | Độ dài đọc so với vùng lặp |
| Pha và biểu hiện đặc thù allele | Suy luận thống kê | Trực tiếp từ từng phân tử | Độ phủ dị hợp tử |
| Isoform toàn chiều dài | Lắp từ các đoạn | Transcript được quan sát trọn vẹn | Thông lượng mỗi mẫu |

*Bảng 1 — Những câu hỏi mà lựa chọn giữa đọc ngắn và đọc dài thay đổi điều có thể đo.*

## Trên nền tảng

Phân tích DNA và RNA đọc dài chạy bằng `nf-core/nanoseq` ([nf-co.re/nanoseq](https://nf-co.re/nanoseq)), bao gồm kiểm soát chất lượng, căn chỉnh và đầu ra theo transcript cho dữ liệu Nanopore. Với chủng vi khuẩn, `nf-core/bacass` ([nf-co.re/bacass](https://nf-co.re/bacass)) kết hợp lắp ráp đọc dài với chú giải và kiểm tra chất lượng. Trên Omicslab, pipeline, hệ tham chiếu và tham số được ghi cùng tác vụ phân tích, nên độ sâu và công nghệ đứng sau một lời gọi cấu trúc vẫn hiện rõ.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Logsdon, G. A., Vollger, M. R. & Eichler, E. E. (2020). Long-read human genome sequencing and its applications. *Nature Reviews Genetics*, 21, 597–614. [doi:10.1038/s41576-020-0236-x](https://doi.org/10.1038/s41576-020-0236-x)
- Wenger, A. M. và cộng sự (2019). Accurate circular consensus long-read sequencing improves variant detection and assembly of a human genome. *Nature Biotechnology*, 37, 1155–1162. [doi:10.1038/s41587-019-0217-9](https://doi.org/10.1038/s41587-019-0217-9)
- Nurk, S. và cộng sự (2022). The complete sequence of a human genome. *Science*, 376, 44–53. [doi:10.1126/science.abj6987](https://doi.org/10.1126/science.abj6987)
- Amarasinghe, S. L. và cộng sự (2020). Opportunities and challenges in long-read sequencing data analysis. *Genome Biology*, 21, 30. [doi:10.1186/s13059-020-1935-5](https://doi.org/10.1186/s13059-020-1935-5)

- Ảnh bìa: [Nanopores](https://commons.wikimedia.org/wiki/File:Nanopores_(8364931326).jpg) — Robertson / NIST, Wikimedia Commons, Public domain
