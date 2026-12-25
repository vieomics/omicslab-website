---
slug: nf-variants-wes-validation-part3
title: "Kiểm chứng nf-variants trên giải trình tự toàn exome (P3): CNP0005581 — HG001 trên năm nền tảng từ một thư viện (hg19)"
description: "Phần 3 của loạt bài kiểm chứng nf-variants trên WES: cùng một thư viện HG001 được chia sang năm nền tảng Illumina và GeneMind, phân tích trên hg19 theo thiết kế của Sun et al. (2024), so sánh với GIAB HG001 GRCh37 v4.2.1 và mức đồng thuận giữa các nền tảng."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part3-cover.png
updated: 2026-12-25
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0005581/
  - https://www.nist.gov/programs-projects/genome-bottle
---

:::info
Nằm trong loạt bài kiểm chứng nf-variants trên WES ở ba nền tảng giải trình tự đoạn ngắn chính tại Việt Nam (Illumina, MGI và GeneMind), Phần 3 kiểm chứng `nf-variants` trên **CNP0005581**, nơi một thư viện Agilent SureSelect V6 duy nhất từ HG001/NA12878 được chia sang **năm nền tảng** gồm Illumina NovaSeq 6000, Illumina NextSeq 550 và ba nền tảng GeneMind (FASTASeq 300, GenoLab M, SURFSeq 5000).

Đây là bộ dữ liệu thực ở độ sâu lâm sàng và là phép so sánh nền tảng sạch nhất trong loạt bài. Để bám sát thiết kế của bài báo gốc Sun et al. (2024), phân tích được thực hiện trên **hg19/GRCh37** với vùng đích SureSelect V6 GRCh37 và bộ chuẩn GIAB HG001 GRCh37 v4.2.1. Bộ dữ liệu không có MGI và không có lặp sinh học/thư viện.
:::

## 1. Bộ dữ liệu và thiết kế

CNP0005581 gồm năm mẫu HG001 từ cùng một thư viện SureSelect V6:

| Mã mẫu | Nền tảng | Thiết bị |
|---|---|---|
| `NS` | Illumina | NovaSeq 6000 |
| `NX` | Illumina | NextSeq 550 |
| `FA` | GeneMind | FASTASeq 300 |
| `GL` | GeneMind | GenoLab M |
| `SF` | GeneMind | SURFSeq 5000 |

- **Tham chiếu:** Broad hg19 (GRCh37)
- **Vùng đích:** vùng đích SureSelect V6 GRCh37
- **Bộ chuẩn:** GIAB HG001 GRCh37 v4.2.1
- **Độ sâu:** toàn bộ read primary hiện có được dùng mà không lấy mẫu xuống; tổng base tương đương khoảng **182–187×** trên chiều dài vùng đích V6 (độ sâu on-target thấp hơn do read ngoài đích)
- **Kiểm chuẩn:** đối chiếu với GIAB HG001 GRCh37 v4.2.1

## 2. Phương pháp

- **Pipeline:** `nf-variants`, pipeline Nextflow tiêu chuẩn tuân theo các thực hành tốt nhất của Nextflow, chạy trên hg19/GRCh37.
- **Gióng hàng:** BWA-MEM3.
- **Gọi biến thể:** GATK, FreeBayes, DeepVariant và omxvar (bộ gọi biến thể nội bộ của Omicslab, viết tắt của omicslab-variant-caller). Liên hệ Omicslab để biết chi tiết cấu hình quy trình.
- **Kiểm chuẩn:** đối chiếu với GIAB HG001 GRCh37 v4.2.1 trên vùng đích SureSelect V6 GRCh37.

Lưu ý: bài báo gốc dùng cấu hình gọi biến thể khác và so sánh năm bộ gọi; phân tích này dùng GATK, FreeBayes, DeepVariant và omxvar. Phần so sánh trực tiếp với bài báo chỉ áp dụng cho nhánh GATK-HC. Tất cả số liệu trong Phần 3 đến từ lần chạy hg19/GRCh37 với vùng đích SureSelect V6 GRCh37 nêu trên.

## 3. Kết quả so với GIAB HG001 GRCh37 v4.2.1

### 3.1 F1 theo nền tảng và bộ gọi

| Nền tảng (mẫu) | GATK SNP / InDel | DeepVariant SNP / InDel | FreeBayes SNP / InDel | omxvar SNP / InDel |
|---|---:|---:|---:|---:|
| NS — Illumina NovaSeq 6000 | 0.9214 / 0.7318 | 0.9399 / 0.8479 | 0.9089 / 0.7540 | 0.9284 / 0.8385 |
| NX — Illumina NextSeq 550 | 0.9196 / 0.7319 | 0.9367 / 0.8052 | 0.9108 / 0.7567 | 0.9248 / 0.7883 |
| FA — GeneMind FASTASeq 300 | 0.9226 / 0.7250 | 0.9397 / 0.8523 | 0.9100 / 0.7533 | 0.9283 / 0.8449 |
| GL — GeneMind GenoLab M | 0.9224 / 0.7206 | 0.9396 / 0.8502 | 0.9107 / 0.7448 | 0.9285 / 0.8399 |
| SF — GeneMind SURFSeq 5000 | 0.9186 / 0.7313 | 0.9391 / 0.8476 | 0.9071 / 0.7535 | 0.9278 / 0.8409 |

DeepVariant dẫn đầu trên cả SNP (F1 **0.9367–0.9399**) và InDel (**0.8052–0.8523**). omxvar đạt SNP F1 **0.9248–0.9285** và InDel **0.7883–0.8449**; GATK đạt SNP **0.9186–0.9226** và InDel **0.7206–0.7319**. NextSeq 550 có InDel F1 thấp hơn các nền tảng khác (0.8052 cho DeepVariant so với ~0.85), trong khi SNP vẫn tương đương.

### 3.2 So sánh nhánh GATK-HC với bài báo gốc

| Nền tảng (mẫu) | SNP F1 của chúng tôi | SNP F1 bài báo | InDel F1 của chúng tôi | InDel F1 bài báo |
|---|---:|---:|---:|---:|
| NS — NovaSeq 6000 | 0.9214 | 0.9145 | 0.7318 | 0.6832 |
| NX — NextSeq 550 | 0.9196 | 0.9093 | 0.7319 | 0.6988 |
| FA — FASTASeq 300 | 0.9226 | 0.9182 | 0.7250 | 0.6765 |
| GL — GenoLab M | 0.9224 | 0.9184 | 0.7206 | 0.6723 |
| SF — SURFSeq 5000 | 0.9186 | 0.9107 | 0.7313 | 0.6823 |

Trung bình SNP F1 của chúng tôi khoảng **0.9209** so với **0.9142** của bài báo; InDel trung bình **0.7281** so với **0.6826**. Mức chênh không có nghĩa là một bộ gọi vượt trội tuyệt đối vì cấu hình khác nhau; liên hệ Omicslab để biết chi tiết cấu hình quy trình. Điều quan trọng là chênh lệch giữa các nền tảng trong cùng điều kiện rất nhỏ: SNP F1 chênh ~0.004, InDel ~0.011.

## 4. Mức đồng thuận giữa các nền tảng

So với Illumina NovaSeq 6000 (`NS`) làm mốc, trùng khớp tập biến thể PASS ở mức allele chuẩn hóa:

| So sánh với Illumina NS | SNP F1 | InDel F1 |
|---|---:|---:|
| NX — Illumina NextSeq 550 | 0.9759 | 0.8612 |
| FA — GeneMind FASTASeq 300 | 0.9842 | 0.9238 |
| GL — GeneMind GenoLab M | 0.9850 | 0.9213 |
| SF — GeneMind SURFSeq 5000 | 0.9836 | 0.9295 |

Ba nền tảng GeneMind có mức đồng thuận SNP rất cao với Illumina NovaSeq (F1 **0.9836–0.9850**) và InDel **0.9213–0.9295**. NextSeq 550 có SNP F1 0.9759 nhưng InDel F1 thấp hơn (0.8612) so với NovaSeq 6000 trong dữ liệu này.

## 5. Giới hạn

- **Một thư viện, không lặp:** không thể tách hoàn toàn ảnh hưởng của nền tảng khỏi biến thiên của một lần chuẩn bị thư viện; không có lặp sinh học hay lặp kỹ thuật.
- **Không có MGI:** CNP0005581 không bao gồm nền tảng MGI; nguồn MGI duy nhất của loạt bài là PRJNA1506792 ở Phần 2.
- **Khác cấu hình so với bài báo:** chỉ nhánh GATK-HC được đặt cạnh bài báo; bài báo so sánh năm bộ gọi bằng cấu hình riêng, còn phân tích này dùng GATK, FreeBayes, DeepVariant và omxvar.
- **Phạm vi đầu ra:** phần này tập trung vào độ chính xác gọi biến thể và đồng thuận nền tảng; chú giải ACMG/AMP và báo cáo đầu-cuối chưa nằm trong bộ kết quả hg19 hiện có.

## 6. Kết luận

Trên hg19 với vùng đích SureSelect V6 GRCh37, `nf-variants` cho kết quả ổn định giữa năm nền tảng từ cùng một thư viện HG001. DeepVariant là bộ gọi có F1 cao nhất trên mọi nền tảng; ba nền tảng GeneMind đồng thuận rất cao với Illumina NovaSeq, với InDel là phần nhạy hơn giữa các nền tảng. Đây là bằng chứng thực tế ở độ sâu lâm sàng cho tính nhất quán khi chuyển đổi nền tảng.

## Tài liệu tham khảo

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). [CNP0005581](https://db.cngb.org/search/project/CNP0005581/)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
- Phần 1 của loạt bài: [Kiểm chứng nf-variants trên WES (P1)](/blogs/nf-variants-wes-validation-part1/)
- Phần 2 của loạt bài: [Kiểm chứng nf-variants trên WES (P2)](/blogs/nf-variants-wes-validation-part2/)
- Phần 4 của loạt bài: [Kiểm chứng nf-variants trên WES (P4)](/blogs/nf-variants-wes-validation-part4/)
