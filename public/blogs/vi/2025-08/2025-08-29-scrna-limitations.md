---
slug: scrna-limitations
title: "Giới hạn của RNA-seq đơn tế bào: dropout, doublet và giả lặp"
description: "Ba vấn đề giải thích phần lớn các kết quả single-cell bị nói quá. Bài viết mô tả mỗi vấn đề làm gì với số đếm, cách phát hiện và những gì còn lại sau hiệu chỉnh."
tags: [single-cell, statistics, article]
authors: [vieomics]
image: ./imgs/scrna-limitations-cover.jpg
---

:::info
RNA-seq đơn tế bào thường được mô tả qua những gì nó phân giải, ít khi qua những gì nó bóp méo. Phần lớn ô trong ma trận đếm là số 0, một số giọt chứa hai tế bào, và hàng nghìn tế bào trong một mẫu không phải hàng nghìn quan sát độc lập. Mỗi sự thật này có một cách hiệu chỉnh, và mỗi cách hiệu chỉnh để lại phần dư. Bài viết mô tả những kiểm tra chúng tôi chạy ở mọi bộ dữ liệu, những gì phương pháp phát hiện tìm được và không tìm được, cùng cách báo cáo kết quả.
:::

## Không phải mọi số 0 đều là dropout

Một số 0 trong ma trận có thể nghĩa là gene không được biểu hiện, hoặc transcript của nó không được thu nhận. Hiệu suất thu nhận trong phương pháp droplet thấp, nên gene biểu hiện vài bản sao mỗi tế bào thường bị bỏ sót. Đây thường được gọi là dropout, và đó là hiệu ứng lấy mẫu chứ không phải phép đo sự vắng mặt.

Hệ quả quan trọng là khả năng phát hiện phụ thuộc độ sâu giải trình tự và tổng số đếm của tế bào. Quần thể được giải trình tự sâu hơn sẽ trông như biểu hiện nhiều gene hơn, và so sánh "số gene phát hiện" giữa các điều kiện có thể phản ánh chất lượng thư viện chứ không phải sinh học. Svensson và cộng sự (2017) đã chỉ ra năng lực phát hiện biểu hiện và biểu hiện khác biệt thay đổi theo độ sâu như thế nào, và vì sao tỉ lệ phát hiện theo tế bào là chỉ số tóm tắt tốt hơn số 0 thô.

Điền giá trị thiếu thay số 0 bằng ước lượng từ mô hình có thể giúp hiển thị và cũng có thể tạo ra cấu trúc không có thật. Chúng tôi không điền giá trị trước khi kiểm định biểu hiện khác biệt, vì tương quan do mô hình điền tạo ra sau đó sẽ được kiểm định như thể là dữ liệu.

## Doublet

Doublet là giọt nhận hai tế bào. Thư viện của nó trộn hai bộ phiên mã, nên barcode có thể trông như một trạng thái trung gian, một loại hiếm mới, hoặc một tế bào biểu hiện hai chương trình dòng cùng lúc. Tỉ lệ tăng theo lượng nạp: bảng của nhà sản xuất đưa ra khoảng 7–8% khi nhắm 10.000 tế bào, và tỉ lệ tăng theo số tế bào được bao gói.

Doublet khác loại, hình thành từ hai loại tế bào khác nhau, là loại phát hiện được. Doublet cùng loại, từ hai tế bào cùng kiểu, trông như một tế bào bình thường có số đếm cao hơn và gần như vô hình với phương pháp phát hiện dựa trên biểu hiện. Scrublet mô phỏng doublet từ chính các profile quan sát và cho điểm từng tế bào theo mức giống với quần thể mô phỏng (Wolock và cộng sự, 2019); DoubletFinder dùng cách tiếp cận lân cận gần nhất tương tự và cần một ước lượng tỉ lệ doublet, mà bản thân ước lượng này cũng bất định.

Hashing mẫu cho một phép kiểm độc lập: barcode mang hai thẻ hash là doublet bất kể biểu hiện của nó. Khi không có hashing, chúng tôi loại các tế bào trên ngưỡng của công cụ rồi kiểm tra xem có cụm nào biến mất không — một cụm chủ yếu gồm các tế bào bị loại thường là artefact doublet chứ không phải một quần thể.

## Giả lặp

Các tế bào từ một donor chia sẻ kiểu gen, cách xử lý và điều kiện của donor đó. Coi 5.000 tế bào từ ba donor là 5.000 quan sát độc lập sẽ thổi phồng bậc tự do, thu hẹp khoảng tin cậy và tạo ra giá trị p không tái lập được. Đây là giả lặp, và nó phổ biến trong kiểm định biểu hiện khác biệt single-cell.

Cách sửa thực tế là gộp số đếm theo donor và loại tế bào thành profile pseudobulk, rồi kiểm định giữa các donor bằng phương pháp cho dữ liệu bulk hoặc mô hình hỗn hợp có donor là hiệu ứng ngẫu nhiên. Squair và cộng sự (2021) so sánh các chiến lược này và ghi nhận cách tiếp cận pseudobulk kiểm soát được phát hiện sai trong khi kiểm định ở mức tế bào thì không; số donor, chứ không phải số tế bào, quyết định năng lực thống kê.

![Sơ đồ dựng pseudobulk: ma trận đếm của các tế bào trong từng donor được gộp thành một cột cho mỗi donor](./imgs/pseudobulk-schematic.png)

*Hình 1 — Cách một profile pseudobulk được dựng: bên trái là hai điều kiện, mỗi điều kiện có vài replicate, với ma trận đếm thưa cho từng replicate; bên phải là số đếm được gộp theo replicate, nên số cột — chứ không phải số tế bào — trở thành cỡ mẫu. Ma trận thưa bên trái cũng cho thấy vì sao phần lớn ô là số 0. Panel a của Hình 2 từ [Confronting false discoveries in single-cell differential expression](https://doi.org/10.1038/s41467-021-25960-2), Squair và cộng sự, Nature Communications, CC BY 4.0; cắt lấy panel a, các phần còn lại không đổi.*

Một lỗi liên quan là so sánh tỉ lệ loại tế bào mà không tính đến thành phần. Nếu một điều trị làm giảm một quần thể, mọi tỉ lệ khác đều tăng, và một dịch chuyển thành phần có thể bị báo cáo như sự mở rộng của loại ổn định nhất.

| Vấn đề | Biểu hiện | Cách kiểm tra | Còn lại sau hiệu chỉnh |
|---|---|---|---|
| Dropout | Nhiều số 0, phát hiện phụ thuộc độ sâu | Tỉ lệ phát hiện theo tế bào, downsample | Bằng chứng yếu cho gene biểu hiện thấp |
| Doublet | Cụm trung gian hoặc hỗn hợp | Scrublet, DoubletFinder, hashing | Doublet cùng loại |
| Giả lặp | Giá trị p rất nhỏ, hiệu ứng nhỏ | Pseudobulk theo donor | Ít donor, năng lực thấp |
| RNA nền | Marker từ tế bào lân cận | Ước lượng profile kiểu SoupX | Nhiễm còn dư |

*Bảng 1 — Bốn artefact, cách kiểm tra chúng tôi dùng và phần dư mỗi hiệu chỉnh để lại.*

## Hiệu chỉnh không khôi phục được gì

RNA nền có thể ước lượng từ profile nền và trừ đi (Young & Behjati, 2020), nhưng hiệu chỉnh là một mô hình và hiệu chỉnh quá tay sẽ xóa tín hiệu thật của gene biểu hiện thấp. Stress do phân ly không thể gỡ bỏ sau khi đã xảy ra: các transcript cảm ứng nằm trong dữ liệu, và một cụm được định nghĩa bởi chúng có thể là artefact của quy trình chứ không phải một trạng thái tế bào.

Dữ liệu single-cell cũng không khôi phục những gì nó chưa từng đo: mức protein, vị trí không gian hay lịch sử của tế bào. Một quỹ đạo suy ra từ một ảnh chụp là giả thuyết về thứ tự, không phải quan sát thời gian.

## Báo cáo

Chúng tôi báo cáo số donor mỗi nhóm trước số tế bào, vì yếu tố đầu quyết định năng lực suy luận. Ngưỡng lọc, tỉ lệ doublet và tỉ lệ tế bào bị loại được nêu trong phương pháp, cùng số tế bào giữ lại mỗi donor. Biểu hiện khác biệt được báo cáo kèm độ lớn hiệu ứng và bất định ở mức donor, và mọi khẳng định dựa trên ít donor được ghi rõ là sơ bộ.

## Thực hành

Ví dụ trong kho solutions gắn cờ doublet trên một ma trận tổng hợp 20 tế bào, giảm chiều sâu số đếm để thấy dropout, và dựng pseudobulk theo donor để cho thấy bộ dữ liệu thật sự có bao nhiêu lặp:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run artefacts
```

Kết quả mong đợi:

```text
doublet check (markers of >=2 cell types expressed):

D01   T cell (CD3D, CD8A, NKG7); B cell (MS4A1) metadata says: doublet (T+B)

1 of 18 cells flagged as candidate doublets

dropout (binomial downsampling of the counts):

 depth  mean genes/cell  zero fraction  LYZ detected in T cells
  100%              4.8          40.3%                4/7
   50%              4.3          46.5%                3/7
   25%              4.0          50.0%                1/7

pseudobulk per donor (counts summed over cells):

 donor cells  total_counts  top_gene
    D1     6           779     PTPRC
    D2     6           829       LYZ
    D3     6           938     PTPRC

cell-level n = 18, donor-level n = 3; tests across donors use 3 replicates, not 18 cells.
```

- Heuristic doublet — marker của hai loại tế bào trong cùng một barcode — bắt được D01 vì `CD3D` và `MS4A1` cùng vượt ngưỡng; một doublet đồng loại của hai tế bào T sẽ lọt qua âm thầm, đúng phần tồn dư mà bài mô tả.
- Giảm xuống 25% chiều sâu để lại trung bình 4.0 gene mỗi tế bào thay vì 4.8, và mức phát hiện `LYZ` ở tế bào T rơi từ 4/7 xuống 1/7: việc phát hiện là hàm của chiều sâu, nên một gene có thể "mất đi" mà biểu hiện không hề đổi.
- Sau QC, pseudobulk vẫn chỉ còn ba donor. Một kiểm định giữa các điều kiện trên bộ dữ liệu này có n=3 chứ không phải n=18, và dòng cuối của đầu ra là dòng nên xuất hiện trong mục phương pháp.
- Nâng `THRESHOLD` hay đổi `DEPTHS` ở đầu script rồi chạy lại: cờ di chuyển, số donor thì không.

Ví dụ đầy đủ, gồm các bảng dữ liệu và định nghĩa task chính xác, nằm tại [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## Trên nền tảng

`nf-core/scrnaseq` giữ ma trận đếm và chỉ số kiểm soát chất lượng riêng theo từng mẫu, nhờ đó bảo toàn cấu trúc donor mà giả lặp phụ thuộc vào ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Chúng tôi giữ nhãn mẫu đó xuyên suốt chuẩn hóa và kiểm định, và báo cáo kết quả ở mức donor thay vì mức tế bào.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích single-cell trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Svensson V, Natarajan KN, Ly LH và cộng sự (2017), *Nature Methods* 14:381–387 — [doi:10.1038/nmeth.4220](https://doi.org/10.1038/nmeth.4220)
- Wolock SL, Lopez R, Klein AM (2019), *Cell Systems* 8(4):281–291 — [doi:10.1016/j.cels.2018.11.005](https://doi.org/10.1016/j.cels.2018.11.005)
- Squair JW, Gautier M, Kathe C và cộng sự (2021), *Nature Communications* 12:5692 — [doi:10.1038/s41467-021-25960-2](https://doi.org/10.1038/s41467-021-25960-2)
- Young MD, Behjati S (2020), *GigaScience* 9(12):giaa151 — [doi:10.1093/gigascience/giaa151](https://doi.org/10.1093/gigascience/giaa151)
- Heumos L, Schaar AC, Lance C và cộng sự (2023), *Nature Reviews Genetics* 24:550–572 — [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)

- Ảnh bìa: [Purple cells](https://commons.wikimedia.org/wiki/File:Purple_cells.jpg) — National Cancer Institute, Wikimedia Commons, Public domain
