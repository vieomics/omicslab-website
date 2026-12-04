---
slug: genomic-selection
title: "Chọn giống bằng hệ gen: dự đoán giá trị giống từ marker"
description: "Chọn giống bằng hệ gen ước lượng điều gì, tập huấn luyện mang được thông tin gì từ quần thể này sang thế hệ khác, và độ chính xác của dự đoán thường mất ở đâu."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/genomic-selection-cover.jpg
---

:::info
Chọn giống bằng hệ gen (genomic selection) dự đoán giá trị di truyền của một cá thể từ dữ liệu marker toàn hệ gen thay vì từ kiểu hình đã đo. Ý tưởng được Meuwissen, Hayes và Goddard trình bày năm 2001 cho chọn giống bò sữa, và đàn bò sữa cũng là nơi phương pháp được áp dụng ở quy mô lớn trong thập kỷ sau đó; ở cây trồng, cùng bộ máy đó nay được dùng cho năng suất, khả năng chống bệnh và chất lượng. Câu hỏi trung tâm không phải là phương pháp có hoạt động hay không, mà là một tập huấn luyện cho trước mang được bao nhiêu thông tin vào quần thể và thế hệ cần chọn. Bài viết điểm qua những yếu tố quyết định điều đó trong thực tế.
:::

## Từ marker đến giá trị giống

Đích cần ước lượng là giá trị giống: phần merit di truyền cộng gộp mà một cá thể truyền cho con cháu. Hầu hết các phương pháp hiện nay ước lượng giá trị này từ ma trận quan hệ hệ gen dựng từ marker, hoặc tương đương là từ tổng hiệu ứng marker trên toàn bộ hệ gen. Genomic BLUP coi hiệu ứng marker là ngẫu nhiên và co đều; các mô hình Bayesian có chọn biến cho phép một tập nhỏ marker mang hiệu ứng lớn. Trong mô phỏng của Meuwissen và cộng sự, các mô hình Bayesian phục hồi locus hiệu ứng lớn sắc nét hơn, trong khi GBLUP vẫn là lựa chọn mặc định vì đơn giản về tính toán và, trên phần lớn dữ liệu thực, có độ chính xác tương đương.

| Mô hình | Giả định về hiệu ứng marker | Ứng dụng điển hình |
|---|---|---|
| RR-BLUP / GBLUP | Mọi marker dùng chung một phương sai | Đánh giá thường quy trên panel lớn |
| BayesB và các mô hình chọn biến liên quan | Một tập nhỏ marker mang hiệu ứng lớn | Tính trạng có locus hiệu ứng lớn |
| Phương pháp kernel | Quan hệ họ hàng mô tả bằng hàm kernel | Thiết lập đa biến và kiểu gene × môi trường |

*Bảng 1 — Các mô hình dự đoán hệ gen thông dụng, và giả định về hiệu ứng marker mà mỗi mô hình dựa vào.*

## Tập huấn luyện quyết định điều gì

Độ chính xác của dự đoán phụ thuộc vào quan hệ giữa quần thể huấn luyện và quần thể đích, vào hệ số di truyền, và vào kích thước tập huấn luyện. Kích thước cần thiết tỉ lệ với số đoạn nhiễm sắc thể hiệu dụng có thể phân biệt được — điểm Daetwyler và cộng sự đã phát biểu dưới dạng chính thức: vượt quá con số đó, thêm marker thêm rất ít thông tin, trong khi thêm cá thể thì có. Một mô hình huấn luyện trên quần thể này khi dùng cho quần thể khác sẽ suy giảm — giữa các họ hàng gần thì mất ít, giữa germplasm không liên quan thì có thể mất gần hết giá trị. Hiệu ứng marker cũng được mang qua các thế hệ kèm theo sai số, nên việc ước lượng lại mỗi vòng chọn là điều bằng chứng ủng hộ chứ không phải tùy chọn tinh chỉnh.

## Đọc một con số độ chính xác đã công bố

Các giá trị accuracy đã công bố không so sánh trực tiếp được với nhau. Có loại đo trên cá thể có kiểu hình đã nằm trong tập huấn luyện; có loại đo trên họ hàng được giữ ngoài; có loại đo trên quần thể không liên quan. Kiểm định trên họ hàng phản ánh một phần thông tin phả hệ và làm giá trị cao hơn so với những gì nhà chọn giống thấy trên vật liệu không liên quan. Quần thể tham chiếu, tính trạng và thiết kế kiểm định cùng quyết định một con số nghĩa là gì, và đó là những thứ cần kiểm tra đầu tiên khi so sánh phương pháp.

Cái mà mô hình tính đến cũng là một phần của thiết kế kiểm định. Trong một đánh giá hệ gen về khối lượng gắn thẻ ở một chương trình chọn giống cá tra tại Việt Nam, độ chính xác cross-validation năm phần cho cùng tính trạng, cùng bộ marker và cùng quần thể giảm từ khoảng 0,63 xuống khoảng 0,3 khi hiệu ứng chung của cùng họ — phần lớn là môi trường nuôi riêng từng họ — được đưa vào mô hình thay vì bỏ qua (Vu và cộng sự, 2023). Đàn cá và dữ liệu marker là như nhau trong cả hai trường hợp; thứ thay đổi là cái mà con số độ chính xác được công bố đo đạc.

![Độ chính xác dự đoán hệ gen cho khối lượng gắn thẻ, có và không có hiệu ứng cùng họ, quần thể chọn giống cá tra, Việt Nam](./imgs/genomic-prediction-accuracy-catfish.jpg)

*Hình 1 — Cùng một quần thể tham chiếu có thể cho các con số độ chính xác khác nhau tùy vào cái mô hình tính đến. Độ chính xác cross-validation cho khối lượng gắn thẻ trong một quần thể chọn giống cá tra (*Pangasianodon hypophthalmus*) tại Việt Nam (11.918 cá có kiểu hình, 560 cá genotyped bằng 14.154 SNP), hiển thị cho ba phương pháp dự đoán, trước và sau khi hiệu ứng cùng họ được đưa vào: độ chính xác trung bình của ssGBLUP giảm từ khoảng 0,63 xuống khoảng 0,3. Theo [Vu, Phuc, Nguyen & Van Sang (2023), *Frontiers in Genetics* 13:1081246](https://doi.org/10.3389/fgene.2022.1081246), CC BY 4.0; tệp hình từ [PMC9845282](https://pmc.ncbi.nlm.nih.gov/articles/PMC9845282/), dùng nguyên bản.*

## Trong một vụ chọn giống

Câu hỏi thực tế của một chương trình chọn giống là một lần dự đoán thay được bao nhiêu năm đánh giá kiểu hình, với chu kỳ và cấu trúc quần thể cụ thể. Trong tổng quan thực vật của Crossa và cộng sự, các ứng dụng cho kết quả ổn định nhất là dự đoán trong nội bộ một họ, sàng lọc thế hệ sớm với tính trạng hệ số di truyền thấp, và chọn ở nơi đánh giá kiểu hình đắt nhất — phản ứng hạn, điểm bệnh qua nhiều môi trường. Khi panel rộng và không liên quan, kích thước tập huấn luyện trở thành giới hạn quyết định, và việc gộp dữ liệu giữa các chương trình là một trong số ít giải pháp có sẵn.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics thực vật và nông nghiệp trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Meuwissen, Hayes & Goddard (2001), *Genetics* — [doi:10.1093/genetics/157.4.1819](https://doi.org/10.1093/genetics/157.4.1819)
- VanRaden (2008), *Journal of Dairy Science* — [doi:10.3168/jds.2007-0980](https://doi.org/10.3168/jds.2007-0980)
- de los Campos và cộng sự (2013), *Genetics* — [doi:10.1534/genetics.112.143313](https://doi.org/10.1534/genetics.112.143313)
- Crossa và cộng sự (2017), *Trends in Plant Science* — [doi:10.1016/j.tplants.2017.05.011](https://doi.org/10.1016/j.tplants.2017.05.011)
- Daetwyler, Pong-Wong, Villanueva & Woolliams (2010), *Genetics* — [doi:10.1534/genetics.110.116855](https://doi.org/10.1534/genetics.110.116855)
- Vu, Phuc, Nguyen & Van Sang (2023), *Frontiers in Genetics* — [doi:10.3389/fgene.2022.1081246](https://doi.org/10.3389/fgene.2022.1081246)
