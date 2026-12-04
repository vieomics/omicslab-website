---
slug: single-cell-rnaseq-basics
title: "RNA-seq đơn tế bào: ma trận đếm đo được điều gì"
description: "RNA-seq đơn tế bào dựa trên droplet biến hàng nghìn tế bào riêng lẻ thành một ma trận đếm. Bài ngắn về ý nghĩa của các con số, nguồn bất định và một thứ tự phân tích hợp lý."
authors: [vieomics]
tags: [single-cell, genomics, article]
image: ./imgs/single-cell-rnaseq-basics-cover.jpg
---

:::info
RNA-seq đơn tế bào đo các bản phiên mã thu được từ từng tế bào riêng lẻ, không phải giá trị trung bình của mô. Phần lớn bộ dữ liệu hiện nay đến từ thiết bị droplet bao gói tế bào cùng hạt mang barcode, và đầu ra là một ma trận thưa gồm số đếm theo tế bào và gene. Số đếm thường là tương đối, nên câu hỏi hữu ích là gene nào phân biệt nhóm tế bào này với nhóm khác, và phần khác biệt đó còn lại bao nhiêu sau nhiễu thu nhận.
:::

## Một thư viện đơn tế bào đo gì

Một lượt droplet trộn huyền dịch tế bào, hạt gel mang barcode và dầu. Khi giọt chứa một tế bào và một hạt, mRNA của tế bào được giữ trên hạt, gắn barcode tế bào và mã định danh phân tử duy nhất, rồi được phiên mã ngược (Macosko và cộng sự, 2015; Zheng và cộng sự, 2017). Sau giải trình tự, các read cùng barcode được gộp thành một tế bào, cùng mã định danh gộp thành một phân tử.

![Quy trình GemCode: hạt gel, tế bào và dầu tại ngã ba vi lưu, tỷ lệ hạt trong giọt, cấu trúc barcode và các bước tới ma trận gene-barcode](./imgs/scrna-10x-gem-droplet-workflow.jpg)

*Hình 1 — Các con số đến từ đâu trong một xét nghiệm droplet. Tế bào và hóa chất gặp hạt gel mang barcode và dầu tại một ngã ba vi lưu để tạo GEM (panel a, b). Panel c ghi tỷ lệ GEM chứa không, một hoặc nhiều hơn một hạt gel trên năm lượt chạy, mỗi lượt hơn 70.000 GEM; đó là nguồn vật lý của giọt rỗng và doublet, không phải sản phẩm của thuật toán. Các panel d–f cho thấy cấu trúc oligo trên hạt — barcode 10x, UMI, poly(T) — và các bước từ read được trích xuất tới ma trận gene-barcode. Từ Hình 1 của Zheng và cộng sự (2017), [Nature Communications 8:14049](https://doi.org/10.1038/ncomms14049), CC BY 4.0.*

Giá trị đi vào ma trận đếm vì vậy là số phân tử thu được cho một gene đã chú giải trong một tế bào. Đó không phải số bản phiên mã trong tế bào: hiệu suất thu nhận, phiên mã ngược và khuếch đại đều làm thay đổi con số, còn thư viện 3′ chỉ đọc một đầu của mỗi phân tử.

## Bất định đến từ đâu

Bốn nguồn chi phối. RNA nền — bản phiên mã thoát ra từ tế bào bị ly giải — đi vào giọt và xuất hiện ở tế bào vốn không biểu hiện gene đó. Doublet, giọt chứa hai tế bào, tạo ra kiểu biểu hiện lai có thể trông như một trạng thái trung gian mới. Giọt rỗng góp những barcode ít read, và ranh giới giữa giọt rỗng với tế bào ít RNA là một phán đoán, không phải sự thật. Độ thưa là nguồn thứ tư: phần lớn ô trong ma trận bằng 0, nên một gene phát hiện ở tế bào này mà không thấy ở tế bào bên cạnh có thể chỉ do lấy mẫu.

## Một thứ tự phân tích hợp lý

Thứ tự có thể bảo vệ được là lọc, loại doublet, chuẩn hoá, chọn gene biến thiên, giảm chiều, phân cụm, chú giải, rồi kiểm định; mỗi bước ràng buộc bước sau. Nhãn cụm mô tả một đồ thị lân cận, không phải một danh tính được đo; gán nhãn theo marker là một giả thuyết. Kiểm định giữa các cụm dựng từ cùng một tập tế bào dùng dữ liệu hai lần và làm phồng mức ý nghĩa, nên so sánh giữa các điều kiện nên dựa vào lặp sinh học hơn là tăng số tế bào.

![Bố cục kiểu UMAP minh hoạ trên dữ liệu đơn tế bào, mỗi điểm một tế bào và tô màu theo cụm](./imgs/scrna-umap-cell-clusters.png)

*Hình 2 — Bước giảm chiều trả về cái gì. Mỗi điểm là một tế bào, được đặt theo mức tương tự với các lân cận và tô màu theo nhãn cụm đã gán. Các điểm chạm nhau không vì thế mà là một chuỗi liên tục, và các điểm xa nhau không vì thế mà là hai kiểu tế bào phân biệt: bố cục là tính chất của đồ thị được dựng ở các bước trước, nên việc gán nhãn ở trên được xem như một giả thuyết. Ảnh: [Yuki T. Okamura](https://commons.wikimedia.org/wiki/File:Example_UMAP_plot_of_single-cell_data.png), Wikimedia Commons, CC0 — dữ liệu minh hoạ chứ không phải một bộ dữ liệu đo được, đã thu nhỏ từ 7.500 × 7.500 px.*

| Quyết định | Điều gì thay đổi ở các bước sau |
|---|---|
| Lọc barcode | Số tế bào còn lại, và việc có giữ tế bào ít RNA hay không |
| Alignment hay pseudoalignment | Việc read trong intron có được đếm hay không |
| Loại doublet | Độ tinh khiết của cụm và sự xuất hiện của trạng thái trung gian |

*Bảng 1 — Ba lựa chọn ở bước đầu mà các phân tích sau phụ thuộc vào.*

## Thực hành

Ví dụ trong kho solutions dùng một ma trận đếm tổng hợp 20 tế bào × 8 gene, không cần tải gì về, nên kiểm soát chất lượng từng tế bào có thể kiểm tra bằng tay qua `counts_qc.py`:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run qc
```

Kết quả mong đợi:

```text
thresholds: counts>=50  genes>=3  mito<=0.20

cell   total genes  mito mito_frac  status
T01      135     6    11      0.08  pass
T02      136     5     9      0.07  pass
T03      137     6    13      0.09  pass
T04      147     6    10      0.07  pass
T05      129     6     8      0.06  pass
T06      151     5    12      0.08  pass
T07      129     6    10      0.08  pass
B01      103     4     9      0.09  pass
B02      118     4    11      0.09  pass
B03       90     3     7      0.08  pass
B04      112     6    10      0.09  pass
M01      172     4    16      0.09  pass
M02      191     4    18      0.09  pass
M03      153     3    14      0.09  pass
M04      179     4    15      0.08  pass
M05      164     4    17      0.10  pass
E01       95     3    10      0.11  pass
D01      205     7    19      0.09  pass
Q01       26     4    20      0.77  FAIL: low counts, high mito
Q02        9     3     4      0.44  FAIL: low counts, high mito

kept 18/20 cells
removed Q01: low counts, high mito (total=26, genes=4, mito=0.77)
removed Q02: low counts, high mito (total=9, genes=3, mito=0.44)
```

- Tổng số đếm trong lần chạy này trải từ 9–205, chênh một bậc độ lớn chỉ từ hiệu suất thu nhận, trước khi có bất kỳ khác biệt sinh học nào giữa các tế bào.
- Cả hai barcode bị loại đều trượt ở số đếm và tỉ lệ mitochondrial: Q01 là tế bào đang chết với 77% số đếm đến từ `MT-CO1`, Q02 gần như không mang gì — đúng loại barcode mà ma trận đã lọc có thể giữ hoặc không, nên ma trận raw vẫn đáng giữ lại.
- E01 được giữ với 95 đếm và 3 gene phát hiện được; nâng `MIN_GENES` thêm một đơn vị là mất luôn một tế bào thật, hiếm, cùng với nhiễu.
- Hạ `MAX_MITO` xuống 0.05 rồi chạy lại: vài tế bào T rơi sát ngưỡng, và đó là lý do ngưỡng mitochondrial được đặt theo từng mô, từng quy trình chứ không sao chép từ tutorial.

Ví dụ đầy đủ, gồm các bảng dữ liệu và định nghĩa task chính xác, nằm tại [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## Trên nền tảng

`nf-core/scrnaseq` phụ trách nửa đầu của quy trình: xử lý barcode, alignment hoặc pseudoalignment, và ma trận đếm kèm kiểm tra chất lượng cho 10x và các hoá học tương tự, với Cell Ranger, STARsolo hoặc Kallisto|Bustools làm backend ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Phân cụm và chú giải nên để ở một phiên riêng, vì những lựa chọn đó thay đổi thường xuyên hơn pipeline.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích RNA-seq trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Macosko, E. Z. và cộng sự (2015). Highly parallel genome-wide expression profiling of individual cells using nanoliter droplets. *Cell*, 161, 1202–1214. https://doi.org/10.1016/j.cell.2015.05.002
2. Zheng, G. X. Y. và cộng sự (2017). Massively parallel digital transcriptional profiling of single cells. *Nature Communications*, 8, 14049. https://doi.org/10.1038/ncomms14049
3. Hafemeister, C. & Satija, R. (2019). Normalization and variance stabilization of single-cell RNA-seq data using regularized negative binomial regression. *Genome Biology*, 20, 296. https://doi.org/10.1186/s13059-019-1874-1
4. Luecken, M. D. & Theis, F. J. (2019). Current best practices in single-cell RNA-seq analysis: a tutorial. *Molecular Systems Biology*, 15, e8746. https://doi.org/10.15252/msb.20188746

- Ảnh bìa: [Labonachip20017-300](https://commons.wikimedia.org/wiki/File:Labonachip20017-300.jpg) — Maggie Bartlett, NHGRI, Wikimedia Commons, Public domain
