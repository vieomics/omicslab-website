---
slug: msi-detection
title: "Bất ổn microsatellite từ dữ liệu giải trình tự"
description: "Bất ổn microsatellite được ước lượng từ dữ liệu giải trình tự khối u bằng cách so sánh phân bố độ dài allele tại các vị trí microsatellite như thế nào, MSIsensor, MANTIS và mSINGS đo gì, và ngưỡng của chúng đến từ đâu."
authors: [vieomics]
tags: [cancer-genomics, article]
image: ./imgs/msi-detection-cover.jpg
---

:::info
Bất ổn microsatellite (MSI) là kiểu hình siêu đột biến do sự thiếu hụt hệ thống sửa sai khớp (mismatch repair) gây ra, hiện trong dữ liệu giải trình tự dưới dạng thay đổi độ dài tích lũy tại các vị trí repeat. Các xét nghiệm cổ điển đo nó bằng một panel PCR nhỏ và nhuộm miễn dịch protein; giải trình tự cho phép ước lượng cùng kiểu hình từ dữ liệu khối u–mô bình thường đã dùng để gọi biến thể. Bài viết này mô tả các bộ ước lượng dựa trên trình tự đo gì và ngưỡng của chúng đến từ đâu.
:::

## Vì sao repeat không ổn định

Trong quá trình sao chép DNA, polymerase có thể trượt trên các repeat song điệu ngắn — nhất là chuỗi mono- và di-nucleotide — chèn hoặc xóa vài đơn vị repeat. Con đường sửa sai khớp thường sửa các lỗi này. Khi con đường đó bị tắt, chẳng hạn do mất cả hai allele một gene MMR, lỗi tích lũy và khối u hiện một phân bố độ dài repeat bị thay đổi: kiểu hình MSI. Khối u MSI-H mang gánh đột biến tổng thể cao, và đó là một trong những lý do kiểu hình này được theo dõi trong nghiên cứu ung thư.

## Từ panel PCR đến đếm trên toàn genome

Hai xét nghiệm phòng thí nghiệm cổ điển là MSI-PCR trên một panel nhỏ các chỉ dấu khuyến nghị, và nhuộm miễn dịch hóa học các protein sửa sai khớp. Cả hai đều đã được chuẩn hóa, nhưng chúng chỉ nhìn một ít vị trí và tín hiệu protein là gián tiếp. Các phương pháp giải trình tự đi một đường khác: quét nhiều vị trí microsatellite trên genome hoặc panel, rồi so sánh phân bố độ dài allele giữa khối u và mô bình thường, hoặc so với một đường cơ sở đã học. Sự bất ổn hiện lên dưới dạng dịch chuyển có hệ thống của các phân bố đó, được tóm thành một điểm số cho mỗi mẫu.

## Các công cụ đo gì

| Công cụ | Dữ liệu vào | Cơ sở của điểm số | Báo cáo điển hình |
|---|---|---|---|
| mSINGS | Khối u, WES/WGS | Lệch số read tại vị trí homopolymer và microsatellite so với đường cơ sở | Phân loại nhị phân MSI |
| MSIsensor | Cặp khối u–mô bình thường | Phân bố độ dài allele từng vị trí so giữa hai mẫu | Phần trăm vị trí bất ổn |
| MANTIS | Cặp khối u–mô bình thường | Khoảng cách trung bình giữa các phân bố độ dài allele trên nhiều vị trí | Điểm liên tục, cắt tại một ngưỡng |

*Bảng 1 — Ba bộ ước lượng MSI dựa trên trình tự và tín hiệu chúng sử dụng.*

mSINGS được phát triển cho trường hợp không có mô bình thường đi kèm, dùng đường cơ sở học từ nhiều mẫu. MSIsensor và MANTIS dùng mô bình thường làm đường cơ sở sai sót và so phân bố độ dài theo từng vị trí. Trong một nghiên cứu trên 458 cặp mô bình thường–khối u thuộc sáu loại ung thư, nhóm phát triển MANTIS báo cáo độ nhạy 97,18% và độ đặc hiệu 99,68% tại ngưỡng họ chọn, cùng độ chính xác cao hơn hai công cụ so sánh trong điều kiện được thử — đó là các con số từ một lần đánh giá, không phải hứa hẹn cho bộ dữ liệu khác.

## Ngưỡng gắn với từng cohort

Phân bố điểm số của nhóm MSI-high và nhóm ổn định microsatellite chồng lấn ở mức phụ thuộc loại khối u, số vị trí được xét và độ sâu giải trình tự. Ngưỡng MANTIS thường được trích dẫn là 0,4, được chọn trên chính dữ liệu của nghiên cứu đó; các panel và xét nghiệm khác cho ra ngưỡng cắt khác, vì vậy ngưỡng công bố là điểm khởi đầu chứ không phải hằng số. Trên một bộ dữ liệu mới, ngưỡng cần được kiểm tra với các đối chứng — ví dụ các ca thiếu hụt MMR đã biết — trước khi kết quả được diễn giải.

## Vài lưu ý thực tế

Ba đặc điểm của dữ liệu quan trọng hơn việc chọn công cụ. Thứ nhất, mô bình thường đi kèm cho bộ ước lượng một đường cơ sở theo từng bệnh nhân; gọi chỉ từ khối u là khả thi nhưng kém bền hơn. Thứ hai, panel hoặc xét nghiệm phải chứa đủ vị trí microsatellite có thông tin — cùng nghiên cứu đó cho thấy độ chính xác giảm khi các vị trí bị bỏ bớt. Thứ ba, các đặc điểm chất lượng như hư hại do FFPE làm dịch phân bố độ dài và có thể trông giống bất ổn, nên chất lượng mẫu đáng được xem lại trước khi tin một điểm số nằm gần ngưỡng.

## Thực hành

Trang IGV Web từ ví dụ giãn nở lặp lại cũng có preset BAT-25. Trang stream alignment GIAB HG002 của Illumina, MGI/BGI, ONT và PacBio qua HTTPS; chỉ index BAM và các read trong vùng đang xem được tải.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/repeat-expansion-igv
pixi install
pixi run serve
```

Mở `http://localhost:8000/?locus=chr4:55,598,000-55,598,100`:

![IGV Web tại locus MSI BAT-25 với bốn công nghệ giải trình tự](./imgs/repeat-expansion-igv-bat25.png)

*Hình — BAT-25 trong IGV Web. Đoạn T nằm phía trên các track; bốn công nghệ cho thấy cùng một đoạn lặp được phủ thế nào. GIAB HG002 là mẫu đối chứng bình thường nên đoạn ổn định — thay URL BAM/BAI bằng mẫu khối u để xem marker bất ổn.*

Điểm chính là cách xem bằng chứng: độ dài read, độ dài đoạn lặp và phân bố alignment trên đoạn lặp đều nhìn thấy trước khi tin vào bất kỳ caller nào. Cùng trang nhận marker MSI khác qua tham số `locus`.

Ví dụ đầy đủ: [repeat-expansion-igv](https://github.com/vieomics/solutions/tree/main/repeat-expansion-igv).

## Trên nền tảng

`nf-core/sarek` có bước ước lượng MSI ngay trong gọi biến thể: MSIsensorpro cho cặp khối u–mô bình thường và MSIsensor2 cho mẫu chỉ có khối u, được chọn bằng `--tools`. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và các tệp điểm MSI được trả về cùng với VCF.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích cancer genomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Niu và cộng sự (2014), *Bioinformatics* — [doi:10.1093/bioinformatics/btt755](https://doi.org/10.1093/bioinformatics/btt755)
- Kautto và cộng sự (2017), *Oncotarget* — [doi:10.18632/oncotarget.13918](https://doi.org/10.18632/oncotarget.13918)
- Salipante và cộng sự (2014), *Clinical Chemistry* — [doi:10.1373/clinchem.2014.223677](https://doi.org/10.1373/clinchem.2014.223677)
- Baudrin và cộng sự (2018), *Frontiers in Oncology* — [doi:10.3389/fonc.2018.00621](https://doi.org/10.3389/fonc.2018.00621)
