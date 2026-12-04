---
slug: tcr-bcr-repertoire
title: "Giải trình tự repertoire thụ thể tế bào T và B: dữ liệu cho thấy gì"
description: "Giải trình tự thụ thể miễn dịch biến một đáp ứng miễn dịch thích nghi thành bảng đếm clonotype. Bài viết trình bày một thư viện thực tế đo được gì, các chỉ số đa dạng nào được dùng, những phát hiện nào đã được lặp lại, và ở đâu việc diễn giải trở nên khó khăn."
tags: [clinical-genomics, genomics, article]
authors: [vieomics]
image: ./imgs/tcr-bcr-repertoire-cover.jpg
---

:::info
Thụ thể tế bào T (TCR) và thụ thể tế bào B (BCR) được lắp ráp bằng tái hợp thể xóa, tạo ra một tổ hợp đoạn gen và mối nối đặc trưng cho từng bản sao lymphocyte. Giải trình tự DNA tái hợp đó biến một đáp ứng miễn dịch thành bảng đếm các bản sao. Bản thân phép đo không phức tạp về nguyên tắc, nhưng một thư viện thực chất đại diện cho cái gì — và từ đó có thể kết luận được gì — có những giới hạn dễ bị bỏ qua.
:::

## Một thư viện đo được gì

Mỗi bản sao thường được tóm tắt bằng vùng CDR3 — vòng lặp siêu biến tiếp xúc kháng nguyên — được chú giải theo các đoạn gen V và J đã biết. Phép đo bulk đếm các phân tử thụ thể tái hợp từ DNA hoặc RNA trong mẫu; chỉ số phân tử duy nhất (UMI) cho phép sửa lỗi giải trình tự trước khi lập bảng đếm. Phép đo single-cell bổ sung thông tin ghép cặp chuỗi — TCR alpha và beta, hoặc chuỗi nặng và nhẹ — thứ mà phương pháp bulk không cung cấp được.

![Tái hợp somatic lắp một gene thụ thể từ các đoạn gen V, D và J](./imgs/repertoire-vdj-recombination.svg)

*Hình — Bước làm cho mỗi bản sao trở nên duy nhất: locus bắt đầu bằng các đoạn V, D và J rời nhau; trước tiên D nối với J, DNA xen giữa bị cắt ra thành vòng tròn, rồi V nối vào đơn vị DJ, và các đoạn đã nối nằm cạnh các exon cố định. Mỗi lần nối loại đi một lượng DNA khác nhau, đó chính là thứ tạo ra biến thiên tại vị trí nối mà phép đo đọc ra. Nguồn: Wikimedia Commons, [File:V(D)J recombination-diagram.svg](https://commons.wikimedia.org/wiki/File:V(D)J_recombination-diagram.svg); Marek M (SVG), theo bản gốc của Rantes, giấy phép CC BY-SA 4.0.*

Giới hạn thứ nhất là lấy mẫu. Phép đo chỉ thấy các thụ thể có trong mô được thu, thường là máu ngoại vi, vốn mang một phần nhỏ và dao động của tổng số lymphocyte trong cơ thể. Giới hạn thứ hai là chỉ nhìn thấy locus đã tái hợp, nên phép đo mô tả repertoire hiện hữu, không phải tiềm năng của nó.

## Đa dạng và cách đo

Các tóm tắt quen thuộc là độ giàu (số clonotype phân biệt), entropy Shannon hay chỉ số Simpson, và clonality — đại lượng cô đọng mức phân bố đếm không đều. Tất cả đều nhạy với độ sâu giải trình tự: chạy sâu hơn sẽ thấy nhiều bản sao hiếm hơn và mọi chỉ số đều dịch chuyển. Vì vậy hầu hết phân tích đã công bố downsample các thư viện về cùng độ sâu trước khi so sánh, và báo cáo cả giá trị thô lẫn giá trị chuẩn hóa.

Số phân tử mẫu cũng cần cẩn trọng. Một clonotype được hỗ trợ bởi một phân tử kém tin cậy hơn nhiều so với hàng nghìn phân tử, và hai lần lấy máu cách nhau vài ngày có thể khác nhau đáng kể vì cả lý do sinh học lẫn kỹ thuật. Thiết kế lặp lại hoặc theo mốc thời gian, khi khả thi, giúp việc diễn giải nhiều hơn bất kỳ lựa chọn chỉ số nào.

## Những phát hiện đã được lặp lại

Ba quan sát xuất hiện trong nhiều nghiên cứu độc lập. Thứ nhất, một số trình tự thụ thể được dùng chung giữa những cá nhân không họ hàng — clonotype "công cộng" — thường xuyên hơn nhiều so với mức tái hợp ngẫu nhiên có thể giải thích, điều này gợi ý các xu hướng lệch trong chính cơ chế tái hợp. Thứ hai, thành phần repertoire theo dõi được những phơi nhiễm xác định được: một nghiên cứu giải trình tự miễn dịch trên hàng nghìn người hiến máu tìm thấy chữ ký TCR-beta gắn với tình trạng huyết thanh cytomegalovirus và kiểu HLA. Thứ ba, một số nhóm báo cáo tỷ lệ bản sao mở rộng tăng theo tuổi, trong khi đa dạng naïve co hẹp.

Theo dõi là công dụng bền vững thứ hai. Vì một sự tái hợp là marker ổn định của một bản sao, cùng trình tự đó có thể được theo dõi theo thời gian hoặc giữa các mô — nền tảng của giám sát dựa trên repertoire trong bệnh bạch cầu và trong các nghiên cứu đáp ứng vắc-xin hay nhiễm trùng.

## Giới hạn của việc diễn giải

Giới hạn chính là trình tự thụ thể, tự nó, không tiết lộ kháng nguyên. Tính đặc hiệu kháng nguyên chỉ được suy luận gián tiếp — từ các cơ sở dữ liệu thụ thể đặc hiệu đã biết, từ việc ghép cặp với thí nghiệm gắn kết, hoặc từ tái hợp hội tụ ở những người hiến máu không họ hàng. Trong dữ liệu bulk, ghép cặp chuỗi alpha–beta (hoặc nặng–nhẹ) bị thiếu, nên một bản sao chỉ là cái bóng của thụ thể thật trên một chuỗi. Cuối cùng, các cơ sở dữ liệu đoạn V và J của hạt mầm vẫn khác nhau giữa các công cụ, điều này có thể đổi lời gọi clonotype ở vùng biên.

![Các vòng lặp CDR trong miền biến của một kháng thể](./imgs/repertoire-cdr-regions.png)

*Hình — Nơi tiếp xúc kháng nguyên xảy ra: một miền biến kháng thể tạo thành từ chuỗi nặng (vàng) và chuỗi nhẹ (xanh lá), với CDR1, CDR2 và CDR3 của miền nặng màu đỏ; CDR3 là vòng lặp hình thành tại vị trí V–J và là phần mà phép đo repertoire giải trình tự. Miền biến thụ thể tế bào T có cùng ba vòng lặp, và không vòng nào tự nó cho biết thụ thể gắn cái gì. Nguồn: Wikimedia Commons, [File:Complementarity determining regions.PNG](https://commons.wikimedia.org/wiki/File:Complementarity_determining_regions.PNG); tác giả Anypodetos, giấy phép CC BY-SA 3.0.*

| Loại assay | Cái được đo | Ghép cặp chuỗi | Ứng dụng thường gặp |
|---|---|---|---|
| Bulk amplicon CDR3 | Số đếm tái hợp ở độ sâu cao | Không có | Tóm tắt đa dạng, theo dõi bản sao |
| Bulk với UMI | Số đếm đã sửa lỗi, số phân tử mẫu | Không có | Phát hiện bản sao hiếm, so sánh dọc thời gian |
| Single-cell V(D)J | Thụ thể theo từng tế bào, kèm biểu hiện | Ghép cặp | Tái dựng thụ thể đặc hiệu kháng nguyên |

*Bảng 1 — Ba định dạng repertoire phổ biến và phần thông tin mà mỗi định dạng bổ sung.*

## Trên nền tảng

nf-core/airrflow triển khai workflow repertoire tế bào B và T với đầu ra theo chuẩn AIRR Community, và chúng tôi chạy nó như quy trình xử lý chuẩn cho dữ liệu repertoire, với chú giải dựa trên MiXCR và báo cáo chất lượng theo từng thư viện.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích immunogenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Bolotin DA, Poslavsky S, Mitrophanov I, và cộng sự (2015). MiXCR: software for comprehensive adaptive immunity profiling. *Nature Methods*, 12, 380–381. [doi:10.1038/nmeth.3364](https://doi.org/10.1038/nmeth.3364)
- Emerson RO, DeWitt WS, Vignali M, và cộng sự (2017). Immunosequencing identifies signatures of cytomegalovirus exposure history and HLA-mediated effects on T cell repertoire. *Nature Genetics*, 49, 659–665. [doi:10.1038/ng.3822](https://doi.org/10.1038/ng.3822)
- Georgiou G, Ippolito GC, Beausang J, và cộng sự (2014). The promise and challenge of high-throughput sequencing of the antibody repertoire. *Nature Biotechnology*, 32, 158–168. [doi:10.1038/nbt.2782](https://doi.org/10.1038/nbt.2782)
- Ye J, Ma N, Madden TL, Ostell JM (2013). IgBLAST: an immunoglobulin variable domain sequence analysis tool. *Nucleic Acids Research*, 41, W34–W40. [doi:10.1093/nar/gkt382](https://doi.org/10.1093/nar/gkt382)

- Ảnh bìa: [Tế bào dendritic](https://commons.wikimedia.org/wiki/File:Dendritic_cell_revealed.jpg) — National Cancer Institute, Wikimedia Commons, Public domain
