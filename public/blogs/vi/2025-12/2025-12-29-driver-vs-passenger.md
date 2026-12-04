---
slug: driver-vs-passenger
title: "Biến thể driver và passenger: cách phân biệt được thực hiện"
description: "Các nghiên cứu giải trình tự phân biệt biến thể driver với passenger như thế nào, vì sao các mô hình thống kê khác nhau cho ra danh sách driver khác nhau, và nhãn driver cho biết gì, không cho biết gì."
authors: [vieomics]
tags: [cancer-genomics, article]
image: ./imgs/driver-vs-passenger-cover.jpg
---

:::info
Một khối u được giải trình tự với mô bình thường đi kèm thường mang hàng chục nghìn biến thể somatic. Phần lớn trong số đó được cho là passenger — tác dụng phụ của quá trình đột biến, không đóng vai trò trực tiếp trong biểu hiện ung thư. Một nhóm nhỏ được suy luận là driver: biến thể chịu chọn lọc tích cực và góp phần vào sự phát triển của khối u. Bài viết này mô tả cách suy luận đó được thực hiện từ dữ liệu giải trình tự, và vì sao nó là một ước lượng phụ thuộc vào mô hình được dùng, chứ không phải một phép đo.
:::

## Hai nhãn, một bộ dữ liệu

Biến thể driver là biến thể được suy luận mang lại lợi thế chọn lọc cho tế bào ung thư; biến thể passenger được suy luận đi kèm mà không gây hệ quả. Hai nhãn mô tả một giả thuyết về chức năng, không phải một thuộc tính có thể đọc trực tiếp từ tệp gọi biến thể. Trong phân tích trên nhiều loại ung thư, Vogelstein và cộng sự ước tính một khối u điển hình chứa từ hai đến tám đột biến gene driver trong hàng chục nghìn thay đổi amino acid somatic, đồng thời lưu ý số chính xác thay đổi theo phương pháp và theo loại ung thư.

## Sự lặp lại cho biết gì và không cho biết gì

Tín hiệu mạnh nhất từ một cohort là sự lặp lại: cùng một gene bị biến đổi ở nhiều khối u. Theo mô hình không (null) trong đó đột biến rơi vào vị trí ngẫu nhiên theo một tốc độ nền, biến đổi lặp lại là điều khó xảy ra do ngẫu nhiên. Khó khăn là tốc độ nền không đồng đều. Quá trình đột biến, trạng thái chromatin, độ dài gene và mức biểu đạt đều định hình nơi đột biến xuất hiện, và một gene dài hoặc sao chép muộn có thể tích lũy nhiều đột biến passenger mà không chịu chọn lọc nào. Các mô hình tốc độ nền không tính các hiệp biến này đã cho ra danh sách driver phi thực tế trong những nghiên cứu đầu, và đó là lý do các mô hình điều chỉnh theo hiệp biến được dùng hiện nay ra đời.

## Ba họ phương pháp

| Họ phương pháp | Tín hiệu dùng | Kết quả điển hình | Lưu ý chính |
|---|---|---|---|
| Chú giải chuyên gia (COSMIC) | Bằng chứng tổng hợp từ văn liệu | Danh sách gene và danh mục đột biến được tuyển chọn | Chậm hơn dữ liệu mới; phản ánh các nghiên cứu đã công bố |
| Mô hình tốc độ nền (MutSigCV) | Lặp lại vượt tốc độ nền điều chỉnh theo độ dài gene, biểu đạt và hiệp biến khác | Danh sách xếp hạng các gene đột biến có ý nghĩa | Lựa chọn hiệp biến quan trọng; cần bối cảnh cohort |
| Mô hình chọn lọc (dNdScv) | dN/dS — dư thừa thay đổi làm đổi protein so với thay đổi đồng nghĩa | Gene chịu chọn lọc tích cực, theo từng loại ung thư | Phụ thuộc mô hình đột biến của nó; cohort nhỏ mất mạnh thống kê |

*Bảng 1 — Ba họ phương pháp xác định driver từ cohort giải trình tự.*

Ba họ này trả lời những câu hỏi hơi khác nhau. COSMIC tổng hợp đột biến được công bố trong văn liệu thành các tài nguyên được tuyển chọn như Cancer Gene Census, nên danh sách của nó phản ánh những gì đã được chứng minh và công bố. Mô hình tốc độ nền hỏi gene có bị đột biến thường hơn bối cảnh của chính nó dự đoán hay không. Mô hình chọn lọc kiểm tra dư thừa thay thế missense và nonsense so với thay đổi đồng nghĩa — một tín hiệu không yêu cầu cùng amino acid lặp lại ở mọi khối u. Các danh sách kết quả chồng lấn nhưng không thay thế được nhau, và việc ghi rõ phương pháp nào tạo ra danh sách là một phần của việc nói danh sách đó có nghĩa gì.

![Tần suất đột biến driver trên 15 nhóm ung thư trong một nghiên cứu phân loại bằng mạng nơ-ron sâu, với khoảng tin cậy 95% Wilson](./imgs/driver-mutation-frequency-cancer-types.jpg)

*Hình 1 — Nhãn là một ước lượng phụ thuộc vào mô hình: trong một phân loại bằng mạng nơ-ron sâu trên các đột biến missense ở 587 protein liên quan ung thư, tỷ lệ được gắn nhãn driver dao động theo nhóm ung thư từ khoảng 0,44 (thận) đến 0,78 (đại trực tràng). Tỷ lệ đó là thuộc tính của bộ phân lớp, dữ liệu huấn luyện và tập gene được xét — không phải một phép đo lợi thế chọn lọc trong một khối u cụ thể — và đây là một phần lý do cùng một cohort có thể cho ra các danh sách driver khác nhau với các cách tiếp cận khác nhau. Theo [Pandey, Paruchuri & Gromiha (2026), *Bioinformatics Advances* 6(1)](https://doi.org/10.1093/bioadv/vbag068), CC BY 4.0; tệp hình từ [PMC12989160](https://pmc.ncbi.nlm.nih.gov/articles/PMC12989160/), dùng nguyên bản.*

## Nhãn driver không có nghĩa là gì

Một gene nằm trong danh sách driver chưa phải là mục tiêu can thiệp. Nhãn đó tóm tắt hành vi thống kê của các đột biến gene đó trên một cohort; nó không chứng minh protein bị thay đổi làm gì, cũng không chứng minh biến đổi đó quan trọng ở bất kỳ khối u nào. Chiều ngược lại cũng đúng: vắng mặt trong danh sách không phải bằng chứng về sự không liên quan, vì cohort nhỏ thiếu mạnh thống kê và nhiều biến đổi quan trọng hiếm gặp. Theo kinh nghiệm của chúng tôi, danh sách driver hữu ích nhất khi dùng làm điểm khởi đầu cho việc diễn giải, kết hợp với bằng chứng chức năng và chú giải từ các tài nguyên như COSMIC.

## Trên nền tảng

Phân loại driver nằm ở hạ lưu của gọi biến thể và chú giải. `nf-core/sarek` tạo ra các VCF somatic và kết quả chú giải mà các phân tích này khởi đầu từ đó; pipeline và tham số được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và chú giải theo bộ driver có thể xếp lên trên kết quả của nó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích cancer genomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

`nf-variants` là pipeline production của Omicslab kết hợp gọi biến thể với chú giải và phân loại ACMG/AMP, trên mẫu normal, tumour, tumour-only và FFPE. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

- Vogelstein và cộng sự (2013), *Cell* — [doi:10.1016/j.cell.2013.09.011](https://doi.org/10.1016/j.cell.2013.09.011)
- Lawrence và cộng sự (2013), *Nature* — [doi:10.1038/nature12213](https://doi.org/10.1038/nature12213)
- Martincorena và cộng sự (2017), *Cell* — [doi:10.1016/j.cell.2017.09.042](https://doi.org/10.1016/j.cell.2017.09.042)
- Forbes và cộng sự (2017), *Nucleic Acids Research* — [doi:10.1093/nar/gkw1121](https://doi.org/10.1093/nar/gkw1121)
