---
slug: rare-disease-exome
title: "Giải trình tự exome cho bệnh hiếm: từ dữ liệu đọc đến danh sách rút gọn các biến thể"
description: "Giải trình tự toàn bộ vùng mã hóa là xét nghiệm bậc đầu thường gặp cho bệnh di truyền hiếm nghi ngờ. Bài viết theo các bước từ dữ liệu giải trình tự tới danh sách rút gọn biến thể nghi ngờ, tổng hợp hiệu năng chẩn đoán được công bố và ghi nhận những nơi exome vẫn mù."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/rare-disease-exome-cover.jpg
---

:::info
Với một bệnh nhân nghi ngờ bệnh di truyền hiếm, giải trình tự toàn bộ vùng mã hóa (exome) tập trung reads vào các vùng mã hóa protein, nơi phần lớn biến thể bệnh đã biết của các bệnh Mendel được tìm thấy. Các nhóm lâm sàng đầu tiên báo cáo chẩn đoán được cho khoảng một phần tư đến một phần ba số bệnh nhân được giới thiệu, và hiệu năng đã tăng lên khi pipeline, tri thức gene–bệnh và quy mô nhóm nghiên cứu lớn dần. Exome không phủ mọi lớp biến thể, nên kết quả âm tính không khép lại ca bệnh.
:::

## Vì sao exome là điểm khởi đầu

Exome — trình tự mã hóa của các gene mã hóa protein cùng một số vùng nối và vùng không dịch mã được chọn — thường được ước tính chiếm 1–2% hệ gen. Phần lớn gene bệnh đã được thiết lập cho các rối loạn Mendel mang biến thể gây bệnh ở các vùng mã hóa này, nên exome bắt lấy lớp biến thể nhiều khả năng giải thích một kiểu hình Mendel, với chi phí giải trình tự thấp hơn nhiều so với giải trình tự toàn hệ gen.

Sự ưu tiên này là kinh nghiệm hơn là nguyên tắc: biến thể mã hóa dễ diễn giải hơn vì tác động lên protein thường dự đoán được, trong khi diễn giải biến thể không mã hóa vẫn dựa trên bằng chứng yếu hơn. Khi câu hỏi lâm sàng chỉ về nguyên nhân không mã hóa, cấu trúc hoặc liên quan lặp lại, giải trình tự toàn hệ gen có thể là xét nghiệm đầu tiên phù hợp hơn.

## Từ reads đến danh sách rút gọn

Một phân tích exome cho bệnh hiếm đi theo chuỗi bước thông thường. Reads được căn chỉnh với hệ gen tham chiếu; biến thể được gọi và gọi đồng bộ giữa các thành viên gia đình khi có sẵn; công cụ gọi số bản sao từ độ sâu đôi khi được chạy song song với gọi biến thể nhỏ; và kết quả được chú giải với mô hình gene, cơ sở dữ liệu tần suất quần thể và các bảng xếp hạng gene theo kiểu hình. Từ đó, các bộ lọc thu hẹp danh sách: hiếm trong quần thể, dự đoán gây hại, nằm trong gene có thể liên quan tới kiểu hình, và nhất quán với kiểu di truyền của bệnh nhân.

Mỗi biến thể nghi ngờ sau đó được đánh giá theo tiêu chí công bố như hướng dẫn ACMG/AMP cho biến thể trình tự (Richards và cộng sự, 2015). Báo cáo cuối thường mô tả một số nhỏ kết quả nghi ngờ, cùng các phát hiện thứ phát được phòng lab đưa vào chính sách công bố của mình.

Pipeline `nf-variants` của Omicslab (kho `vieomics/nf-variants`) đóng gói chuỗi này thành một quy trình all-in-one: gọi biến thể cho mẫu normal, tumour, tumour-only và FFPE; dữ liệu Illumina, Oxford Nanopore và MGI; cùng chú giải và phân loại ACMG/AMP trong cùng một lần chạy. Đây là bản production tương ứng với các pipeline mã nguồn mở và chưa công khai — [trang nf-variants](/blogs/nf-variants) mô tả phạm vi, còn [liên hệ](/contact) là đường đánh giá sớm.

## Các nhóm nghiên cứu đầu tiên báo cáo gì

Hiệu năng chẩn đoán là con số được trích nhiều nhất, và các con số đầu tiên nhất quán với nhau. Chuỗi lâm sàng đầu tiên tại Baylor báo cáo chẩn đoán cho khoảng một phần tư bệnh nhân được giới thiệu với rối loạn Mendel nghi ngờ (Yang và cộng sự, 2013). Chương trình exome lâm sàng tại UCLA báo cáo tỉ lệ chẩn đoán tương tự trong một chuỗi liên tiếp lớn (Lee và cộng sự, 2014). Việc triển khai lâm sàng rộng hơn trên các nhóm theo pha báo cáo các con số tương đương với biến động lớn theo kiểu hình (Retterer và cộng sự, 2016). Các hiệu năng này đạt được trên quần thể đã được giới thiệu, thường đã đi chẩn đoán nhiều năm; không nên đọc chúng như một lời hứa cho mọi bệnh nhân, vì lựa chọn kiểu hình, cấu trúc gia đình và phiên bản pipeline đều làm dịch các con số.

## Exome không thấy gì

Điểm mù của exome theo từ thiết kế. Biến thể sâu trong intron và vùng điều hòa phần lớn không có, nên biến thể intron phá vùng nối và biến đổi vùng promoter không được nhận ra trừ khi được tìm kiếm chủ đích. Biến thể cấu trúc chỉ suy ra một phần từ độ sâu thu giữ, còn tái sắp xếp cân bằng, giãn nở trình tự lặp lại và dấu epigenetic không được phủ. Độ phủ ở mức exon không đồng đều, và các exon phủ thấp là nơi các biến cố đơn exon dễ bị bỏ sót nhất.

Vì tri thức gene–bệnh liên tục tăng, thực hành chuẩn là phân tích lại exome âm tính sau vài năm; chẩn đoán mới thường xuyên được tìm thấy trong các ca trước đó âm tính, đặc biệt với gene bệnh mới được thiết lập. Phân tích lại từ dữ liệu lưu là một trong những lợi thế thực tế của xét nghiệm dựa trên giải trình tự so với xét nghiệm đơn gene.

| Giai đoạn | Mục đích | Lỗi thường gặp |
|---|---|---|
| Căn chỉnh | Đặt reads lên hệ gen tham chiếu | Ánh xạ kém ở vùng lặp lại và vùng tương đồng |
| Gọi biến thể | Phát hiện SNV và indel nhỏ | Khoảng trống phủ ở exon giàu GC; các công cụ không thống nhất |
| Gọi số bản sao | Phát hiện mất đoạn và nhân đoạn mức exon | Điểm gãy không chính xác; biến cố đơn exon không đáng tin |
| Chú giải và lọc | Xếp hạng biến thể theo tần suất và kiểu hình | Lọc quá hẹp có thể bỏ các kết quả thật |
| Diễn giải | Phân loại ứng viên theo ACMG/AMP | Tỉ lệ VUS vẫn cao; tri thức thay đổi theo thời gian |

*Bảng 1 — Các giai đoạn của phân tích exome bệnh hiếm, cùng những lỗi thường gây bỏ sót hoặc kết quả mơ hồ.*

## Trên nền tảng

`nf-core/raredisease` triển khai chuỗi trên — căn chỉnh, gọi biến thể nhỏ và biến thể cấu trúc, chú giải và ưu tiên theo kiểu hình — thành một quy trình có tài liệu, có phiên bản cho dữ liệu giải trình tự bệnh hiếm. Pipeline và tham số được mô tả tại [nf-co.re/raredisease](https://nf-co.re/raredisease). Cũng như mọi pipeline, phòng lab vẫn cần xác nhận (validation) trên dữ liệu và yêu cầu báo cáo của mình trước khi dùng lâm sàng.

`nf-variants` là lựa chọn production all-in-one cho cùng phân tích: loại mẫu và nền tảng là đầu vào của một quy trình, còn chú giải ACMG/AMP nằm trong đầu ra thay vì là bước hạ nguồn riêng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Yang và cộng sự (2013), *New England Journal of Medicine* — [doi:10.1056/NEJMoa1306555](https://doi.org/10.1056/NEJMoa1306555)
- Lee và cộng sự (2014), *JAMA* — [doi:10.1001/jama.2014.14604](https://doi.org/10.1001/jama.2014.14604)
- Richards và cộng sự (2015), *Genetics in Medicine* — [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- Retterer và cộng sự (2016), *Genetics in Medicine* — [doi:10.1038/gim.2015.148](https://doi.org/10.1038/gim.2015.148)
