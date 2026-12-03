---
slug: hrd-scar-signatures
title: "Thiếu hụt tái hợp đồng nguồn: sẹo genome và chữ ký đột biến"
description: "Thiếu hụt tái hợp đồng nguồn để lại các mẫu hình đo được — mất dị hợp, mất cân bằng allele đầu telomere và chuyển mạch quy mô lớn — như thế nào, và điểm sẹo cùng các bộ phân loại dựa trên chữ ký được dựng từ dữ liệu giải trình tự ra sao."
authors: [vieomics]
tags: [cancer-genomics, hrd, article]
image: ./imgs/hrd-scar-signatures-cover.jpg
---

:::info
Khiếm khuyết trong tái hợp đồng nguồn (homologous recombination) — con đường sửa chính xác các đứt gãy hai sợi DNA — để lại những mẫu hình dai dẳng trên toàn genome khối u: mất đoạn, mất cân bằng allele và tái cấu trúc quy mô nhiễm sắc thể. Các mẫu hình này — thường gọi là sẹo genome — có thể được định lượng từ dữ liệu số bản sao và đột biến, rồi dùng để suy luận trạng thái sửa chữa của khối u. Bài viết này mô tả các sẹo là gì, cách đo chúng từ dữ liệu giải trình tự, và một phép đo như vậy cho phép và không cho phép điều gì.
:::

## Vì sao khiếm khuyết sửa chữa để lại dấu vết

Một đứt gãy hai sợi không được tái hợp đồng nguồn sửa sẽ được các con đường dễ sai khác vá, hoặc không được vá. Qua nhiều lần phân bào, điều này tạo ra các mất đoạn trải dài hàng megabase, các đoạn không cân bằng chạm tới đầu nhiễm sắc thể, và cụm tái cấu trúc dày đặc. Ung thư mất BRCA1 hoặc BRCA2 là ví dụ kinh điển. Đặc điểm quan trọng của các mẫu hình này là chúng còn lại sau cả khi khiếm khuyết đã biến mất, vì vậy chúng được gọi là sẹo: chúng ghi lại các lần sửa sai thất bại trong quá khứ, không phải năng lực hiện tại.

## Ba loại sẹo

| Sẹo | Đếm gì | Xét nghiệm gốc |
|---|---|---|
| HRD-LOH | Mất dị hợp ở các đoạn lớn hơn ~15 Mb, không tính mất nguyên nhiễm sắc thể | Mảng SNP |
| Mất cân bằng allele đầu telomere (NtAI/TAI) | Mất cân bằng allele kéo tới telomere, không vượt qua centromere | Mảng SNP |
| Chuyển mạch quy mô lớn (LST) | Đứt gãy giữa các đoạn kề nhau dài ít nhất ~10 Mb, cách nhau không quá ~3 Mb | Mảng SNP |

*Bảng 1 — Ba chữ ký sẹo genome thường được cộng thành điểm HRD.*

Điểm HRD gộp thường là tổng không trọng số của ba thành phần. Mỗi thành phần ban đầu được định nghĩa và kiểm chứng trên dữ liệu số bản sao mảng SNP — ví dụ, phép đo mất cân bằng allele đầu telomere được báo cáo dự đoán đáp ứng cisplatin trên các bộ dữ liệu ung thư vú và buồng trứng — và về sau được chuyển sang dữ liệu giải trình tự.

## Từ mảng SNP sang giải trình tự

Vì mảng SNP phần lớn đã bị giải trình tự thế hệ mới thay thế, các phép đo sẹo được tính lại cho dữ liệu exome và toàn genome. Gói scarHRD tính ba điểm từ dữ liệu số bản sao đã phân đoạn xuất phát từ WES hoặc WGS, và nhóm phát triển báo cáo các phiên bản giải trình tự tái hiện được điểm trên dữ liệu mảng trong bộ dữ liệu ung thư vú họ phân tích. Việc chuyển đổi không đơn giản: phân đoạn từ dữ liệu giải trình tự phụ thuộc vào ước lượng độ thuần và độ lưỡng bội của khối u, và các ước lượng đó đi thẳng vào điểm số, nên mô hình độ thuần được dùng là một phần của kết quả.

## Chữ ký đột biến như một đường thứ hai

Một hướng song song đọc cùng trạng thái sửa chữa từ mẫu hình đột biến thay vì từ số bản sao. Alexandrov và cộng sự mô tả một chữ ký thay thế base ở ung thư vú gắn với khiếm khuyết tái hợp đồng nguồn, nay được lập danh mục là SBS3, cùng các mẫu hình tái cấu trúc đi kèm. HRDetect xây dựng trên sáu chữ ký như vậy — thay thế base, indel và tái cấu trúc — bằng một mô hình có trọng số, và nhóm tác giả báo cáo sự phân tách gần hoàn hảo các mẫu thiếu hụt BRCA1/BRCA2 trong cohort ung thư vú của họ. Hai đường này bổ sung cho nhau: điểm sẹo tóm tắt cấu trúc số bản sao, mô hình chữ ký tóm tắt mẫu hình base và tái cấu trúc, và chúng có thể bất đồng trên từng mẫu cụ thể.

## Điểm sẹo không quyết định điều gì

Điểm sẹo cao là một suy luận về con đường sửa chữa, không phải phát biểu về gene nào đã hỏng hay điều gì bất kỳ cách điều trị nào sẽ làm. Nhiều thuộc tính của dữ liệu vào định hình con số: ước lượng độ thuần và độ lưỡng bội, sự nhân đôi toàn genome, và thuật toán phân đoạn đều để lại vết. Các con số hiệu năng công bố được thu trên những cohort và xét nghiệm cụ thể, và việc chuyển sang loại khối u hay nền tảng khác cần được thiết lập lại trên dữ liệu địa phương. Theo kinh nghiệm của chúng tôi, điểm sẹo và điểm chữ ký đáng được coi là một tín hiệu trong nhiều tín hiệu — cạnh trạng thái BRCA1/2 và các gene sửa chữa khác — chứ không phải một phân loại đứng một mình.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích cancer genomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Sztupinszki và cộng sự (2018), *npj Breast Cancer* — [doi:10.1038/s41523-018-0066-6](https://doi.org/10.1038/s41523-018-0066-6)
- Davies và cộng sự (2017), *Nature Medicine* — [doi:10.1038/nm.4292](https://doi.org/10.1038/nm.4292)
- Birkbak và cộng sự (2012), *Cancer Discovery* — [doi:10.1158/2159-8290.CD-11-0206](https://doi.org/10.1158/2159-8290.CD-11-0206)
- Alexandrov và cộng sự (2013), *Nature* — [doi:10.1038/nature12477](https://doi.org/10.1038/nature12477)
