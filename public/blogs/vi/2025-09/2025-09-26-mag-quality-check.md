---
slug: mag-quality-check
title: "Đánh giá một MAG: độ đầy đủ, nhiễm tạp và độ phân giải chủng"
description: "Độ đầy đủ và nhiễm tạp là ước lượng từ gene chỉ thị, và chúng không phản ánh hỗn hợp chủng. Bài viết mô tả cách đọc các con số này, ngưỡng chúng tôi áp dụng và khi nào một MAG cần xem kỹ hơn."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/mag-quality-check-cover.jpg
---

:::info
Metagenome-assembled genome là bản nháp, và hai con số chính của nó, độ đầy đủ và nhiễm tạp, là ước lượng từ gene bảo tồn chứ không phải đo lường trực tiếp. Các ước lượng hữu ích để sàng lọc và so sánh bin, nhưng nói rất ít về độ phân giải chủng. Bài viết mô tả cách chúng tôi đọc các con số, nơi chúng gây hiểu nhầm, và những gì cần kiểm tra thêm trước khi dùng một MAG.
:::

## Hai con số từ gene chỉ thị

CheckM ước tính độ đầy đủ từ phần gene chỉ thị một bản sao được mong đợi mà bin chứa, và nhiễm tạp từ số gene đó xuất hiện nhiều hơn một lần. Tập gene chỉ thị được chọn theo dòng tiến hóa, mà dòng này cũng được suy ra từ chính các gene đó. CheckM2 thay bước đếm gene bằng mô hình học máy huấn luyện trên genome hoàn chỉnh, chạy nhanh hơn trên tập hợp lớn, nhưng vẫn dự đoán hai đại lượng đó.

Không giá trị nào là phép đo genome. Độ đầy đủ 95% nghĩa là 95% tập gene chỉ thị mong đợi được tìm thấy, không phải 95% genome có mặt. Khác biệt này quan trọng với dòng tiến hóa mới, nơi tập gene chỉ thị có thể chưa đầy đủ.

## Nơi các con số gây hiểu nhầm

Một số tình huống tạo ra con số trông tốt hơn hoặc xấu hơn bin thực sự. Một ngành mới không có tham chiếu gần có thể thiếu những gene chỉ thị mà tập chỉ thị không bao gồm, và độ đầy đủ bị đánh giá thấp. Một bin ghép từ hai chủng gần nhau có thể mang gene chỉ thị trùng lặp và bị gọi là nhiễm tạp, trong khi vấn đề thật là hai quần thể đã bị gộp. Bin rất nhỏ và bin từ quần thể có độ phong phú thấp không ổn định, vì vài ánh xạ sai có thể làm thay đổi cả hai giá trị.

CheckM2 được huấn luyện trên genome hoàn chỉnh và có thể kém tin cậy hơn trên dữ liệu rất khác biệt hoặc giàu sinh vật nhân thực. Vì vậy chúng tôi xem hai con số như bộ lọc đầu tiên, rồi kiểm tra kích thước genome, hàm lượng G+C, gene rRNA và tRNA, và số contig trước khi quyết định.

## Độ phân giải chủng và ý nghĩa của nhiễm tạp

Nhiễm tạp theo cách hiểu của CheckM là gene chỉ thị trùng lặp. Điều này có thể phản ánh DNA từ sinh vật khác, nhưng cũng có thể phản ánh biến thiên chủng trong một quần thể. Hai vấn đề không giống nhau: DNA ngoại lai thay đổi nội dung genome, còn biến thiên chủng nghĩa là bin là đồng thuận của nhiều genome gần nhau.

Công cụ mức chủng giúp phân biệt. inStrain ánh xạ read vào MAG và báo cáo đa dạng nucleotide trong quần thể cùng mức liên kết, còn StrainPhlAn so sánh gene chỉ thị giữa các mẫu để theo dõi chủng theo thời gian. Khi một bin có tính không đồng nhất cao, chúng tôi kiểm tra độ phủ và biến thể nucleotide đơn trước khi gắn nhãn nhiễm tạp. Trong nhiều trường hợp, mô tả phù hợp là genome quần thể có đa dạng vi mô, không phải một bin thất bại.

## Ngưỡng và cách báo cáo

Chuẩn MIMAG định nghĩa bản nháp chất lượng cao là độ đầy đủ ít nhất 90%, nhiễm tạp tối đa 5%, có gene rRNA và ít nhất 18 tRNA. Chất lượng trung bình là độ đầy đủ ít nhất 50% và nhiễm tạp dưới 10%. Đây là quy ước để báo cáo, không phải bảo đảm genome hoàn chỉnh về mặt sinh học.

![Độ đầy đủ vẽ theo độ tinh khiết cho một tập hợp MAG, tô màu theo nhóm chất lượng, với kích thước điểm thể hiện kích thước genome](./imgs/mag-quality-completeness-purity.jpg)

*Hình 1 — Hai con số chính trong một mặt phẳng: độ đầy đủ theo độ tinh khiết (một trừ nhiễm tạp), với các nhóm chất lượng đặt trên cùng hệ trục. Từ Cansdale A và Chong JPJ, "MAGqual: a stand-alone pipeline to assess the quality of metagenome-assembled genomes", *Microbiome* 12 (2024), Hình 2, CC BY 4.0, [PMC11533350](https://pmc.ncbi.nlm.nih.gov/articles/PMC11533350/figure/Fig2/); không chỉnh sửa.*

| Kiểm tra | Điều nó cho biết | Sai sót thường gặp |
|---|---|---|
| Độ đầy đủ | Tỉ lệ gene chỉ thị mong đợi được tìm thấy | Bị đánh giá thấp ở dòng mới |
| Nhiễm tạp | Gene chỉ thị trùng lặp trong bin | Hỗn hợp chủng bị đọc thành DNA ngoại lai |
| Kích thước genome và G+C | Tính nhất quán với dòng tiến hóa | Bin ghép vẫn có thể trông hợp lý |
| rRNA và tRNA | Mức thu hồi operon ribosome | Thường vắng trong bin từ short read |
| Không đồng nhất chủng | Biến thiên trong quần thể | Bị gộp bởi lắp ráp đồng thuận |

*Bảng 1 — Các bước kiểm tra chất lượng chúng tôi báo cáo cho một MAG, và điều mỗi bước có thể bỏ sót.*

## Thực hành

Độ đầy đủ và nhiễm tạp là hai phép chia trên cùng một tập gene chỉ thị. Ví dụ chấm điểm năm bin mô hình từ số đếm gene chỉ thị, áp dụng ngưỡng MIMAG, và thêm một ghi chú về hình dạng của các gene chỉ thị trùng lặp.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run qc
```

Kết quả dự kiến:

```text
bin	completeness_pct	contamination_pct	quality	notes
MAG_A	96.2	0.96	high	duplicates with coherent coverage: check for strain mixture
MAG_C	92.3	8.65	medium	duplicates with coherent coverage: check for strain mixture
MAG_E	90.4	2.88	high	duplicates with discordant coverage: possible foreign DNA
MAG_B	57.7	1.92	medium	duplicates with coherent coverage: check for strain mixture; no rRNA operon; few tRNAs
MAG_D	28.8	0.00	low	no rRNA operon; few tRNAs; below medium quality
```

- MAG_A đạt chất lượng cao trọn vẹn, và ngay cả một gene chỉ thị trùng của nó cũng đáng nhìn một lần: nhiễm tạp theo nghĩa CheckM là gene chỉ thị trùng, không phải một phán quyết.
- MAG_C trông mạnh về độ đầy đủ (92,3%) nhưng không qua mốc nhiễm tạp 5%. Gene chỉ thị trùng của nó có độ phủ đồng nhất — một hỗn hợp chủng chứ không phải DNA ngoại lai, và mô tả trung thực là genome quần thể có đa dạng vi mô.
- MAG_E qua MIMAG về con số, nhưng các bản sao trùng của nó không đồng nhất và 1,23 Mb là nhỏ so với một genome: bậc chất lượng là điểm khởi đầu, và các ghi chú đi cùng nó vào báo cáo.
- MAG_D thất bại về độ đầy đủ (28,8%) và cả các kiểm tra rRNA, tRNA: ở trạng thái này bin cần được tinh chỉnh hoặc bỏ đi, không nên báo cáo như một genome.

Ví dụ đầy đủ: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## Trên nền tảng

Đánh giá chất lượng MAG chạy trong [nf-core/mag](https://nf-co.re/mag), báo cáo giá trị CheckM và CheckM2 cùng thống kê lắp ráp và phân loại. Trên Omicslab, báo cáo chất lượng được lưu với bin và tham số của nó, để một MAG có thể được xem lại nếu tập gene chỉ thị hoặc cơ sở dữ liệu tham chiếu thay đổi.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích metagenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Parks DH và cộng sự (2015), *Genome Research* 25(7):1043–1055 — [doi:10.1101/gr.186072.114](https://doi.org/10.1101/gr.186072.114)
- Bowers RM và cộng sự (2017), *Nature Biotechnology* 35(8):725–731 — [doi:10.1038/nbt.3893](https://doi.org/10.1038/nbt.3893)
- Chklovski A và cộng sự (2023), *Nature Methods* 20(8):1203–1212 — [doi:10.1038/s41592-023-01940-w](https://doi.org/10.1038/s41592-023-01940-w)
- Olm MR và cộng sự (2021), *Nature Biotechnology* 39(6):727–736 — [doi:10.1038/s41587-020-00797-0](https://doi.org/10.1038/s41587-020-00797-0)
- Beghini F và cộng sự (2021), *eLife* 10:e65088 — [doi:10.7554/eLife.65088](https://doi.org/10.7554/eLife.65088)
