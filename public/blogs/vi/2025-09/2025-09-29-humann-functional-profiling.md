---
slug: humann-functional-profiling
title: "Phân tích chức năng bằng HUMAnN: con đường chuyển hóa từ read"
description: "HUMAnN ánh xạ read metagenome vào pangenome loài và họ gene, rồi tổng hợp thành con đường chuyển hóa. Bài viết mô tả đầu ra gồm những gì, cách đọc bảng phân tầng và nơi suy luận dừng lại."
tags: [metagenomics, functional-profiling, article]
authors: [vieomics]
image: ./imgs/humann-functional-profiling-cover.jpg
---

:::info
HUMAnN trả lời một câu hỏi khác với công cụ định danh phân loại. Nó ước tính quần xã có thể mang những họ gene và con đường chuyển hóa nào, dùng chính các read đã qua kiểm soát chất lượng. Đầu ra là tập độ phong phú, phân tầng theo loài, và mô tả tiềm năng di truyền chứ không phải hoạt động. Đọc tốt kết quả này đòi hỏi biết phần nào của hồ sơ đến từ tham chiếu và phần nào đến từ một tìm kiếm ít chắc chắn hơn.
:::

## Hai lần ánh xạ, một hồ sơ

Quy trình bắt đầu bằng hồ sơ phân loại, thường từ MetaPhlAn. Các loài được phát hiện xác định một tập pangenome, và read được ánh xạ vào đó. Những read không ánh xạ được dịch và tìm trong cơ sở dữ liệu protein, thường là UniRef90. Hai hướng được hợp nhất thành độ phong phú họ gene, rồi ánh xạ vào các nhóm trực hệ như KEGG Orthologs.

Cách thiết kế này có hệ quả thực tế: hồ sơ là hỗn hợp bằng chứng. Read ánh xạ được hỗ trợ bởi một họ hàng gần trong tập pangenome. Read chưa phân loại được hỗ trợ bởi một khớp protein có thể cách xa. HUMAnN báo cáo riêng hai phần đóng góp, và tỉ lệ read không ánh xạ được là một chỉ dấu cho biết bao nhiêu phần của quần xã không có trong cơ sở dữ liệu.

## Từ họ gene đến con đường chuyển hóa

Độ phong phú con đường được suy ra từ các họ gene được gán cho mỗi con đường. HUMAnN dùng cách tiếp cận con đường tối thiểu, nên một con đường được báo cáo khi đủ các bước của nó được phát hiện, và độ phong phú phản ánh bước có độ bao phủ thấp nhất thay vì tổng tất cả gene. Độ bao phủ con đường được báo cáo riêng, là tỉ lệ bước có ít nhất một họ gene được phát hiện.

Đây là suy luận về năng lực. Một con đường có độ bao phủ và độ phong phú cao được dữ liệu ủng hộ tốt như một tập gene. Nó không cho thấy con đường đang hoạt động, các gene đang được biểu hiện, hay dòng chuyển hóa lớn. Một con đường đầy đủ cũng có thể bị chia giữa các sinh vật, mỗi bước do một quần thể khác nhau đảm nhận.

## Đọc đầu ra phân tầng

HUMAnN báo cáo mỗi đặc điểm ở mức quần xã và, khi có thể, phân tầng theo loài. Các dòng phân tầng thường cho nhiều thông tin hơn tổng. Một con đường có tổng độ phong phú ổn định có thể đang dịch chuyển giữa các nguồn đóng góp, và một dòng theo loài có thể cho thấy khác biệt chức năng do một sinh vật mang.

Đơn vị cần được đọc cẩn thận. Độ phong phú họ gene được báo cáo theo read trên kilobase và theo độ phong phú tương đối; độ phong phú con đường thường tính bằng bản sao trên một triệu. Chuẩn hóa về một tổng cố định làm các mẫu so sánh được, nhưng cũng làm mọi giá trị phụ thuộc vào phần còn lại của quần xã. Với dữ liệu thành phần, cảnh báo thông thường vẫn đúng: một con đường tăng có thể phản ánh con đường khác giảm chứ không phải tăng thật.

## Điều đầu ra không thể hiện

| Đầu ra | Đại diện cho | Cách hiểu sai thường gặp |
|---|---|---|
| Độ phong phú họ gene | Gene phát hiện được cho một chức năng | Biểu hiện gene hoặc hoạt tính enzyme |
| Độ phong phú con đường | Năng lực suy ra, từ bước có độ bao phủ thấp nhất | Dòng chuyển hóa |
| Độ bao phủ con đường | Tỉ lệ bước được phát hiện | Chắc chắn con đường hoàn chỉnh |
| Dòng phân tầng | Đóng góp theo loài | Gán ở mức chủng |
| UNMAPPED | Read không khớp cơ sở dữ liệu | Sự vắng mặt của chức năng |

*Bảng 1 — Các lớp đầu ra của HUMAnN và cách hiểu mà mỗi lớp không ủng hộ.*

## Giới hạn và cách kết hợp hữu ích

Thiên lệch cơ sở dữ liệu chạy xuyên suốt hồ sơ. Những chức năng được đại diện tốt trong UniRef90 dễ phát hiện hơn chức năng đặc thù của dòng ít được nghiên cứu, còn gene của sinh vật nhân thực và virus được bao phủ không đều. Biến thiên mức chủng trong pangenome của một loài bị gộp, nên một allele quan trọng có thể bị bỏ sót. Phương pháp cũng không cho biết gì về phiên mã, dịch mã hay nồng độ chất chuyển hóa.

Khi câu hỏi là về hoạt động thay vì tiềm năng, HUMAnN nên được ghép với metatranscriptomics, metaproteomics hoặc đo chất chuyển hóa có mục tiêu. Ngay cả khi đó, so sánh là giữa các lớp bằng chứng, không phải chuyển đổi trực tiếp từ gene sang dòng chuyển hóa.

## Trên nền tảng

HUMAnN không nằm trong các quy trình metagenomics chuẩn của nf-core, nên trên Omicslab nó chạy như một tác vụ phân tích riêng từ cùng các read đã qua kiểm soát chất lượng. Bước phân loại theo [nf-core/taxprofiler](https://nf-co.re/taxprofiler), và phiên bản cơ sở dữ liệu HUMAnN được ghi với lần chạy. Giữ hai tác vụ cạnh nhau giúp kết quả chức năng được đọc cùng phân loại đã tạo đầu vào pangenome cho nó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích metagenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Abubucker S và cộng sự (2012), *PLoS Computational Biology* 8(6):e1002358 — [doi:10.1371/journal.pcbi.1002358](https://doi.org/10.1371/journal.pcbi.1002358)
- Franzosa EA và cộng sự (2018), *Nature Methods* 15(11):962–968 — [doi:10.1038/s41592-018-0176-y](https://doi.org/10.1038/s41592-018-0176-y)
- Beghini F và cộng sự (2021), *eLife* 10:e65088 — [doi:10.7554/eLife.65088](https://doi.org/10.7554/eLife.65088)
- Blanco-Míguez A và cộng sự (2023), *Nature Biotechnology* 41(11):1633–1644 — [doi:10.1038/s41587-023-01688-w](https://doi.org/10.1038/s41587-023-01688-w)
- Suzek BE và cộng sự (2015), *Bioinformatics* 31(6):926–932 — [doi:10.1093/bioinformatics/btu739](https://doi.org/10.1093/bioinformatics/btu739)
