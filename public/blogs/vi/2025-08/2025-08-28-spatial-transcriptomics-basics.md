---
slug: spatial-transcriptomics-basics
title: "Phiên mã không gian: chiều thêm vào mang lại gì"
description: "Các phương pháp không gian giữ lại tọa độ của từng phép đo. Bài viết mô tả cách các nền tảng chính ghi nhận vị trí, ngữ cảnh thêm vào hỗ trợ được gì và những giới hạn còn lại."
tags: [single-cell, article]
authors: [vieomics]
image: ./imgs/spatial-transcriptomics-basics-cover.jpg
---

:::info
Một thư viện single-cell sau phân ly làm mất vị trí của mọi tế bào mà nó đo. Phiên mã không gian giữ vị trí đó, hoặc bằng cách thu RNA trên một mảng mang barcode đã biết tọa độ, hoặc bằng cách chụp ảnh transcript ngay trong lát mô. Kết quả là biểu hiện gắn với một chỗ. Bài viết mô tả cách hai nhóm phương pháp ghi nhận vị trí, ngữ cảnh thêm vào hỗ trợ được gì và những giới hạn vẫn còn sau khi kiến trúc mô đã được khôi phục.
:::

## Chiều thêm vào là gì

Trong một phép đo không gian, mỗi giá trị mang một tọa độ trong lát cắt. Tọa độ là biến mới duy nhất, nhưng nó đổi câu hỏi có thể đặt ra: một quần thể nằm ở ranh giới hay không, hai loại tế bào có kề nhau thường xuyên hơn mức ngẫu nhiên hay không, biểu hiện của một gene có đi theo gradient dọc một trục mô hay không. Không câu nào trả lời được từ thư viện đã phân ly, vì phân ly phá hủy chính quan hệ kề nhau mà câu hỏi dựa vào.

Tọa độ không trung tính. Nó được xác định bởi lát mô đặt trên lam, và một lát cắt khác qua cùng khối mô sẽ lấy mẫu các tế bào khác. Với khối u, điều đó có thể là khác biệt giữa lấy mẫu bờ xâm lấn và vùng hoại tử trung tâm.

## Hai nhóm phương pháp

Phương pháp dựa trên mảng, mà quy trình phiên mã không gian ban đầu là nguyên mẫu, đặt lát mô lên lam mang đầu dò thu giữ có barcode (Ståhl và cộng sự, 2016). Mỗi barcode định danh một điểm, và các điểm phủ lát mô theo bước cố định. 10x Visium dùng điểm khoảng 55 µm với khoảng cách tâm–tâm 100 µm, nên một điểm thường chứa vài tế bào và một lượng khoảng ngoại bào thay đổi. Phương pháp này đọc toàn bộ bộ phiên mã, nhờ đó tương thích với khối mô lưu trữ và với tham chiếu single-cell ghép cặp.

![Sơ đồ phiên mã không gian dựa trên mảng: lưới điểm nhiều màu, mỗi điểm có barcode riêng; lát mô đặt lên các điểm có barcode trên lam kính; các read giải trình tự được ánh xạ về điểm xuất xứ](./imgs/spatial-array-capture-spots.png)

*Hình 1 — Cả nhóm dựa trên mảng trong một tranh: mỗi điểm trên lam mang một barcode không gian riêng và hàng triệu bản sao của một đầu dò thu giữ, lát mô đặt thẳng lên trên, và các read từ mỗi điểm được ánh xạ về đúng vị trí nó bị thu giữ. Sơ đồ: [Spatial transcriptomics ii](https://commons.wikimedia.org/wiki/File:Spatial_transcriptomics_ii.png), James Chell, Wikimedia Commons, giấy phép CC BY-SA 4.0; không thay đổi gì.*

Phương pháp dựa trên hình ảnh — MERFISH, seqFISH+, Xenium, CosMx và các nền tảng tương tự — lai đầu dò đánh dấu trong lát mô và đọc bằng kính hiển vi. Chúng phân giải từng phân tử, và thường từng tế bào, nhưng chỉ đo một bộ gene chọn trước, từ vài trăm đến vài nghìn. Một mảng toàn bộ phiên mã và một bộ 300 gene trả lời các câu hỏi khác nhau, và không cái nào bao trùm cái kia.

![Bốn cơ chế của phiên mã không gian: lai địa điểm tại chỗ với các vòng giải mã, giải trình tự tại chỗ bằng mồi padlock và khuếch đại vòng lặp, mã barcode không gian tại chỗ trên lam, và vi cắt theo dõi kèm khuếch đại PCR](./imgs/spatial-method-families.png)

*Hình 2 — Hai nhóm phương pháp đặt cạnh nhau: lai địa điểm tại chỗ và giải trình tự tại chỗ đọc vị trí bằng kính hiển vi sau khi mồi đã liên kết, còn mã barcode không gian tại chỗ và vi cắt theo dõi ghi nhận vị trí trước khi vật liệu tới máy giải trình tự. Từ Miyamoto, Shimagami, Kumanogoh và Nishide, "Spatial transcriptomics in autoimmune rheumatic disease", *Inflammation and Regeneration* 45 (2025), qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mechanisms_of_representative_spatial_transcriptomics_methods.webp), giấy phép CC BY 4.0; đổi từ WebP sang PNG, thu nhỏ còn 1600 px và giảm bảng màu còn 256 màu, không thay đổi gì khác.*

| Nhóm | Đơn vị đo | Số gene | Ràng buộc chính |
|---|---|---|---|
| Thu giữ trên mảng | Điểm chứa vài tế bào | Toàn bộ phiên mã | Tín hiệu hỗn hợp mỗi điểm |
| Hình ảnh, bộ gene | Một phân tử hoặc một tế bào | Hàng trăm đến hàng nghìn | Bộ gene chọn trước |
| Laser capture | Vùng quan tâm | Toàn bộ phiên mã | Thông lượng thấp, ở mức vùng |

*Bảng 1 — Ba cách khôi phục vị trí và đánh đổi của mỗi cách.*

## Ngữ cảnh thêm vào hỗ trợ được gì

Lợi ích rõ nhất là đặt được một quần thể tế bào vào đúng khoang của mô. Một cụm mà bộ dữ liệu phân ly gọi là `nguyên bào sợi` có thể tách thành quần thể quanh mạch và quần thể xơ hóa khi lát mô cho thấy mỗi quần thể nằm ở đâu. Phân tích lân cận hình thức hóa điều này: với mỗi cặp loại tế bào hoặc điểm, tần suất kề nhau quan sát được so với tần suất khi xếp ngẫu nhiên, và các công cụ như Squidpy cung cấp thống kê đồ thị cùng phép kiểm hoán vị (Palla và cộng sự, 2022).

Dữ liệu không gian cũng neo những giả thuyết mà nếu không thì không kiểm tra được. Nếu một ligand và thụ thể của nó cùng biểu hiện ở hai khoang kề nhau, một tương tác tín hiệu là khả dĩ; dữ liệu vẫn chưa cho thấy ligand đến được thụ thể hay thụ thể đáp ứng. Kết quả là một giả thuyết được đặt đúng hơn, không phải một cơ chế đã chứng minh.

## Giải chập là một mô hình

Vì một điểm trên mảng chứa vài tế bào, biểu hiện tại điểm là hỗn hợp. Giải chập ước lượng tỉ lệ các loại tế bào tham chiếu tạo ra hỗn hợp đó, dùng một tham chiếu single-cell và một mô hình thống kê. Cell2location khớp mô hình phân cấp trong đó mỗi loại tế bào có một chữ ký biểu hiện và mỗi điểm có một bộ độ phong phú (Kleshchevnikov và cộng sự, 2022); các cách hiện thực khác dùng hồi quy hoặc vận chuyển tối ưu, và một cách tiếp cận phân tích nhân tử ma trận không âm đã kết hợp dữ liệu mảng với profile single-cell để làm rõ kiến trúc mô (Moncada và cộng sự, 2020).

Ước lượng chỉ tốt bằng tham chiếu. Loại tế bào không có trong tham chiếu không thể khôi phục, và một cặp gần nhau — hai trạng thái nguyên bào sợi, hai hướng biệt hóa đại thực bào — khó tách vì chữ ký chồng lấn. Tỉ lệ cũng nhạy với thành phần của chính tham chiếu và với số tế bào đóng góp cho mỗi loại.

## Chiều thêm vào không mua được gì

Bốn giới hạn vẫn còn. Lát mô là hai chiều và thường dày vài micromet, nên một cấu trúc ba chiều chỉ được lấy mẫu ở một mặt phẳng. Độ phân giải của mảng thô hơn một tế bào, nên việc gọi loại tế bào tại một điểm là suy luận chứ không phải quan sát. Bộ gene giới hạn phương pháp hình ảnh ở những gene được chọn trước thí nghiệm. Và mỗi lát là một mẫu sinh học: hai lát từ cùng một khối là lặp kỹ thuật, không phải donor độc lập, nên so sánh điều kiện vẫn cần nhiều cá thể.

Còn một cái giá dễ bỏ qua. Xử lý mô, cố định và nhuộm ảnh hưởng chất lượng RNA, và một lát trông đẹp dưới kính hiển vi vẫn có thể cho số đếm thấp trên mảng. Chúng tôi báo cáo số đếm theo điểm và tỉ lệ điểm dưới ngưỡng dùng được bên cạnh bản đồ không gian.

## Thực hành

Ví dụ trong kho solutions in một lát mô tổng hợp 36 điểm dưới dạng bản đồ chữ — mỗi điểm là một ký tự, quyết định bởi tổng số đếm và marker nào chiếm ưu thế — nên câu hỏi tính kề có thể xem trực tiếp mà không cần thư viện vẽ:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/single-cell-examples
pixi install
pixi run spatial
```

Kết quả mong đợi:

```text
spatial map ('.' low counts, 'M' LYZ-high, 'E' EPCAM-high):

    x0 x1 x2 x3 x4 x5
y5  M  M  M  E  E  E
y4  M  M  M  E  E  E
y3  M  M  M  E  E  E
y2  M  M  M  E  E  E
y1  M  M  M  E  E  E
y0  .  .  .  .  .  .

per-region summary:
region             spots mean_LYZ  mean_EPCAM mean_total
LYZ-high (M)          15       87           1        139
EPCAM-high (E)        15        1         102        148
low counts (.)         6        2           1         13
```

- Bản đồ là ký tự chứ không phải hình vẽ: vùng miên LYZ-cao ở x0–x2 và vùng biểu mô EPCAM-cao ở x3–x5 đọc được ngay trong terminal, và mỗi khẳng định đều truy ngược về một dòng của `data/spatial.csv`.
- Hàng dưới cùng có tổng số đếm 9–18 và được vẽ là `.`: một điểm dưới sàn số đếm không nhận lời gọi vùng — đúng bộ lọc chất lượng theo điểm trong bài, áp dụng trước khi đọc bất cứ sinh học nào từ lưới.
- Tính kề ở đây dễ thấy vì các vùng được dựng sẵn như vậy; với dữ liệu thật, cùng câu hỏi — hai quần thể này có kề nhau thường hơn ngẫu nhiên không — cần phép kiểm định hoán vị nêu ở trên.
- Chạy lại với `MIN_TOTAL` thấp hơn sẽ lấp hàng dưới cùng bằng marker đọc từ nhiễu — bản theo điểm của việc giải chập một điểm gần như không chứa mô.

Ví dụ đầy đủ, gồm các bảng dữ liệu và định nghĩa task chính xác, nằm tại [single-cell-examples](https://github.com/vieomics/solutions/tree/main/single-cell-examples).

## Trên nền tảng

Tham chiếu single-cell ghép cặp mà giải chập dựa vào thường được xử lý bằng `nf-core/scrnaseq`, pipeline lo barcode, căn chỉnh và kiểm soát chất lượng theo mẫu cho 10x và các hóa học tương đương ([nf-co.re/scrnaseq](https://nf-co.re/scrnaseq)). Tiền xử lý không gian phụ thuộc nền tảng và được chạy như một phân tích riêng, với tham chiếu và mô hình giải chập được ghi lại cùng nhau.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích single-cell trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Ståhl PL, Salmén F, Vickovic S và cộng sự (2016), *Science* 353(6294):78–82 — [doi:10.1126/science.aaf2403](https://doi.org/10.1126/science.aaf2403)
- Moncada R, Barkley D, Wagner F và cộng sự (2020), *Nature Biotechnology* 38:333–342 — [doi:10.1038/s41587-019-0392-8](https://doi.org/10.1038/s41587-019-0392-8)
- Palla G, Spitzer H, Klein M và cộng sự (2022), *Nature Methods* 19:171–178 — [doi:10.1038/s41592-021-01358-2](https://doi.org/10.1038/s41592-021-01358-2)
- Kleshchevnikov V, Shmatko A, Dann E và cộng sự (2022), *Nature Biotechnology* 40:661–671 — [doi:10.1038/s41587-021-01139-4](https://doi.org/10.1038/s41587-021-01139-4)
- Heumos L, Schaar AC, Lance C và cộng sự (2023), *Nature Reviews Genetics* 24:550–572 — [doi:10.1038/s41576-023-00586-w](https://doi.org/10.1038/s41576-023-00586-w)

- Ảnh bìa: [Histology of normal prostate](https://commons.wikimedia.org/wiki/File:Histology_of_normal_prostate.jpg) — Mikael Häggström, Wikimedia Commons, CC0
