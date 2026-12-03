---
slug: gwas-plants-basics
title: "GWAS ở thực vật: lựa chọn thiết kế, cấu trúc quần thể và cách đọc một đỉnh liên kết"
description: "Hướng dẫn ngắn về phân tích liên kết toàn hệ gen ở thực vật: kích thước panel và mất cân bằng liên kết cho phép tìm gì, cách kiểm soát cấu trúc và quan hệ họ hàng, và vì sao một đỉnh là một vùng chứ không phải một gene."
authors: [vieomics]
tags: [gwas, plant-genomics, quantitative-genetics, article]
image: ./imgs/gwas-plants-basics-cover.jpg
---

:::info
Phân tích liên kết toàn hệ gen (GWAS) ở thực vật tìm liên kết thống kê giữa marker và tính trạng trên một panel accession hoặc dòng chọn giống. Phương pháp đã ổn định, và những thất bại thường gặp đến từ thiết kế hơn là phần mềm: quá ít dòng, tính trạng chỉ đo trong một môi trường, hoặc cấu trúc quần thể mà mô hình chưa tính đến. Bài viết điểm qua những lựa chọn ảnh hưởng đến việc một đỉnh có đáng theo tiếp hay không.
:::

## Thiết kế giới hạn những gì có thể tìm thấy

Power phụ thuộc vào kích thước panel, mật độ marker, tần số allele và hệ số di truyền. Panel vài trăm dòng có thể phát hiện locus có hiệu ứng lớn; locus giải thích một phần nhỏ phương sai thường cần hàng nghìn cá thể.

GWAS ở thực vật cũng phụ thuộc vào mất cân bằng liên kết (LD). Một đỉnh là vùng các marker tương quan, và độ rộng của vùng do LD, lịch sử tái tổ hợp và hình thức sinh sản quyết định — không do biến thể nhân quả. Ở loài tự thụ, khối LD có thể kéo dài hàng megabase, và việc thu hẹp vùng trong một đỉnh vì thế khó hơn.

## Cấu trúc quần thể và quan hệ họ hàng

| Kiểm soát | Xử lý vấn đề gì | Không xử lý được gì |
|---|---|---|
| Covariate PCA | Cấu trúc quần thể ở mức rộng | Quan hệ họ hàng trong cùng gia đình |
| Ma trận kinship (mô hình hỗn hợp) | Quan hệ giữa các dòng | Cấu trúc ở mức rất mịn |
| Lặp lại qua nhiều môi trường | Nhiễu môi trường | Tương tác kiểu gene × môi trường |

*Bảng 1 — Các biện pháp kiểm soát cấu trúc và quan hệ họ hàng, và điều mỗi biện pháp chưa xử lý.*

Mô hình hỗn hợp có ma trận kinship hiện là lựa chọn mặc định. Cách này giảm dương tính giả do quan hệ họ hàng, đồng thời hấp thụ một phần tín hiệu khi chính locus liên kết đóng góp vào kinship — một nguồn âm tính giả đã biết ở các panel có cấu trúc.

## Đọc biểu đồ Manhattan

Ngưỡng từ hiệu chỉnh Bonferroni hoặc từ hoán vị được dùng để kiểm soát tỉ lệ lỗi toàn bộ phép thử. Một ngưỡng chọn sau khi nhìn biểu đồ thì không kiểm soát gì. Một đỉnh mạnh với nhiều marker tương quan là một tín hiệu, không phải nhiều tín hiệu, và số phép thử độc lập thường gần với số khối LD hơn là số marker.

Một đỉnh xuất hiện ở môi trường này mà không có ở môi trường khác có thể phản ánh tương tác kiểu gene × môi trường, hoặc chỉ là nhiễu. Báo cáo cả hai kết quả cho nhiều thông tin hơn là chỉ báo cáo kết quả có ý nghĩa.

## Từ liên kết đến gene ứng viên

Một đỉnh thu hẹp khoảng tìm kiếm; nó không xác định gene. Gene ứng viên đến từ khối LD, chú giải, dữ liệu biểu hiện và cuối cùng là một thực nghiệm độc lập — thể đột biến, dòng chuyển gene, hoặc một panel kiểm chứng. Ở cây trồng, khoảng cách giữa một liên kết đã công bố và một marker dùng được thường là vài vụ đánh giá kiểu hình.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Korte & Farlow (2013), *Plant Methods* — [doi:10.1186/1746-4811-9-29](https://doi.org/10.1186/1746-4811-9-29)
- Tibbs Cortes, Zhang & Yu (2021), *The Plant Genome* — [doi:10.1002/tpg2.20077](https://doi.org/10.1002/tpg2.20077)
- Visscher và cộng sự (2017), *The American Journal of Human Genetics* — [doi:10.1016/j.ajhg.2017.06.005](https://doi.org/10.1016/j.ajhg.2017.06.005)
- Zhou & Stephens (2012), *Nature Genetics* — [doi:10.1038/ng.2310](https://doi.org/10.1038/ng.2310)
