---
slug: data-residency-genomics
title: "Data residency cho dữ liệu hệ gen: nền tảng công khai hay mạng riêng"
description: "Residency không phải thuộc tính của phần mềm mà là thuộc tính của hạ tầng giữ dữ liệu. Bài viết trình bày hai cách triển khai — nền tảng công khai dùng chung cho dữ liệu nghiên cứu và dữ liệu không phải người, và mạng riêng self-hosted cho dữ liệu nhạy cảm — cùng những gì cần ghi lại cho mỗi cách."
tags: [data-governance, article]
authors: [vieomics]
image: ./imgs/data-residency-genomics-cover.jpg
---

:::info
Data residency hỏi dữ liệu được lưu và xử lý ở đâu, và ai kiểm soát hạ tầng đó. Với dữ liệu hệ gen, câu trả lời đi theo cách triển khai, không phải theo phần mềm. Có hai đường: nền tảng công khai do Omicslab vận hành cho dữ liệu nghiên cứu và dữ liệu không phải người, và một triển khai self-hosted bên trong mạng của chính khách hàng cho dữ liệu nhạy cảm. Đường thứ ba, OMX-1 air-gapped, là cùng nền tảng đó trên phần cứng cục bộ. Bài viết giải thích sự chia đôi này, ý nghĩa của từng đường với residency, và vì sao mô hình kinh doanh đi theo đó. Đây là tổng quan kỹ thuật, không phải tư vấn pháp lý.
:::

## Câu hỏi phía sau câu hỏi

"Dữ liệu ở đâu?" có ba phần: dữ liệu gốc, bản sao lưu và log nằm ở đâu; ai có thể di chuyển chúng; và ai kiểm soát hạ tầng. Một hệ gen thì lớn, nhạy cảm và khó thay thế, nên cả ba phần cùng quan trọng một lúc. Một tuyên bố residency chỉ trả lời phần đầu — một tên vùng — là chưa đủ.

## Hai mạng, hai cách triển khai

![Sơ đồ: người dùng trên internet công cộng truy cập nền tảng công khai Omicslab cùng Facebook và email, trong khi một mạng cục bộ riêng chứa OMX-1 không có kết nối WAN, nên người dùng công cộng không thể truy cập](./imgs/data-residency-public-vs-private.png)

*Hình 1 — Mỗi mạng tiếp cận được gì. Trái: người dùng kết nối qua internet công cộng, nơi nền tảng công khai Omicslab nằm cạnh các dịch vụ như Facebook và email; truy cập cần tài khoản, và nền tảng chạy trên hạ tầng dùng chung nhiều người thuê. Phải: một mạng riêng — tài khoản cloud của khách hàng, hoặc như hình vẽ, một mạng cục bộ với OMX-1 air-gapped. Trong trường hợp air-gapped không có liên kết diện rộng, nên người dùng trên internet không có đường vào. Khoảng trống giữa hai panel là ranh giới thiết kế, không phải một luật firewall. Sơ đồ: Omicslab.*

**Mạng công khai: nền tảng dùng chung.** Nền tảng công khai do Omicslab quản lý và dùng chung nhiều người thuê, xây cho dữ liệu nghiên cứu và dữ liệu không phải người: vi sinh vật, thực vật, động vật và mẫu môi trường, dữ liệu mô phỏng hoặc benchmark, và bộ dữ liệu công khai đã công bố hợp pháp hoặc đã khử định danh đúng cách. Lưu trữ, tính toán và log nằm trong môi trường Omicslab vận hành, và vùng được nêu trong mô tả dịch vụ. Dữ liệu cá nhân nhạy cảm — đặc biệt dữ liệu hệ gen hoặc sức khỏe của cá nhân tại Việt Nam — nằm ngoài phạm vi và không nên được tải lên.

**Mạng riêng: môi trường của khách hàng.** Khi dữ liệu nhạy cảm, nền tảng được triển khai bên trong mạng của chính khách hàng: một tài khoản cloud khách hàng sở hữu, hoặc phần cứng tại chỗ. Khách hàng chọn vùng, giữ dữ liệu và quản trị hệ thống. Omicslab cung cấp nền tảng và hỗ trợ trong phạm vi đã thỏa thuận; không có dữ liệu nào được truyền tự động từ triển khai đó về Omicslab. Nếu khách hàng cung cấp log hoặc thông tin chẩn đoán, hoặc cho phép truy cập để hỗ trợ, hợp đồng quy định phạm vi được bao. Khi nhân sự Omicslab truy cập máy chủ hoặc xem dữ liệu để vận hành hay xử lý sự cố nền tảng, họ có thể đóng vai trò bên xử lý dữ liệu; nhãn trong hợp đồng không quyết định vai trò pháp lý.

**Air-gapped: OMX-1.** Với phòng xét nghiệm không thể kết nối mạng công cộng, OMX-1 là thiết bị nội bộ: một nền tảng cục bộ với phần cứng HPC và workstation, triển khai tại chỗ và tách khỏi các mạng công cộng. Giao diện trực quan, nên kỹ thuật viên phòng xét nghiệm có thể vận hành gần như các thiết bị ướt quen thuộc, không cần viết code.

## Mỗi đường đi nghĩa là gì cho residency

| Đường đi | Ai vận hành hạ tầng | Dữ liệu điển hình | Residency do ai quyết định |
|---|---|---|---|
| Nền tảng công khai | Omicslab | Nghiên cứu, không phải người, đã công bố hoặc đã khử định danh | Môi trường và vùng Omicslab vận hành |
| Triển khai self-hosted | Khách hàng, trên tài khoản cloud hoặc tại chỗ | Dữ liệu hệ gen và sức khỏe nhạy cảm | Lựa chọn hạ tầng của chính khách hàng |
| OMX-1 | Khách hàng, tại chỗ | Dữ liệu nhạy cảm không thể rời khỏi vị trí | Vị trí vật lý của khách hàng |

*Bảng 1 — Ba đường đi và ai quyết định residency trong mỗi đường. Ở các mô hình do khách hàng kiểm soát, nhà cung cấp nền tảng không chọn và không bảo đảm vùng.*

Hai lưu ý đi theo bảng. Thứ nhất, trong triển khai do khách hàng kiểm soát, residency đi theo hạ tầng của khách hàng: một nền tảng self-hosted có thể xuyên biên giới nếu khách hàng chạy nó ở vùng khác, và bản sao lưu của một tài khoản cloud có thể nằm ở vùng khác với phần tính toán. Thứ hai, tính toán và lưu trữ là hai câu trả lời riêng; dữ liệu gốc, dữ liệu phái sinh, index và bản sao lưu cũng vậy. Khi Omicslab tự cung cấp lưu trữ và tính toán, Omicslab có thể nêu vùng và những gì mình di chuyển. Khi khách hàng cung cấp, chỉ khách hàng trả lời được.

## Vì sao có sự chia đôi này

Một nền tảng dùng chung giữ chi phí mỗi dự án thấp vì nhiều người chia sẻ dung lượng, nhưng chính sự chia sẻ đó là lý do nó không thể mang dữ liệu người nhạy cảm. Một triển khai riêng tốn hơn để vận hành vì mỗi khách hàng chạy hạ tầng của mình, nên mô hình kinh doanh là nền tảng được cấp phép và hỗ trợ, chứ không phải dịch vụ lưu trữ dữ liệu. OMX-1 phủ trường hợp ngay cả một kết nối mạng riêng cũng không chấp nhận được. Ranh giới vì thế không phải một gói marketing; nó xuất phát từ việc mỗi môi trường có thể giữ an toàn loại dữ liệu nào.

## Cần ghi lại gì

Dù dùng đường nào, hồ sơ quản trị dữ liệu cần nêu nơi lưu dữ liệu gốc, dữ liệu phái sinh, index và bản sao lưu, thuộc khu vực tài phán nào, và ai có thể di chuyển chúng. Các khung tài trợ yêu cầu đại khái như vậy: Chính sách chia sẻ dữ liệu hệ gen của NIH yêu cầu lưu trữ có kiểm soát truy cập và quản lý rõ nơi dữ liệu hệ gen người cư trú và cách chia sẻ [3], còn Khung GA4GH coi trách nhiệm là thuộc tính của bên kiểm soát dữ liệu chứ không phải của phần mềm được dùng [4]. Một bước xóa cũng là phần của câu chuyện residency: khả năng loại bỏ các bản sao, kể cả bản sao lưu, khi một bộ dữ liệu bị rút.

:::info
**Đang chọn cách triển khai?** Nền tảng công khai dành cho dữ liệu nghiên cứu và dữ liệu không phải người. Tổ chức có dữ liệu nhạy cảm đăng ký trước; sau đó nhóm Omicslab hỗ trợ, trong phạm vi đã thỏa thuận, việc triển khai self-hosted trên hạ tầng của chính tổ chức. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- European Parliament and Council (2016). Regulation (EU) 2016/679 (General Data Protection Regulation), Chapter V — Transfers of personal data to third countries. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Government of Vietnam (2023). Decree No. 13/2023/ND-CP on the protection of personal data. [Van Ban PHP](https://lawnet.vn/en/vb/Decree-13-2023-ND-CP-protection-personal-data-7F15A.html)
- US National Institutes of Health (2024). NIH Genomic Data Sharing Policy (NOT-OD-24-012). [NIH Guide](https://grants.nih.gov/grants/guide/notice-files/NOT-OD-24-012.html)
- Global Alliance for Genomics and Health (2014). Framework for Responsible Sharing of Genomic and Health-Related Data. [ga4gh.org](https://www.ga4gh.org/genomic-data-toolkit/framework-responsible-sharing-genomic-health-related-data/)

- Ảnh bìa: [Blue Marble Eastern Hemisphere](https://commons.wikimedia.org/wiki/File:Blue_Marble_Eastern_Hemisphere.jpg) — NASA images by Reto Stöckli, Wikimedia Commons, Public domain
