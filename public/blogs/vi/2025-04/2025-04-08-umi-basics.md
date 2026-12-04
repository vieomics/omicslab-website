---
slug: umi-basics
title: "Định danh phân tử duy nhất (UMI) trong giải trình tự"
description: "UMI là một mã ngắn ngẫu nhiên gắn vào mỗi phân tử trước khi khuếch đại. Nhờ đó, bước phân tích phía sau phân biệt được phân tử gốc với bản sao PCR, và read đồng thuận với read đơn."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/umi-basics-cover.jpg
---

:::info
PCR khuếch đại mỗi phân tử trong thư viện giải trình tự nhiều lần, và máy giải trình tự không phân biệt được phân tử gốc với bản sao của nó. Định danh phân tử duy nhất (unique molecular identifier, UMI) là một dãy ngắn ngẫu nhiên gắn vào mỗi phân tử trước khi khuếch đại; mọi bản sao đều mang cùng mã, nên các read có thể được gom theo mã và thu thành một đồng thuận cho mỗi phân tử gốc. Bài viết mô tả UMI sửa được những gì, phương pháp này yếu ở đâu, và các bước kiểm tra cần có khi đọc kết quả đồng thuận.
:::

## UMI là gì

UMI là một đoạn base ngẫu nhiên hoặc bán ngẫu nhiên, thường dài 8–14 base, đặt trong adapter hoặc primer cạnh index mẫu. Khi một thư viện có UMI được khuếch đại, mỗi bản sao PCR kế thừa mã của phân tử khởi nguồn. Những read dùng chung một mã, ánh xạ về cùng vị trí, được coi là các quan sát trên một phân tử chứ không phải các phân tử độc lập. Ý tưởng này đã được chứng minh cho việc đếm số phân tử tuyệt đối trong các thí nghiệm đầu tiên về phương pháp (Kivioja và cộng sự 2012) và hiện là chuẩn trong nhiều bộ dựng thư viện.

## UMI sửa được gì

Hai nguồn lỗi chi phối dữ liệu trình tự ngắn sau khi dựng thư viện. Thứ nhất là read trùng lặp: PCR khuếch đại một số phân tử nhiều hơn các phân tử khác, nên độ phủ không đều và việc loại trùng lặp đơn giản đồng thời loại cả độ phủ thật. Với UMI, trùng lặp trở thành thông tin — kích thước nhóm ước lượng số phân tử trước khuếch đại, chính là đại lượng mà định lượng biểu hiện single-cell dựa vào (Islam và cộng sự 2014). Thứ hai là lỗi khuếch đại và lỗi giải trình tự trong cùng một nhóm mã: lấy đồng thuận trên cả nhóm làm giảm sai số của phân tử gốc, và cách tiếp cận này được đẩy tới mức cực đại trong giải trình tự duplex, nơi cả hai mạch gốc đều được gắn mã và lỗi chỉ xuất hiện trên một mạch bị loại bỏ (Schmitt và cộng sự 2012).

| Ứng dụng | UMI đóng góp gì | Điều kiện tiên quyết |
|---|---|---|
| Đếm phân tử | kích thước nhóm ước lượng số phân tử gốc | mã được gán trước khuếch đại |
| Gọi đồng thuận | lỗi không được cả nhóm chia sẻ có thể loại bỏ | đủ read trong mỗi nhóm mã |
| Hiệu chỉnh lỗi duplex | hai mạch gốc phải độc lập và khớp nhau | mã phân biệt được mạch gốc |

*Bảng 1 — Ba cách dùng UMI và điều kiện mà mỗi cách dựa vào.*

![Sơ đồ giải trình tự duplex: hai dãy mã trong adapter của một phân tử gốc, các bản sao PCR tạo thành một nhóm mã, và nhóm đó được thu thành đồng thuận một mạch rồi đồng thuận duplex](./imgs/umi-duplex-consensus.png)

*Hình 1 — Một nhóm mã (tag family) là gì và nó được thu gọn ra sao, minh hoạ bằng giải trình tự duplex — dạng cầu kỳ nhất của ý tưởng này. Mỗi phân tử gốc mang hai dãy mã (α và β), mỗi dãy trong một adapter; các bản sao PCR của nó tạo thành một nhóm mã, và các read trong nhóm được thu thành một đồng thuận một mạch. Hai mạch sau đó được so với nhau, và khác biệt chỉ xuất hiện trên một mạch được coi là lỗi chứ không phải đột biến. Trường hợp một mã mô tả ở trên chính là bước nhóm-rồi-đồng-thuận đó, không có mạch thứ hai. Sơ đồ: [Duplex sequencing overview](https://commons.wikimedia.org/wiki/File:Duplex_sequencing_overview_alphabeta_fix.svg), Arezoo Mohajeri, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0); được Interleukin6 chỉnh hướng mạch khuôn, chuyển từ SVG sang PNG, thu nhỏ còn 1400 px và giảm bảng màu còn 128 màu, không thay đổi gì khác.*

## Phương pháp yếu ở đâu

Bản thân mã có thể bị đọc sai, nên sai số phải được ước lượng trước khi so sánh các nhóm UMI với nhau. Hai phân tử khác nhau có thể nhận cùng một mã — va chạm (collision) — nhất là ở thư viện rất sâu với mã ngắn; khi đó việc coi hai read dùng chung mã là bản sao hay hai phân tử gốc là một suy diễn chứ không phải quan sát, và các phương pháp điều chỉnh cho điều này dựa trên không gian mã khả dụng (Smith và cộng sự 2017). Thư viện lượng nhập rất thấp cho ra các nhóm mã nhỏ, và đồng thuận trên ba read loại được ít lỗi hơn nhiều so với đồng thuận trên ba mươi read. Cuối cùng, UMI sửa lỗi bên trong một phân tử nhưng không nói gì về những phân tử bị mất trước khi gắn mã: một sai lệch phát sinh trong chiết xuất hoặc phân mảnh vẫn nguyên vẹn sau khi dựng đồng thuận.

![Các thanh chồng của read duy nhất thật và read trùng lặp cho năm bộ kit UMI, và độ sâu phủ duy nhất theo độ dài UMI](./imgs/umi-errors-by-kit.jpg)

*Hình 2 — Những gì một dãy mã để lại trong thực tế, từ năm bộ kit UMI thương mại trên 50 ng DNA hệ gen tế bào dòng. (a) Sau khi thu gọn, các read đích duy nhất được tách thành phần tác giả coi là thật và phần bị thổi phồng do lỗi UMI; phần thứ hai nhỏ, khoảng 1–7% tùy kit, nhưng không bằng không — đây là dạng thực nghiệm của vấn đề đọc sai mã ở trên. (b) Độ sâu phủ duy nhất tăng theo độ dài UMI tới khoảng 8 base rồi đi ngang, nên dãy mã dài hơn gần như không thêm gì sau mốc đó trong bộ dữ liệu này. Từ Chung và cộng sự (2019), [*BMC Genomics* 20:216](https://doi.org/10.1186/s12864-019-5583-7), Hình 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); giữ nguyên.*

## Đọc kết quả đồng thuận

Các thống kê nhóm mã được báo cáo cùng bản đồng thuận: phân bố số read mỗi nhóm, tỉ lệ va chạm ước lượng, và còn bao nhiêu read đồng thuận sau khi thu gọn. Một nhóm hai read mang cùng một lỗi hiếm bằng nhau là bằng chứng yếu hơn một nhóm hai mươi read mà chỉ một read khác tham chiếu. Việc đồng thuận được dựng trên từng mạch hay gộp cả hai mạch thay đổi ý nghĩa của nó trong gọi biến thể, và lựa chọn đó được ghi lại cùng kết quả. Khi bộ dữ liệu có UMI, chúng được dùng; khi không có, bài viết nêu rõ rằng việc loại trùng lặp chỉ là xấp xỉ và các lệnh gọi biến thể từ read đơn mang trọn sai số của nền tảng.

## Trên nền tảng

[nf-core/sarek](https://nf-co.re/sarek) có quy trình nhận biết UMI, dựng read đồng thuận từ thư viện gắn mã bằng fgbio trước khi gọi biến thể, bên cạnh đường chuẩn cho read ngắn. Trên Omicslab, quy trình chạy như một tác vụ phân tích (Analysis job), nên tham số UMI, bước đồng thuận và phiên bản công cụ nằm cùng một chỗ với kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Kivioja T, Vähärautio A, Karlsson K, và cộng sự. Counting absolute numbers of molecules using unique molecular identifiers. *Nature Methods.* 2012;9(1):72–74. [doi:10.1038/nmeth.1778](https://doi.org/10.1038/nmeth.1778)
- Islam S, Zeisel A, Joost S, và cộng sự. Quantitative single-cell RNA-seq with unique molecular identifiers. *Nature Methods.* 2014;11(2):163–166. [doi:10.1038/nmeth.2772](https://doi.org/10.1038/nmeth.2772)
- Schmitt MW, Kennedy SR, Fox EJ, và cộng sự. Detection of ultra-rare mutations by next-generation sequencing. *PNAS.* 2012;109(36):14508–14513. [doi:10.1073/pnas.1208715109](https://doi.org/10.1073/pnas.1208715109)
- Smith T, Heger A, Sudbery I. UMI-tools: modelling sequencing errors with Unique Molecular Identifiers. *Genome Biology.* 2017;18:20. [doi:10.1186/s13059-016-1145-5](https://doi.org/10.1186/s13059-016-1145-5)
- Chung J, Lee KW, Lee C, và cộng sự. Performance evaluation of commercial library construction kits for PCR-based targeted sequencing using a unique molecular identifier. *BMC Genomics.* 2019;20:216. [doi:10.1186/s12864-019-5583-7](https://doi.org/10.1186/s12864-019-5583-7)
