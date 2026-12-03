---
slug: benchmarking-pipelines
title: "Benchmark pipeline cho công bằng: đối chứng, lặp lại và những con số hay bị bỏ"
description: "Phần lớn so sánh pipeline được quyết định bởi hệ tham chiếu, phần cứng và cache chứ không phải bởi công cụ. Một danh mục kiểm tra để benchmark chịu được người phản biện thứ hai."
authors: [vieomics]
tags: [platform, benchmarking, article]
image: ./imgs/benchmarking-pipelines-cover.jpg
---

:::info
Benchmark là một thí nghiệm và mang theo nghĩa vụ của một thí nghiệm: câu hỏi được nêu rõ, đối chứng cho những thứ không nằm trong phép so sánh, và đủ lần lặp để thấy nhiễu. Nhiều so sánh pipeline chúng tôi đọc thiếu ít nhất một trong các yếu tố đó, và đối chứng bị thiếu thường là yếu tố sẽ làm thay đổi kết luận. Ghi chú này mô tả cách thiết lập chúng tôi dùng trước khi công bố một con số.
:::

## Bắt đầu từ câu hỏi

"Pipeline nào nhanh hơn" không trả lời được, vì tốc độ phụ thuộc vào dữ liệu, phần cứng, hệ tham chiếu và thiết lập. "Trong hai bộ gọi biến thể này, bộ nào cho nhiều lệnh gọi đồng thuận hơn ở cùng thời gian chạy trên 30x exome người, với loại node này" là câu trả lời được, và câu trả lời có phạm vi.

Câu hỏi cũng quyết định thước đo. Nếu mục tiêu là thông lượng trên cluster, thời gian chạy trên mỗi mẫu là quan trọng. Nếu mục tiêu là hóa đơn, chi phí trên mỗi mẫu, gồm cả lưu trữ. Nếu mục tiêu là độ chính xác, các con số tài nguyên là ngữ cảnh chứ không phải kết quả. Báo cáo một thước đo trong khi khẳng định một thước đo khác là lỗi phổ biến nhất chúng tôi gặp.

## Giữ đầu vào cố định

| Yếu tố gây nhiễu | Ảnh hưởng tới kết quả | Cách đối chứng |
|---|---|---|
| Bản build và chú giải tham chiếu | Làm đổi lệnh gọi và thời gian chạy | Cùng FASTA và GTF, có checksum |
| Dữ liệu đầu vào | Coverage và chất lượng khác nhau | Cùng file, cùng độ dài read |
| Phần cứng và tải node | Thời gian chạy dao động 2–5 lần | Cùng loại instance, node riêng |
| Trạng thái cache | Lần đầu trả giá cho việc đưa dữ liệu về | Cache ấm hoặc báo cáo cả hai |
| Giới hạn thread và bộ nhớ | Bị cắt bớt trông giống như nhanh | Cố định giới hạn, báo cáo chúng |
| Phiên bản công cụ | Giá trị mặc định đổi giữa các bản phát hành | Ghim digest của ảnh |

*Bảng 1 — Sáu yếu tố gây nhiễu trong benchmark pipeline, ảnh hưởng của chúng và cách đối chứng chúng tôi áp dụng.*

Dòng phần cứng cần nhấn mạnh. Hai lần chạy trên cùng loại instance có thể khác nhau gấp đôi khi một lần chia sẻ node với job khác. Nếu không có node riêng, hãy xen kẽ các lần chạy thay vì chạy hết pipeline này rồi tới pipeline kia, để tình trạng tranh chấp ảnh hưởng cả hai.

## Thời gian là nhiều con số

Thời gian chạy là thứ người dùng cảm nhận và cũng là thước đo kém ổn định nhất. CPU-giờ phản ánh hiệu quả song song; bộ nhớ đỉnh quyết định job có dùng được node đó hay không; bộ nhớ GPU cũng vậy trên thiết bị tăng tốc; số byte đọc và ghi giải thích vì sao một công cụ nhanh lại chậm trên lưu trữ mạng.

Chúng tôi báo cáo thời gian chạy dưới dạng trung vị kèm toàn bộ khoảng biến thiên qua các lần lặp, cùng CPU-giờ và bộ nhớ đỉnh. Một lần chạy không phải là một phép đo. Ba lần là mức tối thiểu, và khi phương sai lớn, thêm lần lặp rẻ hơn một cuộc tranh luận về việc tin lần chạy nào.

## Độ chính xác cần bộ truth và phạm vi rõ ràng

Đồng thuận với một bộ truth là thước đo độ chính xác thông dụng, và nó nhạy với chính các lựa chọn của bộ truth: vùng nào bị loại, biến thể khó được xử lý ra sao, và indel có được đếm riêng hay không. Một pipeline được tinh chỉnh trên chính benchmark dùng để đánh giá sẽ trông tốt hơn thực tế, đó là lý do cần dữ liệu holdout hoặc một bộ truth thứ hai.

Khi không có bộ truth, sự đồng thuận giữa các pipeline không phải là độ chính xác. Nó đo tính nhất quán, và hai công cụ có thể đồng thuận trong khi cùng sai ở một vùng lặp lại.

## Báo cáo đủ để người khác lặp lại

Một benchmark không lặp lại được chỉ là giai thoại. Bản ghi tối thiểu gồm phiên bản hoặc commit của workflow, digest container, dòng lệnh chính xác, loại instance, định danh và checksum của bộ dữ liệu, bộ tham chiếu, và số lần lặp kèm thống kê đã dùng.

Các chuẩn từ lĩnh vực khác đáng để vay. MLPerf tách một closed division, nơi cách triển khai phải theo luật cố định, khỏi một open division, nơi mọi phương pháp đều được phép, và công bố luật cùng kết quả. Sự phân biệt tương tự có ích trong genomics: so sánh dưới tham số cố định trả lời một câu hỏi khác với so sánh mà mỗi công cụ được chính tác giả tinh chỉnh, và cả hai đều hợp lệ khi được dán nhãn.

## Trên nền tảng

Các lần chạy trên Omicslab ghi lại phiên bản workflow, digest ảnh, profile instance và tài nguyên đỉnh theo từng tác vụ, nên một so sánh có thể được dựng lại từ bản ghi thay vì từ ghi chú. Cùng một giao diện chạy biến thể CPU và GPU của một workflow trên cùng đầu vào, đây là phép so sánh mà phần lớn nhóm hỏi đầu tiên.

:::info
**Đang chạy production?** Omicslab vận hành pipeline GPU và CPU với phiên bản ghim và ước tính chi phí. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Mangul và cộng sự (2019), *Nature Communications* — [doi:10.1038/s41467-019-09406-4](https://doi.org/10.1038/s41467-019-09406-4)
- Weber và cộng sự (2019), *Genome Biology* — [doi:10.1186/s13059-019-1738-8](https://doi.org/10.1186/s13059-019-1738-8)
- Mattson và cộng sự (2020), *IEEE Micro* — [doi:10.1109/MM.2020.2974843](https://doi.org/10.1109/MM.2020.2974843)
- Hwang và cộng sự (2015), *Scientific Reports* — [doi:10.1038/srep17875](https://doi.org/10.1038/srep17875)
- Ewels và cộng sự (2020), *Nature Biotechnology* — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
