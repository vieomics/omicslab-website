---
slug: scrna-normalization-clustering
title: "Chuẩn hóa và phân cụm trong RNA-seq đơn tế bào"
description: "Chuẩn hóa theo kích thước thư viện, biến đổi ổn định phương sai và phân cụm trên đồ thị đều giả định điều gì đó về dữ liệu. Bài viết so sánh các lựa chọn phổ biến, kết quả benchmark và mức độ phụ thuộc của nhãn cụm vào chúng."
tags: [single-cell, article]
authors: [vieomics]
image: ./imgs/scrna-normalization-clustering-cover.jpg
---

:::info
Chuẩn hóa và phân cụm là hai bước mà một phân tích single-cell thường mất tính tái lập nhất. Số đếm mỗi tế bào chênh nhau một bậc độ lớn vì lý do kỹ thuật, còn cụm là các cộng đồng trong đồ thị dựng từ chính số đếm đó, nên đổi phép biến đổi hay đổi độ phân giải có thể chuyển tế bào sang nhãn khác. Các phương pháp không thay thế được cho nhau, và không có một thiết lập nào đúng cho mọi mô. Bài viết mô tả mỗi lựa chọn giả định điều gì và lựa chọn đó hiện ra ở đâu trong kết quả.
:::

## Vì sao số đếm thô không so sánh được

Hai tế bào cùng sinh học có thể chênh nhau vài lần về tổng số đếm vì hiệu suất thu nhận, phiên mã ngược và khuếch đại khác nhau giữa các giọt. Tế bào có thư viện gấp đôi sẽ cho số đếm gấp đôi ở phần lớn gene, và đó là hiệu ứng kỹ thuật. Sửa nó nghĩa là chia cho một hệ số kích thước, và hệ số này cũng là ước lượng, dễ sai khi một vài gene chi phối tế bào — hồng cầu giàu hemoglobin hay tương bào giàu immunoglobulin có thể làm lệch phép hiệu chỉnh cho toàn bộ tế bào.

Thành phần mẫu thêm vấn đề thứ hai. Nếu một quần thể tăng lên, tỉ trọng tương đối của mọi transcript khác giảm, nên một gene có thể trông giảm ở mọi loại tế bào mà không thay đổi ở loại nào.

## Các lựa chọn chuẩn hóa

Mặc định trong phần lớn hướng dẫn là số đếm trên 10.000 rồi lấy log. Cách này nhanh, minh bạch và giả định tổng thu nhận tỉ lệ với tổng RNA, điều gần đúng trong một loại tế bào và kém đúng hơn giữa các loại tế bào có kích thước rất khác nhau.

Hai lựa chọn khác đặt giả định khác. `sctransform` khớp mô hình nhị thức âm chính quy cho từng gene và trả về phần dư Pearson, ổn định phương sai trên toàn dải biểu hiện và giảm ảnh hưởng của gene biểu hiện rất mạnh (Hafemeister & Satija, 2019). Phần dư Pearson giải tích với tham số phân tán quá mức cố định cho kết quả tương tự với chi phí thấp hơn, và một benchmark so sánh các phép biến đổi ghi nhận cách tiếp cận dựa trên phần dư hoạt động tốt cho phân cụm và phát hiện marker, trong khi chuẩn hóa log đơn giản vẫn cạnh tranh ở một số tác vụ (Ahlmann-Eltze & Huber, 2023).

![Bốn cách biến đổi số đếm single-cell được so sánh: PCA của các giọt từ cùng một dung dịch RNA tô màu theo size factor, đồ thị trung bình–phương sai cho 2.597 gene, và histogram của một gene hai đỉnh](./imgs/scrna-transformation-pca.png)

*Hình 1 — Một phép biến đổi làm gì với biến động kỹ thuật. Mỗi cột áp một phép biến đổi lên cùng bộ dữ liệu: số đếm thô, log dịch chuyển log(y/s + 1), phần dư Pearson bị cắt và một mô hình biểu hiện tiềm ẩn (Sanity MAP). (a) Với các giọt chứa cùng một dung dịch RNA, biến động duy nhất là kỹ thuật; khi tô màu theo size factor, số đếm thô xếp các giọt dọc các thành phần đầu theo độ sâu giải trình tự, và nghiên cứu ghi nhận size factor vẫn là một thành phần phương sai mạnh sau phép log dịch chuyển, trong khi các phép dựa trên phần dư trộn đều hơn các giọt có size factor khác nhau. (b) Quan hệ trung bình–phương sai cho 2.597 gene của một bộ dữ liệu tế bào tạo máu 10x: với số đếm thô và log dịch chuyển, phương sai vẫn đi theo trung bình, còn các phép dựa trên phần dư làm phẳng quan hệ này. (c) Histogram của Sftpc ở biểu mô phổi chuột, gene có kiểu biểu hiện hai đỉnh (tế bào phế nang type II so với các tế bào khác): hai quần thể tách ra trên các thang đã biến đổi. Hình 1 từ [Ahlmann-Eltze & Huber (2023), *Nature Methods* 20:665–672](https://doi.org/10.1038/s41592-023-01814-1), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); ảnh qua [PMC10172138](https://pmc.ncbi.nlm.nih.gov/articles/PMC10172138/), thu nhỏ còn 1600 px chiều rộng, các phần còn lại không đổi.*

Hệ quả thực tế là thống kê marker phụ thuộc phép biến đổi. Một gene có thể xếp hạng khác nhau giữa chuẩn hóa log và phần dư, nên cần cố định phép biến đổi trước khi so sánh marker giữa các bộ dữ liệu.

## Chọn gen biến thiên

Chọn gen biến thiên cao thu gọn 20.000 gene còn vài nghìn, và đây là bước mô hình hóa chứ không phải bộ lọc. Gene có biểu hiện trung bình thấp bị loại vì ước lượng phương sai không đáng tin, còn gene biểu hiện rất cao thường rơi khỏi bảng xếp hạng dù mang tín hiệu sinh học. Gene đặc trưng cho batch có thể lọt vào danh sách và chi phối các thành phần đầu.

Danh sách gen biến thiên được kiểm tra theo từng mẫu, không chỉ trên đối tượng đã gộp. Danh sách bị một donor chi phối, hoặc bị gene ty thể và ribosome chi phối, thường cho thấy khác biệt kỹ thuật mà bước phân cụm sẽ tái hiện về sau.

## Giảm chiều và phân cụm

Co giãn giá trị theo từng gene, PCA và số thành phần quyết định không gian tìm lân cận. Quá ít thành phần gộp các quần thể khác nhau; quá nhiều thành phần mang nhiễu và tách một quần thể thành vài nhóm. Lựa chọn thường dựa vào biểu đồ elbow hoặc độ ổn định của cụm, và cả hai đều là phán đoán.

Trên đồ thị, Louvain và Leiden tối ưu một mục tiêu kiểu modularity, và tham số độ phân giải quyết định số cộng đồng trả về (Traag và cộng sự, 2019). Độ phân giải cao hơn tạo nhiều cụm hơn, không phải nhiều loại tế bào hơn. Vì đồ thị dựng từ chính các tế bào được kiểm định về sau, một phép kiểm marker giữa hai cụm không phải xác nhận độc lập cho việc tách cụm.

| Lựa chọn | Giả định | Thể hiện ở đâu |
|---|---|---|
| CP10K + log1p | Độ sâu thu nhận tỉ lệ với tổng RNA | Mức gấp của marker giữa tế bào lớn nhỏ |
| Phần dư Pearson | Một mô hình phân tán quá mức cho mỗi gene | Nhiễu ở gene biểu hiện thấp |
| Số thành phần PCA | Tín hiệu tập trung ở các thành phần đầu | Quần thể bị gộp hoặc bị tách |
| Độ phân giải | Cấu trúc cộng đồng là mục tiêu | Số nhãn, không phải tính đúng của nhãn |

*Bảng 1 — Bốn lựa chọn thường dùng, giả định của chúng và phần kết quả bị dịch chuyển.*

## Tích hợp và hiệu ứng batch

Khi mẫu được tạo ở ngày hoặc thiết bị khác nhau, các thành phần đầu thường tách donor thay vì tách loại tế bào. Harmony, phân tích tương quan chính tắc và các phương pháp tương tự căn chỉnh những quần thể dùng chung trong không gian ít chiều (Korsunsky và cộng sự, 2019). Căn chỉnh chỉ có nghĩa ở nơi quần thể được chia sẻ: một loại tế bào có ở điều kiện này mà không có ở điều kiện kia có thể bị hiệu chỉnh mạnh loại bỏ.

Kết quả tích hợp được so sánh có và không hiệu chỉnh ở mức marker, và embedding không hiệu chỉnh được giữ để đối chiếu. Nếu một quần thể đã biết vẫn tách theo donor sau hiệu chỉnh, mức hiệu chỉnh là quá mạnh cho bộ dữ liệu đó.

## Thực hành

Ví dụ trong kho solutions áp phép biến đổi mặc định — đếm trên 10.000 (CP10K) rồi log1p — cho một ma trận tổng hợp 20 tế bào × 8 gene, rồi phân cụm các profile log bằng k-means thuần túy:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run normalize
```

Kết quả mong đợi:

```text
QC kept 18 cells; CP10K + log1p; k-means k=4

cluster  cells
      0  T01, T02, T03, T04, T05, T06, T07, D01
      1  E01
      2  B01, B02, B03, B04
      3  M01, M02, M03, M04, M05

mean log1p(CP10K) per cluster:
gene          c0      c1      c2      c3
PTPRC        8.0     4.7     8.1     7.9
CD3D         8.3     0.0     1.1     0.8
CD8A         7.0     0.0     0.0     0.8
MS4A1        1.5     0.0     8.6     1.6
LYZ          2.8     0.0     3.7     8.7
EPCAM        0.0     9.1     0.0     0.0
MT-CO1       6.6     7.0     6.8     6.8
```

- CP10K + log1p chỉ là vài dòng số học; k-means ở đây dùng khoảng cách Euclid trên toàn bộ gene, trong khi Scanpy dựng đồ thị lân cận trên các thành phần chính. Các bước trung gian khác nhau, nhưng ý định — so sánh tế bào trên một thang chung — thì không.
- Lựa chọn resolution thấy được trong một dòng: với k=3, tế bào B và đơn nhân gộp thành một cụm vì profile log của chúng chia sẻ `PTPRC` và khác nhau chủ yếu ở `LYZ` so với `MS4A1`; với k=4 chúng tách ra. Nhiều cụm hơn không phải nhiều loại tế bào hơn.
- E01 tạo thành một cụm chỉ có một tế bào. Một điểm ngoại lệ trong không gian đã chọn trở thành "quần thể" có nhãn — đúng dạng lỗi của resolution đặt quá cao.
- Đổi một con số đếm trong `data/counts.csv` rồi chạy lại: một tế bào đơn lẻ nhảy cụm nhìn thấy trực tiếp. Với 10.000 tế bào, cùng chuyển động đó là thứ một phép biến đổi khác hay một số PC khác tạo ra.

Ví dụ đầy đủ, gồm các bảng dữ liệu và định nghĩa task chính xác, nằm tại [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## Trên nền tảng

`nf-core/scrnaseq` tạo ma trận đếm và báo cáo kiểm soát chất lượng — điểm khởi đầu cho các bước trên — cho 10x và các hóa học tương đương ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Chuẩn hóa, phân cụm và tích hợp được chạy như một phân tích riêng trong R hoặc Python, với tham số được ghi lại cùng đối tượng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích single-cell trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Wolf FA, Angerer P, Theis FJ (2018), *Genome Biology* 19:15 — [doi:10.1186/s13059-017-1382-0](https://doi.org/10.1186/s13059-017-1382-0)
- Hafemeister C, Satija R (2019), *Genome Biology* 20:296 — [doi:10.1186/s13059-019-1874-1](https://doi.org/10.1186/s13059-019-1874-1)
- Ahlmann-Eltze C, Huber W (2023), *Nature Methods* 20:665–672 — [doi:10.1038/s41592-023-01814-1](https://doi.org/10.1038/s41592-023-01814-1)
- Traag VA, Waltman L, van Eck NJ (2019), *Scientific Reports* 9:5233 — [doi:10.1038/s41598-019-41695-z](https://doi.org/10.1038/s41598-019-41695-z)
- Korsunsky I, Millard N, Fan J và cộng sự (2019), *Nature Methods* 16:1289–1296 — [doi:10.1038/s41592-019-0619-0](https://doi.org/10.1038/s41592-019-0619-0)

- Ảnh bìa: [Single Cell RNA Seq](https://commons.wikimedia.org/wiki/File:Single_Cell_RNA_Seq_%28NIH_BioArt_767%29.png) — Ryan Kissinger, NIAID, Wikimedia Commons, Public domain
