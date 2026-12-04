---
slug: cnv-detection-basics
title: "Biến thể số bản sao từ reads ngắn: tín hiệu, công cụ gọi và giới hạn"
description: "Giải trình tự reads ngắn suy ra biến thể số bản sao một cách gián tiếp, từ độ sâu đọc, cặp read hoặc read tách. Bài viết mô tả ba tín hiệu, các giả định của công cụ gọi và lý do một lời gọi cần được xác nhận trước khi vào báo cáo."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/cnv-detection-basics-cover.jpg
---

:::info
Biến thể số bản sao (CNV) là sự tăng hoặc mất một đoạn DNA. Reads ngắn không đo số bản sao trực tiếp; chúng cung cấp tín hiệu độ sâu, cặp read và read tách để công cụ suy ra. Mỗi tín hiệu có độ phân giải và điểm mù khác nhau, và một lời gọi chỉ là giả thuyết cho đến khi được xác nhận bằng phương pháp độc lập.
:::

## Biến thể số bản sao là gì

CNV thường được định nghĩa là mất hoặc tăng đoạn lớn hơn 50 cặp base, dù array lâm sàng và pipeline giải trình tự phân giải các khoảng kích thước khác nhau. Chúng gồm mất đoạn, nhân đoạn và khuếch đại, có thể ở dòng mầm hoặc sinh dưỡng. Đảo đoạn hoặc chuyển đoạn cân bằng thay đổi cách sắp xếp hệ gen mà không đổi số bản sao, nên công cụ dựa trên độ sâu không thấy được dù đó là biến thể cấu trúc.

Trong ung thư, một vùng có thể có tổng số bản sao bằng tham chiếu mà vẫn bất thường vì một allele bị mất và allele còn lại được nhân lên; phương pháp dựa trên tổng độ sâu không phân biệt được các trạng thái đó nếu không có tần suất allele.

## Ba tín hiệu trong dữ liệu reads ngắn

Độ sâu đọc là tín hiệu trực tiếp nhất: số read căn chỉnh vào một vùng xấp xỉ tỉ lệ với số bản sao hiện có. Sau khi chuẩn hóa theo hàm lượng GC ([thiên lệch GC](/blogs/gc-content-pcr-bias)), khả năng ánh xạ và hiệu quả thu giữ, mất đoạn hiện ra như một cú giảm và nhân đoạn như một cú tăng. Độ phân giải của độ sâu phụ thuộc độ phủ: exome cho một hoặc vài vùng đích mỗi exon, còn WGS cho độ phủ gần liên tục.

Cặp read thêm tín hiệu thứ hai. Khi khoảng cách giữa hai read lớn hơn hoặc nhỏ hơn dự kiến, hoặc hướng của chúng sai, cặp read có thể bắc qua một mất đoạn, nhân đoạn hoặc đảo đoạn. Read tách thêm tín hiệu thứ ba: một read căn chỉnh thành hai phần qua điểm gãy có thể định vị điểm gãy đến từng cặp base. Vì vậy công cụ dùng cặp read và read tách tốt hơn ở điểm gãy, còn công cụ dựa trên độ sâu tốt hơn ở việc đo số bản sao của một đoạn.

![Reads căn chỉnh vào tham chiếu cho thấy dấu hiệu số đếm read, cặp read và split read của mất đoạn, chèn đoạn, đảo đoạn và lặp song song](./imgs/sv-signatures-read-count-pairs-split.jpg)

*Hình — Dấu hiệu mà các tín hiệu short-read để lại cho bốn lớp biến thể cấu trúc. Hàng là mất đoạn (A), chèn trình tự mới (B), đảo đoạn (C) và lặp song song (D); cột là số đếm read (RC), cặp read (RP), split read (SR) và lắp ráp de novo (AS). Số đếm read thay đổi mức của cả một đoạn, còn cặp read và split read đánh dấu điểm nối, nên công cụ dựa trên độ sâu đo số bản sao còn công cụ dựa trên cặp read hoặc split read định vị breakpoint. Từ [Tattini và cộng sự (2015)](https://doi.org/10.3389/fbioe.2015.00092), *Frontiers in Bioengineering and Biotechnology*, CC BY 4.0; tệp qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Signatures_of_SVs_in_various_detection_methods.jpg).*

| Tín hiệu | Đo điều gì | Độ phân giải điển hình | Điểm mù chính |
|---|---|---|---|
| Độ sâu đọc | Số bản sao so với tham chiếu | Mức exon hoặc kilobase, tùy thiết kế | Sự kiện cân bằng, độ tinh khiết thấp, thể khảm mức thấp |
| Cặp read | Khoảng cách và hướng của cặp read | Điểm gãy gần đúng | Sự kiện nhỏ, vùng lặp, độ phủ thấp |
| Read tách | Điểm gãy căn chỉnh | Từng cặp base, khi có read bắc qua | Cần độ phủ qua điểm nối |

*Bảng 1 — Các tín hiệu dùng để suy ra biến thể số bản sao và cấu trúc từ reads ngắn.*

## Công cụ gọi và các giả định

Công cụ dựa trên độ sâu như CNVkit mô hình hóa độ phủ so với tham chiếu và được dùng rộng rãi cho exome và panel. GATK gCNV xây dựng mô hình độ sâu ở mức nhóm và dành cho gọi biến thể dòng mầm. CNVnator dùng độ sâu từ WGS. Công cụ dùng cặp read và read tách như Delly và Manta phát hiện mất đoạn, nhân đoạn, đảo đoạn và chuyển đoạn.

Mỗi công cụ giả định một điều gì đó về mẫu. Công cụ gọi dòng mầm giả định hệ gen lưỡng bội và một tham chiếu phù hợp; công cụ gọi khối u cần mẫu bình thường ghép cặp hoặc panel mẫu bình thường để tách thay đổi sinh dưỡng khỏi biến thể dòng mầm và nhiễu kỹ thuật. Số bản sao tuyệt đối trong khối u còn cần ước lượng độ tinh khiết và bội thể. Một công cụ báo tỉ lệ log2 chưa báo số bản sao cho đến khi các bước đó hoàn tất.

## Những điểm công cụ thất bại

Khả năng ánh xạ là ràng buộc đầu tiên. Đoạn nhân bản phân đoạn, vùng lặp quanh tâm động và trình tự độ phức tạp thấp hút reads từ nhiều locus, làm độ sâu và điểm gãy không đáng tin. Vùng giàu GC hoặc giàu AT có độ phủ không đều. Trong dữ liệu exome, mất đoạn xóa một exon có thể hiện ra như giảm độ sâu, nhưng nhân đoạn nhỏ trong exon thường không, và điểm gãy hiếm khi được phân giải.

Mẫu khối u thêm độ tinh khiết, tính không đồng nhất và bội thể. Một mất đoạn dưới dòng ở mẫu có 30% tế bào u tạo ra thay đổi độ sâu nhỏ, có thể dưới ngưỡng của công cụ. Mẫu FFPE gây đứt gãy và tạo tác khử amin có thể trông như tăng hoặc mất đoạn. Trong huyết tương, tỉ lệ khối u có thể thấp đến mức CNV không thấy được ở độ sâu tiêu chuẩn.

## Xác nhận trước khi báo cáo

Array nhiễm sắc thể vẫn là xét nghiệm đầu tay cho chậm phát triển và dị tật bẩm sinh, đồng thời là kiểm tra độc lập hữu ích cho CNV lớn. MLPA và PCR định lượng có thể xác nhận một mất đoạn hoặc nhân đoạn ở mức exon cụ thể. Giải trình tự reads dài ngày càng được dùng cho tái sắp xếp phức tạp và vùng giàu trình tự lặp.

Báo cáo nên nêu hệ tham chiếu, công cụ và phiên bản, tọa độ và kích thước, số bản sao ước tính, các chỉ số chất lượng và việc lời gọi đã được xác nhận hay chưa. Phân loại theo tiêu chuẩn kỹ thuật ACMG/ClinGen và phụ thuộc nội dung gene, kiểu di truyền và kiểu hình. Một thay đổi độ sâu ở một exon chưa đủ để kết luận, đặc biệt khi exon giàu GC hoặc độ phủ thấp.

## Thực hành

Ví dụ đọc tám đoạn nhỏ từ proband và cả hai cha mẹ, biến số bản sao thành lời gọi DEL/DUP, và đo mức độ đoạn của cha mẹ chồng lên lời gọi cùng loại của proband.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run cnv
```

Dự kiến — mỗi đoạn một dòng:

| SAMPLE | LOCUS | SIZE_kb | CN | CALL | OVERLAP_WITH_PROBAND |
|---|---|---|---|---|---|
| proband | chr1:100000-135000 | 35.0 | 1 | DEL | proband |
| proband | chr1:500000-560000 | 60.0 | 3 | DUP | proband |
| proband | chr2:200000-245000 | 45.0 | 1 | DEL | proband |
| proband | chr3:800000-810000 | 10.0 | 3 | DUP | proband |
| father | chr1:105000-130000 | 25.0 | 1 | DEL | 100% (25 kb, DEL) |
| father | chr2:200000-245000 | 45.0 | 1 | DEL | 100% (45 kb, DEL) |
| mother | chr3:800000-808000 | 8.0 | 3 | DUP | 100% (8 kb, DUP) |
| mother | chr5:400000-460000 | 60.0 | 1 | DEL | none |

*Dự kiến của `pixi run cnv` — các overlap chỉ tính cùng nhiễm sắc thể, cùng loại; `none` nghĩa là không có sự kiện chung.*

- Số bản sao đơn giản đã cho lời gọi: 1 là mất đoạn, 3 là nhân đoạn, và proband mang bốn lời gọi.
- Ba sự kiện của proband được bao phủ hoàn toàn bởi một đoạn của cha mẹ cùng loại — sự kiện kế thừa; đoạn nhân chr1:500000 của proband không khớp cha mẹ nào và là ứng cử viên de novo.
- Overlap chỉ được so giữa các đoạn cùng loại trên cùng nhiễm sắc thể, nên mất đoạn chr5 của mẹ được báo là `none` chứ không bị ghép với các đoạn nhân của proband.
- Overlap 100% ở đây là kiểm tra sổ sách, không phải xác nhận: điểm gãy thực tế không chính xác, và báo cáo lâm sàng vẫn cần xác nhận chéo (orthogonal).

Ví dụ đầy đủ: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## Trên nền tảng

`nf-core/sarek` gồm CNVkit cho phân tích số bản sao dựa trên độ sâu và Manta hoặc Delly cho biến thể cấu trúc, tùy cấu hình, nên các lời gọi được tạo cùng bước gọi biến thể nhỏ. Pipeline được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích; kết quả vẫn cần được xem xét, lọc theo dữ liệu quần thể và xác nhận độc lập trước khi diễn giải lâm sàng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Talevich và cộng sự (2016), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1004873](https://doi.org/10.1371/journal.pcbi.1004873)
- Rausch và cộng sự (2012), *Bioinformatics* — [doi:10.1093/bioinformatics/bts378](https://doi.org/10.1093/bioinformatics/bts378)
- Zhao và cộng sự (2013), *BMC Bioinformatics* — [doi:10.1186/1471-2105-14-S11-S1](https://doi.org/10.1186/1471-2105-14-S11-S1)
- Miller và cộng sự (2010), *American Journal of Human Genetics* — [doi:10.1016/j.ajhg.2010.04.006](https://doi.org/10.1016/j.ajhg.2010.04.006)
- Riggs và cộng sự (2020), *Genetics in Medicine* — [doi:10.1038/s41436-019-0686-8](https://doi.org/10.1038/s41436-019-0686-8)
