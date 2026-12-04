---
slug: kegg-pathway-analysis
title: "Dùng pathway KEGG để luận giải chức năng vi khuẩn"
description: "KEGG nối gene với ortholog, module và bản đồ pathway. Bài viết mô tả cách gán ortholog, độ đầy đủ của pathway cho biết được gì và những chỗ việc luận giải thường đi quá xa."
tags: [genomics, metagenomics, article]
authors: [vieomics]
image: ./imgs/kegg-pathway-analysis-cover.jpg
---

:::info
KEGG thường được dùng để gán cách đọc chức năng cho bộ genome vi khuẩn: nối gene với ortholog, nhóm ortholog thành module và pathway, rồi vẽ lên bản đồ tham chiếu. Việc ánh xạ hữu ích khi so sánh nội dung gene, nhưng pathway được tô màu không phải phép đo hoạt động chuyển hóa.
:::

## KEGG cung cấp gì

Cơ sở dữ liệu nối thông tin hệ gen với các mức chức năng cao hơn: mã KO cho ortholog, module cho đơn vị chức năng nhỏ, và bản đồ pathway tập hợp từ nhiều sinh vật. Với một bộ genome, đơn vị hữu ích là phép gán KO. Bản đồ là sơ đồ tham chiếu, không phải bản tái dựng của một chủng, và có thể chứa phản ứng chủng không mang.

## Gán ortholog

KofamKOALA gán KO bằng profile HMM với ngưỡng thích ứng, bớt phụ thuộc vào ngưỡng cắt tùy ý của tìm kiếm từng cặp; eggNOG-mapper là lựa chọn thay thế. Cả hai phụ thuộc vào mô hình gene: gene phân mảnh, pseudogene và protein ngắn dễ bị bỏ sót; protein phân kỳ có thể nằm dưới ngưỡng. Chúng tôi báo tỉ lệ protein nhận được KO để đánh giá độ đầy đủ của chú giải.

## Độ đầy đủ của pathway cho biết gì

Điểm module là tỉ lệ KO được tìm thấy, hữu ích hơn bản đồ tô kín vì cho thấy chỗ thiếu. Theo kinh nghiệm của chúng tôi, module đạt 60–80% thường phản ánh một hai gene chưa phát hiện chứ không phải mất chức năng, nhất là khi contig đứt giữa gene. Một module đầy đủ vẫn không nói gì về biểu hiện, nguồn cơ chất hay dòng chuyển hóa.

| Đơn vị | Đại diện cho | Cách dùng thường gặp |
|---|---|---|
| KO | Một nhóm ortholog | Chú giải ở mức gene |
| Module | Tập KO nhỏ cho một chức năng | Chấm điểm độ đầy đủ |
| Bản đồ pathway | Sơ đồ tham chiếu giữa các loài | Tóm tắt trực quan |

*Bảng 1 — Ba mức thường dùng để báo cáo kết quả KEGG.*

## So sánh giữa các mẫu

Với metagenome, độ phổ biến pathway thừa hưởng sai lệch từ định danh phân loại và độ sâu giải trình tự. Cần xử lý rõ chuẩn hóa và tính chất thành phần; khác biệt pathway có thể do một sinh vật tạo ra. So sánh pathway là giả thuyết cần kiểm tra bằng bảng gene.

## Thực hành

Phép gán KO của mười sáu protein dự đoán được ánh xạ vào ba con đường, và độ đầy đủ được chấm theo tỉ lệ tìm thấy trên yêu cầu.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run kegg
```

Đầu ra dự kiến:

```text
pathway                    found  required  completeness
-------------------------  -----  --------  ------------
map00010 glycolysis        5      6         83%
map00020 citrate cycle     4      6         67%
map00530 LPS biosynthesis  2      4         50%

genes: 16 | KO assigned: 13 (81%) | assigned KO in these pathways: 11
assigned KO outside these pathways: K01772, K02015
missing: map00010 glycolysis (K01681)
missing: map00020 citrate cycle (K01682, K03885)
missing: map00530 LPS biosynthesis (K02528, K04744)
```

- Độ đầy đủ là một tỉ lệ kèm khoảng trống có tên: 83% là thiếu K01681, 67% là thiếu K01682 và K03885, 50% là thiếu K02528 và K04744.
- Mười ba trên mười sáu protein nhận được KO (81%), nên mọi điểm số đều mô tả một chú giải chưa đầy đủ, và hai KO đã gán nằm ngoài ba con đường này.
- Module 67% là hai gene thiếu, đúng kiểu mẫu mà bài viết quy cho đoạn contig đứt chứ không phải mất chức năng.
- Không có gì ở đây là biểu hiện hay dòng chuyển hóa: script chỉ đếm gene, và kể cả một module đầy đủ cũng chỉ là phát biểu về năng lực.

Ví dụ đầy đủ: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## Trên nền tảng

Có thể chú giải chức năng cho bộ genome đã lắp ráp và MAG bằng [nf-core/mag](https://nf-co.re/mag), quy trình này có bước lập hồ sơ dựa trên KO. Trên Omicslab, quy trình chạy như một tác vụ phân tích, bảng gene được lưu cùng kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Kanehisa M, Goto S (2000), *Nucleic Acids Research* 28(1):27–30 — [doi:10.1093/nar/28.1.27](https://doi.org/10.1093/nar/28.1.27)
- Kanehisa M và cộng sự (2023), *Nucleic Acids Research* 51(D1):D587–D592 — [doi:10.1093/nar/gkac963](https://doi.org/10.1093/nar/gkac963)
- Aramaki T và cộng sự (2020), *Bioinformatics* 36(7):2251–2252 — [doi:10.1093/bioinformatics/btz859](https://doi.org/10.1093/bioinformatics/btz859)
- Cantalapiedra CP và cộng sự (2021), *Molecular Biology and Evolution* 38(12):5825–5829 — [doi:10.1093/molbev/msab293](https://doi.org/10.1093/molbev/msab293)
