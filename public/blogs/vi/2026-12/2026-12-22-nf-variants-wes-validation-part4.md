---
slug: nf-variants-wes-validation-part4
title: "Kiểm chứng nf-variants trên giải trình tự toàn exome (P4): HD832 FFPE — độ nhạy tumour-only trên bộ chuẩn panel và tái lập giữa các lần lặp (hg19)"
description: "Phần 4 của loạt bài kiểm chứng nf-variants trên WES: mẫu chuẩn FFPE HD832 Horizon OncoSpan trên chín lượt chạy Illumina và GeneMind, phân tích tumour-only trên hg19 theo thiết kế Sun et al. (2024), đối chiếu bộ chuẩn Horizon/ddPCR và so sánh lặp sinh học với lặp kỹ thuật."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part4-cover.png
updated: 2026-12-25
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0003701/
---

:::info
Nằm trong loạt bài kiểm chứng nf-variants trên WES ở ba nền tảng giải trình tự đoạn ngắn chính tại Việt Nam (Illumina, MGI và GeneMind), Phần 4 kiểm chứng `nf-variants` trên **HD832 Horizon OncoSpan FFPE** thuộc dự án CNP0003701. Đây là mẫu chuẩn khối u FFPE, không phải mẫu dòng mầm, và bộ chuẩn của nó chỉ bao phủ một phần nhỏ exome: **234 SNP, 23 InDel** trong vùng đích SureSelect V8, cùng **24 biến thể được xác nhận bằng ddPCR** với tần suất allele từ 1% đến 100%.

Phân tích giữ **hg19/GRCh37** và vùng đích SureSelect V8 hg19 như bài báo gốc Sun et al. (2024), chạy nhánh FFPE/tumour-only của `nf-variants` trên chín lượt chạy của ba nền tảng.
:::

## 1. Bộ dữ liệu và thiết kế

| Nhóm mẫu | Nền tảng | Số lượt chạy |
|---|---|---:|
| `GenoLab_M` | GeneMind GenoLab M | 4: `R1`, `R2_1`, `R2_2`, `R2_3` |
| `Novaseq_6000` | Illumina NovaSeq 6000 | 4: `R1`, `R2_1`, `R2_2`, `R2_3` |
| `NextSeq_550` | Illumina NextSeq 550 | 1: `R1` |

- **Mẫu:** HD832 Horizon Discovery OncoSpan FFPE
- **Tham chiếu:** Broad hg19 (GRCh37)
- **Vùng đích:** vùng đích Agilent SureSelect Human All Exome V8 hg19 (V8 là tên kit bắt giữ SureSelect V8 của Agilent, không phải phiên bản bộ gọi biến thể)
- **Dữ liệu vào:** dữ liệu công khai hg19 từ CNP0003701
- **Thiết kế:** hai lần lặp sinh học (`R1` và `R2`) cùng các lần lặp kỹ thuật của thư viện `R2` (`R2_1`, `R2_2`, `R2_3`) trên GeneMind GenoLab M và Illumina NovaSeq 6000

## 2. Phương pháp

Phân tích sử dụng nhánh xử lý FFPE/tumour-only của `nf-variants`, pipeline Nextflow tiêu chuẩn tuân theo các thực hành tốt nhất của Nextflow, trên hg19:

- **Gọi biến thể:** GATK-HC, GATK Mutect2, DeepSomatic, FreeBayes và omxvar (nhánh somatic; bộ gọi biến thể nội bộ của Omicslab, viết tắt của omicslab-variant-caller). Liên hệ Omicslab để biết chi tiết cấu hình quy trình.
- **Đánh giá:** dữ liệu đầu vào là WES; bộ chuẩn là một panel đích nằm trong vùng SureSelect V8. Phân tích đối chiếu với 257 biến thể truth (234 SNP, 23 InDel) trong các vùng đó và 24 biến thể ddPCR. Vì bộ chuẩn chỉ là panel đích, các biến thể gọi ra ngoài 257 biến thể truth không đồng nghĩa false positive toàn exome; các chỉ số dưới đây là **độ nhạy phát hiện trên panel**, không phải precision toàn hệ gen, và độ nhạy InDel chỉ dựa trên 23 InDel truth. DeepVariant không nằm trong so sánh FFPE này; DeepSomatic là bộ gọi somatic của Google được đưa vào đây.

## 3. Kết quả GATK-HC (vùng đích SureSelect V8)

| Mẫu | SNP /234 (của chúng tôi) | SNP /234 (bài báo) | InDel /23 (của chúng tôi) | InDel /23 (bài báo) | ddPCR /24 (của chúng tôi) | ddPCR /24 (bài báo) |
|---|---:|---:|---:|---:|---:|---:|
| GenoLab_M_R1 | 227 (0.9701) | 230 (0.9829) | 19 (0.8261) | 19 (0.8261) | 15 (0.6250) | 18 (0.7500) |
| GenoLab_M_R2_1 | 222 (0.9487) | 226 (0.9658) | 20 (0.8696) | 20 (0.8696) | 14 (0.5833) | 16 (0.6667) |
| GenoLab_M_R2_2 | 221 (0.9444) | 223 (0.9530) | 18 (0.7826) | 20 (0.8696) | 13 (0.5417) | 16 (0.6667) |
| GenoLab_M_R2_3 | 226 (0.9658) | 228 (0.9744) | 21 (0.9130) | 20 (0.8696) | 16 (0.6667) | 17 (0.7083) |
| NextSeq_550_R1 | 227 (0.9701) | 228 (0.9744) | 21 (0.9130) | 20 (0.8696) | 17 (0.7083) | 17 (0.7083) |
| Novaseq_6000_R1 | 228 (0.9744) | 230 (0.9829) | 20 (0.8696) | 19 (0.8261) | 15 (0.6250) | 17 (0.7083) |
| Novaseq_6000_R2_1 | 230 (0.9829) | 230 (0.9829) | 22 (0.9565) | 22 (0.9565) | 20 (0.8333) | 20 (0.8333) |
| Novaseq_6000_R2_2 | 228 (0.9744) | 227 (0.9701) | 21 (0.9130) | 21 (0.9130) | 17 (0.7083) | 16 (0.6667) |
| Novaseq_6000_R2_3 | 227 (0.9701) | 228 (0.9744) | 21 (0.9130) | 22 (0.9565) | 17 (0.7083) | 19 (0.7917) |

Mỗi ô ghi số biến thể truth phát hiện được và độ nhạy trong ngoặc; mẫu số được ghi ở tiêu đề cột.

- **Trung bình 9 mẫu:** SNP **0.9668** (bài báo 0.9734); InDel **0.8841** (bài báo 0.8841); ddPCR **16.0/24 = 0.6667** (bài báo 17.33/24 = 0.7222).
- `Novaseq_6000_R2_1` khớp chính xác bài báo trên cả SNP, InDel và ddPCR.
- GATK-HC chủ yếu được báo cáo để so sánh độ nhạy trên panel truth; không nên đọc như precision toàn exome.

### 3.1 Tóm tắt chỉ số GATK-HC

| Chỉ số | Trung bình 9 mẫu của chúng tôi | Trung bình 9 mẫu của bài báo | Δ (của chúng tôi − bài báo) | Khoảng của chúng tôi | Khoảng của bài báo |
|---|---:|---:|---:|---:|---:|
| Độ nhạy SNP | 0.9668 | 0.9734 | **−0.0066** | 0.9444–0.9829 | 0.9530–0.9829 |
| Độ nhạy InDel | 0.8841 | 0.8841 | **0.0000** | 0.7826–0.9565 | 0.8261–0.9565 |
| Độ nhạy ddPCR | 0.6667 | 0.7222 | **−0.0556** | 0.5417–0.8333 | 0.6667–0.8333 |

| Nền tảng | Số lượt chạy | SNP (của chúng tôi / bài báo) | InDel (của chúng tôi / bài báo) | ddPCR (của chúng tôi / bài báo) |
|---|---:|---:|---:|---:|
| GeneMind GenoLab M | 4 | 0.9573 / 0.9690 | 0.8478 / 0.8587 | 0.6042 / 0.6979 |
| Illumina NovaSeq 6000 | 4 | 0.9754 / 0.9776 | 0.9130 / 0.9130 | 0.7188 / 0.7500 |
| Illumina NextSeq 550 | 1 | 0.9701 / 0.9744 | 0.9130 / 0.8696 | 0.7083 / 0.7083 |

## 4. Kết quả omxvar somatic (vùng đích SureSelect V8)

### 4.1 Các bộ gọi riêng lẻ và omxvar (trung bình 9 mẫu)

| Bộ gọi / công cụ | SNP recall | InDel recall | ddPCR | PASS call trung bình/mẫu |
|---|---:|---:|---:|---:|
| omxvar (somatic) | 0.9777 | 0.8599 | 0.8194 | 56.293 |
| GATK-HC (tham khảo) | 0.9668 | 0.8841 | 0.6667 | 111.891 |
| GATK Mutect2 | 0.9378 | 0.6957 | 0.7870 | 46.325 |
| FreeBayes | 0.8770 | 0.7246 | 0.3750 | 32.420 |
| DeepSomatic (Google) | 0.7460 | 0.2464 | 0.6435 | 36.324 |

:info:
**Cách đọc so sánh FFPE.** Các giá trị này là độ nhạy phát hiện trên panel của dữ liệu WES HD832 FFPE, không phải so sánh xếp hạng toàn exome hay so sánh trực tiếp giữa các công cụ. Bộ chuẩn chỉ gồm 234 SNP, 23 InDel và 24 biến thể ddPCR; độ nhạy InDel dựa trên mẫu số rất nhỏ, và các biến thể FFPE/tumour-only tần suất allele thấp vốn khó gọi. Các bộ gọi cũng khác nhau về mục đích và cấu hình — ví dụ DeepSomatic là bộ gọi somatic tổng quát, còn omxvar đang được phát triển chủ yếu cho dữ liệu FFPE/tumour-only — và phân tích này không tinh chỉnh từng công cụ theo cùng một cách. Vì vậy bảng này cần được đọc theo đúng tiêu chí đánh giá trên panel, không dùng để phóng đại hoặc khái quát hiệu năng của bất kỳ công cụ nào trên toàn WES hay các bộ dữ liệu khác.
:::

omxvar (somatic) đạt recall SNP 0.9777, InDel 0.8599 và ddPCR 0.8194, với khoảng 56.293 PASS call mỗi mẫu. Một cấu hình mở rộng đưa recall lên SNP **0.9839**, InDel **0.9324**, ddPCR **0.8287**, nhưng số call tăng hơn gấp đôi lên **121.411** mỗi mẫu. Vì vậy omxvar vẫn là lựa chọn cân bằng nhất trong đánh giá này; cấu hình mở rộng cần lọc chặt hơn trước.

### 4.2 omxvar theo từng mẫu

Ở cấp từng mẫu, omxvar đạt:

- **SNP:** 224–232/234 (0.957–0.991; trung bình 0.9777)
- **InDel:** 19–21/23 (0.826–0.913; trung bình 0.8599)
- **ddPCR:** 18–22/24 (0.750–0.917; trung bình 0.8194)

## 5. Tái lập giữa các lần lặp

Đối chiếu trực tiếp các bản ghi PASS giữa các VCF omxvar của từng lần lặp, dùng khóa `chrom, pos, ref, alt` sau bước chuẩn hóa của pipeline. `Site F1` tính trên toàn bộ biến thể PASS; `truth-hit F1` chỉ tính trên phần giao của các biến thể truth được phát hiện ở cả hai lần:

| Nền tảng | Cặp so sánh | Loại | Site F1 | Truth-hit F1 | Truth chung |
|---|---|---|---:|---:|---:|
| GeneMind GenoLab M | R1 vs R2_1 | sinh học | 0.8287 | 0.9819 | 244/257 |
| GeneMind GenoLab M | R2_1 vs R2_2 | kỹ thuật | 0.8277 | 0.9754 | 238/257 |
| GeneMind GenoLab M | R2_2 vs R2_3 | kỹ thuật | 0.8423 | 0.9817 | 241/257 |
| GeneMind GenoLab M | R2_1 vs R2_3 | kỹ thuật | 0.8245 | 0.9817 | 242/257 |
| Illumina NovaSeq 6000 | R1 vs R2_1 | sinh học | 0.8834 | 0.9901 | 249/257 |
| Illumina NovaSeq 6000 | R2_1 vs R2_2 | kỹ thuật | 0.8841 | 0.9940 | 249/257 |
| Illumina NovaSeq 6000 | R2_2 vs R2_3 | kỹ thuật | 0.8853 | 0.9920 | 247/257 |
| Illumina NovaSeq 6000 | R2_1 vs R2_3 | kỹ thuật | 0.8816 | 0.9900 | 247/257 |

Tóm tắt theo nền tảng:

| Nền tảng | Số cặp | Site F1 trung bình (khoảng) | Truth-hit F1 trung bình (khoảng) | Truth chung |
|---|---:|---:|---:|---:|
| GeneMind GenoLab M | 4 | 0.8308 (0.8245–0.8423) | 0.9802 (0.9754–0.9819) | 238–244/257 |
| Illumina NovaSeq 6000 | 4 | 0.8836 (0.8816–0.8853) | 0.9915 (0.9900–0.9940) | 247–249/257 |

Cả hai nền tảng đều có 238–249/257 biến thể truth được cả hai lần trong cặp cùng phát hiện. Trên NovaSeq 6000, các cặp kỹ thuật có `truth-hit F1` 0.9900–0.9940 so với 0.9901 ở cặp sinh học; trên GenoLab M, kỹ thuật đạt 0.9754–0.9819 so với 0.9819. Chênh lệch rất nhỏ và không theo một chiều nhất quán: dữ liệu hiện có chưa tái lập rõ nhận định lặp kỹ thuật tốt hơn lặp sinh học, và cần thêm lặp để kiểm chứng. NextSeq 550 chỉ có một lượt chạy nên không đánh giá lặp.

## 6. Giới hạn

- **Bộ chuẩn một phần:** 257 biến thể truth + 24 ddPCR chỉ bao phủ một phần nhỏ exome; precision không phải precision toàn hệ gen.
- **FFPE/tumour-only, không có matched normal:** kết quả chịu ảnh hưởng của bối cảnh FFPE, tần suất allele thấp và không có kiểm soát germline từ mẫu bình thường.
- **So sánh GATK-HC:** kết quả GATK-HC không tương đương VCF GATK-HC đã lọc của bài báo.
- **Đầu vào:** phân tích dùng dữ liệu đầu vào hg19 công khai từ nghiên cứu gốc.
- **Thiết kế nền tảng không cân bằng:** chỉ một lượt NextSeq 550; bộ dữ liệu không có MGI.

## 7. Kết luận

HD832 cho thấy `nf-variants` vận hành được trên mẫu FFPE khó, với độ nhạy phát hiện biến thể truth và ddPCR cao khi dùng omxvar somatic. Trên hg19 với vùng đích SureSelect V8, GATK-HC đạt độ nhạy tương đương bài báo về InDel và gần bằng về SNP/ddPCR; omxvar somatic đạt recall ddPCR cao hơn nhưng phải đánh đổi số lượng call. Đây là bước kiểm chứng cuối cùng cho thấy pipeline xử lý được cả dữ liệu dòng mầm và khối u FFPE.

Riêng với GeneMind, trên bộ HD832 FFPE này GATK-HC có độ nhạy thấp hơn Illumina NovaSeq 6000 một chút — SNP 0.9573 so với 0.9754, InDel 0.8478 so với 0.9130 và ddPCR 0.6042 so với 0.7188 — cùng chiều với xu hướng được báo cáo trong bài báo gốc. Với omxvar somatic, GeneMind vẫn duy trì truth-hit F1 cao (0.9802) nhưng mức đồng thuận site-level giữa các lần lặp thấp hơn NovaSeq (0.8308 so với 0.8836). Vì vậy GeneMind vẫn là lựa chọn khả thi cho WES trong loạt bài này, nhưng kết quả FFPE ủng hộ việc kiểm định trên xét nghiệm dự kiến — đặc biệt với InDel và các đích tần suất allele thấp/ddPCR — thay vì giả định tương đương với Illumina trong mọi bối cảnh.

## Tài liệu tham khảo

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). [CNP0003701](https://db.cngb.org/search/project/CNP0003701/)
- Phần 1 của loạt bài: [Kiểm chứng nf-variants trên WES (P1)](/blogs/nf-variants-wes-validation-part1/)
- Phần 2 của loạt bài: [Kiểm chứng nf-variants trên WES (P2)](/blogs/nf-variants-wes-validation-part2/)
- Phần 3 của loạt bài: [Kiểm chứng nf-variants trên WES (P3)](/blogs/nf-variants-wes-validation-part3/)
- Phần 5 của loạt bài: [Kiểm chứng nf-variants trên WES (P5)](/blogs/nf-variants-wes-validation-part5/)
