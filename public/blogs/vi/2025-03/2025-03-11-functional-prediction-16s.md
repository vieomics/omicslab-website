---
slug: functional-prediction-16s
title: "Dự đoán chức năng từ 16S: PICRUSt2 và Tax4Fun2 giả định điều gì"
description: "Các công cụ như PICRUSt2 và Tax4Fun2 suy ra nội dung gene từ dữ liệu marker gene. Bài viết giải thích những giả định phía sau phép suy luận, chỗ thường sai và cách báo cáo chức năng dự đoán mà không coi đó là phép đo."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/functional-prediction-16s-cover.jpg
---

:::info
Nghiên cứu 16S cho biết sinh vật nào có mặt, không cho biết chúng đang làm gì. PICRUSt2 và Tax4Fun2 lấp khoảng trống đó bằng cách suy ra nội dung gene từ taxonomy, và các bảng pathway thu được thường được đọc như thể là kết quả đo. Bài viết mô tả những giả định mà hai công cụ dựa vào, điều kiện nào thì phép suy luận dễ bảo vệ hơn, và cách chúng tôi báo cáo chức năng dự đoán khi chưa có dữ liệu shotgun.
:::

## Vì sao phải dự đoán chức năng

Giải trình tự amplicon rẻ, phù hợp với mẫu bị phân hủy hoặc sinh khối thấp, và có thể chạy hàng trăm mẫu trong một lần. Metagenomics shotgun trả lời câu hỏi chức năng trực tiếp hơn nhưng tốn kém hơn mỗi mẫu và mất độ nhạy với taxon có độ phong phú thấp. Khi ngân sách chỉ cho phép một hướng, bảng chức năng dự đoán đôi khi là góc nhìn chức năng duy nhất có được, miễn là người đọc được cho biết bảng đó đang đỡ loại phát biểu nào.

## Giả định làm nên phương pháp

Cả hai công cụ giả định rằng có thể dự đoán nội dung gene từ taxonomy, vì các sinh vật gần nhau thường mang bộ gene tương tự. Điều này đúng tương đối ở mức ngành và họ với các chức năng chuyển hóa cốt lõi và gene housekeeping. Nó đúng ít hơn nhiều với gene phụ trợ: yếu tố độc lực, gene kháng kháng sinh, transporter đặc thù ổ sinh thái và chuyển hóa thứ cấp có thể khác đáng kể giữa các chủng cùng loài. Vì vậy dự đoán mạnh nhất khi câu hỏi rộng và yếu nhất đúng ở chỗ sinh học thú vị thường nằm.

## Công cụ làm gì

PICRUSt2 đặt trình tự amplicon vào một cây phát sinh tham chiếu rồi dùng dự đoán trạng thái ẩn để suy ra số bản sao họ gene cho từng trình tự được đặt, sau đó cộng dồn thành pathway. Tax4Fun2 đi đường khác: với mỗi amplicon, công cụ tìm bộ genome tham chiếu gần nhất bằng gióng hàng và dùng hồ sơ chức năng của genome đó làm đại diện, kèm một ước lượng riêng về mức độ bộ tham chiếu bao phủ quần xã.

Hai cách cùng phụ thuộc vào các bộ genome tham chiếu có mặt tại thời điểm huấn luyện. Một taxon không có họ hàng đã giải trình tự sẽ không đóng góp gì, hoặc đóng góp hồ sơ của một họ hàng xa, và cả hai khả năng đều không hiện ra trong bảng pathway cuối cùng nếu không chủ động tìm.

| Cách tiếp cận | Đầu vào | Đầu ra | Giả định trung tâm |
|---|---|---|---|
| PICRUSt2 | Bảng ASV kèm trình tự đại diện | Số bản sao họ gene và pathway dự đoán | Nội dung gene được bảo tồn dọc cây tham chiếu |
| Tax4Fun2 | Bảng OTU kèm trình tự đại diện | Hồ sơ ortholog KEGG và pathway dự đoán | Genome tham chiếu gần nhất đại diện cho nội dung chức năng của amplicon |
| Metagenomics shotgun | Đoạn đọc | Độ phong phú gene đo được | Đoạn đọc khớp với gene thực sự có mặt |

*Bảng 1 — Hồ sơ chức năng dự đoán và hồ sơ đo được dựa trên hai loại bằng chứng khác nhau.*

## Những chỗ suy luận đứt gãy

Kiểu thất bại thứ nhất là tính mới. Ở đất, trầm tích biển và quần xã cộng sinh với vật chủ, phần lớn taxon không có đại diện đã nuôi cấy hoặc đã giải trình tự, và dự đoán lặng lẽ mượn genome gần nhất đang có. Kiểu thứ hai là biến thiên giữa các chủng, thứ mà phương pháp làm việc ở mức chi không nhìn thấy. Kiểu thứ ba là môi trường: một công cụ huấn luyện chủ yếu trên genome người được áp lên mẫu vùng rễ, và độ bao phủ tham chiếu giảm xuống.

Sun và cộng sự đã so hồ sơ dự đoán với hồ sơ đo được trên nhiều loại mẫu và thấy độ chính xác thay đổi theo môi trường và theo nhóm chức năng, có nhóm cho kết quả kém. Kết quả đó không phủ định công cụ, nhưng là lý do để báo cáo cả độ chính xác của dự đoán mỗi khi có bộ dữ liệu shotgun tương ứng.

![Hồ sơ chức năng dự đoán được so với hồ sơ đo được như thế nào: giải trình tự metagenome shotgun và các công cụ dự đoán được xử lý theo cùng cách, mức ý nghĩa nhóm-đối-nhóm giữa hai hướng được tương quan bằng Spearman, và rho của P-value suy luận được báo cáo cho PICRUSt1, PICRUSt2 và Tax4Fun trên bảy bộ dữ liệu, kèm biểu đồ tán xạ dự đoán-versus-metagenome cho ba bộ](./imgs/prediction-vs-measurement-sun2020.jpg)

*Hình 1 — Dự đoán đối chiếu với đo được, và chỗ đồng thuận yếu đi: cùng một bộ dữ liệu đi qua cả hai hướng, với rho của P-value suy luận cho PICRUSt1, PICRUSt2 và Tax4Fun thay đổi theo loại mẫu. Từ Sun S, Jones RB và Fodor AA, "Inference-based accuracy of metagenome prediction tools varies across sample types and functional categories", *Microbiome* 8 (2020), Hình 3, CC BY 4.0, [PMC7118876](https://pmc.ncbi.nlm.nih.gov/articles/PMC7118876/figure/Fig3/); không chỉnh sửa.*

## Báo cáo một dự đoán

Chúng tôi mô tả các đầu ra này là tiềm năng chức năng dự đoán, không bao giờ là hoạt động hay dòng chuyển hóa. Phần phương pháp nêu tên công cụ và phiên bản, cơ sở dữ liệu hoặc tập huấn luyện, loại feature đầu vào, và điểm lân cận gần nhất có trọng số nếu công cụ báo cáo. Khi có bộ dữ liệu shotgun từ cùng mẫu, chúng tôi so hai bên và báo mức đồng thuận thay vì chọn kết quả thuận tiện hơn. Phát biểu về việc quần xã đang làm gì cần dữ liệu biểu hiện hoặc chất chuyển hóa, và ngay cả khi có, bước từ tiềm năng sang hoạt động vẫn là suy luận.

## Thực hành

Một bảng pathway dự đoán là độ phong phú taxon nhân với nội dung gene được giả định. Ví dụ giữ sáu amplicon và một bảng nhỏ genus-to-pathway, trong đó một genus mượn hồ sơ của họ hàng gần nhất và một genus không có tham chiếu nào.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run picrust
```

Kết quả dự kiến:

```text
reads in ASV table	3750
covered by reference	3600	96.0%
  via borrowed profile	400	11.1% of covered
no reference, dropped	150	4.0%

pathway	predicted_copies	borrowed_pct	taxa
Glycolysis I	42000	11.4	Bacteroides,Enterobacter<-Escherichia,Escherichia,Lactobacillus,Salmonella
Lipopolysaccharide biosynthesis	21600	0.0	Escherichia
TCA cycle VIII	19200	16.7	Enterobacter<-Escherichia,Escherichia,Salmonella
Flagellar assembly	17600	0.0	Salmonella
Starch and sucrose metabolism	12600	0.0	Bacteroides
Pentose phosphate pathway	2700	0.0	Lactobacillus
# dropped: Cloacibacillus carries 150 reads (4.0%) and no reference row
```

- Chuyển hóa cốt lõi là phần ổn định của giả định: Glycolysis I tổng cộng 42.000 bản sao dự đoán, và chỉ 11,4% trong đó đến từ hồ sơ Enterobacter mượn của Escherichia.
- Flagellar assembly và sinh tổng hợp LPS chỉ tồn tại với các genus có dòng trực tiếp. Chức năng phụ trợ là chỗ giả định yếu nhất, và không có gì trong bảng cảnh báo khoảng trống đó.
- Cloacibacillus mang 150 đoạn đọc (4,0%) và không có dòng tham chiếu, nên không đóng góp vào pathway nào — dự đoán lặng lẽ bỏ đi thay vì thừa nhận, và chỉ chú thích cuối mới nói điều đó.
- Mọi con số ở đây là tiềm năng chức năng, không phải hoạt động: không dòng nào khẳng định quần xã biểu hiện pathway này, và cần một hồ sơ shotgun để kiểm tra.

Ví dụ đầy đủ: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## Trên nền tảng

Bước xử lý amplicon để làm đầu vào cho PICRUSt2 chạy qua [nf-core/ampliseq](https://nf-co.re/ampliseq), quy trình tạo bảng ASV và trình tự đại diện mà công cụ cần. Khi dự án có thể giải trình tự shotgun, [nf-core/taxprofiler](https://nf-co.re/taxprofiler) cung cấp hồ sơ phân loại và chức năng đo được, và chúng tôi dùng bảng dự đoán chỉ để đối chiếu.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích microbiome trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Langille MGI và cộng sự (2013), *Nature Biotechnology* 31(9):814–821 — [doi:10.1038/nbt.2676](https://doi.org/10.1038/nbt.2676)
- Douglas GM và cộng sự (2020), *Nature Biotechnology* 38(6):685–688 — [doi:10.1038/s41587-020-0548-6](https://doi.org/10.1038/s41587-020-0548-6)
- Wemheuer F và cộng sự (2020), *Environmental Microbiome* 15:11 — [doi:10.1186/s40793-020-00358-7](https://doi.org/10.1186/s40793-020-00358-7)
- Sun S, Jones RB, Fodor AA (2020), *Microbiome* 8:46 — [doi:10.1186/s40168-020-00815-y](https://doi.org/10.1186/s40168-020-00815-y)
