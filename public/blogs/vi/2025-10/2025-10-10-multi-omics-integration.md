---
slug: multi-omics-integration
title: "Tích hợp các lớp multi-omics: chiến lược và bẫy thường gặp"
description: "Đo đồng thời nhiều lớp omics trên cùng mẫu làm tăng tín hiệu nhưng cũng tăng cách làm sai. Bài ngắn về các chiến lược tích hợp chính và những bẫy lặp lại giữa các dự án."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/multi-omics-integration-cover.jpg
---

:::info
Đo nhiều lớp omics trên cùng một mẫu đặt ra câu hỏi rõ ràng: các lớp nên được kết hợp thế nào? Câu hỏi không có một đáp án duy nhất, vì tích hợp có thể là tìm mẫu chung, ánh xạ lớp này lên lớp kia, hoặc gộp kết luận từ các phân tích riêng. Mỗi cách là một kết luận khác nhau về dữ liệu, và mỗi cách thất bại theo một kiểu đặc trưng. Bài này phác thảo các chiến lược chính và những bẫy lặp lại khi áp dụng chúng.
:::

## Các lớp chia sẻ điều gì — và không

Transcriptomics, proteomics và metabolomics đo các đối tượng liên quan nhưng khác nhau, với cấu trúc nhiễu khác nhau và mức khuyết dữ liệu khác nhau. Lượng mRNA là đại diện cho quá trình dịch mã, lượng protein cho pool được đo, còn cường độ metabolite cho một trạng thái biến đổi trong giây đến vài phút. Vì vậy tương quan giữa các lớp là có thật nhưng chỉ một phần: trong nhiều bộ dữ liệu, mRNA giải thích chỉ một phần khiêm tốn biến thiên protein, còn mức metabolite phụ thuộc các flux mà không một lớp riêng lẻ nào đo được (Karczewski và Snyder, 2018). Các khung biến tiềm ẩn làm điều này tường minh bằng cách tách biến thiên chia sẻ giữa các lớp khỏi biến thiên riêng của từng lớp (Argelaguet và cộng sự, 2020), và đó thường là điểm xuất phát trung thực hơn giả định về sự đồng điệu.

![Khung MOFA+: nhiều lớp omics đo trên mẫu thuộc vài nhóm được phân tách thành nhân tố tiềm ẩn và trọng số theo từng lớp, kèm phân rã phương sai, xem trọng số và trực quan hoá phía sau](./imgs/mofa2-factor-framework-fig1.jpg)

*Hình 1 — Mô hình biến tiềm ẩn báo cáo gì cho nhiều lớp. Đầu vào là một tập ma trận — các view, đo trên cùng mẫu, có thể chia thành vài nhóm — và mô hình phân tách chúng thành một số ít nhân tố tiềm ẩn cùng trọng số theo từng view, nhờ đó biến thiên chia sẻ giữa các lớp và biến thiên riêng của một lớp được ước lượng tách biệt (a); các nhân tố sau đó được xem xét bằng phân rã phương sai, trọng số đặc trưng và trực quan hoá trước mọi phân tích phía sau (b). Bài báo trình bày khung này cho dữ liệu đơn tế bào, nhưng đây chính là họ multi-block ở bảng dưới, và cấu trúc nhân tố đó là nội dung của cụm "nhân tố chia sẻ giữa các lớp" đối với các lớp bulk. Từ Hình 1 của Argelaguet và cộng sự (2020), [Genome Biology 21:111](https://doi.org/10.1186/s13059-020-02015-1), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); tệp hình qua [PMC7212577](https://pmc.ncbi.nlm.nih.gov/articles/PMC7212577/figure/Fig1/); giữ nguyên.*

## Ba nhóm chiến lược

Các nhóm khác nhau ở chỗ các lớp gặp nhau khi nào. Tích hợp sớm nối các khối đã chuẩn hoá thành một ma trận rồi áp các phương pháp thông thường; cách này đơn giản nhưng để khối có nhiều biến hơn áp đảo kết quả. Phương pháp multi-block mô hình hoá các khối cùng lúc: phân tích nhân tố multi-omics trích các nhân tố chia sẻ giữa các lớp, còn các phương pháp như DIABLO chọn đặc trưng từ nhiều khối cùng phân biệt được các nhóm (Rohart và cộng sự, 2017; Meng và cộng sự, 2016). Tích hợp muộn phân tích từng lớp riêng rồi gộp kết quả, ở mức pathway hoặc danh sách ý nghĩa; cách này chịu được giao điểm mẫu nhỏ nhưng có thể bỏ sót tín hiệu chỉ xuất hiện khi kết hợp.

| Chiến lược | Hoạt động thế nào | Rủi ro chính |
|---|---|---|
| Tích hợp sớm (nối khối) | Ghép các khối đã chuẩn hoá thành một ma trận | Khối có nhiều biến hơn áp đảo kết quả |
| Mô hình multi-block hoặc biến tiềm ẩn | Mô hình hoá chung biến thiên chia sẻ và biến thiên riêng từng lớp | Nhân tố bị đọc như sinh học trước khi kiểm chứng |
| Tích hợp muộn (gộp kết quả) | Phân tích từng lớp, gộp kết luận | Bỏ sót tín hiệu chỉ có khi kết hợp |

*Bảng 1 — Ba chiến lược tích hợp và kiểu thất bại điển hình của từng cách.*

## Những bẫy lặp lại

Bốn bẫy xuất hiện trong phần lớn các ghi nhận. Thứ nhất, cỡ mẫu quan trọng là số mẫu được đo ở mọi lớp, và con số này thường nhỏ hơn bất kỳ cohort đơn lớp nào; mô hình khớp trên giao điểm có thể thiếu ổn định. Thứ hai, mất cân đối thang đo: các khối có nhiều biến hơn hoặc dải giá trị lớn hơn chi phối các phương pháp dựa trên khoảng cách và phương sai nếu không được cân lại, và việc cân lại cũng là một phán đoán. Thứ ba, batch effects khác nhau theo từng lớp — một lượt chạy máy, một lô thuốc thử, một lane giải trình tự — nên một "nhân tố" chia sẻ có thể phản ánh quy trình kỹ thuật chứ không phải sinh học; hiệu chỉnh phù hợp cho lớp này có thể sai với lớp khác. Thứ tư, diễn giải: tương quan giữa các lớp ủng hộ nhưng không chứng minh một quan hệ điều hoà, và sự lệch chú giải giữa các lớp (gene identifier, isoform protein, metabolite chưa có tên) âm thầm làm mất hoặc bóp méo các cặp đang so sánh.

Không bẫy nào ở trên là lập luận chống lại tích hợp. Trên thực tế, thứ tự thực dụng giữ được độ vững là: đồng bộ siêu dữ liệu và mẫu trước, chuẩn hoá và xem xét từng lớp riêng, ước lượng cấu trúc batch theo từng lớp, rồi chọn chiến lược tích hợp khớp với câu hỏi, và báo cáo rõ phần nào của kết quả phụ thuộc vào lựa chọn đó.

:::info
**Đang lên kế hoạch multi-omics?** Omicslab chạy và tích hợp các lớp omics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Karczewski, K. J. & Snyder, M. P. (2018). Integrative omics for health and disease. *Nature Reviews Genetics*, 19, 299–310. https://doi.org/10.1038/nrg.2018.4
2. Meng, C. và cộng sự (2016). Dimension reduction techniques for the integrative analysis of multi-omics data. *Briefings in Bioinformatics*, 17, 628–641. https://doi.org/10.1093/bib/bbv108
3. Rohart, F. và cộng sự (2017). mixOmics: an R package for 'omics feature selection and multiple data integration. *PLoS Computational Biology*, 13, e1005752. https://doi.org/10.1371/journal.pcbi.1005752
4. Argelaguet, R. và cộng sự (2020). MOFA+: a statistical framework for comprehensive integration of multi-modal single-cell data. *Genome Biology*, 21, 111. https://doi.org/10.1186/s13059-020-02015-1

- Ảnh bìa: [Gene Chip (NIH BioArt 669)](https://commons.wikimedia.org/wiki/File:Gene_Chip_(NIH_BioArt_669).png) — NIAID/Ryan Kissinger, Wikimedia Commons, Public domain
