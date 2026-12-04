---
slug: assay-validation-basics
title: "Kiểm định một xét nghiệm di truyền: độ nhạy và độ đặc hiệu"
description: "Trước khi một xét nghiệm di truyền được dùng để báo cáo, hiệu năng phân tích của nó phải được chứng minh trên dữ liệu của chính phòng xét nghiệm. Bài viết giải thích độ nhạy, độ đặc hiệu và các đặc tính hiệu năng liên quan trong bối cảnh giải trình tự, và một nghiên cứu kiểm định thường được cấu trúc ra sao."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/assay-validation-basics-cover.jpg
---

:::info
Validation là phần công việc biến một pipeline phân tích thành một xét nghiệm mà ai đó có thể tin cậy. Với một xét nghiệm di truyền, các câu hỏi trung tâm là: nó phát hiện được những kiểu variant nào, ở giới hạn nào, và nó báo thứ không có ở đó bao nhiêu lần. Độ nhạy và độ đặc hiệu trả lời các câu hỏi này bằng số, nhưng xác định thế nào là "đúng" cho một call di truyền cần cẩn trọng — câu trả lời phụ thuộc vào kiểu variant, vùng genome và loại mẫu. Bài viết mô tả các đặc tính hiệu năng mà các nghiên cứu kiểm định thường báo cáo và các thí nghiệm nền thường được thiết kế ra sao. Đây là một bài tổng quan thực hành, không thay thế hướng dẫn kiểm định hay yêu cầu công nhận.
:::

## Độ nhạy và độ đặc hiệu nghĩa là gì ở đây

Độ nhạy phân tích là tỷ lệ các variant thực sự có mặt mà xét nghiệm phát hiện và báo cáo đúng. Độ đặc hiệu phân tích là chiều ngược lại — xét nghiệm báo một variant không có mặt bao nhiêu lần. Cả hai được ước lượng đối với một bộ chân lý: các mẫu có nội dung variant đã biết từ một phương pháp độc lập hoặc một vật liệu tham chiếu. Trong bối cảnh giải trình tự, không con số nào là một giá trị đơn; một kiểm định thường báo chúng theo từng kiểu variant (biến thể đơn nucleotide, chèn/xóa nhỏ, biến thể cấu trúc) và theo từng bối cảnh, vì hiệu năng ở vùng giàu GC, homopolymer hay trình tự lặp khác với giá trị trung bình toàn genome. Một độ nhạy đo trên 40 mẫu không nói nhiều về một vùng mà bộ kiểm định không phủ.

![Độ chính xác và độ nhạy cho SNP và cho indel trên các panel, thiết bị giải trình tự và lượng DNA đầu vào khác nhau trong một validation phân tích của quy trình sàng lọc sơ sinh bằng genome](./imgs/validation-sensitivity-precision.jpg)

*Hình 1 — Vì sao không con số nào là một giá trị đơn, lấy từ một bộ dữ liệu kiểm định: precision (cột trái) và độ nhạy (cột phải) cho SNP và cho indel, mỗi loại được ước lượng trên các panel, thiết bị và lượng DNA đầu vào khác nhau, mỗi điểm là một lần lặp. Trong kiểm định này, độ nhạy SNP nằm quanh 97–99% trong khi độ nhạy indel rơi vào khoảng 76–83%, và precision cho indel khác nhau giữa các panel — cùng một xét nghiệm cho các con số khác nhau tùy kiểu variant và cấu hình được kiểm. Theo [Hovhannesyan và cộng sự (2025), *International Journal of Neonatal Screening* 11(4):91](https://doi.org/10.3390/ijns11040091), CC BY 4.0; tệp hình từ [PMC12551001](https://pmc.ncbi.nlm.nih.gov/articles/PMC12551001/), dùng nguyên bản.*

![Bảng 2×2 định nghĩa độ nhạy và độ đặc hiệu: người được nhóm theo trạng thái bệnh thật và kết quả xét nghiệm, với các ô đếm a, b, c, d](./imgs/sensitivity-specificity.svg)

*Hình 2 — Các con số đến từ đâu, ở dạng xét nghiệm chẩn đoán chung: độ nhạy phân tích là tỷ lệ các trường hợp thật sự dương mà xét nghiệm báo cáo (a/(a+c)), và độ đặc hiệu phân tích là tỷ lệ các trường hợp thật sự âm mà xét nghiệm không báo (d/(b+d)). Trong một validation xét nghiệm, các hàng không phải là người mà là các mẫu, vùng hoặc kiểu variant có trạng thái chân lý được xác lập độc lập — một bộ chân lý hoặc vật liệu tham chiếu — và mỗi bộ chân lý cho một cặp số riêng. Hình vẽ: [FeanDoe](https://commons.wikimedia.org/wiki/File:Sensitivity_and_specificity.svg), Wikimedia Commons, CC BY-SA 4.0 (phái sinh từ biểu đồ precision-and-recall của Walber), dùng nguyên bản.*

## Dựng bộ mẫu kiểm định

Vật liệu cho validation thường là một bộ mẫu có nội dung variant đã biết: vật liệu tham chiếu thương mại, dòng tế bào, mẫu lâm sàng đã đặc trưng, hoặc kết hợp các loại. Chuỗi pha loãng được dùng để đặc trưng mức phát hiện ở tỷ lệ allele thấp, điều quan trọng với xét nghiệm khảm và thể xốm. Số lượng mẫu là một đánh đổi giữa độ tin cậy thống kê và tính khả thi; hướng dẫn công bố cho các panel giải trình tự mô tả các bộ kiểm định điển hình với hàng chục mẫu được chọn để phủ phổ variant mà xét nghiệm sẽ gặp. Các vật liệu tham chiếu có bộ call benchmark từ cộng đồng cho phép phòng xét nghiệm diễn đạt độ chính xác đối với một bộ chân lý chung thay vì bộ riêng.

## Độ chính xác, khả năng tái lập và giới hạn

Độ nhạy và độ đặc hiệu là các ước lượng điểm, nên validation còn đặc trưng độ ổn định của chúng. Khả năng lặp đo biến thiên trong một lượt chạy và một người vận hành; khả năng tái lập đo biến thiên giữa các lượt chạy, thiết bị và người vận hành. Các thí nghiệm độ bền thăm dò mép ngoài — lượng mẫu thấp hơn, mẫu suy giảm, hoặc lô thuốc thử — để hành vi của xét nghiệm dưới các nhiễu thông thường của phòng xét nghiệm được biết chứ không được giả định. Cuối cùng, validation xác định các giới hạn được nêu của xét nghiệm: lượng mẫu tối thiểu, tỷ lệ allele variant tối thiểu để phát hiện tin cậy, và các vùng hoặc kiểu variant bị loại. Các giới hạn này đi theo xét nghiệm vào báo cáo, đúng như đã bàn về giới hạn báo cáo ở bài trước trong loạt bài.

| Đặc tính | Câu hỏi nó trả lời | Bằng chứng điển hình |
|---|---|---|
| Độ nhạy phân tích | Các variant có mặt nào được phát hiện? | Vật liệu tham chiếu hoặc mẫu đã đặc trưng |
| Độ đặc hiệu phân tích | Call sai bao nhiêu lần? | So sánh với bộ chân lý, xét nghiệm độc lập |
| Khả năng lặp | Cùng lượt chạy, cùng người — ổn định bao nhiêu? | Mẫu lặp lại trong một lượt chạy |
| Khả năng tái lập | Giữa các lượt chạy, thiết bị, người vận hành? | Mẫu lặp qua các lượt chạy và địa điểm |
| Giới hạn phát hiện | Tín hiệu nhỏ nhất vẫn phát hiện được? | Chuỗi pha loãng |

*Bảng 1 — Các đặc tính hiệu năng được báo trong một validation xét nghiệm, cùng bằng chứng đằng sau mỗi đặc tính.*

## Trên nền tảng

Một validation một phần là thí nghiệm, một phần là bài tập tài liệu, và hai phần này tách nhau khi kết quả phân tích nằm rải rác ở các vị trí tạm thời. Trên Omicslab, các lượt chạy kiểm định là tác vụ phân tích trên dữ liệu riêng: phiên bản pipeline, tham số và kết quả đầu ra được lưu cùng nhau, nên các kết quả cung cấp cho một báo cáo kiểm định có thể lần về đúng cấu hình đã tạo ra chúng. Chạy lại một validation sau khi pipeline thay đổi trở thành so sánh giữa hai bộ tác vụ đã ghi thay vì dựng lại từ trí nhớ. Việc thiết lập và ghi lại giới hạn hiệu năng của xét nghiệm vẫn là trách nhiệm của phòng xét nghiệm.

:::info
**Đang thiết lập quy trình lâm sàng?** Omicslab hỗ trợ validation và báo cáo trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Jennings LJ và cộng sự (2017), *Journal of Molecular Diagnostics* 19(3):341–365 — [doi:10.1016/j.jmoldx.2017.01.011](https://doi.org/10.1016/j.jmoldx.2017.01.011)
- Gargis AS và cộng sự (2012), *Nature Biotechnology* 30(11):1033–1036 — [doi:10.1038/nbt.2403](https://doi.org/10.1038/nbt.2403)
- Zook JM và cộng sự (2016), *Scientific Data* 3:160025 — [doi:10.1038/sdata.2016.25](https://doi.org/10.1038/sdata.2016.25)
- CLSI, EP12 — User Protocol for Evaluation of Qualitative Test Performance — Clinical and Laboratory Standards Institute, Wayne, PA
