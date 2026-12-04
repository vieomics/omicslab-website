---
slug: scrna-workflow-10x
title: "Quy trình single-cell 10x từ đầu đến cuối"
description: "Một lượt single-cell dựa trên droplet đi từ phân ly tế bào, gắn barcode, căn chỉnh, lọc đến loại doublet. Bài viết đi theo từng bước, những lựa chọn ở mỗi bước và ma trận còn lại sau cùng."
tags: [single-cell, nextflow, article]
authors: [vieomics]
image: ./imgs/scrna-workflow-10x-cover.jpg
---

:::info
Một lượt 10x bắt đầu từ huyền dịch tế bào và kết thúc bằng ma trận đếm thưa, và mọi thứ ở giữa là chuỗi lựa chọn về tế bào nào và phân tử nào sống sót. Các bước được ghi trong hướng dẫn của bộ kit, nhưng lựa chọn không trung tính: quy trình phân ly, một thiết lập căn chỉnh hay một ngưỡng lọc đều có thể làm thay đổi quần thể nào xuất hiện ở cuối. Bài viết đi theo quy trình đúng thứ tự thường chạy và ghi lại mỗi bước ràng buộc phân tích về điều gì.
:::

## Phân ly và xử lý mẫu

Thư viện đo những gì sống sót qua bước phân ly, không phải những gì có trong mô. Tiêu hóa bằng trypsin hay collagenase cắt protein bề mặt, và phản ứng stress do quá trình này gây ra thêm các transcript immediate-early như *FOS* và *JUN* vào nhiều loại tế bào cùng lúc. Tế bào lớn hoặc dễ vỡ — adipocyte, neuron, nhiều tế bào biểu mô — bị mất hoặc hiện diện dưới mức thực tế, và mức mất không đều giữa các donor.

Ngưỡng độ sống là quy ước chứ không phải nguyên tắc. Huyền dịch đạt 70% độ sống vẫn mang mảnh vụn và RNA tự do, về sau xuất hiện như tín hiệu nền trong mọi giọt. Tách nhân tránh được phiên mã do phân ly, nhưng thư viện từ nhân đại diện thiếu transcript tế bào chất và ty thể, và có thể bỏ sót những loại tế bào khó giải phóng nhân. Dù chọn hướng nào, giữ các donor tách biệt trong suốt quá trình xử lý và chỉ gộp ở mức kết quả sẽ bảo toàn cấu trúc donor mà các thống kê về sau phụ thuộc vào.

## Gắn barcode và tạo thư viện

Trong thiết bị droplet, một tế bào và một hạt gel gặp nhau trong nhũ tương dầu. Hạt mang oligonucleotide với barcode tế bào 16 nucleotide định danh giọt, và mã định danh phân tử duy nhất định danh phân tử được giữ lại. Phiên mã ngược gắn trình tự transcript, và thư viện 3′ chỉ đọc một đầu của mỗi phân tử. Sau giải trình tự, các read cùng barcode được gộp thành một tế bào và cùng mã định danh thành một phân tử (Zheng và cộng sự, 2017).

![Microfluidics dựa trên giọt: tế bào và hạt mang barcode đi vào kênh, dầu tách dòng thành những giọt, mỗi giọt mang một tế bào cùng một hạt](./imgs/droplet-microfluidics-barcoding.png)

*Hình 1 — Bước nhũ tương: tế bào và hạt gel mang barcode bị dòng dầu tách thành những giọt riêng, nên mỗi giọt giữ một tế bào bên cạnh một hạt, và các oligonucleotide trên hạt đó ghi barcode tế bào lên mọi thứ mà giọt giữ lại. Sơ đồ: [Microfluidics Diagram (NIH BioArt 739 - 791379)](https://commons.wikimedia.org/wiki/File:Microfluidics_Diagram_%28NIH_BioArt_739_-_791379%29.png), Ryan Kissinger / NIAID, Wikimedia Commons, thuộc phạm vi công cộng; thu nhỏ còn 1280 px, không thay đổi gì khác.*

Phiên bản hóa học quy định danh sách barcode, cấu trúc read và số tế bào mà lượt chạy có thể phục vụ. Trộn các phiên bản hóa học trong cùng một batch tạo khác biệt kỹ thuật có thể tồn tại đến bước phân cụm. Cell hashing, khi mỗi donor nhận một thẻ kháng thể riêng, cho phép nhiều mẫu trên một kênh và cung cấp tín hiệu độc lập để phát hiện doublet.

## Căn chỉnh và đếm

Đếm cần một chú giải tham chiếu, và file GTF quy định gene nào có thể được đếm. Cell Ranger, STARsolo và Kallisto|Bustools khác nhau ở cách gán read, cách xử lý read mơ hồ và việc có tính read intron hay không. Tính cả intron làm tăng số đếm ở mẫu tách nhân và mẫu có ít RNA tế bào chất, đổi lại quan hệ giữa số đếm và mRNA trưởng thành cũng khác đi.

Ma trận đã lọc của pipeline là phán đoán tế bào của chính pipeline, dựa trên thứ hạng barcode và một mục tiêu danh nghĩa. Đó là ranh giới tính toán, không phải bằng chứng rằng mọi barcode được giữ đều chứa một tế bào nguyên vẹn. Giữ ma trận thô bên cạnh ma trận đã lọc cho phép xem lại ranh giới này về sau.

## Kiểm soát chất lượng và loại doublet

Giọt rỗng là bộ lọc đầu tiên. EmptyDrops so sánh profile biểu hiện của từng barcode với profile nền ước lượng từ chính lượt chạy, nhờ đó phân biệt tế bào ít read với giọt chỉ chứa RNA tự do (Lun và cộng sự, 2019). Tiếp theo là các ngưỡng theo tế bào cho tổng UMI, số gene phát hiện và tỉ lệ ty thể; các ngưỡng này phụ thuộc mô: mức cắt ty thể 10–20% là phổ biến, trong khi mô giàu tế bào chuyển hóa mạnh có thể cần ngưỡng rộng hơn.

Doublet là giọt nhận hai tế bào. Tỉ lệ tăng theo số tế bào nạp vào, và bảng của nhà sản xuất đưa ra khoảng 7–8% khi nhắm 10.000 tế bào. Scrublet và DoubletFinder mô hình hóa hoặc mô phỏng doublet rồi cho điểm từng barcode. Không công cụ nào loại bỏ hết, và loại bỏ quá tay sẽ xóa cả trạng thái chuyển tiếp thật lẫn thể lai.

## Ma trận có và không có gì

Ma trận chứa số đếm tương đối theo tế bào và gene. Nó không chứa số bản phiên mã trong tế bào, hàm lượng protein, vị trí trong mô hay lịch sử của tế bào. Nhãn cụm tính về sau mô tả các cộng đồng trong đồ thị lân cận, và so sánh giữa các điều kiện vẫn cần lặp sinh học thay vì thêm tế bào từ một donor.

![UMAP của dữ liệu single-cell: các cụm điểm nhiều màu, mỗi điểm là một tế bào và mỗi màu là nhóm tế bào ngồi gần nhau trong embedding](./imgs/single-cell-umap-clusters.png)

*Hình 2 — Ma trận sau khi được nhúng vào không gian hai chiều: mỗi điểm là một tế bào, mỗi màu là một cộng đồng tế bào có biểu hiện tương tự, và chính những cộng đồng đó — chứ không phải từng con số đếm — là thứ mà một nhãn cụm gọi tên. Ví dụ UMAP của Yuki T. Okamura, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Example_UMAP_plot_of_single-cell_data.png), giấy phép CC0; thu nhỏ còn 1400 px và giảm bảng màu còn 256 màu, không thay đổi gì khác.*

| Giai đoạn | Đầu ra | Lựa chọn đi tiếp |
|---|---|---|
| Phân ly | Huyền dịch tế bào hoặc nhân | Transcript stress, loại tế bào bị mất |
| Gắn barcode | Thư viện 3′ gộp | Hóa học, đa hợp, tỉ lệ doublet |
| Căn chỉnh | Số đếm theo tế bào | Chú giải, xử lý intron |
| Kiểm soát chất lượng | Ma trận đã lọc | Barcode nào định nghĩa bộ dữ liệu |
| Loại doublet | Ma trận đã làm sạch | Độ tinh sạch cụm, trạng thái trung gian |

*Bảng 1 — Năm giai đoạn của một lượt droplet và lựa chọn mà mỗi giai đoạn để lại trong ma trận.*

## Thực hành

Ví dụ trong kho solutions chạy bốn bước phân tích của bài trên một ma trận tổng hợp 20 tế bào × 8 gene, mỗi bước là một script riêng nên đổi ngưỡng xong chạy lại chỉ mất vài giây:

![Quy trình thực hành: ma trận đếm, QC theo tế bào, chuẩn hóa và phân cụm, chú giải theo marker](./imgs/scrna-practice-workflow.svg)

*Hình — Chuỗi thực hành: ma trận đếm đi qua QC theo tế bào (tổng đếm, số gene, tỉ lệ mitochondrial), chuẩn hóa CP10K + log1p với phân cụm k-means, rồi chú giải bằng điểm marker. Mỗi ô là một script trong kho solutions; không cần tải dữ liệu nên mọi con số đều kiểm tra được bằng tay.*

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run workflow
```

Kết quả mong đợi (rút gọn):

```text
kept 18/20 cells
removed Q01: low counts, high mito (total=26, genes=4, mito=0.77)
removed Q02: low counts, high mito (total=9, genes=3, mito=0.44)

cluster  cells
      0  T01, T02, T03, T04, T05, T06, T07, D01
      1  E01
      2  B01, B02, B03, B04
      3  M01, M02, M03, M04, M05

cluster   n  best_match   score runner_up  truth_majority  agree
      0   8  T cell         7.2 monocyte   T cell          yes
      1   1  epithelial     9.1 monocyte   epithelial      yes
      2   4  B cell         8.6 monocyte   B cell          yes
      3   5  monocyte       8.7 B cell     monocyte        yes
```

- Chuỗi này tái lập đúng thứ tự của bài: QC quyết định barcode nào tồn tại, chuẩn hóa cố định không gian, phân cụm vẽ ranh giới, và chú giải gọi tên những gì nằm trong ranh giới đó.
- Doublet D01 qua QC rất sạch — 205 đếm, tỉ lệ mitochondrial bình thường — và rơi vào trong cụm tế bào T; vì điểm marker là trung bình trên 8 tế bào nên nhãn che luôn nó. Đây là lý do phát hiện doublet là một bước riêng chứ không phải một chỉ số QC.
- E01 trở thành cụm một tế bào. Với dữ liệu thật, một cụm chỉ có một tế bào phải đối chiếu marker trước khi gọi là kiểu tế bào hiếm.
- Ngưỡng của từng bước là hằng số đặt ở đầu mỗi script; đổi một giá trị rồi chạy lại sẽ thấy tế bào nào di chuyển — cùng kiểu phán đoán mà một thông số Cell Ranger hay Scrublet tạo ra ở quy mô lớn.

Ví dụ đầy đủ, gồm các bảng dữ liệu và định nghĩa task chính xác, nằm tại [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## Trên nền tảng

`nf-core/scrnaseq` bao nửa đầu của quy trình này cho 10x và các hóa học tương đương, với Cell Ranger, STARsolo hoặc Kallisto|Bustools làm backend và bộ đầu ra kiểm soát chất lượng chuẩn ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Chuẩn hóa, phân cụm và chú giải được chạy riêng, vì những lựa chọn đó thay đổi thường xuyên hơn pipeline và phụ thuộc vào câu hỏi.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích single-cell trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Zheng GXY, Terry JM, Belgrader P và cộng sự (2017), *Nature Communications* 8:14049 — [doi:10.1038/ncomms14049](https://doi.org/10.1038/ncomms14049)
- Wolf FA, Angerer P, Theis FJ (2018), *Genome Biology* 19:15 — [doi:10.1186/s13059-017-1382-0](https://doi.org/10.1186/s13059-017-1382-0)
- Luecken MD, Theis FJ (2019), *Molecular Systems Biology* 15:e8746 — [doi:10.15252/msb.20188746](https://doi.org/10.15252/msb.20188746)
- Heumos L, Schaar AC, Lance C và cộng sự (2023), *Nature Reviews Genetics* 24:550–572 — [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)
- Lun ATL, Riesenfeld S, Andrews T và cộng sự (2019), *Genome Biology* 20:63 — [doi:10.1186/s13059-019-1662-y](https://doi.org/10.1186/s13059-019-1662-y)

- Ảnh bìa: [Lab on a Chip](https://commons.wikimedia.org/wiki/File:Lab_on_a_Chip_%287788250170%29.jpg) — National Institute of Standards and Technology, Wikimedia Commons, Public domain
