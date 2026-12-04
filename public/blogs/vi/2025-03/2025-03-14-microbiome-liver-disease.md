---
slug: microbiome-liver-disease
title: "Microbiome và bệnh gan: dữ liệu 16S đỡ được điều gì"
description: "Các nghiên cứu về microbiome đường ruột trong bệnh gan thường mô tả khác biệt giữa các nhóm. Bài viết mô tả những khác biệt đó đỡ được gì, yếu tố gây nhiễu nào đi kèm bệnh gan, và vì sao chỉ dữ liệu 16S không đủ để khẳng định vai trò nhân quả."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/microbiome-liver-disease-cover.jpg
---

:::info
Ruột và gan nối với nhau qua tuần hoàn cửa, và liên kết giải phẫu này tạo cho microbiome đường ruột một con đường hợp lý để ảnh hưởng tới bệnh gan. Các nghiên cứu bệnh chứng thường báo cáo thành phần quần xã ruột khác nhau giữa bệnh nhân và người đối chứng. Bài viết mô tả khác biệt như vậy đỡ được điều gì, yếu tố gây nhiễu nào thường đi kèm bệnh gan, và giới hạn của dữ liệu marker gene khi câu hỏi là về cơ chế.
:::

## Con đường ruột – gan

Máu từ ruột tới gan qua tĩnh mạch cửa, mang theo các sản phẩm vi sinh như lipopolysaccharide, acid béo chuỗi ngắn và chất chuyển hóa acid mật. Các bài tổng quan về trục ruột – gan mô tả nhiều con đường mà quần xã có thể ảnh hưởng tới viêm và chuyển hóa ở gan, gồm biến đổi acid mật, chức năng hàng rào ruột và tín hiệu miễn dịch. Một bài tổng quan về các chất trung gian tế bào của trục này mô tả cùng những con đường đó, kèm các bước hàng rào thường giữ sản phẩm vi sinh ở phía lòng ruột (Bruneau và cộng sự, 2021). Những con đường này hợp lý về sinh học và được hỗ trợ bởi nghiên cứu trên động vật. Hợp lý không đồng nghĩa với đã chứng minh hiệu ứng trên bệnh nhân, và hai điều này thường bị gộp trong phần mở đầu.

![Sơ đồ trục ruột – gan ở trạng thái sinh lý và bệnh lý: ở trạng thái sinh lý hàng rào ruột hạn chế vi khuẩn và sản phẩm của chúng đi qua và gan tiết acid mật, còn ở trạng thái bệnh lý lipopolysaccharide, tế bào vi khuẩn và PAMP vượt hàng rào và tới gan qua tĩnh mạch cửa](./imgs/gut-liver-axis-bruneau2021.jpg)

*Hình 1 — Hai chiều của trục ruột – gan. Bên trái là trạng thái sinh lý: hàng rào ruột hạn chế vi khuẩn và sản phẩm của chúng đi qua, và gan tiết acid mật cùng các phân tử kháng khuẩn về phía ruột. Bên phải là trạng thái bệnh lý: lipopolysaccharide, tế bào vi khuẩn và PAMP vượt hàng rào bị tổn thương, đi theo tĩnh mạch cửa, và gan đáp ứng bằng sự xâm nhập tế bào miễn dịch cùng việc giải phóng PAMP và DAMP. Từ Bruneau A, Hundertmark J, Guillot A và Tacke F, "Molecular and Cellular Mediators of the Gut-Liver Axis in the Progression of Liver Diseases", *Frontiers in Medicine* 8 (2021), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.3389/fmed.2021.725390](https://doi.org/10.3389/fmed.2021.725390); thu nhỏ còn 1400 px chiều rộng, các phần còn lại không đổi.*

## Nghiên cứu bệnh chứng báo cáo gì

Bằng chứng trên người được biết đến nhiều nhất đến từ các so sánh cắt ngang. Qin và cộng sự đã so microbiome ruột của bệnh nhân xơ gan và người đối chứng khỏe mạnh, báo cáo khác biệt về thành phần với sự tăng phong phú của một số taxon như streptococci và veillonellae cùng sự giảm của những taxon khác. Loomba và cộng sự báo cáo một dấu ấn vi sinh gắn với xơ hóa tiến triển ở bệnh gan nhiễm mỡ không do rượu. Một so sánh bệnh chứng sau đó ở xơ gan báo cáo độ đa dạng alpha thấp hơn ở bệnh nhân so với người đối chứng, với độ phân tán rộng trong nhóm bệnh nhân (Wu và cộng sự, 2023). Những nghiên cứu này cho thông tin về liên hệ, và chúng được thiết kế để làm đúng việc đó.

Độ lớn của khác biệt được báo cáo quan trọng ngang với việc khác biệt có tồn tại. Ở phần lớn các nghiên cứu này, hai nhóm chồng lấn đáng kể, và một bộ phân loại dựng trên toàn bộ quần xã hoạt động tốt hơn bất kỳ taxon đơn lẻ nào. Một taxon tăng ở mức nhóm không phải là marker dùng được cho một bệnh nhân riêng lẻ nếu chưa được kiểm chứng trên một cohort độc lập.

![Box plot độ đa dạng alpha ACE và Chao1 ở người đối chứng khỏe mạnh và bệnh nhân xơ gan, cho thấy trung vị thấp hơn ở nhóm xơ gan và độ phân tán rộng hơn trong nhóm này](./imgs/cirrhosis-alpha-diversity-wu2023.jpg)

*Hình 2 — Độ đa dạng alpha của quần xã phân ở người đối chứng khỏe mạnh (HC) và bệnh nhân xơ gan (LC): chỉ số ACE (A) và Chao1 (B). Nhóm xơ gan thấp hơn ở mức trung bình, nhưng các phân bố chồng lấn và độ phân tán trong nhóm rộng, đúng như hình dạng của một khác biệt ở mức nhóm trước khi nó trở thành marker cho một cá nhân. Các panel C–I của hình gốc không được hiển thị; một số panel trong đó tách nhóm xơ gan theo giai đoạn. Từ Wu Z, Zhou H, Liu D và Deng F, "Alterations in the gut microbiota and the efficacy of adjuvant probiotic therapy in liver cirrhosis", *Frontiers in Cellular and Infection Microbiology* 13 (2023), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.3389/fcimb.2023.1218552](https://doi.org/10.3389/fcimb.2023.1218552); cắt còn panel A và B, các phần còn lại không đổi.*

## Những yếu tố gây nhiễu đi kèm bệnh gan

Bệnh gan đến cùng một tập thay đổi tương quan cũng tác động lên quần xã ruột: lượng rượu, chế độ ăn, dùng kháng sinh và thuốc ức chế bơm proton, nhập viện, béo phì và đái tháo đường, cùng thời gian vận chuyển ruột thay đổi. Nhiều yếu tố trong số này là hệ quả của bệnh hoặc của điều trị, nên việc hiệu chỉnh cho các yếu tố này vừa loại bớt nhiễu vừa loại bớt một phần hiệu ứng cần quan tâm. Đây là một lý do khiến các so sánh cắt ngang giữa nhiều trung tâm khó gộp lại.

Cách lấy mẫu cũng khác giữa các nghiên cứu: phân hay sinh thiết, đoạn nào của đường tiêu hóa, cách bảo quản và chiết tách. Tripathi và cộng sự đã điểm lại các vấn đề phương pháp này cho trục ruột – gan và lưu ý phần lớn biến thiên được báo cáo có thể quy cho chúng. Một khác biệt còn tồn tại khi đổi kit chiết tách thuyết phục hơn một khác biệt không còn, và ít nghiên cứu báo cáo phép kiểm tra đó.

| Thiết kế | Câu hỏi có thể trả lời | Điều không thể khẳng định |
|---|---|---|
| Bệnh chứng cắt ngang | Thành phần có khác giữa các nhóm không | Thứ tự thời gian hay chiều của hiệu ứng |
| Cohort dọc | Thành phần có đi trước một kết cục không | Cơ chế khi thiếu dữ liệu chức năng |
| Shotgun kèm chất chuyển hóa | Tiềm năng gene, chất chuyển hóa và tương quan | Nhân quả khi chưa có can thiệp |
| Mô hình vô khuẩn hoặc kháng sinh | Quần xã có thể thúc đẩy kiểu hình không | Cơ chế đó có vận hành ở bệnh nhân không |

*Bảng 1 — Các thiết kế trong lĩnh vực ruột – gan và loại phát biểu mỗi thiết kế đỡ được.*

## 16S không xác lập được điều gì

Hồ sơ 16S cho độ phong phú tương đối của các taxon, và độ phong phú tương đối mang tính thành phần: khi một nhóm tăng, tỉ lệ của các nhóm khác cũng thay đổi. Nó không cho tải lượng tuyệt đối, không phân biệt tế bào sống với tế bào chết, không phân biệt đang hoạt động với đang ngủ. Nó không cho thấy một taxon đang sản xuất chất chuyển hóa nào, và không cho thấy chất đó tới gan ở nồng độ đủ ý nghĩa. Phát biểu rằng một taxon bị giảm "bảo vệ" gan, hay một taxon tăng "thúc đẩy" viêm, vượt quá điều dữ liệu đỡ được nếu không thêm một can thiệp hoặc một thí nghiệm cơ chế.

## Một thiết kế đỡ được phát biểu mạnh hơn

Với một nghiên cứu muốn nói điều gì đó mạnh hơn "thành phần khác nhau", điều cần có là một giả thuyết định trước, cỡ mẫu được biện luận cho hiệu ứng dự kiến, các nhóm được ghép theo những yếu tố gây nhiễu chính, và một thành phần dọc khi câu hỏi là về thứ tự. Thêm shotgun metagenomics hoặc metabolomics chuyển một liên hệ phân loại thành liên hệ chức năng, và một cohort kiểm chứng chuyển một dấu ấn thành thứ có thể kiểm tra. Không bước nào trong số đó tự nó xác lập nhân quả; chúng thu hẹp tập giải thích còn lại.

Các kết quả này được mô tả là liên hệ, và bậc phân loại được giữ rõ, vì một khác biệt ở bậc họ và một khác biệt ở bậc loài đỡ những câu khác nhau.

## Trên nền tảng

Hồ sơ amplicon cho mẫu ruột chạy qua [nf-core/ampliseq](https://nf-co.re/ampliseq), và dự án có dữ liệu shotgun có thể lập hồ sơ bằng [nf-core/taxprofiler](https://nf-co.re/taxprofiler). Trên Omicslab, cả hai chạy như tác vụ phân tích, metadata và tham số được lưu cùng kết quả để một so sánh giữa các cohort có thể tái lập.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích microbiome trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Tripathi A và cộng sự (2018), *Nature Reviews Gastroenterology & Hepatology* 15(7):397–411 — [doi:10.1038/s41575-018-0011-z](https://doi.org/10.1038/s41575-018-0011-z)
- Qin N và cộng sự (2014), *Nature* 513(7516):59–64 — [doi:10.1038/nature13568](https://doi.org/10.1038/nature13568)
- Loomba R và cộng sự (2017), *Cell Metabolism* 25(5):1054–1062 — [doi:10.1016/j.cmet.2017.04.001](https://doi.org/10.1016/j.cmet.2017.04.001)
- Albillos A, de Gottardi A, Rescigno M (2020), *Journal of Hepatology* 72(3):558–577 — [doi:10.1016/j.jhep.2019.10.003](https://doi.org/10.1016/j.jhep.2019.10.003)
- Bruneau A và cộng sự (2021), *Frontiers in Medicine* 8:725390 — [doi:10.3389/fmed.2021.725390](https://doi.org/10.3389/fmed.2021.725390)
- Wu Z, Zhou H, Liu D, Deng F (2023), *Frontiers in Cellular and Infection Microbiology* 13:1218552 — [doi:10.3389/fcimb.2023.1218552](https://doi.org/10.3389/fcimb.2023.1218552)
