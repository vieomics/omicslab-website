---
slug: llm-in-bioinformatics
title: "Mô hình ngôn ngữ lớn trong bioinformatics: chỗ nào hữu ích, chỗ nào dễ gây nhầm"
description: "Mô hình ngôn ngữ đa dụng hữu ích cho mã, tài liệu và sàng lọc tài liệu, và không đáng tin cho các khẳng định ở mức trình tự. Ghi chép ngắn về những tác vụ chúng tôi dùng chúng, kèm các bước kiểm tra giữ lỗi ra khỏi kết quả."
authors: [vieomics]
tags: [platform, large-language-models, article]
image: ./imgs/llm-in-bioinformatics-cover.jpg
---

:::info
Hai thứ khác nhau đều được gọi là mô hình ngôn ngữ lớn trong bioinformatics. Một là trợ lý đa dụng huấn luyện trên văn bản và mã, dùng để soạn script, giải thích lỗi và tóm tắt bài báo. Hai là mô hình chuyên ngành huấn luyện trên trình tự hoặc văn bản y sinh, như BioGPT hay DNABERT. Chúng có kiểu thất bại khác nhau, và phần lớn sự thất vọng chúng tôi thấy đến từ việc dùng loại thứ nhất cho tác vụ cần loại thứ hai.
:::

## Mô hình văn bản làm tốt việc gì

Những tác vụ mà một mô hình đa dụng liên tục tiết kiệm thời gian cho chúng tôi là những tác vụ có cách kiểm tra nhanh. Soạn một rule Snakemake hoặc một script phân tích nhỏ là một ví dụ: mã hoặc chạy được, hoặc không, và thông báo lỗi đến ngay. Giải thích một stack trace, chuyển bảng giữa các định dạng, và viết bản nháp đầu tiên của tài liệu theo cùng một mẫu, vì việc kiểm chứng rẻ.

Sàng lọc tài liệu cũng hiệu quả, kèm một lưu ý. Mô hình có thể nhóm abstract theo chủ đề, gợi ý thuật ngữ tìm kiếm, hoặc tóm tắt một mục methods bằng ngôn ngữ dễ hiểu. Không nên tin nó thuật lại một bài báo đã tìm ra gì, vì một bản tóm tắt hợp lý và một bản bịa đặt đọc giống nhau.

## Chỗ nào còn yếu

Trích dẫn là lỗi rõ nhất. Mô hình ngôn ngữ tạo ra tài liệu tham khảo trông đúng — tác giả, tạp chí, năm, tập — mà không tồn tại. Mọi danh mục tham khảo được tạo với sự trợ giúp đều phải được đối chiếu với cơ sở dữ liệu trước khi dùng.

Suy luận số là lỗi thứ hai. Effect size, p-value, ngưỡng coverage và yêu cầu bộ nhớ thường bị làm sai, và mô hình sẽ nêu một con số sai với cùng độ tự tin như con số đúng. Thứ ba là chi tiết công cụ: tên cờ, tham số mặc định và hành vi theo phiên bản thay đổi, và một mô hình huấn luyện trên tài liệu cũ sẽ mô tả một pipeline không còn tồn tại.

Công việc ở mức trình tự thuộc về mô hình chuyên ngành, và ngay ở đó bằng chứng cũng còn lẫn lộn. Mô hình ngôn ngữ protein học biểu diễn hữu ích từ cơ sở dữ liệu trình tự, và mô hình ngôn ngữ DNA như DNABERT học ngữ cảnh k-mer, nhưng một mô hình hội thoại được hỏi để diễn giải một biến thể chỉ đang tạo văn bản, không phải dự đoán.

## Cách phân chia công việc đang dùng

| Tác vụ | Bằng chứng sẵn có | Cách chúng tôi dùng |
|---|---|---|
| Soạn mã pipeline | Chạy được hoặc lỗi ngay | Tạo rồi kiểm thử trên bộ dữ liệu nhỏ |
| Giải thích thông báo lỗi | Đối chiếu được với log | Dùng như giả thuyết đầu tiên |
| Tóm tắt một bài báo | Kiểm tra được với nguồn | Chỉ dùng làm nháp; trích dẫn bản gốc |
| Trích xuất trường từ methods | So với bộ đã chú giải | Hỗ trợ, có người rà lại |
| Diễn giải biến thể | Cần bằng chứng đã tuyển chọn | Không dùng; dùng tài nguyên chú giải |

*Bảng 1 — Năm tác vụ, bằng chứng sẵn có để kiểm tra, và vai trò chúng tôi giao cho mô hình ngôn ngữ ở mỗi tác vụ.*

Mẫu chung là mô hình tăng tốc bản nháp đầu tiên và con người giữ phán đoán. Ở nơi một tác vụ không có cách kiểm tra rẻ — một diễn giải lâm sàng, một khẳng định về con đường chuyển hóa, một khuyến nghị cho bệnh nhân — phần hỗ trợ không đáng với gánh nặng rà soát mà nó tạo ra.

## Đánh giá trước khi áp dụng

Với tác vụ trích xuất, chúng tôi dựng một bộ gold nhỏ: năm mươi mục methods hoặc abstract được chú giải thủ công, với các trường cần quan tâm. Một mô hình hữu ích nếu nó lấy lại được các trường đó ở mức làm giảm thời gian rà soát, đo trên cùng bộ đó mỗi khi mô hình hoặc prompt thay đổi. Không có bộ này thì ấn tượng chi phối, và một mô hình trôi chảy nhưng sai sẽ trông tốt hơn một mô hình ngắn gọn nhưng đúng.

Hai quy tắc vận hành đã đứng vững. Thứ nhất, không đưa dữ liệu chưa công bố hoặc dữ liệu cá nhân vào một dịch vụ bên thứ ba; điều khoản riêng tư của một giao diện chat tiêu dùng không phải là thỏa thuận xử lý dữ liệu. Thứ hai, mọi văn bản được tạo và đi vào báo cáo đều được coi là đầu vào chưa tin cậy cho tới khi một người đối chiếu với nguồn.

## Kỳ vọng thực tế

Tóm lại một cách thẳng thắn: các công cụ này giỏi ngôn ngữ và mã, yếu về sinh học. Điều đó vẫn hữu ích, vì một phần lớn công việc bioinformatics là ngôn ngữ và mã — tài liệu, script keo, thông báo lỗi, đọc hiểu. Sai lầm là mở rộng năng lực từ phần kiểm tra được sang phần không kiểm tra được.

:::info
**Đang chạy production?** Omicslab vận hành pipeline GPU và CPU với phiên bản ghim và ước tính chi phí. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Zhao và cộng sự (2023), *arXiv* — [arXiv:2303.18223](https://arxiv.org/abs/2303.18223)
- Thirunavukarasu và cộng sự (2023), *Nature Medicine* — [doi:10.1038/s41591-023-02448-8](https://doi.org/10.1038/s41591-023-02448-8)
- Clusmann và cộng sự (2023), *Communications Medicine* — [doi:10.1038/s43856-023-00370-1](https://doi.org/10.1038/s43856-023-00370-1)
- Luo và cộng sự (2022), *Briefings in Bioinformatics* — [doi:10.1093/bib/bbac409](https://doi.org/10.1093/bib/bbac409)
- Ji và cộng sự (2021), *Bioinformatics* — [doi:10.1093/bioinformatics/btab083](https://doi.org/10.1093/bioinformatics/btab083)
