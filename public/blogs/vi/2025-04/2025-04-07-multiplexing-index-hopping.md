---
slug: multiplexing-index-hopping
title: "Ghép mẫu (multiplexing) và hiện tượng index hopping"
description: "Gộp các thư viện bằng dãy index giúp một lần giải trình tự phục vụ nhiều mẫu. Index hopping là điểm yếu của cách làm tiết kiệm này: một phần read bị gán cho mẫu sai."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/multiplexing-index-hopping-cover.jpg
---

:::info
Hầu hết các lần chạy giải trình tự xử lý đồng thời nhiều thư viện. Mỗi thư viện mang một dãy index — một mã vạch ngắn được gắn trong quá trình dựng thư viện — và máy giải trình tự ghi index đó cùng mọi read, để sau này phân loại read về đúng mẫu của nó. Index hopping là dạng lỗi đã được ghi nhận của cách làm này: một phần read mang index sai, do đó lẫn vào mẫu khác. Bài viết mô tả cách thiết kế index ảnh hưởng tới rủi ro này và những bước kiểm tra chạy trên các lần chạy gộp mẫu.
:::

## Vì sao các thư viện được gộp

Chi phí mỗi base trên máy trình tự ngắn đã giảm, nhưng phần lớn chi phí của một lần chạy là cố định: hóa chất, thời gian chạy và xử lý dữ liệu hầu như không phụ thuộc vào số thư viện trong flow cell. Gộp thư viện — multiplexing — dàn chi phí cố định đó cho nhiều mẫu. Một lần chạy giải trình tự mười thư viện có index, mỗi thư viện một phần năm độ phủ, thường rẻ hơn trên mỗi mẫu so với mười lần chạy riêng, với điều kiện các read được gán về đúng mẫu một cách tin cậy.

## Thiết kế index và những gì nó thay đổi

Chiến lược index được chọn lúc dựng thư viện, không phải tại máy. Index đơn cấp cho mỗi thư viện một mã 6–12 base; cách này đơn giản, chạy được trên đa số nền tảng, nhưng để mẫu mở cho hiện tượng lẫn chéo. Index kép cấp cho mỗi thư viện hai mã, một ở mỗi đầu phân tử, và yêu cầu cả hai đều khớp — những read mang tổ hợp chưa từng dùng trong pool có thể được nhận diện và loại bỏ. Index kép duy nhất (unique dual index) đi xa hơn: mỗi thư viện trong pool nhận một cặp riêng, nhờ đó read bị gán sai có thể được gán về mẫu thật của nó chứ không chỉ bị loại.

| Chiến lược | Số mã mỗi thư viện | Phát hiện lẫn chéo | Gán lại read sai |
|---|---|---|---|
| Index đơn | một | không | không |
| Index kép | hai, cho phép dùng lại cặp | một phần, qua các tổ hợp chưa dùng | không |
| Index kép duy nhất | hai, mọi cặp khác nhau | có | có, khi cặp mã xác định được mẫu gốc |

*Bảng 1 — Các chiến lược index thường dùng và khả năng xử lý read mang index sai của mỗi cách.*

![Sơ đồ phân tử thư viện với vùng index i5 và i7 được gắn ở hai đầu qua hai bước PCR](./imgs/index-structure-i5-i7.png)

*Hình 1 — Vị trí của index trên một phân tử, trong một quy trình amplicon. PCR1 gắn cặp primer ITS2, tổ hợp index i5 và i7 riêng cho từng mẫu (mỗi giếng trong đĩa 96 giếng một cặp), vị trí gắn primer giải trình tự và vị trí gắn adapter; PCR2 gắn thêm cặp index i5 và i7 ở mức đĩa cùng vị trí gắn flow cell. Cách bố trí khác nhau giữa các bộ kit, nhưng đặc tính mà demultiplexing dựa vào thì giống nhau: index được đọc từ đầu phân tử, tách khỏi đoạn chèn. Từ Guenay-Greunke và cộng sự (2021), [*Scientific Reports* 11:19510](https://doi.org/10.1038/s41598-021-98018-4), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); thu nhỏ còn 1400 px, không thay đổi gì khác.*

## Index hopping và cơ chế phát sinh

Thuật ngữ index hopping chỉ những read mà hai index của nó đến từ hai thư viện khác nhau — một mã thuộc phân tử thật sự nằm trên flow cell, mã kia thuộc mẫu khác trong pool. Trên flow cell dạng patterning, phân tử adapter còn tự do mang index của thư viện trước có thể tồn tại trong dung dịch nạp mẫu và gắn vào chỗ khác; các nghiên cứu về cơ chế này ghi nhận tỉ lệ gán sai từ dưới một phần trăm đến vài phần trăm, tùy hóa chất, cách gộp mẫu và thao tác trong phòng lab (Kircher và cộng sự 2012; Sinha và cộng sự 2017). Hiện tượng tương tự cũng có thể phát sinh từ mẫu bị mang sang trong quá trình dựng thư viện — đó là biến số của phòng lab chứ không phải của máy.

![Sơ đồ các thư viện được gộp với index mẫu, ma trận số đếm read và phân tử cho thấy phân tử ma, biểu đồ Venn về va chạm CUG giữa hai mẫu, và tỉ lệ index hopping đo được](./imgs/index-hopping-phantom-molecules.png)

*Hình 2 — Cơ chế và độ lớn của nó trong một bộ dữ liệu. (a) Hai thư viện, mỗi thư viện mang cell barcode và UMI ở một đầu phân tử, index mẫu ở đầu kia; sau khi gộp và giải trình tự, demultiplexing gán từng read theo index, và read bị hoán index được đếm vào mẫu khác — một phân tử ma (phantom molecule). (b) Ví dụ đồ chơi trong đó mọi read thật sự đến từ mẫu 1: các read bị hoán đưa số đếm sang mẫu 2 và 3, và các số đếm đó trở thành phân tử ma nếu không được loại. (c) Các tổ hợp cell–UMI–gene dùng chung giữa hai thư viện giải trình tự trên hai lane riêng: 52 tổ hợp dùng chung, so với 2,6 và 7,1 triệu tổ hợp ở mỗi mẫu, tức dưới 6 trên một triệu. Đây là hiệu ứng riêng và nhỏ hơn nhiều so với tín hiệu index bị hoán ở (a) và (b). (d) Tỉ lệ index mẫu bị hoán theo mẫu nguồn, gần 0,3% và gần như phẳng theo mức khuếch đại. Từ Farouni và cộng sự (2020), [*Nature Communications* 11:2704](https://doi.org/10.1038/s41467-020-16522-z), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); giữ nguyên.*

## Ở đâu hiện tượng gán sai quan trọng

Với nhiều phân tích, tỉ lệ gán sai thấp là chấp nhận được. Phân tích biểu hiện khối lượng lớn lấy trung bình trên hàng triệu read, và một phần dưới một phần trăm từ mẫu khác làm thay đổi rất ít. Bức tranh khác đi với những phân tích đọc phần tín hiệu rất nhỏ: bộ dữ liệu single-cell nơi danh tính mẫu được mang bởi hashtag, phát hiện biến tần suất thấp, mẫu cổ hoặc mẫu pháp y, và bất kỳ công việc nào dựa vào việc một dãy không xuất hiện trong đối chứng âm. Trong những bối cảnh này, ngay cả một phần trăm lẫn chéo cũng làm dịch kết quả, và các nghiên cứu đã cho thấy index switching làm tín hiệu lan giữa các mẫu được ghép (Sinha và cộng sự 2017).

## Các bước kiểm tra chạy trên lần chạy gộp

Ít nhất một thư viện thường được giữ ngoài pool làm đối chứng không có index hoặc có index riêng, và các read mang tổ hợp index chưa từng được nạp được coi là một đại lượng được đo chứ không bỏ qua. Với các dự án mà danh tính mẫu là yếu tố then chốt, index kép duy nhất là cấu hình được chọn trước. Các tham số demultiplexing — cho phép sai bao nhiêu mismatch, có xuất các tổ hợp không khớp ra file hay không — được ghi lại cùng lần chạy, để câu hỏi về lẫn chéo sau này được trả lời từ dữ liệu sẵn có thay vì phải giải trình tự lại.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Kircher M, Sawyer S, Meyer M. Double indexing overcomes inaccuracies in multiplex sequencing on the Illumina platform. *Nucleic Acids Research.* 2012;40(1):e3. [doi:10.1093/nar/gkr771](https://doi.org/10.1093/nar/gkr771)
- Sinha R, Stanley G, Gulati GS, và cộng sự. Index switching causes "spreading-of-signal" across multiplexed samples in sequencing single-cell data. *eLife.* 2017;6:e26257. [doi:10.7554/eLife.26257](https://doi.org/10.7554/eLife.26257)
- Rohland N, Reich D. Cost-effective, high-throughput DNA sequencing libraries for multiplexed target capture. *Genome Research.* 2012;22(5):939–946. [doi:10.1101/gr.128124.111](https://doi.org/10.1101/gr.128124.111)
- Farouni R, Djambazian H, Ferri LE, và cộng sự. Model-based analysis of sample index hopping reveals its widespread artifacts in multiplexed single-cell RNA-sequencing. *Nature Communications.* 2020;11:2704. [doi:10.1038/s41467-020-16522-z](https://doi.org/10.1038/s41467-020-16522-z)
- Guenay-Greunke Y, Bohan DA, Traugott M, Wallinger C. Handling of targeted amplicon sequencing data focusing on index hopping and demultiplexing using a nested metabarcoding approach in ecology. *Scientific Reports.* 2021;11:19510. [doi:10.1038/s41598-021-98018-4](https://doi.org/10.1038/s41598-021-98018-4)
