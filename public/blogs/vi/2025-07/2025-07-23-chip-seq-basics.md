---
slug: chip-seq-basics
title: "ChIP-seq: peak, mẫu đối chứng và artefact"
description: "Một thí nghiệm ChIP-seq biến DNA bắt bằng kháng thể thành peak như thế nào, các mẫu đối chứng có vai trò gì, và những artefact nào tạo ra peak không phải là liên kết."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/chip-seq-basics-cover.jpg
---

:::info
ChIP-seq lập bản đồ nơi một protein quan tâm — một transcription factor hoặc một histone mang một biến đổi cụ thể — tiếp xúc DNA. Assay bắt chéo tế bào, cắt nhỏ chromatin, tách bằng kháng thể các fragment gắn với protein đó, và giải trình tự DNA thu hồi được. Peak trước hết là sự giàu read vượt một mô hình nền, và chỉ qua suy luận mới là vị trí liên kết. Những vị trí nào được gọi thành peak phụ thuộc vào kháng thể, mẫu đối chứng, bước cắt nhỏ và các giả định của công cụ gọi peak ít nhất là ngang với bản thân protein, nên đọc một kết quả ChIP-seq bắt đầu từ việc đọc các lựa chọn đó.
:::

## Từ fragment đến peak

Lõi thí nghiệm là bước làm giàu có chọn lọc: chromatin bị cắt nhỏ bằng sonication hoặc tiêu hóa bằng enzyme, kháng thể bắt giữ các fragment mang protein đích, và thư viện giải trình tự được dựng từ tập con đó (Ma và Zhang, 2020). Sau alignment, genome hiện một mô hình đặc trưng — read dồn ở các vị trí được làm giàu và trải mờ về hai bên.

![Quy trình ChIP-seq: nhân tế bào, liên kết chéo, sonication, immunoprecipitation với kháng thể trên bead, tinh sạch DNA, chuẩn bị thư viện, giải trình tự](./imgs/chip-seq-workflow.png)

*Hình — Quy trình ChIP-seq. Tế bào được cố định để protein đích liên kết chéo với DNA mà nó tiếp xúc, chromatin được cắt nhỏ bằng sonication, kháng thể nhắm protein đích bắt các fragment gắn protein trên bead, DNA được tinh sạch và thư viện giải trình tự được chuẩn bị, rồi thư viện được giải trình tự. Các read thu về sau đó được map và đếm trên genome. Cắt lấy panel a của Hình 1 trong Ma và Zhang (2020), *Molecular Biomedicine* 1:9, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1186/s43556-020-00009-w](https://doi.org/10.1186/s43556-020-00009-w); phần còn lại giữ nguyên.*

Các công cụ gọi peak hình thức hóa phép so sánh với nền. MACS đưa vào một nền cục bộ động ước lượng từ các cửa sổ quanh vị trí ứng viên, một mô hình dịch chuyển đặt vị trí liên kết ở điểm giữa các đỉnh read trên hai sợi cho peak hẹp của transcription factor, và cách xử lý tương tự cho phổ histone rộng hơn. Mô hình của công cụ phải khớp với loại mark: peak hẹp của TF và các miền rộng như H3K36me3 là hai bài toán khác nhau, và một công cụ tinh chỉnh cho loại này sẽ gọi thiếu hoặc thừa loại kia.

## Mẫu đối chứng có vai trò gì

Hai loại đối chứng bao phủ hai vấn đề khác nhau. Input DNA — chromatin đi qua cùng quy trình chuẩn bị thư viện nhưng không qua immunoprecipitation — mô tả nền mà tín hiệu liên kết phải vượt lên: thiên lệch sonication, thiên lệch GC, fragment của chromatin mở và hiệu ứng số bản sao ở mẫu u. Một mock IP dùng IgG không đặc hiệu hay đối chứng cùng đồng vị (isotype) cộng thêm các artefact do kháng thể và chính bước immunoprecipitation tạo ra.

Với histone mark và transcription factor, đối chứng input là lựa chọn mặc định trong phần lớn pipeline công bố; mock được dùng khi artefact của kháng thể là mối lo cụ thể. Nhưng đối chứng không sửa được một kháng thể kém. Làm giàu không đặc hiệu mà kháng thể tạo ra nằm ngoài input là không phân biệt được với liên kết thật nếu kháng thể bắt nhiều locus, và không bước tính toán nào sau này tách rời hoàn toàn hai trường hợp đó.

| Đối chứng | Mô tả điều gì | Không phát hiện được |
|---|---|---|
| Input DNA | Thiên lệch cắt nhỏ, GC, chromatin mở, khả năng map | Bắt giữ đặc thù của kháng thể |
| Mock IgG IP | Artefact của kháng thể và bead do IP thêm vào | Nền không liên quan đến thủ tục IP |
| Mẫu ghép cặp, kháng thể khác | Tính nhất quán giữa kháng thể | Nền của từng thí nghiệm |
| Không có đối chứng | — | Mọi mục trên |

*Bảng 1 — Mỗi loại đối chứng che phủ một tập con của không gian artefact; không loại nào che phủ tất cả.*

## Artefact trông giống liên kết

Một số artefact thuộc về genome: ENCODE công bố một danh sách đen gồm các vùng — vùng tâm động, mút (telomere), đoạn lặp phân đoạn và lặp chưa che — nơi read map mơ hồ hoặc dồn mạnh trong hầu như mọi thí nghiệm, và các vùng này được lọc trước khi diễn giải peak chứ không được coi là tín hiệu. Số khác thuộc về quy trình: fragment trùng lặp từ thư viện khuếch đại quá mức làm phình độ làm giàu ở các vị trí vốn chỉ được làm giàu yếu; các locus bị sonication quá tay hoặc quá tiếp cận hút read trong mọi IP; và các vùng siêu biểu hiện hoặc rất tiếp cận đã được báo cáo là tích tụ tín hiệu artefact trong ChIP. Với lặp và read map nhiều chỗ, lựa chọn giữa việc loại bỏ chúng và phân phối chúng theo xác suất làm thay đổi danh sách peak ở genome giàu lặp.

## Replicate và khả năng tái lập

Hướng dẫn của ENCODE và modENCODE yêu cầu replicate sinh học, và tính tái lập giữa các replicate được đánh giá định lượng chứ không bằng mắt. Khung IDR mô hình hóa sự tương hợp của hai thí nghiệm replicate và trả về các vị trí có xếp hạng tái lập được — chặt hơn so với lấy giao của hai danh sách peak. Cùng bộ hướng dẫn đó mô tả chuẩn về độ sâu đọc, độ phức tạp thư viện và xác thực kháng thể mà một dự án có thể mượn khi phải tự thiết kế thí nghiệm.

Một quy tắc đọc thực dụng rút ra từ tất cả những điều trên: một peak biến mất ở replicate, nằm trong vùng danh sách đen, hay trùng một locus rất tiếp cận mà không có motif hay bằng chứng trực giao hỗ trợ, nên được coi một cách hoài nghi, bất kể độ cao của nó.

## Trên nền tảng

`nf-core/chipseq` chạy alignment, QC, gọi peak ở chế độ narrow và broad cùng đánh giá tính tái lập từ một samplesheet, với cột đối chứng và chế độ chọn nhánh phù hợp. Pipeline, tham số và container được mô tả tại [nf-co.re/chipseq](https://nf-co.re/chipseq). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích epigenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Zhang và cộng sự (2008), *Genome Biology* — [doi:10.1186/gb-2008-9-9-r137](https://doi.org/10.1186/gb-2008-9-9-r137)
- Landt và cộng sự (2012), *Genome Research* — [doi:10.1101/gr.136184.111](https://doi.org/10.1101/gr.136184.111)
- Li và cộng sự (2011), *The Annals of Applied Statistics* — [doi:10.1214/11-aoas466](https://doi.org/10.1214/11-aoas466)
- Amemiya và cộng sự (2019), *Scientific Reports* — [doi:10.1038/s41598-019-45839-z](https://doi.org/10.1038/s41598-019-45839-z)
- Ma và Zhang (2020), *Molecular Biomedicine* — [doi:10.1186/s43556-020-00009-w](https://doi.org/10.1186/s43556-020-00009-w)
