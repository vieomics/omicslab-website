---
slug: edna-biodiversity
title: "DNA môi trường trong giám sát đa dạng sinh học"
description: "Nước, đất và không khí mang DNA của những sinh vật sống trong đó. Bài viết mô tả cách xây dựng một khảo sát eDNA, những giả định nó dựa vào, và một phát hiện eDNA đỡ được và không đỡ được những phát biểu nào."
tags: [environmental-genomics, edna, article]
authors: [vieomics]
image: ./imgs/edna-biodiversity-cover.jpg
---

:::info
DNA môi trường, hay eDNA, là DNA thu từ một môi trường — nước, trầm tích, đất, tuyết hay không khí — chứ không thu từ một cá thể sinh vật. Việc phát hiện loài từ vật liệu này đã được chứng minh ở nước ao hơn mười năm trước, và metabarcoding từ đó được áp dụng cho cá, lưỡng cư, thực vật và động vật không xương sống ở hồ, sông và biển. Sức hấp dẫn đối với giám sát là rõ ràng: một mẫu nước có thể cho biết về một quần xã mà không có phương pháp này thì cần bẫy, lưới và người quan sát. Tuy nhiên, diễn giải kết quả phải qua lấy mẫu, vận chuyển và phân hủy, và một kết quả eDNA phải được đọc với các bước đó trong đầu. Bài viết mô tả tín hiệu đến từ đâu và một phát hiện đỡ được điều gì.
:::

## Một khảo sát eDNA thực chất đo gì

Một khảo sát eDNA không giải trình tự sinh vật; nó giải trình tự DNA mà chúng rơi ra. Tế bào bong tróc, chất nhầy, phân, phấn hoa và mô phân hủy đều góp vào nhóm DNA mà bộ lọc hay chiết xuất đất bắt được, cùng với DNA của vi khuẩn, nấm và bất kỳ ai đã chạm vào thiết bị. Vì vậy kết quả của một lần metabarcoding là bản ghi sự hiện diện của DNA tại thời điểm và vị trí lấy mẫu, không phải cuộc điều tra số cá thể, không phải ước lượng sinh khối và không phải phát biểu về ai còn sống trong ngày hôm đó.

Một lần phát hiện đơn lẻ một loài hiếm trong một mẫu là bằng chứng DNA của nó có mặt; con vật có thật sự có mặt, ở khoảng cách nào và cách đó bao lâu là những câu hỏi riêng mà dữ liệu một mình không trả lời được. Cách phát biểu an toàn nhất là báo cáo chính phát hiện, kèm ngữ cảnh lấy mẫu, và coi kết luận hiện diện–vắng mặt là sản lượng chính.

## Nguồn, vận chuyển và phân hủy

DNA liên tục đi vào nước từ sinh vật và liên tục phân hủy. Phân hủy tương đối nhanh, với tín hiệu phát hiện được thường giảm dần trong vài ngày đến vài tuần, nên eDNA thường phản ánh sự hiện diện gần đây, cục bộ chứ không phải lịch sử dài. DNA cũng không đứng yên: nó trôi theo dòng, lắng vào trầm tích và bị cuốn đi, nên một phát hiện tại một điểm có thể tương ứng với sinh vật ở phía thượng lưu điểm đó. Tín hiệu đi xa bao nhiêu phụ thuộc hệ thống, loài và assay, với các ước tính từ vài chục mét đến vài kilomet ở nước chảy.

Những tính chất này định hình thiết kế lấy mẫu. Thể tích lọc, kích thước lỗ lọc, số lần lặp và vị trí lấy mẫu đều thay đổi cái được bắt được. Một thiết kế cho ao nhỏ không chuyển trực tiếp sang sông, và kết quả âm đặc biệt nhạy với nó: không phát hiện được loài dù nó có mặt có thể do lọc chưa đủ nước, lặp lại chưa đủ, hoặc assay không khuếch đại được mục tiêu trong điều kiện áp dụng.

## Thiết kế assay và cơ sở dữ liệu tham chiếu

Hai lựa chọn kỹ thuật chi phối sản lượng phân loại. Thứ nhất là marker: một vùng ngắn, biến động, khuếch đại được trên toàn nhóm mục tiêu nhưng phân biệt được giữa các loài. Không có marker nào làm được điều đó cho toàn bộ sự sống, nên phần lớn nghiên cứu dùng một marker cho mỗi nhóm — cá, lưỡng cư, thực vật, động vật không xương sống — và chấp nhận các taxon ngoài vùng khuếch đại là vô hình. Thứ hai là cơ sở dữ liệu tham chiếu: một chuỗi chỉ được gán tên nếu tồn tại chuỗi tham chiếu trùng khớp, được xác định đúng. Khoảng trống trong cơ sở dữ liệu chuyển thẳng thành chuỗi không gán được hoặc gán sai, và khoảng trống đó không đều giữa các nhóm taxon và các vùng địa lý.

| Thành phần | Quyết định điều gì | Chế độ lỗi thường gặp |
|---|---|---|
| Marker (cặp primer) | Nhóm taxon nào thu được ngay từ đầu | Taxon ngoài vùng khuếch đại không được phát hiện |
| Cơ sở dữ liệu tham chiếu | Chuỗi nào gọi được tên | Loài không có trong cơ sở dữ liệu bị bỏ trống hoặc dán nhãn sai |
| Thiết kế lấy mẫu | Phần nào của quần xã được đại diện | Kết quả âm dù loài có mặt |
| Phân hủy và vận chuyển | Ý nghĩa không gian và thời gian của phát hiện | Phát hiện bị quy cho chính điểm lấy mẫu |

*Bảng 1 — Mỗi bước giữa sinh vật còn sống và tên loài trong bảng kết quả đều mang giả định riêng của nó.*

## eDNA đỡ được gì và không đỡ được gì

Là công cụ hiện diện–vắng mặt, eDNA hoạt động khá tốt trong các so sánh với phương pháp khảo sát truyền thống cho động vật có xương sống thủy sinh, và trong vài trường hợp phát hiện được loài mà khảo sát bằng mắt và bắt giữ bỏ sót. Nó còn ít xâm lấn hơn, điều này quan trọng với loài hiếm và được bảo vệ. Tuy nhiên xác suất phát hiện hiếm khi bằng 1, và phần lớn các nghiên cứu đã công bố mô tả nó một cách tường minh thay vì giả định.

Chỗ phát biểu khó hơn là độ phong phú tương đối. Lượng DNA một sinh vật rơi ra thay đổi theo kích thước, giai đoạn sống, sinh lý và hành vi, nên số lượng chuỗi đọc không thể đọc như số cá thể. Các nghiên cứu so sánh lượng eDNA với sinh khối hay độ phong phú đã tìm thấy tương quan trong điều kiện kiểm soát, nhưng quan hệ phụ thuộc vào sinh vật và ngữ cảnh cụ thể, và chúng tôi coi các diễn giải định lượng là sơ bộ trừ khi được hiệu chuẩn cho hệ thống đang xét.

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
