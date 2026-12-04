---
slug: genomic-data-privacy
title: "Quyền riêng tư của dữ liệu genome: điều gì định danh một người"
description: "Dữ liệu genome là dữ liệu cá nhân ngay cả trước khi gắn tên vào đó. Bài viết điểm lại những thành phần của bộ dữ liệu có thể liên kết trình tự về về một cá nhân, các nghiên cứu tái định danh đã chứng minh điều gì, và định danh nào đáng chú ý nhất khi dữ liệu giải trình tự được chia sẻ."
tags: [data-governance, article]
authors: [vieomics]
image: ./imgs/genomic-data-privacy-cover.jpg
---

:::info
Trình tự genome không mang theo tên, nhưng nó hoạt động như một định danh. Các văn bản pháp lý đối xử với nó theo cách đó — GDPR định nghĩa "dữ liệu di truyền" là dữ liệu cá nhân liên quan đến đặc điểm di truyền — và một loạt nghiên cứu tái định danh đã cho thấy trình tự có thể được lần về cá nhân từ một lượng ngữ cảnh đáng kể ít hơn những gì người ta tưởng. Bài viết này điểm lại điều gì trong một bộ dữ liệu giải trình tự có thể định danh một người, việc định danh đó đã được chứng minh như thế nào, và phần nào của việc công bố dữ liệu mang phần lớn rủi ro. Nội dung được viết như một bài tổng quan kỹ thuật, không phải tư vấn pháp lý.
:::

## Vì sao dữ liệu genome là một định danh

Hệ genome được chia sẻ, nhưng không đều. Người thân dùng chung phần lớn biến dị của nhau, nên một profile được đặt vào bộ dữ liệu không chỉ định danh người đóng mẫu mà cả các thành viên gia đình chưa từng đồng thuận. Một hệ genome cũng tồn tại lâu dài: khác với một mật khẩu hay số thẻ bị lộ, nó không thể thay thế, vì vậy mọi sự tiết lộ về cơ bản là vĩnh viễn. Hai đặc tính này — chia sẻ một phần và không thể đảo ngược — là lý do các khung quyền riêng tư nhắc riêng dữ liệu di truyền thay vì coi nó như dữ liệu nghiên cứu thông thường.

Trong thực hành hằng ngày, rủi ro định danh thường không đến từ chính trình tự. Nó đến từ metadata gắn kèm: họ tên, ngày sinh, mã mẫu, địa điểm thu mẫu, trạng thái bệnh, và cấu trúc thư mục nối các tệp với nhau.

## Những gì đã được chứng minh

Mối lo ngại không nằm trên lý thuyết. Homer và cộng sự đã cho thấy năm 2008 rằng sự hiện diện của một người trong một bộ dữ liệu quy mô lớn toàn bộ hệ genome có thể được phát hiện từ chính các thống kê tổng hợp, chỉ bằng một chip genotyping lấy từ DNA của người đó — kết quả này khiến NIH hạn chế truy cập dữ liệu genotype tổng hợp [1]. Gymrek và cộng sự sau đó đã tìm lại họ từ các đoạn lặp ngắn trong những genome được công bố công khai bằng cách đối chiếu với một cơ sở dữ liệu phả hệ, rồi kết hợp họ với tuổi và bang để định danh cá nhân [2]. Erlich và Narayanan đã tổng quan các con đường này và kết luận rằng nhiều định dạng công bố tưởng như vô hại — thống kê tổng hợp, metadata, và raw reads — mỗi loại đều mang một con đường tái định danh [3].

Các nghiên cứu này được thực hiện trên những bộ dữ liệu và trong các giả định riêng của từng bài; phạm vi áp dụng của chúng khác nhau. Nhưng cùng nhau, chúng xác lập mẫu hành vi quan trọng cho quản trị dữ liệu: định danh tích tụ quanh trình tự, và việc gỡ một lớp hiếm khi gỡ được rủi ro.

## Các định danh thực sự nằm ở đâu

| Thành phần | Ví dụ | Vì sao quan trọng |
|---|---|---|
| Định danh trực tiếp | Họ tên, số định danh quốc gia, email | Gỡ trước mọi chia sẻ; khi có mặt, bộ dữ liệu ngay lập tức là dữ liệu cá nhân |
| Định danh gần (quasi-identifier) | Ngày sinh, mã bưu chính, ngày thu mẫu | Sự kết hợp là duy nhất trong phần lớn cohort dù từng trường riêng khá thô |
| Mã cấp mẫu | Sample ID, mã chủ thể, vị trí plate và giếng | Mã dùng nhất quán giữa các tệp có thể được nối lại với tri thức trợ giúp |
| Metadata lâm sàng | Phenotype, chẩn đoán, quan hệ gia đình | Các nhóm nhỏ (một cặp anh chị em cùng bệnh) thu hẹp tập ứng viên rất nhanh |
| Kết quả phái sinh | Tần suất allele, thống kê tổng hợp, ảnh QC | Kết quả tổng hợp từng đủ để phát hiện sự hiện diện của một cá nhân [1] |

*Bảng 1 — Các thành phần của bộ dữ liệu genomics có thể liên kết trình tự với một người, cùng cơ chế của từng loại.*

Bảng trên gợi ý một phân chia công việc thực tế: định danh trực tiếp là bài toán xóa dữ liệu, định danh gần và metadata là bài toán thiết kế nghiên cứu, còn kết quả phái sinh là bài toán kiểm soát tiết lộ. Áp một quy tắc duy nhất cho cả ba thường cho ra bộ dữ liệu thô đến mức mất công dụng, hoặc việc công bố thoáng hơn ý định ban đầu.

## Các khung kiểm soát yêu cầu gì

Định nghĩa của GDPR về dữ liệu di truyền — dữ liệu cá nhân liên quan đến đặc điểm di truyền bẩm sinh hoặc thu được của một người — đưa toàn bộ các thành phần trên vào nhóm được bảo vệ, dù tên có hiện diện hay không [4]. Với các nhóm làm việc với dữ liệu giải trình tự người, hệ quả vận hành khá nhất quán giữa các khung: giảm thiểu những gì gắn kèm trình tự, giữ mã mẫu tách khỏi danh tính ở mức thiết kế nghiên cứu cho phép, hạn chế ai có thể nối các bảng trợ giúp về mã mẫu, và ghi lại các quyết định đó trong kế hoạch quản trị dữ liệu. Không bước nào trong số này làm bộ dữ liệu trở thành danh tính ẩn theo nghĩa hình thức; mục tiêu thực tế là giữ cho các con đường tái định danh — cả những con đường đã được chứng minh trong tài liệu lẫn những con đường riêng của từng cohort — trở nên khó khăn và có thể kiểm tra lại được.

## Phân tích chạy ở đâu

Các định danh ở trên quyết định không chỉ việc bỏ trường nào, mà cả việc triển khai nào phù hợp với dữ liệu.

**Nền tảng công khai dành cho dữ liệu nghiên cứu và dữ liệu không phải người.** Vi sinh vật, thực vật, động vật và mẫu môi trường, dữ liệu mô phỏng hoặc benchmark, và bộ dữ liệu công khai đã công bố hợp pháp hoặc đã khử định danh đúng cách có thể được phân tích ở đó. Dữ liệu cá nhân nhạy cảm — đặc biệt dữ liệu hệ gen hoặc sức khỏe của cá nhân tại Việt Nam — nằm ngoài phạm vi và không nên được tải lên. Ranh giới đó là một điều kiện sử dụng, không phải một thiết lập có thể tắt đi.

**Dữ liệu nhạy cảm được xử lý trong một triển khai self-hosted.** Tổ chức cần phân tích dữ liệu hệ gen hoặc sức khỏe của người đăng ký trước với tư cách một tổ chức; sau đó nhóm Omicslab hỗ trợ, trong phạm vi đã thỏa thuận, cho việc triển khai trên hạ tầng của chính tổ chức. Nền tảng là lớp quản lý, tổ chức thực hiện triển khai, vận hành và giữ dữ liệu, và không có dữ liệu nào được truyền tự động từ triển khai đó về Omicslab. Tổ chức có thể chọn cung cấp log hoặc thông tin chẩn đoán cụ thể, hoặc cho phép truy cập để hỗ trợ, và hợp đồng quy định phạm vi đó. Khi nhân sự Omicslab truy cập máy chủ hoặc xem dữ liệu để vận hành hay xử lý sự cố nền tảng, họ có thể đóng vai trò bên xử lý dữ liệu; nhãn trong hợp đồng không quyết định vai trò pháp lý.

**OMX-1 là lựa chọn cục bộ air-gapped.** Đây là sản phẩm nội bộ: một nền tảng cục bộ với phần cứng HPC và workstation, triển khai tại chỗ và tách khỏi các mạng công cộng. Giao diện là trực quan — mẫu được thêm và lượt chạy được khởi động bằng kéo thả — nên kỹ thuật viên phòng xét nghiệm có thể vận hành gần như các thiết bị ướt quen thuộc, không cần viết code. Việc tách mạng loại bỏ đường truyền, nhưng không loại bỏ nhu cầu kiểm soát truy cập, sao lưu và nhật ký kiểm toán trong phòng xét nghiệm; những việc đó vẫn thuộc về tổ chức.

:::info
**Đang xử lý dữ liệu genomics nhạy cảm?** Tổ chức đăng ký trước; sau đó nhóm Omicslab hỗ trợ, trong phạm vi đã thỏa thuận, việc triển khai self-hosted của nền tảng trên hạ tầng của chính tổ chức. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Homer N, Szelinger S, Redman M, và cộng sự (2008). Resolving individuals contributing trace amounts of DNA to highly complex mixtures of high-throughput sequencing data. *PLoS Genetics*, 4(3), e1000167. [doi:10.1371/journal.pgen.1000167](https://doi.org/10.1371/journal.pgen.1000167)
- Gymrek M, McGuire AL, Golan D, Halperin E, Erlich Y (2013). Identifying personal genomes by surname inference. *Science*, 339(6117), 321–324. [doi:10.1126/science.1229566](https://doi.org/10.1126/science.1229566)
- Erlich Y, Narayanan A (2014). Routes for breaching and protecting genetic privacy. *Nature Reviews Genetics*, 15(6), 409–421. [doi:10.1038/nrg3723](https://doi.org/10.1038/nrg3723)
- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Điều 4(15) và 9. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)

- Ảnh bìa: [CBP chemist reads a DNA profile](https://commons.wikimedia.org/wiki/File:CBP_chemist_reads_a_DNA_profile.jpg) — James Tourtellotte, U.S. Customs and Border Protection, Wikimedia Commons, Public domain
