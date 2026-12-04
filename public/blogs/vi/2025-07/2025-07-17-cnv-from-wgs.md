---
slug: cnv-from-wgs
title: "Gọi biến đổi số bản sao từ WGS: độ sâu, bin và baseline"
description: "Trong WGS, số bản sao được đo từ độ sâu đọc. Phần khó không nằm ở công cụ gọi mà ở kích thước bin, hiệu chỉnh GC và baseline định nghĩa hai bản sao."
authors: [vieomics]
tags: [variant-calling, genomics, article]
image: ./imgs/cnv-from-wgs-cover.jpg
---

:::info
Giải trình tự toàn hệ gene đo số bản sao một cách gián tiếp, qua độ sâu đọc: một vùng có ba bản sao cho khoảng 1,5 lần số read của vùng lưỡng bội, và vùng có một bản sao cho khoảng một nửa. Phép đo là tương đối và nhiễu, chịu ảnh hưởng của hàm lượng GC ([thiên lệch GC](/blogs/gc-content-pcr-bias)), khả năng mapping, cách chuẩn bị thư viện và baseline được chọn để đại diện cho hai bản sao. Trong kinh nghiệm của chúng tôi, công cụ gọi hiếm khi là yếu tố giới hạn; baseline và kích thước bin thường là yếu tố đó.
:::

## Độ sâu là tín hiệu

Độ sâu tỉ lệ với số bản sao, nhưng chỉ sau khi read được gom vào bin và hiệu chỉnh các thiên lệch khiến một số vùng tích lũy nhiều read hơn. Bin có thể từ vài trăm base pair đến một megabase. Mỗi bin đóng góp một giá trị đếm, và giá trị đó được chuyển thành tỉ lệ so với baseline.

![Tỉ lệ log2 độ sâu toàn hệ gen trên nhiễm sắc thể 1 đến 22 của mẫu whole-genome độ phủ thấp, với vùng tăng và mất được tô màu](./imgs/wgs-copy-ratio-profile-lowpass.jpg)

*Hình 1 — Phổ độ sâu toàn hệ gen ở độ phủ 0,1×. Mỗi điểm là một bin, biểu diễn theo log2 tỉ lệ so với đường nền trung tính trên các nhiễm sắc thể 1–22; vùng tăng được tô xanh và vùng mất được tô cam. Ngay ở độ phủ thấp này, các biến cố rộng vẫn hiện ra như dịch chuyển của đường nền, còn biến cố khu trú và nhiễu từng bin thì không tách được. Cắt lấy panel A của Hình 1 và phóng to 2× từ [Salachan và cộng sự (2023)](https://doi.org/10.1038/s41598-023-49811-w), *Scientific Reports*, CC BY 4.0.*

Nhiều thiên lệch tác động trước khi tín hiệu sinh học trở nên rõ. Vùng giàu GC và nghèo GC khuếch đại với hiệu suất khác nhau, tạo sóng dọc nhiễm sắc thể có thể lớn hơn một thay đổi một bản sao. Vùng lặp và đoạn nhân bản thu hút read mapping sai. Đoạn duplicate và cặp read chồng lấn làm phồng độ sâu ở bin nhỏ. Không yếu tố nào được loại bỏ bằng cách đổi công cụ gọi; chúng được xử lý trong bước chuẩn hóa hoặc bằng cách che các bin không đáng tin.

## Chuẩn hóa và baseline

Hiệu chỉnh GC thường là một phép khớp loess của độ sâu theo hàm lượng GC từng bin, áp dụng trong một mẫu hoặc trên một bộ tham chiếu. Các track mappability (khả năng mapping) loại những bin không thể định lượng đáng tin. Sau đó, câu hỏi là "trung tính" nghĩa là gì.

![Biểu đồ phân tán độ sâu từng bin theo tỉ lệ GC kèm khớp loess cho thấy sóng phủ lớn hơn một bậc số bản sao](./imgs/gc-coverage-bias-bins.png)

*Hình 2 — Độ sâu phụ thuộc nội dung GC trước khi phụ thuộc số bản sao. Mỗi điểm xám là một bin capture trong một mẫu khối u, biểu diễn theo tỉ lệ GC và log2 tỉ lệ bản sao; đường đỏ là khớp loess được trừ đi khi hiệu chỉnh. Thiên lệch trải rộng hơn một đơn vị log2, lớn hơn thay đổi một bản sao, nên hiệu chỉnh phải làm trước khi phân đoạn. Ví dụ là dữ liệu capture chọn lọc; bin WGS chịu cùng kiểu thiên lệch phụ thuộc GC, với biên độ tùy thư viện. Cắt lấy panel A của Hình 3 từ [Talevich và cộng sự (2016)](https://doi.org/10.1371/journal.pcbi.1004873), *PLOS Computational Biology*, CC BY 4.0.*

Mẫu normal ghép cặp định nghĩa trực tiếp: tỉ lệ độ sâu u/normal được đưa về một ở vùng lưỡng bội. Một nhóm mẫu normal có thể đóng vai trò tương tự khi không có mẫu ghép cặp, với cái giá là mang theo biến thiên của chính nhóm đó. Một số công cụ ước lượng baseline từ chính mẫu, dùng độ sâu phổ biến nhất, cách này hiệu quả khi phần lớn hệ gene ở độ bội trội và thất bại khi không phải vậy. Mỗi lựa chọn thay đổi những biến cố nhìn thấy được, nên baseline cần được ghi trong phần phương pháp.

## Bin: độ phân giải đối lại nhiễu

Bin nhỏ phát hiện biến cố khu trú nhưng mang nhiều nhiễu đếm hơn; bin lớn ổn định nhưng làm mờ thay đổi nhỏ. Kích thước phát hiện được với một độ tinh khiết và độ sâu cho trước xấp xỉ tỉ lệ nghịch với căn bậc hai số read mỗi bin, nên bin 1 kb cần độ phủ cao hơn nhiều so với bin 100 kb để phân giải mất một bản sao.

Bước phân đoạn sau đó gộp các bin lân cận có tỉ lệ tương tự thành từng đoạn. Circular binary segmentation và mô hình Markov ẩn là hai cách phổ biến; cả hai cho ra đoạn, không phải call. Chuyển đoạn thành call cần ngưỡng trên tỉ lệ và số bin tối thiểu, và ngưỡng này nên được nêu rõ vì nó quyết định gánh nặng được báo cáo.

| Nguồn thiên lệch | Ảnh hưởng lên độ sâu | Cách xử lý thường dùng |
|---|---|---|
| Hàm lượng GC | Sóng dọc nhiễm sắc thể | Hiệu chỉnh GC theo bin |
| Mappability | Độ sâu thấp ở vùng lặp | Che các bin không đáng tin |
| Duplicate và chồng lấn | Đỉnh cục bộ | Loại duplicate, cắt phần chồng lấn |
| Độ tinh khiết của u | Tỉ lệ bị nén về một | Ước lượng độ tinh khiết và độ bội |
| Thể dị bội | Dịch chuyển baseline trội | Khớp đồng thời độ tinh khiết và độ bội |

*Bảng 1 — Các nguồn thiên lệch độ sâu trong phân tích số bản sao từ WGS và cách hiệu chỉnh.*

## Số bản sao tuyệt đối cần độ tinh khiết và độ bội

Tỉ lệ độ sâu là tương đối. Chuyển nó thành số bản sao nguyên cần ước lượng độ tinh khiết của u và độ bội tổng thể của mẫu, và hai đại lượng này được khớp đồng thời vì nhiều tổ hợp độ tinh khiết và độ bội giải thích cùng một profile. Các công cụ như ASCAT, FACETS và ACE dùng thông tin đặc thù allele — tần suất allele B tại các vị trí dị hợp — để ràng buộc phép khớp. Không có ràng buộc đó, một hệ gene lưỡng bội với độ tinh khiết 50% và một hệ gene tứ bội với độ tinh khiết 25% có thể cho profile độ sâu tương tự.

Tần suất allele cũng phát hiện mất dị hợp tử không đổi số bản sao, điều mà chỉ độ sâu không thấy được. Đó là một lý do phân tích số bản sao từ WGS thường được ghép với bước gọi biến thể thay vì chạy như một phép tính độ sâu độc lập.

## WGS thêm gì và không thêm gì

So với capture exome, WGS cho độ phủ đồng đều hơn, tiếp cận vùng không mã hóa và, khi có công cụ gọi biến thể cấu trúc, phát hiện được biến cố cân bằng cùng điểm gãy mà độ sâu không phân giải được. WGS không xóa bỏ giới hạn do độ tinh khiết, thành phần lặp hay thể khảm mức thấp, và không làm một dòng 5% hiện ra ở độ phủ 30×. WGS từ FFPE còn thêm các vấn đề phân mảnh đã trình bày ở bài khác trên trang này.

## Trên nền tảng

`nf-core/sarek` chạy CNVkit, Control-FREEC và ASCAT trên dữ liệu WGS hoặc exome đã align, chọn công cụ bằng `--tools` và cung cấp mẫu normal ghép cặp qua samplesheet. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và kết quả phân đoạn được lưu cùng ước lượng độ tinh khiết và độ bội để xem lại đồng thời.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Alkan, Coe & Eichler (2011), *Nature Reviews Genetics* — [doi:10.1038/nrg2958](https://doi.org/10.1038/nrg2958)
- Abyzov và cộng sự (2011), *Genome Research* — [doi:10.1101/gr.114876.110](https://doi.org/10.1101/gr.114876.110)
- Talevich và cộng sự (2016), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1004873](https://doi.org/10.1371/journal.pcbi.1004873)
- Zare và cộng sự (2017), *BMC Bioinformatics* — [doi:10.1186/s12859-017-1705-x](https://doi.org/10.1186/s12859-017-1705-x)
