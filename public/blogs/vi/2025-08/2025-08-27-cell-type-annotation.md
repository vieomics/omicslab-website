---
slug: cell-type-annotation
title: "Chú giải loại tế bào: marker, tham chiếu và bất định"
description: "Nhãn loại tế bào đến từ gen marker, từ atlas tham chiếu hoặc từ cả hai. Bài viết mô tả cách dùng mỗi nguồn, chỗ chúng bất đồng và cách báo cáo những nhãn chỉ được hỗ trợ một phần."
tags: [single-cell, article]
authors: [vieomics]
image: ./imgs/cell-type-annotation-cover.jpg
---

:::info
Nhãn loại tế bào là một khẳng định ngắn về danh tính của tế bào, suy ra từ một bộ phiên mã được đo không đầy đủ. Chú giải thường kết hợp gen marker với atlas tham chiếu, và hai nguồn có thể bất đồng mà không nguồn nào sai. Vì nhãn được dùng lại trong mọi hình và trong phần chữ của một bài báo, điều quan trọng là có bao nhiêu bằng chứng đứng sau chúng. Bài viết mô tả các hướng chú giải thông dụng, những tình huống chúng thất bại và cách chúng tôi báo cáo nhãn chưa chắc chắn.
:::

## Một nhãn khẳng định điều gì

Phân cụm trả về các cộng đồng trên đồ thị, không trả về danh tính. Nhãn gắn cho một cụm khẳng định rằng các tế bào này chia sẻ một chương trình với một quần thể đã được đặt tên, thường được định nghĩa ở mô khác, loài khác hoặc phòng thí nghiệm khác. Khẳng định đó có một độ chi tiết: tế bào T, tế bào T CD4 và tế bào T CD4 memory là ba khẳng định khác nhau, và dữ liệu thường chỉ hỗ trợ khẳng định đầu.

![UMAP của dữ liệu single-cell: tám cộng đồng tế bào nhiều màu, nhóm theo độ gần nhau trong embedding, không có tên hiển thị](./imgs/umap-clusters-nih-bioart.png)

*Hình 1 — Một UMAP mà mỗi màu gộp các tế bào nằm gần nhau trong embedding. Màu tách các cộng đồng ra, nhưng chính bức tranh không mang tên nào — một nhãn như `tế bào T` được thêm vào sau đó, trên một góc nhìn như thế này. Sơ đồ: [Single Cell RNA Seq (NIH BioArt 767)](https://commons.wikimedia.org/wiki/File:Single_Cell_RNA_Seq_(NIH_BioArt_767).png), Ryan Kissinger / NIAID, Wikimedia Commons, public domain; thu nhỏ còn 1200 px chiều rộng, các phần còn lại không đổi.*

Bộ phiên mã cũng biến thiên liên tục trong nhiều dòng tế bào. Một ranh giới cụm đặt ngang qua một dải trạng thái liên tục sẽ tạo ra hai nhãn trong khi sinh học bên dưới chỉ có một, và các marker tách chúng có thể là gene chu kỳ tế bào hay gene stress chứ không phải gene dòng tế bào.

## Chú giải dựa trên marker

Chú giải dựa trên marker dựa vào những gene có biểu hiện tương đối đặc hiệu cho một quần thể. Dot plot của vài marker chuẩn tắc trên các cụm là góc nhìn đầu tiên thường dùng, và nó hữu ích hơn danh sách gene biểu hiện khác biệt hàng đầu vì cho thấy cả tỉ lệ tế bào biểu hiện lẫn mức trung bình.

![Dot plot các gene marker trên ba cụm: kích thước chấm cho thấy tỉ lệ tế bào biểu hiện gene, màu cho thấy mức biểu hiện trung bình](./imgs/marker-dot-plot.png)

*Hình 2 — Một dot plot marker: hàng là cụm, cột là gene marker, kích thước chấm là tỉ lệ tế bào trong cụm biểu hiện gene và màu là mức biểu hiện trung bình, nên cả hai nửa của khẳng định đều nhìn thấy cùng lúc. Ví dụ lấy từ một bộ dữ liệu phát triển (progenitor neuromesodermal ở gà và chuột), không phải một atlas miễn dịch. Panel D và N của Hình 3 từ [Dynamics of primitive streak regression controls the fate of neuromesodermal progenitors in the chicken embryo](https://elifesciences.org/articles/64819), Guillot, Djeffal, Michaut, Rabe và Pourquié, eLife, CC BY 4.0; cắt lấy hai panel dot plot cùng chú giải, thu nhỏ còn 1600 px chiều rộng.*

Marker đơn lẻ là bằng chứng yếu. *PTPRC* đánh dấu bạch cầu nhưng không đánh dấu phân nhóm, *EPCAM* đánh dấu tế bào biểu mô nhưng mất ở một số khối u, và *COL1A1* đánh dấu nguyên bào sợi nhưng cũng xuất hiện ở tế bào đệm hoạt hóa có nguồn gốc khác. Chúng tôi yêu cầu một tổ hợp marker dương tính, sự vắng mặt của marker cho quần thể cạnh tranh, và tính nhất quán giữa các donor trước khi chấp nhận một nhãn. Cụm dương tính với hai chương trình dòng tế bào nhiều khả năng là doublet hoặc vùng lân cận hỗn hợp hơn là một thể lai mới.

## Chuyển nhãn từ tham chiếu

Phương pháp tham chiếu ánh xạ từng tế bào lên một atlas đã chú giải và trả về nhãn khớp nhất kèm điểm số. SingleR tương quan biểu hiện của tế bào với các loại tế bào tham chiếu và báo cáo nhãn đứng đầu (Aran và cộng sự, 2019); Azimuth và CellTypist dùng mô hình huấn luyện trên atlas lớn, còn label transfer của Seurat neo bộ dữ liệu truy vấn vào tham chiếu (Stuart và cộng sự, 2019; Domínguez Conde và cộng sự, 2022).

Chuyển nhãn nhanh và tái lập được, và nó thất bại theo một kiểu đặc trưng: quần thể không có trong tham chiếu vẫn được gán cho nhãn gần nhất đang có. Atlas của máu sẽ gọi đại thực bào trong mô bằng một nhãn kiểu máu. Điểm tin cậy giúp ích, nhưng điểm thấp cũng xuất hiện ở những tế bào thật đang ở trạng thái chuyển tiếp.

Một benchmark các phương pháp chú giải tự động ghi nhận khác biệt lớn giữa các công cụ trên cùng bộ dữ liệu, không công cụ nào tốt nhất trên mọi bộ (Abdelaal và cộng sự, 2019). Kết quả đó là lý do để dùng chuyển nhãn như một dòng bằng chứng, không phải như bản chú giải.

## Chỗ chú giải đi sai

Ba vấn đề kỹ thuật tạo ra nhãn sai một cách tự tin. RNA nền thêm transcript từ tế bào lân cận bị vỡ, nên một cụm có thể dương tính với marker mà nó chưa từng biểu hiện. Doublet kết hợp hai chương trình và có thể trông giống một trạng thái trung gian hoặc một loại hiếm. Stress do phân ly cảm ứng *FOS*, *JUN* và gene sốc nhiệt ở mọi tế bào sống sót, và các gene này sau đó chi phối marker của cụm bị ảnh hưởng nhiều nhất.

Độ phân giải là vấn đề thứ tư. Tách cụm ở độ phân giải cao hơn thường cho ra các phân nhóm có khác biệt thật nhưng nhỏ, và đặt tên chúng theo một phân nhóm đã công bố là nói quá mức một bộ dữ liệu có thể cho thấy.

| Bằng chứng | Hỗ trợ | Không xác lập |
|---|---|---|
| Marker chuẩn tắc | Gán dòng tế bào | Danh tính phân nhóm |
| Chuyển nhãn tham chiếu | Tính nhất quán với atlas | Danh tính quần thể mới |
| Gene biểu hiện khác biệt | Phân biệt giữa các cụm | Ý nghĩa sinh học của việc tách cụm |
| Dữ liệu không gian hoặc protein | Vị trí và danh tính ở mức protein | Chức năng |

*Bảng 1 — Mỗi dòng bằng chứng chú giải xác lập được gì và không xác lập được gì.*

## Báo cáo nhãn chưa chắc chắn

Chúng tôi ưu tiên nhãn phân cấp với mức độ rõ ràng: `tế bào T` khi chưa rõ phân nhóm, `tế bào T (CD8, hoạt hóa)` khi marker hỗ trợ. Cụm chưa gán được giữ nguyên là chưa gán và được mô tả bằng marker thay vì gán một cái tên mà người đọc sẽ hiểu quá mức. Khi dùng tham chiếu, chúng tôi ghi rõ atlas nào, phiên bản nào, tỉ lệ tế bào vượt ngưỡng tin cậy và những nhãn mà tham chiếu không cung cấp được.

Với một hình, bảng marker kèm giá trị biểu hiện theo cụm hữu ích hơn một UMAP tô màu đơn thuần, vì người đọc có thể kiểm tra khẳng định. Khi nhãn phân nhóm ảnh hưởng đến kết luận, chúng tôi xác nhận bằng một phương thức độc lập — protein, vị trí không gian hoặc một thử nghiệm nhắm đích — thay vì chạy phân cụm lần hai trên cùng các tế bào.

## Thực hành

Ví dụ trong kho solutions phân cụm một ma trận tổng hợp 20 tế bào × 8 gene, rồi tính điểm marker cho từng cụm và giữ loại có điểm cao nhất — bản thu nhỏ của logic dot plot ở trên:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run annotate
```

Kết quả mong đợi:

```text
4 clusters scored against 6 markers

cluster   n  best_match   score runner_up  truth_majority  agree
      0   8  T cell         7.2 monocyte   T cell          yes
      1   1  epithelial     9.1 monocyte   epithelial      yes
      2   4  B cell         8.6 monocyte   B cell          yes
      3   5  monocyte       8.7 B cell     monocyte        yes

marker means per cluster (log1p CP10K):
cluster    CD3D    CD8A    NKG7   MS4A1     LYZ   EPCAM
      0     8.3     7.0     6.4     1.5     2.8     0.0
      1     0.0     0.0     0.0     0.0     0.0     9.1
      2     1.1     0.0     1.1     8.6     3.7     0.0
      3     0.8     0.8     0.0     1.6     8.7     0.0
```

- Mỗi nhãn là một trung bình trên cả cụm: bảng marker cho thấy `CD3D`/`CD8A`/`NKG7` cao ở cụm 0, `MS4A1` ở cụm 2, `LYZ` ở cụm 3, `EPCAM` ở cụm 1 — một dot plot marker nén thành số.
- Cụm 0 chứa một doublet T+B, và trung bình vẫn cho "tế bào T" với điểm khá chắc. Marker đơn lẻ lấy trung bình trên một cụm lẫn đúng là loại bằng chứng yếu mà bài mô tả; độ tin cậy của điểm không nhìn thấy sự nhiễm.
- Cụm 1 chỉ có một tế bào. Điểm cao nhất bảng, nhưng chỗ dựa là một barcode duy nhất — nhãn ở n=1 là giả thuyết, bất kể điểm nói gì.
- Xóa một marker khỏi `data/markers.csv` rồi chạy lại: một nhãn phụ thuộc vào một gene bao nhiêu sẽ thấy trong vài giây — đúng điều mà việc đổi tham chiếu làm với một chú giải được chuyển giao.

Ví dụ đầy đủ, gồm các bảng dữ liệu và định nghĩa task chính xác, nằm tại [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## Trên nền tảng

Chú giải bắt đầu từ ma trận đếm và đầu ra kiểm soát chất lượng do `nf-core/scrnaseq` tạo ra, pipeline xử lý barcode, căn chỉnh và chỉ số theo mẫu cho 10x và các hóa học tương đương ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Việc gán nhãn được chạy riêng, với atlas tham chiếu và bộ marker được ghi lại để nhãn có thể tái tạo.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích single-cell trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Stuart T, Butler A, Hoffman P và cộng sự (2019), *Cell* 177(7):1888–1902 — [doi:10.1016/j.cell.2019.05.031](https://doi.org/10.1016/j.cell.2019.05.031)
- Aran D, Looney AP, Liu L và cộng sự (2019), *Nature Immunology* 20:163–172 — [doi:10.1038/s41590-018-0276-y](https://doi.org/10.1038/s41590-018-0276-y)
- Domínguez Conde C, Xu C, Jarvis LB và cộng sự (2022), *Science* 376:eabl5197 — [doi:10.1126/science.abl5197](https://doi.org/10.1126/science.abl5197)
- Abdelaal T, Michielsen L, Cats D và cộng sự (2019), *Genome Biology* 20:194 — [doi:10.1186/s13059-019-1795-z](https://doi.org/10.1186/s13059-019-1795-z)
- Heumos L, Schaar AC, Lance C và cộng sự (2023), *Nature Reviews Genetics* 24:550–572 — [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)

- Ảnh bìa: [Immunohistochemistry of kappa and lambda in normal tonsil germinal center](https://commons.wikimedia.org/wiki/File:Immunohistochemistry_of_kappa_and_lambda_in_normal_tonsil_germinal_center.png) — Mikael Häggström, Wikimedia Commons, CC0
