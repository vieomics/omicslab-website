---
slug: ont-methylation-calling
title: "Gọi methylation từ read Nanopore"
description: "Các công cụ gọi biến đổi base chuyển tín hiệu điện Nanopore thành methylation ở từng read như thế nào, và những điểm chưa chắc chắn của kết quả."
authors: [vieomics]
tags: [genomics, sequencing, article]
image: ./imgs/ont-methylation-calling-cover.jpg
---

:::info
Máy Nanopore đọc một phân tử DNA đơn lẻ bằng cách đo dòng điện khi phân tử đi qua lỗ chân lông protein. Biến đổi base để lại dấu vết trong dòng điện đó, nghĩa là methylation có thể được gọi trực tiếp từ tín hiệu thô mà không cần bước chuyển hóa như bisulfite hay khử amin bằng enzyme. Kết quả đến ở cấp từng read, gắn với một xác suất, nên methylome Nanopore là một tập quan sát ở cấp phân tử chứ không phải trung bình theo vị trí. Điều đó mở ra những gì trước đây khó thực hiện — methylation theo haplotype, methylation trên từng phân tử ở vùng lặp — và cũng thay đổi cách kết quả nên được kiểm tra trước khi diễn giải.
:::

## Tín hiệu mang nhiều hơn các base

Nhiệm vụ của basecaller là dịch một vệt tín hiệu dòng điện nhiễu thành các base. Phần lớn 5-methylcytosine tạo ra dòng điện chỉ khác nhẹ so với C không methyl hóa trong cùng ngữ cảnh trình tự, nên việc tìm biến đổi không nằm ở basecaller: đầu ra của nó cố ý là trình tự chuẩn. Gọi biến đổi base là một bước riêng, tái đối chiếu tín hiệu với basecall chuẩn rồi hỏi, vị trí theo vị trí, rằng bằng chứng được giải thích tốt hơn bằng base methyl hóa hay chưa methyl hóa.

Bài toán thống kê khó vì dòng điện phụ thuộc vào nhiều base cùng lúc — lỗ chân lông đọc một cửa sổ khoảng năm đến chín base — nên biến đổi được suy từ một mô hình cục bộ chứ không từ một vị trí đơn lẻ. Các phương pháp đầu làm việc trên toàn bộ read; các mô hình hiện nay chấm điểm từng vị trí biến đổi bằng một cửa sổ ngữ cảnh quanh vị trí đó.

## Các tầng của ngăn xếp gọi biến đổi

Trong ngăn xếp Oxford Nanopore hiện nay, basecaller trả về các base cùng bảng move table ghi lại base nào được gọi ở mẫu tín hiệu nào, và một mô hình biến đổi chấm điểm các vị trí ứng viên trên nền alignment đó. Các công cụ bên thứ ba như Megalodon và DeepSignal đã hiện thực cùng mô hình này trước khi nó được gộp vào quy trình chính thức. Đầu ra là xác suất theo từng read, từng vị trí, và phần lớn phân tích cuối cùng tiêu thụ phân bổ (pileup) nhiều read trên mỗi vị trí genome.

Một hiện thực mở của cách tiếp cận tín hiệu–call này là DeepMod, công cụ chấm điểm từng base từ tín hiệu của các read phủ lên nó rồi tổng hợp call theo từng vị trí genome (Liu và cộng sự, 2019).

![Tín hiệu dòng điện thô của Nanopore dọc nhiều read dài được align với trình tự tham chiếu, và dự đoán biến đổi theo từng base được tổng hợp cho mỗi vị trí genome](./imgs/ont-methylation-signal-calls.png)

*Hình — Từ dòng điện đến call theo từng base. Mỗi vệt vàng là tín hiệu thô ghi dọc một read dài, được align với trình tự tham chiếu ở phía trên; tín hiệu của từng read được đưa vào mô hình biến đổi, và các dự đoán sau đó được tổng hợp theo từng vị trí genome (các khối xanh lá, và track tham chiếu ở dưới). Hình minh họa quy trình của một công cụ gọi biến đổi, DeepMod; các mô hình biến đổi tích hợp trong basecaller đi theo cùng cấu trúc tín hiệu–call đó. Cắt lấy panel trái của Hình 1 trong Liu và cộng sự (2019), *Nature Communications* 10:2449, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41467-019-10168-2](https://doi.org/10.1038/s41467-019-10168-2), không kèm hàng chú giải của hình; phần còn lại giữ nguyên.*

Các mô hình được huấn luyện trên template có trạng thái methylation đã biết. Tập huấn luyện tổng hợp thường được tạo bằng PCR, vốn sao chép cytosine methyl hóa và chưa methyl hóa như nhau, cho ra read hoàn toàn methyl hóa hoặc hoàn toàn chưa methyl hóa tại mọi vị trí — một đối chứng thuận tiện, dù phổ ngữ cảnh hẹp hơn so với DNA genome thật.

## Gọi ở cấp từng read mở ra gì

Vì không có bước chuyển hóa, DNA được đọc ở dạng nguyên bản: phân tử dài, không phân mảnh do chuyển hóa, không bảng chữ cái bị sập thành C–T. Read dài đi xuyên qua vùng giàu lặp và các vùng DMR in ấn hoàn chỉnh mà read chuyển hóa ngắn thường không vượt qua được, và mỗi read giữ trạng thái methylation riêng, nên methylation theo allele và không đồng đều về methylation có thể được xem trực tiếp ở cấp phân tử.

Kết quả cũng hành xử khác dữ liệu dựa trên chuyển hóa ở một điểm quan trọng: đó không phải phép đo của hóa học nền mà là dự đoán của mô hình. Khi mô hình, hóa học hoặc hiệu chuẩn thay đổi, con số có thể dịch chuyển mà không có thay đổi sinh học nào — lý do nên giữ cố định phiên bản phần mềm trong một dự án, và tính lại các kết luận khi phiên bản thay đổi.

| Thuộc tính | Dựa trên chuyển hóa (bisulfite, EM-seq) | Gọi Nanopore |
|---|---|---|
| Đơn vị quan sát | Theo vị trí, gộp nhiều read | Theo read, theo vị trí |
| Cách đọc biến đổi | Chuyển hóa hóa học, rồi đếm C/T | Dự đoán mô hình từ tín hiệu |
| 5mC so với 5hmC | Không phân biệt nếu không thêm bước | Phụ thuộc mô hình được huấn luyện |
| Độ dài read | Ngắn đến trung bình, bị ngắn do chuyển hóa | Dài, phân tử nguyên bản |
| Nguồn thiên lệch chính | Hiệu suất chuyển hóa, độ bao phủ lệch | Độ chính xác của mô hình theo ngữ cảnh |
| Bao phủ vùng lặp và DMR | Bị giới hạn bởi fragment chuyển hóa ngắn | Trực tiếp, phụ thuộc độ chính xác basecall |

*Bảng 1 — Hai họ assay methylation đo cùng một hóa học nhưng qua các phép toán rất khác nhau.*

## Kết quả dao động ở đâu

Khả năng tìm thấy (recall) cao nhất với methylation CpG, là ngữ cảnh được huấn luyện nhiều nhất. Hiệu năng giảm ở ngữ cảnh ngoài CpG và ở các biến đổi khác 5mC, và các đánh giá công bố cho thấy độ chính xác thay đổi theo độ dài read, độ bao phủ, phiên bản flowcell và phiên bản phần mềm. Do đó các kiểm tra ở mức allele và motif là một phần của việc đọc kết quả: so sánh phân phối call trên các đối chứng đã biết là hoàn toàn chưa methyl hóa và hoàn toàn methyl hóa, và kiểm tra mức methylation CpG gộp lại có hợp lý khi so với methylome tham chiếu nếu có.

Một hệ quả thực dụng là call methylation Nanopore nên được coi là ước lượng cần gộp. Xác suất biến đổi trên một read đơn lẻ là quan sát yếu; giá trị của assay đến từ việc xếp chồng nhiều read trên mỗi vị trí và từ cấu trúc theo từng read, chứ không từ độ chính xác của từng read.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích epigenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Simpson và cộng sự (2017), *Nature Methods* — [doi:10.1038/nmeth.4184](https://doi.org/10.1038/nmeth.4184)
- Rand và cộng sự (2017), *Nature Methods* — [doi:10.1038/nmeth.4189](https://doi.org/10.1038/nmeth.4189)
- Stoiber và cộng sự (2016), *bioRxiv* — [doi:10.1101/094672](https://doi.org/10.1101/094672)
- Liu và cộng sự (2019), *Nature Communications* — [doi:10.1038/s41467-019-10168-2](https://doi.org/10.1038/s41467-019-10168-2)
