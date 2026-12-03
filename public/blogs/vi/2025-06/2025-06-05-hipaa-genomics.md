---
slug: hipaa-genomics
title: "HIPAA và dữ liệu genome: khi nào quy tắc riêng tư được áp dụng"
description: "Privacy Rule của HIPAA bảo vệ thông tin y tế định danh được các chủ thể Covered Entity nắm giữ, và thông tin di truyền nằm trong định nghĩa đó. Bài viết giải thích quy tắc áp dụng cho những tổ chức nào, dữ liệu giải trình tự trở thành PHI như thế nào, khử định danh hoạt động ra sao với bộ dữ liệu genome, và nơi HIPAA dừng lại."
tags: [data-governance, hipaa, article]
authors: [vieomics]
image: ./imgs/hipaa-genomics-cover.jpg
---

:::info
HIPAA thường được nhắc đến cho bất cứ thứ gì mang tính y tế, nhưng Privacy Rule có hình thù cụ thể: nó bảo vệ thông tin y tế định danh cá nhân khi được các chủ thể covered entity và business associate của họ nắm giữ. Thông tin di truyền nằm trong định nghĩa đó, và từ các sửa đổi năm 2013, nó được đối xử như thông tin y tế theo quy tắc này. Bài viết này điểm lại quy tắc áp dụng cho ai, cách áp dụng vào dữ liệu giải trình tự, khử định danh đòi hỏi gì với bộ dữ liệu quy mô genome, và — quan trọng không kém — HIPAA không bao phủ gì. Nội dung là tổng quan kỹ thuật, không phải tư vấn pháp lý.
:::

## Quy tắc áp dụng cho ai

Privacy Rule áp dụng cho các chủ thể covered entity — kế hoạch y tế, đơn vị trung gian y tế, và nhà cung cấp dịch vụ y tế truyền thông tin y tế điện tử trong các giao dịch được quy định — và cho các business associate xử lý protected health information thay mặt họ [1]. Phạm vi này quyết định nhiều điều trong genomics: một phòng xét nghiệm lâm sàng báo kết quả cho bệnh viện đang xử lý PHI; lõi giải trình tự của một đại học làm việc cho chủ thể covered entity có thể hoạt động như business associate; một công ty giải trình tự trực tiếp tới người tiêu dùng nằm ngoài quan hệ với covered entity nhìn chung không chịu điều chỉnh bởi Privacy Rule, dù các luật và hợp đồng khác sẽ áp dụng. Xác định bộ dữ liệu thuộc vai nào là bước đầu tiên, vì nó quyết định nghĩa vụ nào tồn tại ngay từ đầu.

## Thông tin di truyền là thông tin y tế

Privacy Rule bảo vệ thông tin y tế định danh cá nhân, và thông tin di truyền được bao gồm: định nghĩa thông tin y tế tường minh bao gồm thông tin di truyền về một cá nhân và, ở nhiều khía cạnh, về các thành viên gia đình, vì tính liên quan khiến dữ liệu của một người cung cấp thông tin về người thân [1]. Mối liên kết gia đình này có ý nghĩa theo cả hai hướng — dữ liệu về một proband tiết lộ thông tin về những người thân không cung cấp mẫu, và quyền sử dụng một bộ dữ liệu có thể không bao gồm việc liên lạc lại hoặc phân tích lại cho mục đích mà đồng thuận không bao phủ.

Với mục đích nghiên cứu, quy tắc cung cấp các con đường được thừa nhận: ủy quyền từ cá nhân, một miễn trừ từ hội đồng đạo đức hoặc privacy board, hoặc dùng dữ liệu đã khử định danh — thứ nằm ngoài phạm vi quy tắc [1]. Dữ liệu quy mô genome thường cần cả ba ở những phần khác nhau của cùng một nghiên cứu.

## Khử định danh cho dữ liệu genome

Hai con đường tồn tại để khử định danh: Safe Harbor, gỡ mười tám loại định danh được liệt kê, và Expert Determination, trong đó một chuyên gia thống kê đủ năng lực kết luận rằng rủi ro định danh là rất nhỏ so với các phương pháp khoa học và công nghệ được chấp nhận [1,2]. Không con đường nào được thiết kế với hệ genome trong tâm trí. Danh sách Safe Harbor xử lý họ tên, ngày tháng, địa lý, định danh thiết bị và tài khoản — không mục nào xóa được tính định danh nội tại của chính trình tự, như các nghiên cứu đã cho thấy sự hiện diện của một cá nhân trong bộ dữ liệu quy mô toàn genome có thể được phát hiện từ riêng thống kê tổng hợp [3]. Expert Determination vì vậy là con đường thường được thảo luận nhất cho dữ liệu genome, và nó phụ thuộc từng bộ dữ liệu: chuyên gia đánh giá dữ liệu như được công bố, kể cả metadata, kích thước cohort và kiểm soát truy cập.

Chính hướng dẫn của HIPAA thừa nhận điểm này: các phương pháp khử định danh xử lý định danh có trong hồ sơ, và các tổ chức được kỳ vọng cân nhắc rủi ro tái định danh dựa trên những gì đã biết về dữ liệu [2].

## HIPAA dừng lại ở đâu

| Câu hỏi | Vị trí của Privacy Rule | Lưu ý thực tế cho genomics |
|---|---|---|
| Ai bị điều chỉnh? | Covered entity và business associate | Giải trình tự DTC và dữ liệu chỉ nghiên cứu không qua covered entity thường nằm ngoài quy tắc |
| Thông tin di truyền có phải PHI? | Có, khi là thông tin y tế định danh cá nhân do covered entity nắm giữ | Dữ liệu giải trình tự lâm sàng mang mã mẫu là PHI |
| Nghiên cứu có thể tiến hành thế nào? | Ủy quyền, miễn trừ IRB/privacy board, hoặc khử định danh | Nghiên cứu genome thường kết hợp cả ba con đường |
| Khử định danh có xóa được trình tự? | Không — 18 định danh hoặc đánh giá chuyên gia xử lý hồ sơ | Tính định danh nội tại của trình tự được xử lý qua expert determination, không phải Safe Harbor |
| Còn phân biệt đối xử? | HIPAA không phải luật chống phân biệt đối xử | Phân biệt đối xử trong việc làm và bảo hiểm được luật khác xử lý riêng — GINA [4] |

*Bảng 1 — Cách HIPAA Privacy Rule phủ lên dữ liệu genome, và những trường hợp biên thường gặp trong dự án giải trình tự.*

:::info
**Đang xử lý dữ liệu genomics nhạy cảm?** Omicslab hỗ trợ triển khai riêng và self-hosted. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- US Department of Health and Human Services (2013). Standards for Privacy of Individually Identifiable Health Information, 45 CFR Parts 160 và 164. [eCFR](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164)
- US Department of Health and Human Services (2012). Guidance Regarding Methods for De-identification of Protected Health Information in Accordance with the HIPAA Privacy Rule. [hhs.gov](https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html)
- Homer N, Szelinger S, Redman M, và cộng sự (2008). Resolving individuals contributing trace amounts of DNA to highly complex mixtures of high-throughput sequencing data. *PLoS Genetics*, 4(3), e1000167. [doi:10.1371/journal.pgen.1000167](https://doi.org/10.1371/journal.pgen.1000167)
- Quốc hội Hoa Kỳ (2008). Genetic Information Nondiscrimination Act of 2008, Public Law 110-233. [congress.gov](https://www.congress.gov/bill/110th-congress/house-bill/493)

- Ảnh bìa: [Staff review patient records at the 3rd Field Hospital](https://commons.wikimedia.org/wiki/File:Staff_review_patient_records_at_the_3rd_Field_Hospital.jpg) — SP4 A Hill, U.S. Army, Wikimedia Commons, Public domain
