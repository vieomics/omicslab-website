---
slug: fair-data-genomics
title: "Dữ liệu FAIR trong genomics: định danh, metadata và truy cập"
description: "FAIR là một tập thuộc tính của dữ liệu và metadata, không đồng nghĩa với mở. Trong genomics, nó phụ thuộc vào accession tồn tại lâu, metadata mà nhóm khác tái sử dụng được và quy tắc truy cập được ghi thành văn."
authors: [vieomics]
tags: [data-management, fair-data, article]
image: ./imgs/fair-data-genomics-cover.jpg
---

:::info
FAIR mô tả bốn thuộc tính của dữ liệu và metadata: tìm thấy được, truy cập được, tương thích và tái sử dụng được (Wilkinson và cộng sự, 2016). Nó thường bị đọc như "mở", nhưng các nguyên tắc tách quyền truy cập khỏi tính mở: metadata có thể công khai trong khi dữ liệu vẫn được kiểm soát. Trong genomics, phần khó là định danh tồn tại lâu, metadata đủ giàu để tái sử dụng, và quy tắc truy cập rõ ràng thay vì ngầm hiểu.
:::

## Tìm thấy được, với định danh phân giải được

Một bộ dữ liệu tìm thấy được khi người ngoài dự án có thể định vị nó và metadata của nó. Accession của kho làm phần lớn việc này: hồ sơ ENA, SRA và BioSample được lập chỉ mục, tìm kiếm được và ổn định (Yuan và cộng sự, 2023). DOI phục vụ cùng mục đích cho một bộ dữ liệu đã xử lý, một workflow hoặc một bản phát hành mã. Mã mẫu nội bộ hay một URL trên website phòng lab thì không, vì nó không duy nhất toàn cầu và không đảm bảo phân giải. Trích accession trong bài báo, không chỉ tên dự án, và giữ liên kết giữa định danh nội bộ với accession công khai trong metadata.

## Truy cập được, với lộ trình được ghi lại

Truy cập được nghĩa là một người hoặc một máy có thể lấy dữ liệu, hoặc biết vì sao không lấy được, qua một thủ tục được ghi lại. Metadata công khai và dữ liệu có kiểm soát có thể cùng tồn tại: hồ sơ nghiên cứu và mẫu có thể công khai trong khi read cần đơn gửi hội đồng truy cập dữ liệu. Điều đó tương thích với FAIR. Không tương thích là một lộ trình truy cập chỉ tồn tại dưới dạng một địa chỉ email trong bài báo. Hãy nêu ai xét đơn, tiêu chí nào áp dụng, phản hồi mất bao lâu, thoả thuận sử dụng dữ liệu cho phép gì và quyền truy cập kết thúc khi nào. Khi kho hỗ trợ truy cập có quản lý, dùng nó thay vì tự tạo quy trình nội bộ.

## Tương thích, với từ vựng và định dạng

Tương thích là thuộc tính cho phép công cụ khác phân tích dữ liệu mà không phải hỏi tác giả. Trên thực tế, nó gồm định dạng cộng đồng như FASTQ, CRAM và VCF, một bản dựng genome tham chiếu được khai báo, đơn vị rõ ràng, và thuật ngữ metadata lấy từ từ vựng chia sẻ như MIxS, NCBITaxon, ENVO và UBERON. Giữ nhãn gốc của người nộp bên cạnh thuật ngữ đã ánh xạ; ánh xạ có thể mất chi tiết có lúc thu mẫu. Tránh nén độc quyền và tên cột không được ghi tài liệu, và ghi lại phiên bản của mọi định dạng và từ vựng đã dùng.

## Tái sử dụng được, với nguồn gốc và giấy phép

Tái sử dụng cần đủ bối cảnh để lặp lại phân tích hoặc để đánh giá xem có nên lặp lại. Điều đó gồm giao thức, phiên bản mã và container, tham số, bản dựng tham chiếu, kết quả QC và một giấy phép nêu rõ người khác được làm gì. Một bảng biến thể không có bản dựng tham chiếu và chuỗi lọc là danh sách vị trí, không phải kết quả tái sử dụng được. Các nghiên cứu chia sẻ dữ liệu có xu hướng được trích dẫn nhiều hơn, dù mối liên hệ này không bảo đảm trích dẫn hay chất lượng (Piwowar & Vision, 2013). Giấy phép rõ ràng và cách trích dẫn ưu tiên làm điều kiện tái sử dụng nhìn thấy được.

## Đánh giá FAIR, không cấp chứng nhận

Một số khung biến các nguyên tắc thành câu hỏi và điểm số (Wilkinson và cộng sự, 2018), và FAIRsharing lập danh mục các chuẩn cùng kho hỗ trợ chúng (Sansone và cộng sự, 2019). Không có điểm số đơn lẻ nào chứng minh một bộ dữ liệu là FAIR. Đánh giá hữu ích hơn ở cấp một bộ dữ liệu cụ thể và một câu hỏi tái sử dụng cụ thể: nhóm mới có tìm được bảng này, hiểu các cột, lấy read và lặp lại bước lọc không? Dùng kết quả để sửa bước yếu nhất, không để trao huy hiệu.

| Nguyên tắc | Câu hỏi kiểm tra | Ví dụ genomics |
|---|---|---|
| Tìm thấy được | Có định danh tồn tại lâu không? | Accession ENA và DOI của bộ dữ liệu |
| Truy cập được | Lộ trình truy cập có được ghi lại không? | Metadata công khai; hội đồng truy cập cho read có kiểm soát |
| Tương thích | Công cụ khác có phân tích được không? | CRAM với bản dựng tham chiếu khai báo và thuật ngữ MIxS |
| Tái sử dụng được | Nhóm khác có lặp lại được không? | Mã, container, tham số, QC và giấy phép |

*Bảng 1 — Bốn câu hỏi chúng tôi dùng để kiểm tra một bộ dữ liệu trước khi gọi nó là FAIR.*

## Trên nền tảng

Omicslab giữ đầu vào, tham số và đầu ra trong một workspace, và pipeline nf-core ghi phiên bản phần mềm cùng định danh container theo từng lần chạy. Điều này hỗ trợ truy xuất nguồn gốc, nhưng không phải chứng nhận FAIR. Dữ liệu vẫn cần được xuất sang một kho có định danh tồn tại lâu, và điều kiện truy cập cần đi cùng hồ sơ thay vì nằm trong chat của dự án.

:::info
**Bạn có dữ liệu riêng?** Omicslab hỗ trợ tổ chức, lưu trữ và archive dữ liệu genomics. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J. và cộng sự (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018. https://doi.org/10.1038/sdata.2016.18
2. Wilkinson, M. D., Sansone, S.-A., Schultes, E. và cộng sự (2018). A design framework and exemplar metrics for FAIRness. *Scientific Data*, 5, 180118. https://doi.org/10.1038/sdata.2018.118
3. Sansone, S.-A., McQuilton, P., Rocca-Serra, P. và cộng sự (2019). FAIRsharing as a community approach to standards, repositories and policies. *Nature Biotechnology*, 37, 358–367. https://doi.org/10.1038/s41587-019-0080-8
4. Yuan, D., Ahamed, A., Burgin, J. và cộng sự (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
5. Piwowar, H. A. & Vision, T. J. (2013). Data reuse and the open data citation advantage. *PeerJ*, 1, e175. https://doi.org/10.7717/peerj.175

- Ảnh bìa: [The John Rylands Library Reading Room Enclosure](https://commons.wikimedia.org/wiki/File:The_John_Rylands_Library_Reading_Room_Enclosure.jpg) — Michael D Beckwith, Wikimedia Commons, CC0
