---
slug: choosing-reference-genome
title: "Chọn genome tham chiếu cho một dự án"
description: "Cách chọn giữa các assembly tham chiếu cho một sinh vật, vì sao assembly mới nhất hoặc đầy đủ nhất không tự động là lựa chọn phù hợp, và cần ghi lại gì sau khi đã chọn."
authors: [vieomics]
tags: [reference-genome, bioinformatics-planning, article]
image: ./imgs/choosing-reference-genome-cover.jpg
---

:::info
Genome tham chiếu là hệ tọa độ mà mọi kết quả phía sau kế thừa, và nó thường được chọn một lần, ngay đầu dự án, với ít thảo luận. Lựa chọn không phải lúc nào cũng rõ ràng: với nhiều sinh vật, vài assembly tồn tại song song, khác nhau về độ đầy đủ, chất lượng chú giải và mức độ so sánh được của kết quả với cơ sở dữ liệu công khai. Bài viết này nêu những cân nhắc chúng tôi đặt ra khi chọn tham chiếu, và những gì cần ghi lại để lựa chọn luôn truy được nguồn gốc.
:::

<!--truncate-->

## Lựa chọn quyết định những gì

Alignment, vị trí biến thể, số đếm gene và chỉ số coverage đều được diễn đạt theo tọa độ và mô hình gene của tham chiếu. Chọn tham chiếu vì thế quyết định ngầm: những chú giải nào sẵn có, và kết quả so sánh được với các bộ dữ liệu đã công bố tới mức nào. Một mẫu align trên assembly này không thể so sánh từng vị trí với một nghiên cứu dùng assembly khác nếu không qua bước chuyển đổi — cùng vấn đề đã bàn ở bài trước về các phiên bản genome.

Với sinh vật phi mô hình còn có thêm một lớp: các assembly khác nhau không chỉ ở phiên bản mà còn ở chủng nguồn, và kết quả trên một chủng khác xa có thể không chuyển được sang mẫu đang xét.

## Tham chiếu đến từ đâu

Phần lớn dự án bắt đầu từ các kho dữ liệu được quản lý. NCBI RefSeq duy trì assembly tham chiếu và chú giải với mã truy cập tường minh cho nhiều nhóm sinh vật, và cơ sở dữ liệu NCBI Assembly đánh chỉ mục các assembly bằng mã truy cập có phiên bản. Ensembl và Ensembl Genomes cung cấp các bộ song song với quy trình chú giải riêng, và nhiều nhóm phân loại có cơ sở dữ liệu cộng đồng riêng mang tham chiếu khớp chủng. Khi không kho nào phù hợp, một assembly de novo trở thành tham chiếu, và điều đó đặt lại các câu hỏi về tính liền mạch và nhiễm bẩn mà chúng tôi đã bàn ở bài trước về QC assembly vi khuẩn.

| Nguồn | Điểm mạnh | Cần lưu ý |
|---|---|---|
| NCBI RefSeq / Assembly | Mã truy cập có phiên bản, phủ rộng | Chú giải chậm hơn trình tự ở một số nhóm |
| Ensembl / Ensembl Genomes | Bộ gene nhất quán giữa các loài | Mã gene khác RefSeq |
| Cơ sở dữ liệu cộng đồng/theo loài | Tham chiếu khớp chủng | Kỷ luật phát hành không đồng đều |
| Assembly de novo | Khớp quần thể của mẫu | Gánh nặng QC thuộc về dự án |

*Bảng 1 — Các nguồn genome tham chiếu phổ biến và đánh đổi của từng nguồn.*

## Khớp tham chiếu với câu hỏi

Assembly đầy đủ nhất không tự động là lựa chọn phù hợp nhất. Với phân tích so sánh với bộ dữ liệu lịch sử, giữ trên build mà các bộ dữ liệu đó dùng có thể quan trọng hơn lợi ích của một assembly mới hơn. Với chủng vi sinh vật, một genome hoàn chỉnh, chú giải tốt của chủng gần quan hệ thường cho nhiều thông tin hơn bản draft mới nhất của loài. Với công việc trên người, các assembly telomere-to-telomere hoàn chỉnh như T2T-CHM13 đã giải quyết những vùng còn thiếu trong GRCh38, và draft pangenome của Liao và cộng sự biểu diễn đa dạng cấu trúc mà một tham chiếu đơn không thể; cả hai có giá trị cho những câu hỏi mà tham chiếu chuẩn trả lời kém, trong khi phần lớn pipeline thường quy vẫn chạy trên GRCh38 để tương thích cơ sở dữ liệu. Theo trải nghiệm của chúng tôi, câu hỏi quyết định là bộ so sánh dùng tham chiếu nào, chứ không phải tham chiếu nào mới nhất.

## Ghi lại lựa chọn

Sau khi chọn, tham chiếu cần được đối xử như một thuốc thử: nó cần mã truy cập, phiên bản và ngày. Ghi mã truy cập assembly, bản phát hành chú giải, và với tham chiếu tự dựng là bằng chứng QC (độ đầy đủ, kiểm tra nhiễm bẩn) vào tài liệu dự án giúp lựa chọn tái lập được — và đó là thứ khiến kết quả vẫn đọc hiểu được sau nhiều tháng, khi assembly mới nhất lại đã thay đổi.

## Trên nền tảng

`nf-core/rnaseq` chọn genome tham chiếu và chú giải gene bằng `--genome`, và nhận tổ hợp tùy chỉnh qua `--fasta` cùng `--gtf`/`--gff`, nên genome và chú giải của dự án luôn khớp nhau xuyên suốt quy trình. Pipeline, tham số và container được mô tả tại [nf-co.re/rnaseq](https://nf-co.re/rnaseq). Trên Omicslab, lựa chọn tham chiếu nằm trong tham số của lần chạy, nên assembly dùng cho bất kỳ kết quả nào đều đọc lại được từ hồ sơ lần chạy.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- O'Leary và cộng sự (2016), *Nucleic Acids Research* — [doi:10.1093/nar/gkv1189](https://doi.org/10.1093/nar/gkv1189)
- Kitts và cộng sự (2016), *Nucleic Acids Research* — [doi:10.1093/nar/gkw937](https://doi.org/10.1093/nar/gkw937)
- Nurk và cộng sự (2022), *Science* — [doi:10.1126/science.abj6987](https://doi.org/10.1126/science.abj6987)
- Liao và cộng sự (2023), *Nature* — [doi:10.1038/s41586-023-05896-0](https://doi.org/10.1038/s41586-023-05896-0)
- `nf-core/rnaseq` — [nf-co.re/rnaseq](https://nf-co.re/rnaseq)
