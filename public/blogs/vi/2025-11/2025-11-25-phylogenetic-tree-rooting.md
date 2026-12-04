---
slug: phylogenetic-tree-rooting
title: "Chọn gốc cho cây phát sinh loài: phương pháp outgroup và midpoint, và giả định của mỗi cách"
description: "Cây không gốc cho biết quan hệ nhưng không cho biết chiều tiến hóa. Bài viết so sánh rooting bằng outgroup và bằng midpoint, các giả định phía sau, và những kiểm tra nên làm trước khi báo cáo."
authors: [vieomics]
tags: [genomics, platform, article]
image: ./imgs/phylogenetic-tree-rooting-cover.jpg
---

:::info
Cây không gốc mô tả những trình tự nào giống nhau, không cho biết dòng nào xuất hiện trước. Chọn gốc bổ sung chiều thông tin đó, và mỗi phương pháp chọn gốc đều kèm một giả định mà bản thân alignment không kiểm chứng được. Bài viết so sánh hai cách dùng phổ biến nhất — outgroup và midpoint — cùng những kiểm tra nên chạy trước khi báo cáo kết quả.
:::

## Cây không gốc cho biết gì và không cho biết gì

Phần lớn chương trình suy luận trả về topology không gốc với các mô hình thay thế thuận nghịch, vì likelihood không đổi khi gốc dịch chuyển trên cây. Topology mô tả các nhánh tách giữa các taxon; vị trí gốc là thông tin bổ sung, phải đến từ nguồn khác.

Nếu câu hỏi là hai mẫu có gần nhau hơn so với mẫu tham chiếu hay không, không cần gốc. Nếu câu hỏi là thứ tự phân kỳ hay trạng thái tổ tiên, gốc chính là câu trả lời, và cách xác định gốc cần được ghi lại.

![Một cây có gốc bên trái với một nhánh gắn nhãn Root tách A, B, C khỏi D, E, F, và cùng sáu taxon vẽ không gốc bên phải, không nhánh nào được đánh dấu là điểm bắt đầu](./imgs/phylogenetic-tree-rooted-vs-unrooted.jpg)

*Hình 1 — Cùng sáu taxon được vẽ hai lần, trên dữ liệu giả. Bên trái: có gốc, với gốc nằm trên nhánh tách A, B, C khỏi D, E, F — chính điều đó cố định thứ tự phân kỳ. Bên phải: không gốc, cùng các tip và cùng nhóm (A với B, D với E), không nhánh nào được chỉ là điểm cây bắt đầu. Khác biệt giữa hai panel là chiều hướng, và chiều hướng không nằm trong topology — nó phải được cung cấp bởi một outgroup, một midpoint hoặc một đồng hồ, tức chủ đề của hai phần sau. Sơ đồ: [OUStudent2023](https://commons.wikimedia.org/wiki/File:Rooted_vs_unrooted_phylogenetic_tree.jpg), Wikimedia Commons, CC BY-SA 4.0, giữ nguyên không thay đổi.*

## Chọn gốc bằng outgroup

Cách thường dùng đặt một taxon ra ngoài nhóm quan tâm, dựa trên bằng chứng độc lập với alignment, rồi chọn gốc trên nhánh tách taxon đó khỏi ingroup.

Giả định ở đây mạnh và đến từ bên ngoài: outgroup phải gần ingroup hơn mọi taxon khác trong phân tích. Một outgroup quá xa tích lũy nhiều thay thế và có thể bị hút về phía nhánh dài, làm lệch gốc; một outgroup thực chất nằm trong ingroup sẽ đặt gốc vào giữa nhóm. Khi hai outgroup hợp lý cho kết quả khác nhau, sự khác biệt đó là thông tin — thường chỉ ra vấn đề mô hình hoặc vị trí vốn đã mơ hồ.

## Chọn gốc bằng midpoint

Midpoint đặt gốc tại điểm chia đôi đường đi giữa hai tip xa nhau nhất. Cách này giả định tốc độ gần như không đổi giữa các dòng, tức cùng giả định với đồng hồ phân tử chặt.

Phương pháp nhanh và không cần taxon ngoài, nên hay được dùng trong nghiên cứu virus và vi khuẩn, nơi ngày lấy mẫu giúp ràng buộc tốc độ. Cũng dễ diễn giải quá mức: khi tốc độ thay đổi, midpoint có thể rơi vào một nhánh không mang ý nghĩa sinh học, và trình tự "tổ tiên" dựng lại từ gốc đó là sản phẩm của giả định.

## Kiểm tra trước khi tin vào gốc

- Chọn gốc với nhiều hơn một outgroup và xác nhận ingroup vẫn đơn ngành.
- So sánh kết quả outgroup và midpoint. Trùng nhau là bằng chứng yếu; khác nhau là lý do để xem kỹ hơn.
- Xem độ dài nhánh. Gốc nằm trên nhánh rất dài, hoặc nhánh có độ hỗ trợ thấp, đáng bị nghi ngờ.
- Ghi rõ giả định. "Chọn gốc với X làm outgroup" và "chọn gốc tại midpoint" là hai phát biểu khác nhau.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Huelsenbeck, Bollback & Levine (2002), *Systematic Biology* — [doi:10.1080/106351502753475862](https://doi.org/10.1080/106351502753475862)
- Holland, Penny & Hendy (2003), *Systematic Biology* — [doi:10.1080/10635150390192771](https://doi.org/10.1080/10635150390192771)
- Drummond & Rambaut (2007), *BMC Evolutionary Biology* — [doi:10.1186/1471-2148-7-214](https://doi.org/10.1186/1471-2148-7-214)
- Nguồn hình: OUStudent2023, *Rooted vs unrooted phylogenetic tree* — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rooted_vs_unrooted_phylogenetic_tree.jpg), CC BY-SA 4.0
