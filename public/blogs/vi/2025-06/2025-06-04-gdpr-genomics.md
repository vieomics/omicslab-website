---
slug: gdpr-genomics
title: "GDPR và dữ liệu genome: điều gì được coi là dữ liệu nhóm đặc biệt"
description: "Dưới GDPR, dữ liệu di truyền được đối xử như một nhóm dữ liệu cá nhân đặc biệt với định nghĩa và quy tắc xử lý riêng. Bài viết đi qua các định nghĩa và điều khoản quan trọng nhất với dữ liệu giải trình tự, ý nghĩa thực tế của chúng cho việc xử lý phục vụ nghiên cứu, và nơi các nghiên cứu tái định danh đã định hình cuộc tranh luận."
tags: [data-governance, gdpr, article]
authors: [vieomics]
image: ./imgs/gdpr-genomics-cover.jpg
---

:::info
GDPR điều chỉnh dữ liệu cá nhân nói chung, nhưng nó nhắc riêng một nhóm nhỏ các danh mục — trong đó có dữ liệu di truyền và dữ liệu sinh trắc học — để đối xử chặt hơn. Với các nhóm làm việc với dữ liệu giải trình tự người trong hoặc liên quan đến EU, một số ít định nghĩa và điều khoản làm hầu hết công việc: điều gì được tính là dữ liệu di truyền, vì sao xử lý bị cấm theo mặc định, các ngoại lệ nghiên cứu nào tồn tại, và chuyển giao xuyên biên giới thêm một tầng nào nữa. Bài viết này đi qua các quy định đó và hệ quả thực tế của chúng cho khối lượng công việc giải trình tự. Đây là bài tổng quan kỹ thuật, không phải tư vấn pháp lý; nghĩa vụ cụ thể của từng bộ dữ liệu nên được xác nhận với luật sư đủ năng lực.
:::

## Định nghĩa khởi đầu mọi thứ

Điều 4(15) định nghĩa dữ liệu di truyền là "dữ liệu cá nhân liên quan đến đặc điểm di truyền bẩm sinh hoặc thu được của một người tự nhiên, cho biết thông tin duy nhất về sinh lý hoặc sức khỏe của người đó", thu được từ một mẫu sinh học, đặc biệt qua phân tích DNA [1]. Ba đặc điểm của định nghĩa này đáng lưu ý trong thực hành. Nó không yêu cầu định danh — dữ liệu liên quan đến một người vẫn đủ điều kiện ngay cả khi tệp chỉ mang một mã mẫu. Nó bao gồm cả đặc điểm thu được chứ không chỉ bẩm sinh. Và nó dựa trên phương pháp phân tích chứ không phải định dạng tệp, vì vậy raw reads, tệp VCF và các báo cáo phái sinh về đặc điểm di truyền của một người đều nằm trong phạm vi.

Dữ liệu di truyền sau đó xuất hiện trong Điều 9(1) như một trong các nhóm dữ liệu cá nhân đặc biệt mà việc xử lý bị cấm theo mặc định [1]. Điều được phép không phải là lệnh cấm được bãi bỏ vì không có gì, mà là một tập ngoại lệ được liệt kê.

## Ngoại lệ nghiên cứu và điều kiện của nó

Điều 9(2)(j) cho phép xử lý cho nghiên cứu khoa học dưới các điều kiện luật của Liên minh hoặc quốc gia thành viên đặt ra, và nó nối quyền đó với Điều 89: các bảo đảm giảm thiểu rủi ro định danh ở mức tối đa có thể, ví dụ như giả danh (pseudonymisation) [1]. Trong thực tế, với một dự án giải trình tự, điều này dịch thành những câu hỏi mà cán bộ bảo vệ dữ liệu sẽ hỏi — định danh nào còn gắn kèm, ai có thể nối lại chúng, đồng thuận có bao phủ mục đích không, và điều gì xảy ra với mẫu và dữ liệu khi nghiên cứu kết thúc.

Hai điểm từ tài liệu tái định danh giải thích vì sao các bảo đảm đó được coi trọng. Homer và cộng sự đã cho thấy năm 2008 rằng sự hiện diện của một cá nhân trong bộ dữ liệu có thể được phát hiện từ chính thống kê tổng hợp [2]; Erlich và Narayanan sau đó đã lập bảng các con đường mà metadata, cơ sở dữ liệu phả hệ và dữ liệu tổng hợp mỗi loại cung cấp để quay về cá nhân [3]. Không nghiên cứu nào trong số này cho thấy genome giả danh dễ dàng bị gán tên trong mọi ngữ cảnh, nhưng chúng cho thấy "không gắn tên" không đồng nghĩa với "không phải dữ liệu cá nhân".

## Những điểm khung GDPR không giải quyết

GDPR là một khung, không phải một giao thức riêng cho genome. Nó không nói cài đặt pipeline nào làm một tệp VCF trở nên giả danh, dữ liệu giải trình tự được giữ bao lâu, hay một cohort cụ thể có đủ điều kiện cho chế độ nghiên cứu của một quốc gia thành viên cụ thể không — những điều đó đến từ luật quốc gia, hội đồng đạo đức và thỏa thuận riêng của từng nghiên cứu. Khung GA4GH Framework for Responsible Sharing of Genomic and Health-Related Data đặt ra các nguyên tắc theo cùng hướng — trách nhiệm giải trình, minh bạch, quyền riêng tư và an toàn — như một lớp phủ không bắt buộc mà chính sách tổ chức có thể áp dụng [4]. Các nhóm thường kết thúc bằng việc ghi lại: cơ sở pháp lý, phạm vi đồng thuận, cách giả danh, vị trí lưu trữ, kiểm soát truy cập, thời gian lưu giữ và cơ chế chuyển giao khi dữ liệu rời EU.

## Các điều khoản nằm ở đâu với một bộ dữ liệu giải trình tự

| Quy định | Nội dung | Hệ quả thực tế |
|---|---|---|
| Điều 4(15) | Định nghĩa dữ liệu di truyền, không cần định danh | FASTQ/BAM/VCF mang mã mẫu vẫn là dữ liệu cá nhân |
| Điều 9(1) | Cấm xử lý nhóm đặc biệt theo mặc định | Cần cơ sở pháp lý trước khi phân tích bắt đầu |
| Điều 9(2)(j) + Điều 89 | Ngoại lệ nghiên cứu kèm bảo đảm | Giả danh ở mức có thể; ghi lại cách làm |
| Điều 5 | Giảm thiểu dữ liệu, giới hạn lưu giữ | Giữ dữ liệu giải trình tự sau nhu cầu nghiên cứu cần lý do được ghi lại |
| Chương V (Điều 44–49) | Điều kiện chuyển giao xuyên biên giới | Chuyển ra ngoài EU cần một cơ chế chuyển giao |

*Bảng 1 — Các điều khoản GDPR thường được vận hành nhất bởi bộ dữ liệu giải trình tự người, và ý nghĩa vận hành của từng điều.*

:::info
**Đang xử lý dữ liệu genomics nhạy cảm?** Omicslab hỗ trợ triển khai riêng và self-hosted. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Điều 4(15), 9, 89 và Chương V. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Homer N, Szelinger S, Redman M, và cộng sự (2008). Resolving individuals contributing trace amounts of DNA to highly complex mixtures of high-throughput sequencing data. *PLoS Genetics*, 4(3), e1000167. [doi:10.1371/journal.pgen.1000167](https://doi.org/10.1371/journal.pgen.1000167)
- Erlich Y, Narayanan A (2014). Routes for breaching and protecting genetic privacy. *Nature Reviews Genetics*, 15(6), 409–421. [doi:10.1038/nrg3723](https://doi.org/10.1038/nrg3723)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Ảnh bìa: [Flag of Europe](https://commons.wikimedia.org/wiki/File:Flag_of_Europe.svg) — Wikimedia Commons, Public domain
