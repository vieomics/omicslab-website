---
slug: data-residency-genomics
title: "Data residency với dữ liệu genome: những byte thực sự nằm ở đâu"
description: "Residency của dữ liệu genome phụ thuộc vào nơi lưu trữ và xử lý vật lý nằm ở đâu, và ai kiểm soát chúng. Bài viết giải thích vì sao câu hỏi này xuất hiện với dữ liệu giải trình tự, các mô hình triển khai đặt quyền kiểm soát ra sao, và cần ghi lại gì khi vị trí dữ liệu là một yêu cầu tuân thủ."
tags: [data-governance, data-residency, article]
authors: [vieomics]
image: ./imgs/data-residency-genomics-cover.jpg
---

:::info
Data residency là câu hỏi về nơi dữ liệu được lưu trữ và xử lý về mặt vật lý, và nó khác với phần lớn loại tệp khác khi áp vào dữ liệu genome: bộ dữ liệu quy mô hệ genome lớn, thường không thể thay thế, và chịu các quy định dữ liệu cá nhân đi theo dữ liệu chứ không theo phòng máy chủ. Bài viết này điểm lại vì sao câu hỏi residency xuất hiện với dữ liệu giải trình tự, các mô hình triển khai chính đặt quyền kiểm soát lưu trữ và tính toán ra sao, và cần ghi lại những gì khi vị trí là một yêu cầu tuân thủ. Nội dung là tổng quan kỹ thuật, không phải tư vấn pháp lý.
:::

## Vì sao residency được hỏi đến với dữ liệu genome

Ba đặc tính của dữ liệu genomics dẫn dắt câu hỏi này. Thứ nhất, kích thước: một hệ genome người ở độ sâu lâm sàng cỡ một trăm gigabyte, và cohort nhân nó lên nhiều lần, nên việc chuyển dữ liệu qua biên giới là một hành động logistics thật sự chứ không phải một cú nhấp chuột. Thứ hai, độ nhạy: các chế độ dữ liệu cá nhân như GDPR coi dữ liệu di truyền là nhóm được bảo vệ, và quy tắc chuyển giao xuyên biên giới — GDPR Chương V — gắn vào nơi dữ liệu kết thúc chứ không phải nơi phân tích được khởi tạo [1]. Thứ ba, sự phân tán jurisdiction: các nghĩa vụ tương tự cũng xuất hiện ở cấp quốc gia; nghị định bảo vệ dữ liệu cá nhân của Việt Nam, chẳng hạn, có các quy định liên quan đến dữ liệu cá nhân được xử lý trong nước hoặc chuyển ra ngoài [2]. Điểm đáng lưu ý không phải chi tiết pháp lý mà là: câu hỏi về vị trí và quyền kiểm soát được đặt ra với dữ liệu genome vì cả ba đặc tính cùng xuất hiện.

## Residency nghĩa là gì và không nghĩa là gì

Residency thường được nói như một thuộc tính của sản phẩm ("dữ liệu ở lại trong region"). Trong thực tế, vị trí của dữ liệu là hệ quả của hạ tầng lưu trữ và xử lý nó. Lưu trữ, tính toán, backup, log và metadata có thể nằm ở những nơi khác nhau, và việc nhân bản hay caching có thể di chuyển các bản sao mà không có bước xuất dữ liệu tường minh. Một cam kết residency vì vậy chỉ có nghĩa khi nó nêu tên các dịch vụ nắm giữ dữ liệu, các region mà những dịch vụ đó chạy, và bên kiểm soát từng phần.

Đây cũng là lý do cam kết residency nên được giới hạn cho bên vận hành hạ tầng. Khi nhà cung cấp tự cung cấp lưu trữ và tính toán, nó có thể nêu các region của mình và điều gì được hoặc không được di chuyển. Khi khách hàng tự mang hạ tầng hoặc chạy một bản triển khai self-hosted, residency của dữ liệu đi theo lựa chọn hạ tầng của chính khách hàng — điều mà nhà cung cấp không chọn và không kiểm soát.

## Các mô hình triển khai phân bổ quyền kiểm soát ra sao

| Mô hình | Ai cung cấp lưu trữ và tính toán | Ai quyết định residency | Cần kiểm tra gì |
|---|---|---|---|
| Cloud do nhà cung cấp quản lý | Bên vận hành nền tảng, tại các region được nêu tên | Bên vận hành, qua lựa chọn region và chính sách | Danh sách region, các region nhân bản và backup, điều khoản chuyển giao xuyên biên giới |
| Tài khoản cloud của chính khách hàng (BYOC) | Khách hàng, trên cloud của khách hàng | Khách hàng, theo tài khoản và region khách chọn | Các region tài khoản sử dụng, ai giữ quyền truy cập gốc, vị trí backup |
| Triển khai self-hosted | Khách hàng, trên hạ tầng của khách hàng | Khách hàng, hoàn toàn | Vị trí vật lý hoặc cloud, backup, log, ai quản trị các hệ thống |
| Kho dữ liệu công khai | Bên thứ ba (ví dụ NCBI, EGA) | Kho dữ liệu, theo quy tắc riêng của nó | Điều khoản nộp dữ liệu, cấp truy cập, liệu đồng thuận có bao gồm việc nộp dữ liệu |

*Bảng 1 — Các mô hình triển khai cho khối lượng công việc genomics và cách mỗi mô hình đặt quyền kiểm soát lưu trữ, tính toán và residency. Ở các mô hình do khách hàng kiểm soát, residency đi theo lựa chọn hạ tầng của khách hàng, và nhà cung cấp nền tảng không chọn cũng không bảo đảm điều đó.*

Các dòng trong bảng không được xếp hạng. Với một nghiên cứu cụ thể, mô hình phù hợp phụ thuộc vào việc ai phải trả lời được câu hỏi residency trước cơ quan quản lý, nhà tài trợ hoặc hội đồng đạo đức — và liệu dữ liệu có nên nằm dưới quyền kiểm soát trực tiếp của nhóm nghiên cứu ngay từ đầu hay không.

## Cần ghi lại những gì

Dù dùng mô hình nào, hồ sơ quản trị dữ liệu nên nêu rõ nơi lưu trữ dữ liệu gốc, dữ liệu phái sinh, chỉ mục và backup, ở khu vực tài phán nào, và ai có thể di chuyển chúng. Các khung tài trợ hỏi về gần đúng những điều này: chính sách NIH Genomic Data Sharing yêu cầu lưu trữ truy cập có kiểm soát và quản lý tường minh về nơi dữ liệu genome người nằm và cách chia sẻ [3], và khung GA4GH coi trách nhiệm là thuộc tính của bên kiểm soát dữ liệu chứ không phải của phần mềm được dùng [4]. Hai điểm nữa nên được ghi tường minh: residency của tính toán và residency của lưu trữ là hai câu trả lời riêng, và bước xóa dữ liệu là một phần của câu chuyện residency — khả năng gỡ các bản sao, kể cả backup, khi một bộ dữ liệu được thu hồi.

:::info
**Đang xử lý dữ liệu genomics nhạy cảm?** Omicslab hỗ trợ triển khai riêng và self-hosted. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Chương V — Chuyển giao dữ liệu cá nhân sang nước thứ ba. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Chính phủ Việt Nam (2023). Nghị định số 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân. [VanBanPHP](https://lawnet.vn/en/vb/Decree-13-2023-ND-CP-protection-personal-data-7F15A.html)
- US National Institutes of Health (2024). NIH Genomic Data Sharing Policy (NOT-OD-24-012). [NIH Guide](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-24-012.html)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Ảnh bìa: [Blue Marble Eastern Hemisphere](https://commons.wikimedia.org/wiki/File:Blue_Marble_Eastern_Hemisphere.jpg) — NASA images by Reto Stöckli, Wikimedia Commons, Public domain
