---
slug: edna-biodiversity
title: "DNA môi trường trong giám sát đa dạng sinh học"
description: "Nước, đất và không khí mang DNA của những sinh vật sống trong đó. Bài viết mô tả cách xây dựng một khảo sát eDNA, những giả định nó dựa vào, và một phát hiện eDNA đỡ được và không đỡ được những phát biểu nào."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/edna-biodiversity-cover.jpg
---

:::info
DNA môi trường, hay eDNA, là DNA thu từ một môi trường — nước, trầm tích, đất, tuyết hay không khí — chứ không thu từ một cá thể sinh vật. Việc phát hiện loài từ vật liệu này đã được chứng minh ở nước ao hơn mười năm trước, và metabarcoding từ đó được áp dụng cho cá, lưỡng cư, thực vật và động vật không xương sống ở hồ, sông và biển. Sức hấp dẫn đối với giám sát là rõ ràng: một mẫu nước có thể cho biết về một quần xã mà không có phương pháp này thì cần bẫy, lưới và người quan sát. Tuy nhiên, diễn giải kết quả phải qua lấy mẫu, vận chuyển và phân hủy, và một kết quả eDNA phải được đọc với các bước đó trong đầu. Bài viết mô tả tín hiệu đến từ đâu và một phát hiện đỡ được điều gì.
:::

## Một khảo sát eDNA thực chất đo gì

Một khảo sát eDNA không giải trình tự sinh vật; nó giải trình tự DNA mà chúng rơi ra. Tế bào bong tróc, chất nhầy, phân, phấn hoa và mô phân hủy đều góp vào nhóm DNA mà bộ lọc hay chiết xuất đất bắt được, cùng với DNA của vi khuẩn, nấm và bất kỳ ai đã chạm vào thiết bị. Vì vậy kết quả của một lần metabarcoding là bản ghi sự hiện diện của DNA tại thời điểm và vị trí lấy mẫu, không phải cuộc điều tra số cá thể, không phải ước lượng sinh khối và không phải phát biểu về ai còn sống trong ngày hôm đó. Chuỗi giữa mẫu và bản ghi đó — lọc, bảo quản, chiết tách, phát hiện mục tiêu, chuẩn bị thư viện, giải trình tự, rồi basecalling, lọc chất lượng, demultiplex và gán phân loại — được Ip và cộng sự trình bày như một quy trình tường minh, trong đó mỗi bước là một đánh đổi về chi phí, thời gian, độ tin cậy và thiết bị (Ip và cộng sự, 2026).

![Sơ đồ kiểu Sankey của quy trình eDNA từ lấy mẫu và lọc nước qua bảo quản, chiết tách, phát hiện mục tiêu, chuẩn bị thư viện, giải trình tự, basecalling, lọc chất lượng, demultiplex đến gán phân loại, với các phương án khác nhau ở mỗi bước và các trục chi phí, thời gian, độ tin cậy, thiết bị](./imgs/edna-workflow-tradeoffs-ip2026.jpg)

*Hình 1 — Chuỗi từ lấy mẫu đến gán tên, vẽ như các lựa chọn chứ không phải một quy trình cố định. Những dải ribbon nối các phương án ở từng bước — thiết bị lọc, kit bảo quản và chiết, phát hiện mục tiêu kiểu metabarcoding rộng hay qPCR đặc hiệu, chuẩn bị thư viện, nền tảng giải trình tự, mô hình basecalling, công cụ demultiplex và phần mềm gán phân loại — với trục dọc xếp chúng theo một đại lượng tổng hợp gồm chi phí, thời gian và thiết bị trên mỗi taxon phát hiện được, còn trục ngang chạy các bước theo thứ tự. Mũi tên đỏ đánh dấu những bước được kiểm chứng trong nghiên cứu đó; nhãn chuẩn bị thư viện và giải trình tự in xám, cùng các phương án như MinION Mk1C, chỉ là lựa chọn minh hoạ được chọn chứ không được kiểm chứng ở đây. Từ Ip YCA, Allan EA, Hirsch SL và Kelly RP, "Fast, Flexible, Feasible: A Transparent Framework for Evaluating eDNA Workflow Trade-Offs in Resource-Limited Settings", *Molecular Ecology Resources* 26(1) (2026), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1111/1755-0998.70091](https://doi.org/10.1111/1755-0998.70091), [PMC12760245](https://pmc.ncbi.nlm.nih.gov/articles/PMC12760245/); giữ nguyên.*

Một lần phát hiện đơn lẻ một loài hiếm trong một mẫu là bằng chứng DNA của nó có mặt; con vật có thật sự có mặt, ở khoảng cách nào và cách đó bao lâu là những câu hỏi riêng mà dữ liệu một mình không trả lời được. Cách phát biểu an toàn nhất là báo cáo chính phát hiện, kèm ngữ cảnh lấy mẫu, và coi kết luận hiện diện–vắng mặt là sản lượng chính.

## Nguồn, vận chuyển và phân hủy

DNA liên tục đi vào nước từ sinh vật và liên tục phân hủy. Phân hủy tương đối nhanh, với tín hiệu phát hiện được thường giảm dần trong vài ngày đến vài tuần, nên eDNA thường phản ánh sự hiện diện gần đây, cục bộ chứ không phải lịch sử dài. DNA cũng không đứng yên: nó trôi theo dòng, lắng vào trầm tích và bị cuốn đi, nên một phát hiện tại một điểm có thể tương ứng với sinh vật ở phía thượng lưu điểm đó. Tín hiệu đi xa bao nhiêu phụ thuộc hệ thống, loài và assay, với các ước tính từ vài chục mét đến vài kilomet ở nước chảy.

Những tính chất này định hình thiết kế lấy mẫu. Thể tích lọc, kích thước lỗ lọc, số lần lặp và vị trí lấy mẫu đều thay đổi cái được bắt được. Một thiết kế cho ao nhỏ không chuyển trực tiếp sang sông, và kết quả âm đặc biệt nhạy với nó: không phát hiện được loài dù nó có mặt có thể do lọc chưa đủ nước, lặp lại chưa đủ, hoặc assay không khuếch đại được mục tiêu trong điều kiện áp dụng.

## Thiết kế assay và cơ sở dữ liệu tham chiếu

Hai lựa chọn kỹ thuật chi phối sản lượng phân loại. Thứ nhất là marker: một vùng ngắn, biến động, khuếch đại được trên toàn nhóm mục tiêu nhưng phân biệt được giữa các loài. Không có marker nào làm được điều đó cho toàn bộ sự sống, nên phần lớn nghiên cứu dùng một marker cho mỗi nhóm — cá, lưỡng cư, thực vật, động vật không xương sống — và chấp nhận các taxon ngoài vùng khuếch đại là vô hình. Thứ hai là cơ sở dữ liệu tham chiếu: một chuỗi chỉ được gán tên nếu tồn tại chuỗi tham chiếu trùng khớp, được xác định đúng. Khoảng trống trong cơ sở dữ liệu chuyển thẳng thành chuỗi không gán được hoặc gán sai, và khoảng trống đó không đều giữa các nhóm taxon và các vùng địa lý. Một năm lấy mẫu trên một dòng sông cho thấy hai lựa chọn đó cùng sản xuất ra gì: tại 14 điểm trên sông Conwy ở Wales, marker 12S gán các read cá tới cấp loài, trong khi marker 18S và COI chạy trên cùng vật liệu chỉ giải quyết được động vật hậu bối và chân khớp thủy sinh tới cấp ngành, với các ngành ít read vẽ màu trắng và mục "Other" nằm trong chú giải (Perry và cộng sự, 2024).

![Các cột chồng tỉ lệ read eDNA đã chuẩn hoá cho 14 điểm lấy mẫu trên sông Conwy, nhóm thành đoạn thượng lưu, giữa và hạ lưu, hiển thị ở ba hàng cho cá phát hiện bằng marker 12S, động vật hậu bối bằng marker 18S và chân khớp thủy sinh bằng marker COI, mỗi cột tô màu theo taxon](./imgs/edna-riverine-detections-perry2024.jpg)

*Hình 2 — Phát hiện theo từng điểm và từng marker: tỉ lệ read đã chuẩn hoá từ 14 điểm (E01–E14) trên sông Conwy, Wales, được lấy tại 19 thời điểm trong một năm và nhóm thành đoạn thượng lưu, giữa và hạ lưu; mỗi cột mảnh là một mẫu. Ba hàng là ba assay chạy trên cùng vật liệu — cá với marker 12S (b), định loại tới cấp loài; động vật hậu bối với marker 18S (c) và chân khớp thủy sinh với marker COI (d), cả hai chỉ định loại tới cấp ngành, màu trắng đánh dấu ngành có số read thấp và "Other" là một mục trong chú giải. Thành phần thay đổi dọc theo sông và giữa các thời điểm, và ba marker không báo cáo cùng những quần xã ở cùng độ phân giải. Panel (a) của hình gốc, bản đồ lưu vực, không hiển thị ở đây vì dữ liệu bản đồ mang bản quyền Crown và giấy phép Ordnance Survey riêng. Từ Perry WB, Seymour M, Orsini L, Jâms IB, Milner N, Edwards F, và cộng sự, "An integrated spatio-temporal view of riverine biodiversity using environmental DNA metabarcoding", *Nature Communications* 15 (2024), Hình 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1038/s41467-024-48640-3](https://doi.org/10.1038/s41467-024-48640-3), [PMC11116482](https://pmc.ncbi.nlm.nih.gov/articles/PMC11116482/); cắt tới panel b–d và thu nhỏ, các phần còn lại không đổi.*

| Thành phần | Quyết định điều gì | Chế độ lỗi thường gặp |
|---|---|---|
| Marker (cặp primer) | Nhóm taxon nào thu được ngay từ đầu | Taxon ngoài vùng khuếch đại không được phát hiện |
| Cơ sở dữ liệu tham chiếu | Chuỗi nào gọi được tên | Loài không có trong cơ sở dữ liệu bị bỏ trống hoặc dán nhãn sai |
| Thiết kế lấy mẫu | Phần nào của quần xã được đại diện | Kết quả âm dù loài có mặt |
| Phân hủy và vận chuyển | Ý nghĩa không gian và thời gian của phát hiện | Phát hiện bị quy cho chính điểm lấy mẫu |

*Bảng 1 — Mỗi bước giữa sinh vật còn sống và tên loài trong bảng kết quả đều mang giả định riêng của nó.*

## eDNA đỡ được gì và không đỡ được gì

Là công cụ hiện diện–vắng mặt, eDNA hoạt động khá tốt trong các so sánh với phương pháp khảo sát truyền thống cho động vật có xương sống thủy sinh, và trong vài trường hợp phát hiện được loài mà khảo sát bằng mắt và bắt giữ bỏ sót. Nó còn ít xâm lấn hơn, điều này quan trọng với loài hiếm và được bảo vệ. Tuy nhiên xác suất phát hiện hiếm khi bằng 1, và phần lớn các nghiên cứu đã công bố mô tả nó một cách tường minh thay vì giả định. Việc so sánh với một phương pháp chuẩn hoá được tài liệu hoá theo từng hồ: qua một năm lấy mẫu ở ba hồ tại Pháp, metabarcoding cho số loài cá nhiều hơn protocol gillnet chuẩn hoá theo WFD chạy tại cùng các điểm, và những loài chỉ thu được bằng eDNA gồm các taxon đáy, một loài cá nhỏ du nhập và lươn di cư — điều mà nhóm tác giả đọc như độ nhạy cao hơn của eDNA so với tính chọn lọc của lưới, đồng thời lưu ý rằng lợi thế chung không đúng ở mọi vị trí hay mọi đợt lấy mẫu (Hervé và cộng sự, 2022).

![Ba biểu đồ Venn so sánh số loài cá phát hiện bằng eDNA metabarcoding với số loài tìm thấy bằng khảo sát gillnet chuẩn hoá ở ba hồ: Aiguebelette, Serre-Ponçon và Etang des Aulnes](./imgs/edna-vs-gillnet-detections-alix2022.jpg)

*Hình 3 — Hai cuộc khảo sát trên cùng quần xã cá: số loài phát hiện bằng eDNA metabarcoding gộp mọi đợt lấy mẫu (màu vàng) so với số loài tìm thấy bằng protocol gillnet chuẩn hoá theo WFD, hai đợt mỗi hồ (màu xanh), tại (A) hồ Aiguebelette, (B) hồ Serre-Ponçon và (C) Etang des Aulnes. Các con số hiển thị là 14 loài do cả hai phương pháp ghi nhận và 5 loài chỉ có eDNA tại Aiguebelette; 13 loài chung, 5 loài chỉ eDNA và 1 loài chỉ lưới tại Serre-Ponçon; 11 loài chung, 6 loài chỉ eDNA và 1 loài chỉ lưới tại Etang des Aulnes — eDNA giàu hơn về tổng số ở cả ba hồ, nhưng không ở mọi vị trí hay mọi đợt. Từ Hervé A, Domaizon I, Baudoin JM, Dejean T, Gibert P, Jean P, và cộng sự, "Spatio-temporal variability of eDNA signal and its implication for fish monitoring in lakes", *PLOS ONE* 17(8) (2022), Hình 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [doi:10.1371/journal.pone.0272660](https://doi.org/10.1371/journal.pone.0272660), [PMC9374266](https://pmc.ncbi.nlm.nih.gov/articles/PMC9374266/); thu nhỏ, các phần còn lại không đổi.*

Chỗ phát biểu khó hơn là độ phong phú tương đối. Lượng DNA một sinh vật rơi ra thay đổi theo kích thước, giai đoạn sống, sinh lý và hành vi, nên số lượng chuỗi đọc không thể đọc như số cá thể. Các nghiên cứu so sánh lượng eDNA với sinh khối hay độ phong phú đã tìm thấy tương quan trong điều kiện kiểm soát, nhưng quan hệ phụ thuộc vào sinh vật và ngữ cảnh cụ thể, và các diễn giải định lượng được coi là sơ bộ trừ khi được hiệu chuẩn cho hệ thống đang xét.

## Trên nền tảng

Với khảo sát eDNA dựa trên amplicon — marker 16S, 18S, ITS hay COI — kiểm soát chất lượng, cắt primer, denoise và gán phân loại chạy qua [nf-core/ampliseq](https://nf-co.re/ampliseq). Trên Omicslab pipeline này là một job phân tích: metadata mẫu, bảng ASV và các gán phân loại được lưu cùng lần chạy, nên khảo sát có thể phân tích lại khi cơ sở dữ liệu tốt hơn.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics môi trường trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Ficetola GF, Miaud C, Pompanon F, Taberlet P. Species detection using environmental DNA from water samples. *Biol Lett.* 2008;4(4):423–425. [doi:10.1098/rsbl.2008.0118](https://doi.org/10.1098/rsbl.2008.0118)
- Thomsen PF, Willerslev E. Environmental DNA — an emerging tool in conservation for monitoring past and present biodiversity. *Biol Conserv.* 2016;183:4–18. [doi:10.1016/j.biocon.2014.11.019](https://doi.org/10.1016/j.biocon.2014.11.019)
- Deiner K, Bik EM, Mächler E, Seymour M, Lacoursière-Roussel A, Altermatt F, et al. Environmental DNA metabarcoding: transforming how we survey animal and plant communities. *Mol Ecol.* 2017;26(21):5872–5895. [doi:10.1111/mec.14350](https://doi.org/10.1111/mec.14350)
- Miya M, Sato Y, Fukunaga T, Sado T, Poulsen JY, Sato K, et al. MiFish, a set of universal PCR primers for metabarcoding environmental DNA from fishes: detection of more than 250 subtropical marine species. *R Soc Open Sci.* 2015;2(7):150088. [doi:10.1098/rsos.150088](https://doi.org/10.1098/rsos.150088)
- Ip YCA, Allan EA, Hirsch SL, Kelly RP. Fast, flexible, feasible: a transparent framework for evaluating eDNA workflow trade-offs in resource-limited settings. *Mol Ecol Resour.* 2026;26(1):e70091. [doi:10.1111/1755-0998.70091](https://doi.org/10.1111/1755-0998.70091)
- Perry WB, Seymour M, Orsini L, Jâms IB, Milner N, Edwards F, et al. An integrated spatio-temporal view of riverine biodiversity using environmental DNA metabarcoding. *Nat Commun.* 2024;15(1):4372. [doi:10.1038/s41467-024-48640-3](https://doi.org/10.1038/s41467-024-48640-3)
- Hervé A, Domaizon I, Baudoin JM, Dejean T, Gibert P, Jean P, et al. Spatio-temporal variability of eDNA signal and its implication for fish monitoring in lakes. *PLOS ONE.* 2022;17(8):e0272660. [doi:10.1371/journal.pone.0272660](https://doi.org/10.1371/journal.pone.0272660)
