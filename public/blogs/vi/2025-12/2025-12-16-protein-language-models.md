---
slug: protein-language-models
title: "Mô hình ngôn ngữ protein cho phân tích trình tự: embedding, ESM-2 và giới hạn của chuyển giao"
description: "Mô hình ngôn ngữ protein học gì từ cơ sở dữ liệu trình tự, embedding của ESM-2 và dự đoán của ESMFold được dùng ra sao trong thực tế, và ở đâu phương pháp vẫn phụ thuộc vào tương đồng."
authors: [vieomics]
tags: [protein-language-models, machine-learning, protein-structure, article]
image: ./imgs/protein-language-models-cover.jpg
---

:::info
Mô hình ngôn ngữ protein coi trình tự acid amin như văn bản và học biểu diễn từ các cơ sở dữ liệu trình tự lớn mà không cần nhãn. Embedding thu được hữu ích cho chú giải chức năng, sàng lọc biến thể và dự đoán cấu trúc, và có thể áp dụng cho protein không có tương đồng gần trong một alignment tham chiếu. Cũng dễ tin quá mức, vì hiểu biết của mô hình bị giới hạn bởi những trình tự nó đã thấy.
:::

## Trình tự như một ngôn ngữ

Một protein là chuỗi trên hai mươi chữ cái, và mô hình ngôn ngữ học chuỗi nào trông hợp lý. Huấn luyện trên hàng trăm triệu trình tự — UniProt, MGnify và các nguồn tương tự — tạo ra một vector cho mỗi vị trí residue, và mục tiêu dự đoán token bị che buộc mô hình dùng ngữ cảnh, tương tự mô hình ngôn ngữ có mặt nạ dùng cho văn bản.

Khác biệt so với multiple sequence alignment nằm ở thực hành: khi suy luận, mô hình không cần lắp ghép các trình tự tương đồng cho truy vấn, vì thông tin về các vị trí bảo tồn đã được nén vào trọng số.

## Embedding dùng được cho việc gì

| Biểu diễn | Nắm bắt điều gì | Ứng dụng thường gặp |
|---|---|---|
| Trình tự one-hot | Danh tính residue | Mô hình cơ sở |
| Embedding PLM | Ngữ cảnh tiến hóa và cấu trúc | Dự đoán chức năng và biến thể |
| Profile MSA | Bảo tồn đặc trưng họ protein | Cấu trúc và phát sinh loài |

*Bảng 1 — Ba cách biểu diễn trình tự protein và điều mỗi cách nắm bắt.*

Embedding chuyển giao tốt cho các bài toán ít nhãn: một linear probe hoặc bộ phân loại nhỏ trên biểu diễn đóng băng thường cho kết quả khá cho chú giải. Dự đoán ảnh hưởng của biến thể khó hơn, và các bộ benchmark xây từ deep mutational scanning cho thấy hiệu năng khác nhau đáng kể giữa các mô hình và giữa các assay.

## ESM-2 và ESMFold

ESM-2 là họ mô hình transformer mở rộng đến 15 tỉ tham số. ESMFold dùng biểu diễn của một ESM-2 3 tỉ tham số để dự đoán cấu trúc mà không cần MSA, đổi một phần độ chính xác lấy tốc độ và sự độc lập với tìm kiếm cơ sở dữ liệu. Với protein có alignment sâu, AlphaFold2 vẫn chính xác hơn; với trình tự metagenomic hoặc chưa được nghiên cứu, khoảng cách thu hẹp.

## Những giới hạn nên nói rõ

- **Fold mới.** Nếu dữ liệu huấn luyện không có gì tương tự, biểu diễn mang rất ít thông tin về cấu trúc.
- **Trình tự dài và phức hợp.** Cửa sổ ngữ cảnh và bộ nhớ vẫn giới hạn những gì mô hình hóa được trong một lượt.
- **Benchmark.** Điểm tốt trên một assay không tự động chuyển sang họ protein hay phép đo khác.

Điểm số từ mô hình ngôn ngữ nên được coi là công cụ tạo giả thuyết; kiểm chứng thực nghiệm vẫn là bằng chứng.

## Trên nền tảng

`nf-core/proteinfold` chạy AlphaFold2, ColabFold và ESMFold từ đầu vào FASTA, nhờ đó việc so sánh dự đoán dựa trên alignment với dự đoán từ mô hình ngôn ngữ trở nên thuận tiện trên cùng bộ trình tự. Pipeline được mô tả tại [nf-co.re/proteinfold](https://nf-co.re/proteinfold).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Rives và cộng sự (2021), *PNAS* — [doi:10.1073/pnas.2016239118](https://doi.org/10.1073/pnas.2016239118)
- Lin và cộng sự (2023), *Science* — [doi:10.1126/science.ade2574](https://doi.org/10.1126/science.ade2574)
- Jumper và cộng sự (2021), *Nature* — [doi:10.1038/s41586-021-03819-2](https://doi.org/10.1038/s41586-021-03819-2)
- Elnaggar và cộng sự (2022), *IEEE TPAMI* — [doi:10.1109/TPAMI.2021.3095381](https://doi.org/10.1109/TPAMI.2021.3095381)
- `nf-core/proteinfold` — [nf-co.re/proteinfold](https://nf-co.re/proteinfold)
