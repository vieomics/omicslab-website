---
slug: chromatin-states
title: "Trạng thái chromatin: phân đoạn bộ gene"
description: "Các mô hình trạng thái chromatin gộp nhiều histone mark thành phân đoạn genome như thế nào, các trạng thái chuẩn nghĩa là gì, và vì sao nhãn trạng thái là một tóm tắt chứ không phải một chức năng."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/chromatin-states-cover.jpg
---

:::info
Một histone mark đơn lẻ hiếm khi quyết định một phần tử genome làm gì. Cùng một mark có thể nằm ở promoter trong một ngữ cảnh và ở thân gene đang phiên mã trong ngữ cảnh khác, và các mark xuất hiện đồng thời theo những tổ hợp mang nhiều thông tin hơn bất kỳ mark riêng lẻ nào. Các mô hình trạng thái chromatin tận dụng điều đó: chúng phân đoạn genome thành những đoạn chia sẻ một mô hình mark nhất quán — giống promoter, giống enhancer, bị ức chế, đang phiên mã — và tóm tắt hàng chục track ChIP-seq thành một tập nhỏ trạng thái có nhãn. Nhãn là cách viết tắt hữu ích, với điều kiện quan trọng là một trạng thái là tóm tắt thống kê của các track đầu vào, không phải mô tả nhân quả về chức năng.
:::

## Vì sao một mark chưa đủ

Biến đổi chromatin đến theo họ và theo tổ hợp. Một promoter ở trạng thái hoạt động thường mang H3K4me3 kèm H3K27ac; một enhancer sẵn sàng có thể mang H3K4me1 mà không có acetylation; vùng bị ức chế bởi Polycomb mang H3K27me3, đôi khi kèm H3K4me1; thân gene đang phiên mã mang H3K36me3. Đọc riêng từng track sẽ gán nhãn sai cho những phần tử chia sẻ một mark nhưng khác phần còn lại của mô hình — ví dụ, các vùng dương H3K4me1 và dương H3K27me3 hành xử khác các enhancer kinh điển trong phần lớn phân tích.

Cách đọc tổ hợp cũng khớp với cách các mark được tạo ra: các enzyme viết, xóa và đọc hoạt động cùng nhau, nên trạng thái sinh học được mô tả hợp lý hơn bằng mô hình tổng thể hơn là bằng bất kỳ biến đổi đơn lẻ nào.

## Mô hình hoạt động thế nào

Thiết kế phổ biến chia genome thành các bin và coi dãy bin là quan sát của một trạng thái ẩn. Một mô hình Markov ẩn rồi học, từ các track đầu vào, một hồ sơ phát xạ — tổ hợp mark nào mỗi trạng thái thể hiện — và chuyển tiếp — tần suất trạng thái đổi giữa hai bin kề nhau. ChromHMM học hồ sơ phát xạ từ chính dữ liệu, cho phép trạng thái được khám phá thay vì định trước, còn Segway mở rộng cách tiếp cận bằng mô hình hóa tín hiệu liên tục. Cả hai trả về việc gán trạng thái cho từng bin, kèm hồ sơ phát xạ đã học — thứ cho mỗi trạng thái cách diễn giải của nó.

Số trạng thái là một lựa chọn, thường trong khoảng 10–20 cho dữ liệu động vật có vú. Ít trạng thái hơn thì gộp các mô hình khác nhau; nhiều hơn thì chia các phần tử thật thành những mảnh khó diễn giải. Vì mô hình được học theo từng bộ dữ liệu, cùng một số trạng thái trong hai phân tích khác nhau không nhất thiết mang cùng ý nghĩa — lý do chính cho các mô hình tham chiếu.

| Trạng thái (nhãn thường gặp) | Mô hình mark phổ biến | Diễn giải thường dùng |
|---|---|---|
| Promoter hoạt động | H3K4me3 + H3K27ac | TSS phiên mã mạnh, đang hoạt động |
| Enhancer hoạt động | H3K4me1 + H3K27ac | Phần tử điều hòa xa đang được dùng |
| Enhancer sẵn sàng | H3K4me1, ít H3K27ac | Đã chuẩn bị nhưng chưa hoạt động |
| Ức chế bởi Polycomb | H3K27me3 (± H3K4me1) | Ức chế các bộ điều hòa phát triển |
| Dị nhiễm sắc | H3K9me3 | Ức chế thường trực, vùng lặp |
| Đang phiên mã | H3K36me3 | Thân gene phiên mã hiệu quả |

*Bảng 1 — Các nhãn trạng thái chuẩn, tổ hợp mark thường định nghĩa chúng, và cách đọc mà chúng hỗ trợ. Sự ánh xạ thay đổi giữa các mô hình tham chiếu và bộ dữ liệu.*

## Mô hình tham chiếu và việc tái dùng

Các mô hình trạng thái chromatin tham chiếu cố định từ vựng này. Mô hình 15 trạng thái của Ernst và Kellis, huấn luyện trên nhiều loại tế bào người và được kế thừa qua dự án Roadmap Epigenomics, định nghĩa các tên trạng thái được dùng phổ biến — promoter hoạt động, enhancer, đang phiên mã, Polycomb ức chế, dị nhiễm sắc, quiescent — cùng bộ màu xuất hiện trong hầu hết trình duyệt genome. Áp một mô hình tham chiếu cố định cho bộ dữ liệu mới nghĩa là các trạng thái có thể so sánh giữa các nghiên cứu; học mô hình riêng cho từng bộ dữ liệu đổi tính so sánh đó lấy mức khớp gần hơn với các mark cụ thể đã đo. Hình 1 cho thấy một bản chú giải 15 trạng thái trông như thế nào dọc một locus, với từ vựng trạng thái và bộ màu dùng trong các mô hình tham chiếu (Räisänen và cộng sự, 2025).

![Mười lăm trạng thái chromatin được tô dọc locus SATB2 ở mô cơ tử cung và ba phân nhóm u cơ tử cung, kèm chú giải màu trạng thái](./imgs/chromatin-states-15-state-locus.png)

*Hình 1 — Bản chú giải 15 trạng thái dọc một locus. Vùng SATB2 (chr2:199,2–199,4 Mb) được tô bằng trạng thái chromHMM gán cho từng bin ở mô cơ tử cung và ở ba phân nhóm u cơ tử cung (MED12, HMGA2, FH), và các màu bên phải là bộ từ vựng 15 trạng thái — TSS hoạt động (TssA), TSS lân cận, đang phiên mã, enhancer, dị nhiễm sắc, trạng thái bivalent và bị ức chế. Track GWAS phía trên đánh dấu tín hiệu liên kết tại locus. Các track là lời gọi trạng thái, không phải mark đo được: mỗi trạng thái tóm tắt năm track ChIP-seq histone được đưa vào mô hình, nên nhãn mô tả một kiểu mẫu mark chứ không phải một chức năng. Từ panel a của Hình 6 trong [Räisänen và cộng sự (2025), *Nature Communications* 16:4307](https://doi.org/10.1038/s41467-025-59646-w), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); cắt lấy panel đó, các phần còn lại không đổi.*

Việc chuyển một mô hình cũng có giới hạn: nó giả định các track đầu vào có chất lượng tương đương và loại tế bào không dùng những mô hình tham chiếu chưa từng thấy. Cả hai giả định đều nên được kiểm tra qua hồ sơ phát xạ khi phân tích một loại tế bào mới.

## Đọc trạng thái một cách thận trọng

Nhãn trạng thái là mô tả của mô hình ChIP-seq, và bước từ mô hình sang chức năng cần bằng chứng. Trạng thái "enhancer hoạt động" xác định một vùng trông giống các enhancer trong dữ liệu huấn luyện; việc vùng đó có hoạt động trong tế bào, nhắm gene nào và mạnh đến đâu là những câu hỏi riêng, thường được tiếp cận bằng thí nghiệm can thiệp hoặc các phương pháp nối enhancer–gene. Cảnh báo tương tự áp cho trạng thái "sẵn sàng", vốn có thể phản ánh các phần tử thực sự được chuẩn bị, hoặc chỉ đơn giản là cường độ tín hiệu thấp hơn.

Một quy trình thực dụng kết hợp phân đoạn với các assay trực giao: peak ATAC-seq thu hẹp các trạng thái báo hiệu tiềm năng điều hòa, RNA-seq hỗ trợ call hoạt động của promoter, và dữ liệu bảo tồn hay eQTL hỗ trợ diễn giải enhancer. Bản đồ trạng thái được dùng theo cách này là một khung để sắp thứ tự ưu tiên các phần tử chứ không phải chú thích cuối cùng, và trong phần lớn phân tích, đó là vai trò nó làm tốt nhất.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích epigenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Ernst và cộng sự (2011), *Nature* — [doi:10.1038/nature09906](https://doi.org/10.1038/nature09906)
- Ernst & Kellis (2012), *Nature Methods* — [doi:10.1038/nmeth.1906](https://doi.org/10.1038/nmeth.1906)
- Hoffman và cộng sự (2012), *Nature Methods* — [doi:10.1038/nmeth.1937](https://doi.org/10.1038/nmeth.1937)
- Kundaje và cộng sự (2015), *Nature* — [doi:10.1038/nature14248](https://doi.org/10.1038/nature14248)
- Räisänen và cộng sự (2025), *Nature Communications* — [doi:10.1038/s41467-025-59646-w](https://doi.org/10.1038/s41467-025-59646-w)
