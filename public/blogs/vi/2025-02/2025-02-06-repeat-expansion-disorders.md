---
slug: repeat-expansion-disorders
title: "Rối loạn giãn nở trình tự lặp lại từ reads ngắn: pipeline hiện tại thấy được gì"
description: "Giãn nở trình tự lặp lại song song gây ra danh sách ngày càng dài các rối loạn thần kinh, nhưng giải trình tự reads ngắn gặp khó khi đoạn lặp dài hoặc giàu GC. Bài viết giải thích lý do, mô tả cách các công cụ đồ thị trình tự như ExpansionHunter thu hồi một phần khoảng trống, và ghi nhận những nơi PCR hoặc reads dài vẫn cần thiết."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/repeat-expansion-disorders-cover.jpg
---

:::info
Hơn năm mươi bệnh di truyền — bệnh Huntington, loạn dưỡng cơ type 1, hội chứng X mong manh và xơ cứng teo cơ một bên (ALS) trong số đó — được gây ra bởi các trình tự lặp song phần mở rộng vượt ngoài khoảng size bình thường. Giải trình tự toàn hệ gen reads ngắn căn chỉnh kém ở các vùng này, vì thế giãn nở lặp lại từng bị "vô hình" với exome và genome. Các công cụ dựa trên đồ thị trình tự đã thu hồi một phần hữu ích của khoảng trống này từ dữ liệu short-read thông thường, tuy với các giới hạn kích thước đã ghi nhận và nhiều điểm mù đặc thù theo bệnh.
:::

## Vì sao giãn nở làm gãy reads ngắn

Một rối loạn giãn nở lặp lại xuất hiện khi một trình tự lặp song — thường là motif ba base — lớn quá khoảng allele bình thường của nó và, với nhiều bệnh, vượt cả độ dài khiến đoạn lặp trở nên bất ổn qua các thế hệ. Cơ chế và lâm sàng học của các đoạn lặp bất ổn này được thiết lập từ lâu trước thời giải trình tự (Gatchel và Zoghbi, 2005; Mirkin, 2007).

Reads ngắn thường dài 100–150 cặp base, tương đương các độ dài lặp lại có ý nghĩa lâm sàng. Khi đoạn lặp dài hơn một read, không read nào phủ trọn allele; khi dài hơn một cặp read, các read căn chỉnh được dồn vào trong đoạn lặp hoặc không căn chỉnh. Lỗi stutter của polymerase trong giải trình tự làm đếm chính xác số lặp trở nên kém tin cậy, và với các đoạn lặp giàu GC như trình tự CGG ở X mong manh, reads thường không phủ đủ vùng này ngay từ đầu.

![Repeat-primed PCR và Southern blot cho giãn nở lặp lại](./imgs/repeat-expansion-diagnostics.jpg)

*Hình 1 — Cách đo giãn nở lặp lại mà không cần reads ngắn: repeat-primed PCR tạo thang fragment có chiều dài tăng theo mức giãn nở, còn Southern blot phân giải các allele rất lớn. Từ [Chintalaphani và cộng sự (2021)](https://doi.org/10.1186/s40478-021-01201-x), *Acta Neuropathologica Communications*, CC BY 4.0 (Hình 3).*

## Pipeline đồ thị trình tự thu hồi được gì

Các phương pháp short-read hiện đại mô hình hóa vấn đề thay vì đối đầu. ExpansionHunter, công bố năm 2019, biểu diễn mỗi vị trí lặp lại như một đồ thị mà reads căn chỉnh vào các đường đi khả dĩ — flanking, in-repeat và spanning — và suy ra size allele từ phân bố các kiểu read này (Dolzhenko và cộng sự, 2019). Trong các nghiên cứu xác nhận, cách tiếp cận này thu hồi ổn định allele bình thường và giãn nở vừa phải, và gắn cờ các giãn nở rất lớn là vượt ngưỡng thay vì đo sai.

Giới hạn kích thước theo từ chiến lược: một allele chỉ được đếm chính xác khi các read spanning hoặc spanning một phần cung cấp điểm neo, nên allele dài hơn nhiều so với cặp read được phát hiện dạng "mở rộng vượt ngưỡng" chứ không được đo size. Với vài bệnh, ngưỡng này rơi vào khoảng premutation hoặc biên giới, nơi phân loại chính là điều khó về mặt lâm sàng. Các nghiên cứu quy mô quần thể về giãn nở hexanucleotide C9orf72 — một trong những nguyên nhân đã biết phổ biến nhất của ALS — minh họa cách sinh học của đoạn lặp và ngưỡng phát hiện tương tác với nhau (Majounie và cộng sự, 2012).

## Nơi reads ngắn vẫn chưa đủ

Ba điểm mù lặp lại trong nghiên cứu. Thứ nhất, các vị trí giàu GC và nhạy với methyl hóa — hội chứng X mong manh là ví dụ chuẩn — được phủ kém bởi pipeline short-read tiêu chuẩn, và trạng thái methyl hóa, một phần của phân loại lâm sàng ở đó, hoàn toàn không được thu. Thứ hai, thể khảm somatic là quy tắc chứ không phải ngoại lệ trong nhiều rối loạn giãn nở: độ dài lặp khác nhau giữa các mô và theo thời gian, nên một hệ gen từ máu có thể không đại diện cho mô mà bác sĩ quan tâm. Thứ ba, các giãn nở rất lớn có thể vượt cả reads ngắn lẫn một số giao thức long-read, khi đó phương pháp PCR có đích vẫn là chuẩn.

![Giải trình tự reads ngắn, Oxford Nanopore và PacBio trên một đoạn lặp](./imgs/repeat-expansion-short-vs-long-reads.jpg)

*Hình 2 — Cùng một vị trí lặp nhìn theo ba cách: reads ngắn dừng ở đoạn lặp hoặc dồn vào trong, còn reads Oxford Nanopore và PacBio băng qua toàn bộ đoạn lặp và mang chiều dài trong một phân tử. Từ [Chintalaphani và cộng sự (2021)](https://doi.org/10.1186/s40478-021-01201-x), *Acta Neuropathologica Communications*, CC BY 4.0 (Hình 4).*

| Bệnh | Motif lặp | Khoảng gây bệnh thường gặp | Hiệu năng WGS short-read |
|---|---|---|---|
| Bệnh Huntington | CAG | Thường 40 bản sao CAG trở lên trong đoạn lặp mã hóa | Chính xác với size vừa phải; allele rất lớn được báo cáo vượt ngưỡng |
| Loạn dưỡng cơ type 1 | CTG | Thường được công bố từ vài trăm đến vài nghìn | Giãn nở vừa được đo size; lớn hơn bị gắn cờ |
| Hội chứng X mong manh | CGG | Khoảng 200 bản sao full-mutation trở lên | Phủ kém và không có methyl hóa; ưu tiên xét nghiệm có đích |
| ALS/FTD (C9orf72) | GGGGCC | Giãn nở lớn, không đếm được chính xác bằng reads ngắn | Được phát hiện dạng mở rộng vượt ngưỡng |

*Bảng 1 — Các khoảng size lấy từ nghiên cứu được trích dưới đây và thay đổi theo nghiên cứu và phương pháp; hiệu năng short-read đề cập đến công cụ WGS dạng đồ thị trình tự kiểu ExpansionHunter.*

## Khi nào cần phương pháp khác

Quy tắc thực tế được nêu trong các bài phương pháp là giải trình tự toàn hệ gen reads ngắn hoạt động tốt như một lớp phát hiện và sàng lọc — với các vị trí đã biết trong khoảng size đã được xác nhận, và để định vị các giãn nở mới trên toàn hệ gen khi kết hợp với công cụ quét chuyên dụng. Xác nhận tại các ngưỡng chính xác dùng cho phân loại lâm sàng, đánh giá methyl hóa, và các allele giàu GC hoặc rất lớn vẫn dựa vào các xét nghiệm PCR có đích hoặc giải trình tự reads dài. Cũng như các pipeline lâm sàng khác, các ngưỡng khả dụng là những ngưỡng phòng lab đã xác nhận trên hóa chất của mình, trong giới hạn mà pháp luật địa phương cho phép báo cáo.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Thực hành

Ví dụ này stream alignment của GIAB HG002 vào IGV Web thay vì tải BAM. Bốn cặp BAM/BAI được nạp cùng lúc — Illumina 60×, MGI/BGI 100×, ONT ultralong và PacBio HiFi — và trang chỉ lấy index cùng các read trong vùng đang xem.

Clone kho mã và mở trang cục bộ:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/repeat-expansion-igv
pixi install
pixi run serve
```

Mở `http://localhost:8000/?locus=chrX:147,911,950-147,912,160` cho đoạn lặp CGG của FMR1 — trường hợp reads ngắn không xử lý tốt:

![IGV Web tại đoạn lặp CGG của FMR1: độ phủ Illumina và MGI giảm, ONT và PacBio băng qua](./imgs/repeat-expansion-igv-fmr1.png)

*Hình 3 — FMR1 trong IGV Web. Đoạn lặp CGG giàu GC tạo ra vùng giảm phủ ở track Illumina và MGI, trong khi reads ONT và PacBio băng qua đoạn lặp. Preset HTT (`chr4:3,074,850-3,074,960`) là đối chứng CAG bình thường để so sánh.*

Chuyển sang đoạn lặp mononucleotide BAT-25 bằng `?locus=chr4:55,598,000-55,598,100`:

![IGV Web với bốn công nghệ giải trình tự tại locus MSI BAT-25](./imgs/repeat-expansion-igv-bat25.png)

*Hình 4 — BAT-25 trên cùng bốn công nghệ. Đoạn T hiện trong thước trình tự; một khối u có bất ổn định vi vệ tinh sẽ cho đoạn ngắn hơn và phân bố độ dài read khác.*

Cùng trang này dùng được cho DMPK, FMR1, C9orf72 hoặc bất kỳ marker lặp/MSI nào: đổi tham số `locus`, hoặc thay URL BAM/BAI trong `index.html` bằng mẫu cần xem. BAM vẫn nằm trên server công khai; trình duyệt dùng HTTP range request nên không tải toàn bộ tệp.

Ví dụ đầy đủ: [repeat-expansion-igv](https://github.com/vieomics/solutions/tree/main/repeat-expansion-igv).

## Tài liệu tham khảo

- Gatchel và Zoghbi (2005), *Nature Genetics* — [doi:10.1038/ng1591](https://doi.org/10.1038/ng1591)
- Mirkin (2007), *Nature* — [doi:10.1038/nature05987](https://doi.org/10.1038/nature05987)
- Majounie và cộng sự (2012), *The Lancet Neurology* — [doi:10.1016/S1474-4422(12)70043-1](https://doi.org/10.1016/S1474-4422(12)70043-1)
- Dolzhenko và cộng sự (2019), *Bioinformatics* — [doi:10.1093/bioinformatics/btz431](https://doi.org/10.1093/bioinformatics/btz431)
- Chintalaphani, S. R., Pineda, S. S., Houlden, H. và cộng sự (2021). An update on the neurological short tandem repeat expansion disorders and the emergence of long-read sequencing diagnostics. *Acta Neuropathologica Communications*, 9, 98. [doi:10.1186/s40478-021-01201-x](https://doi.org/10.1186/s40478-021-01201-x)
