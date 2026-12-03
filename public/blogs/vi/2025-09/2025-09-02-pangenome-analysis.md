---
slug: pangenome-analysis
title: "Gene lõi và gene phụ trong pangenome vi khuẩn"
description: "Pangenome tách các gene có ở mọi thành viên của một nhóm khỏi những gene chỉ có ở một số. Bài viết mô tả định nghĩa, các công cụ xây dựng tập gene và những so sánh chúng tôi tránh."
tags: [bacterial-genomics, comparative-genomics, pangenome, article]
authors: [vieomics]
image: ./imgs/pangenome-analysis-cover.jpg
---

:::info
Pangenome là tập gene của một nhóm bộ genome, thường chia thành phần lõi có ở mọi thành viên và phần phụ thay đổi. Kích thước hai phần phụ thuộc vào bộ genome được chọn, cách chú giải và cách nhóm gene. Bài viết tập trung vào định nghĩa, công cụ và những so sánh cần tránh.
:::

## Gene lõi, gene phụ và gene riêng

Thuật ngữ ra đời với *Streptococcus agalactiae*, khi nhiều chủng mang tập gene lớn hơn hẳn một bộ genome. Gene lõi có ở mọi bộ genome, gene bán lõi ở phần lớn, gene phụ ở một số; gene chỉ có ở một bộ genome gọi là gene riêng. Phần lõi thường mang chức năng duy trì tế bào, phần phụ giàu yếu tố di động, hệ phòng vệ và biến thể chuyển hóa.

## Cách xây dựng tập gene

Roary nhóm protein từ GFF đã chú giải theo tương đồng trình tự. Panaroo dựng đồ thị, gộp ortholog bị chia nhỏ quá mức và sửa một phần lỗi dịch khung. PPanGGOLiN chia gene thành persistent, shell và cloud, có thể tính cả plasmid. Tất cả phụ thuộc chú giải nhất quán; trộn quy trình hoặc phiên bản cơ sở dữ liệu tạo khác biệt như sinh học.

## Kết quả phụ thuộc vào mẫu

Thêm bộ genome sẽ thêm gene và thu nhỏ phần lõi. Pangenome mở hay đóng là ngoại suy từ bộ genome đang có, không phải thuộc tính của loài; cần báo số bộ genome và mức đa dạng. Tập lõi từ năm chủng trong một ổ dịch không phải phần lõi loài, kể cả khi quy trình báo cáo như vậy.

| Thuật ngữ | Định nghĩa đang dùng | Lỗi thường gặp |
|---|---|---|
| Lõi | Có ở mọi bộ genome | Đọc như tập gene thiết yếu |
| Bán lõi | Có ở ≥95% bộ genome | Không báo ngưỡng |
| Phụ | Có ở một số bộ genome | Xem như một phạm trù sinh học |

*Bảng 1 — Các định nghĩa và cách hiểu tương ứng.*

## Những chỗ con số dễ sai

Gene phân mảnh ở đầu contig thường tách thành hai cụm; nhiễm tạp thêm gene từ sinh vật khác. Các họ paralog có thể bị gộp hoặc tách. Trước khi phân tích, chúng tôi kiểm tra độ đầy đủ và nhiễm tạp bằng CheckM2, dùng một quy trình chú giải cho toàn tập, và giữ ma trận hiện diện gene để xem lại kết quả.

## Trên nền tảng

Có thể dựng đồ thị pangenome bằng [nf-core/pangenome](https://nf-co.re/pangenome), quy trình mở rộng việc dựng đồ thị trên cụm tính toán. Với bảng hiện diện gene, chúng tôi dùng Panaroo hoặc PPanGGOLiN. Cả hai chạy như tác vụ phân tích trên Omicslab, cạnh bộ lắp ráp đầu vào.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Tettelin H và cộng sự (2005), *Proceedings of the National Academy of Sciences* 102(39):13950–13955 — [doi:10.1073/pnas.0506758102](https://doi.org/10.1073/pnas.0506758102)
- Page AJ và cộng sự (2015), *Bioinformatics* 31(22):3691–3693 — [doi:10.1093/bioinformatics/btv421](https://doi.org/10.1093/bioinformatics/btv421)
- Tonkin-Hill G và cộng sự (2020), *Genome Biology* 21(1):180 — [doi:10.1186/s13059-020-02090-4](https://doi.org/10.1186/s13059-020-02090-4)
- Heumos S và cộng sự (2024), *Bioinformatics* 40(11):btae609 — [doi:10.1093/bioinformatics/btae609](https://doi.org/10.1093/bioinformatics/btae609)
