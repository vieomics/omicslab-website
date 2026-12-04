---
slug: ancient-dna
title: "DNA cổ: nhiễm và xác thực"
description: "DNA cổ bị phân hủy, hiện diện với lượng nhỏ và dễ bị DNA hiện đại từ người thao tác và phòng thí nghiệm lấn át. Bài viết mô tả nhiễm đi vào ở đâu, các tín hiệu xác thực được dùng, và kết quả đỡ được những gì."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/ancient-dna-cover.jpg
---

:::info
DNA cổ được công nhận là vật liệu nghiên cứu khả thi từ thập niên 1980, nhưng phần văn liệu thời kỳ đầu bị rối loạn bởi các báo cáo chuỗi mà công việc sau này không tái lập được, và tương thích với nhiễm DNA hiện đại. Lĩnh vực phản ứng bằng cách hình thức hóa các quy tắc về thao tác, đối chứng và lặp lại, và bằng cách tìm hiểu chuỗi cổ thật trông như thế nào khi giải trình tự thông lượng cao xuất hiện. Cả hai tầng — phòng tránh nhiễm, và kiểm tra chuỗi thu được có hành xử như DNA cổ hay không — vẫn là chuẩn mực, và bài viết này mô tả mỗi tầng gồm những gì.
:::

## Vì sao DNA cổ khác DNA tươi

DNA phân hủy sau khi sinh vật chết, và chuỗi thu từ xương, răng, trầm tích hay tiêu bản bảo tàng phản ánh hàng chục đến hàng nghìn năm tổn thương hóa học. Hai thay đổi chiếm ưu thế: cắt vụn thành các phân tử ngắn, thường dưới 70 base pair, và khử amin cytosine thành uracil, hiện ra dưới dạng các sai lệch C-to-T đặc trưng với tần suất tăng về phía hai đầu của phân đoạn. Cả hai kiểu đều xuất hiện vì đầu phân tử DNA là nơi cắt exonuclease và mất purine dễ xảy ra nhất, và chúng định nghĩa tín hiệu mà các phương pháp xác thực tìm kiếm. Cả hai kiểu thường được đo trên cùng những read: trong các thư viện chuẩn bị từ những mộ thế kỷ XIV mà Spyrou và cộng sự nghiên cứu, phân bố độ dài của các read map vào reference *Yersinia pestis* có trung bình 47,4 bp và trung vị 45 bp, trong khi tần suất C-to-T tăng dốc ở những base đầu tiên của các read đó; những read rơi vào các cửa sổ quanh các SNP bị coi là nhiễm tiềm ẩn thì dài hơn (trung bình 67,3 bp) và mang tổn thương ở đầu ít hơn khoảng ba lần (Spyrou và cộng sự, 2022).

![Biểu đồ cột độ dài read của các thư viện Y. pestis cổ với trung bình 47,4 bp và trung vị 45 bp, bên cạnh hai panel vẽ tần suất C-to-T ở đầu 5′ theo vị trí trên read cho toàn bộ dữ liệu và cho các vùng SNP nhiễm tiềm ẩn](./imgs/adna-fragment-length-damage-spink2022.jpg)

*Hình 1 — Hai tín hiệu xác thực đo trên cùng một tập dữ liệu, trước bước lọc metagenomic. Biểu đồ cột là phân bố độ dài của các read map vào reference *Y. pestis* CO92 của thư viện gộp BSK001/003 (xám: trung bình 47,4 bp, trung vị 45 bp), đặt cạnh phân bố giới hạn trong 117 cửa sổ 150 bp quanh các SNP bị coi là nhiễm tiềm ẩn (xanh: trung bình 67,3 bp, trung vị 74 bp); đỉnh nhọn ở 76 bp là độ dài read tối đa của lượt chạy single-end chiếm phần lớn dữ liệu. Bên phải là cùng phép chia tách đó cho tần suất C-to-T theo vị trí trên read: tần suất ở base 5′ đầu tiên cao hơn nhiều lần ở tập dữ liệu tổng thể so với các cửa sổ SNP nhiễm tiềm ẩn. Từ Spyrou MA, Musralina L, Gnecchi Ruscone GA, Kocher A, Borbone PG, Khartanovich VI, và cộng sự, "The source of the Black Death in fourteenth-century central Eurasia", *Nature* 606(7915) (2022), Extended Data Hình 4, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41586-022-04800-3](https://doi.org/10.1038/s41586-022-04800-3), [PMC9217749](https://pmc.ncbi.nlm.nih.gov/articles/PMC9217749/); giữ nguyên.*

Chính những quá trình đó làm giảm lượng thông tin thu được được. DNA nội sinh — phần phân tử chiết ra đến từ sinh vật mục tiêu — có thể dưới 1% tổng DNA trong xương, phần còn lại đến từ vi sinh vật định cư và nhiễm từ môi trường. Vì vậy giải trình tự tiêu tốn phần lớn độ sâu vào vật liệu không phải mục tiêu, và các phương pháp khiến bộ gen cổ quy mô lớn trở nên khả thi — chiết silica cho phân tử ngắn, chuẩn bị thư viện sợi đơn, cocktail enzyme xử lý UDG — phần lớn là các giải pháp kỹ thuật cho bài toán này.

## Nhiễm đi vào ở đâu

Nhiễm không phải là một quá trình mà là nhiều quá trình, mức độ nghiêm trọng khác nhau. Mỗi phòng thí nghiệm mang theo chuỗi từ công việc trước đó: vi khuẩn thích nghi phòng thí nghiệm, sản phẩm PCR, và artefact index-hopping từ các lần chạy multiplex. Thao tác bổ sung DNA từ người quản lý, người khai quật và nhân viên phòng thí nghiệm. Với mục tiêu vi sinh vật, chuỗi môi trường hiện đại đi vào ở mọi bước, và chính việc khai quật cũng đưa vi sinh vật định cư trên tiêu bản trước khi nó tới phòng thí nghiệm.

Với hài cốt người và hominin, mối lo chủ đạo là DNA người hiện đại, vì nó không phân biệt được về hóa học với chuỗi nội sinh trước khi tính đến tổn thương, và vì sự hiện diện của nó liên tục — mỗi người trong phòng đều góp phần. Mức độ không cố định: tỉ lệ nhiễm báo cáo cho cùng một tiêu bản có thể khác nhau giữa các lần chiết, và giữa xương lấy ở các vị trí khác nhau trên cùng một bộ xương. Vì vậy các ước tính được báo cáo theo từng mẫu và từng thư viện chứ không được giả định.

| Đối chứng | Giới hạn cái gì | Không làm được gì |
|---|---|---|
| Tách khu vực trước PCR và sau PCR | Lôi khuẩn amplicon giữa các thí nghiệm | Không ảnh hưởng nhiễm đi vào khi lấy mẫu |
| Đối chứng âm (blank chiết và thư viện) | Phát hiện nhiễm ở mức phòng thí nghiệm | Chứng minh một chiết cụ thể không nhiễm |
| Chiết lặp lại từ bột riêng | Phát hiện không nhất quán ở mức mẫu | Loại bỏ nhiễm hiện diện ở cả hai lần chiết |
| Xác thực kiểu tổn thương | Phân biệt phân tử cổ với hiện đại | Thu lại tín hiệu khi nhiễm lấn át |

*Bảng 1 — Đối chứng được xếp tầng vì nhiễm đi vào ở nhiều điểm trong chuỗi.*

## Xác thực và giới hạn của nó

Các tín hiệu xác thực chuẩn là profile tổn thương (tần suất thay đổi C-to-T và G-to-A dọc theo đầu phân đoạn), phân bố độ dài phân đoạn, và sự khớp nhau giữa các thư viện được chuẩn bị độc lập. mapDamage và các công cụ liên quan ước tính các đại lượng này từ reads đã map. Với bộ gen từ các quần thể người, nhà nghiên cứu còn đánh giá tính nhất quán của giới tính và nguồn gốc, và dùng tỉ lệ reads trên nhiễm sắc thể X và Y, hay kiểu đoạn lai tạp, để nhận diện thư viện mang nhiều nhiễm hiện đại. Profile cũng là thuộc tính của thư viện chứ không chỉ của tiêu bản: trong cùng nghiên cứu đó, bảy thư viện captured của một tập dữ liệu *Y. pestis* chênh nhau vài lần về tần suất C-to-T ở base đầu tiên, và hai thư viện chuẩn bị theo kiểu sợi đơn, không xử lý UDG nằm ở mức cao nhất so với các thư viện của cùng tiêu bản, trong khi những thư viện sợi đôi, partial-UDG từ cùng bộ xương rơi về gần mức nền trong mười vị trí đầu (Spyrou và cộng sự, 2022).

![Bảy panel vẽ tần suất thay thế C-to-T theo vị trí trên read cho từng thư viện Y. pestis cổ, phần lớn có đỉnh ở vài vị trí đầu rồi giảm về gần không, kèm chú giải về cách chuẩn bị thư viện](./imgs/adna-library-damage-profiles-spink2022.jpg)

*Hình 2 — Profile tổn thương đọc theo từng thư viện: tần suất thay thế C-to-T theo vị trí trên read cho bảy thư viện captured (BSK001.A0101–A0103, BSK003.A0101–A0103, BSK007.A0101) map vào reference *Y. pestis* CO92. Mỗi thư viện đạt đỉnh ở những base đầu tiên và giảm dần về phía giữa read, nhưng chiều cao của đỉnh chênh nhau vài lần giữa các thư viện, và chú giải cho thấy lý do — kiểu chuẩn bị sợi đôi hay sợi đơn, xử lý UDG và cấu hình read khác nhau giữa chúng. Một profile ước lượng theo cách này vì thế là mô tả của thư viện, không phải của miếng xương nó đến từ đó. Từ Spyrou MA, Musralina L, Gnecchi Ruscone GA, Kocher A, Borbone PG, Khartanovich VI, và cộng sự, "The source of the Black Death in fourteenth-century central Eurasia", *Nature* 606(7915) (2022), Extended Data Hình 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41586-022-04800-3](https://doi.org/10.1038/s41586-022-04800-3), [PMC9217749](https://pmc.ncbi.nlm.nih.gov/articles/PMC9217749/); giữ nguyên.*

Những phép thử này có giới hạn đáng nói rõ. Một profile có tổn thương là bằng chứng về tuổi của những phân tử được kiểm tra, chứ không phải giấy chứng nhận cho mọi thứ trong thư viện, và một thư viện trộn lẫn có thể cho profile trung gian vượt ngưỡng lỏng. Đối chứng âm có thể sạch trong lô này và không sạch trong lô khác. Cách ứng phó của lĩnh vực là báo cáo các con số thay vì khẳng định không có nhiễm: bộ gen cổ đã công bố thường nêu tỉ lệ nhiễm ước tính, phương pháp ước tính, và những thư viện nào được giữ lại.

## Kết quả đỡ được những gì

Một bộ gen cổ đã xác thực đỡ được các phát biểu di truyền quần thể về cá thể, và qua lấy mẫu trên nhiều địa điểm và thời kỳ, về quần thể: thành phần nguồn gốc, thời điểm lai tạp, thay đổi tần số allele. Nó tự nó không xác lập kiểu hình hay hành vi, và một tiêu bản đơn lẻ hiếm khi kết thúc câu hỏi vốn thật ra thuộc về quần thể. Với vật liệu cổ hơn — mẫu Trung Pleistocen, môi trường nhiệt đới — tỉ lệ thành công còn biến động, và kết quả âm phổ biến ngay cả ở phòng thí nghiệm giàu kinh nghiệm. Theo cách đọc văn liệu ở đây, những báo cáo hữu ích nhất là những báo cáo mô tả số tiêu bản đã thử, tỉ lệ thất bại và các ước tính nhiễm bên cạnh thành công.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics môi trường trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Cooper A, Poinar HN. Ancient DNA: do it right or not at all. *Science.* 2000;289(5482):1139. [doi:10.1126/science.289.5482.1139b](https://doi.org/10.1126/science.289.5482.1139b)
- Hofreiter M, Serre D, Poinar HN, Kuch M, Pääbo S. Ancient DNA. *Nat Rev Genet.* 2001;2(5):353–359. [doi:10.1038/35072071](https://doi.org/10.1038/35072071)
- Dabney J, Knapp M, Glocke I, Gansauge MT, Weihmann A, Nickel B, et al. Complete mitochondrial genome sequence of a Middle Pleistocene cave bear reconstructed from ultrashort DNA fragments. *Proc Natl Acad Sci USA.* 2013;110(39):15758–15763. [doi:10.1073/pnas.1314445110](https://doi.org/10.1073/pnas.1314445110)
- Jónsson H, Ginolhac A, Schubert M, Johnson PLF, Orlando L. mapDamage2.0: fast approximate Bayesian estimates of ancient DNA damage parameters. *Bioinformatics.* 2013;29(13):1682–1684. [doi:10.1093/bioinformatics/btt193](https://doi.org/10.1093/bioinformatics/btt193)
- Orlando L, Allaby R, Skoglund P, Der Sarkissian C, Stockhammer PW, Ávila-Arcos MC, et al. Ancient DNA analysis. *Nat Rev Methods Primers.* 2021;1:14. [doi:10.1038/s43586-020-00011-0](https://doi.org/10.1038/s43586-020-00011-0)
- Spyrou MA, Musralina L, Gnecchi Ruscone GA, Kocher A, Borbone PG, Khartanovich VI, et al. The source of the Black Death in fourteenth-century central Eurasia. *Nature.* 2022;606(7915):718–724. [doi:10.1038/s41586-022-04800-3](https://doi.org/10.1038/s41586-022-04800-3)
