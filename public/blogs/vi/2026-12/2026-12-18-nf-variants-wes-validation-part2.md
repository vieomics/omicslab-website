---
slug: nf-variants-wes-validation-part2
title: "Kiểm chứng nf-variants trên giải trình tự toàn exome (P2): PRJNA1506792 — hiệu năng gọi biến thể dòng mầm ở 100×/200×"
description: "Phần 2 của loạt bài kiểm chứng nf-variants trên WES: kết quả gọi biến thể dòng mầm trên tập con 100×/200× của HG001 từ PRJNA1506792 trên Illumina, MGI DNBSEQ-T7 và GeneMind, đối chiếu với bản phát hành kiểm chuẩn NA12878."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part2-cover.png
updated: 2026-12-25
citations:
  - https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792
  - https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789
  - https://doi.org/10.5281/zenodo.23984550
  - https://github.com/felixfan/na12878-wes-benchmark
  - https://www.nist.gov/programs-projects/genome-bottle
---

:::info
Nằm trong loạt bài kiểm chứng nf-variants trên WES ở ba nền tảng giải trình tự đoạn ngắn chính tại Việt Nam (Illumina, MGI và GeneMind), Phần 2 đi vào kết quả đầu tiên: **tập con 100× và 200× của HG001/NA12878 từ PRJNA1506792** trên ba nền tảng Illumina NovaSeq 6000, MGI DNBSEQ-T7 và GeneMind SURFSeq 5000. Phần 1 đã trình bày thiết kế kiểm chứng ba tầng và giới hạn của từng bộ dữ liệu.

Đây là kiểm chuẩn **dòng mầm** so với GIAB HG001 GRCh38 v4.2.1. Vì HG001 là mẫu tham chiếu dòng mầm bình thường, các kết luận về biến thể khảm hoặc soma tần suất allele thấp không được suy ra từ bộ dữ liệu này; phần đó thuộc về HD832 FFPE ở Phần 4.
:::

## 1. Bộ dữ liệu và phạm vi

PRJNA1506792 / SRP723789 gồm ba lượt chạy WES HG001 được chuẩn bị bằng Agilent SureSelect V6 và giải trình tự PE150:

- Illumina NovaSeq 6000 — SRR39986369
- MGI DNBSEQ-T7 — SRR39986368
- GeneMind SURFSeq 5000 — SRR39986367

Mỗi nền tảng có một thư viện riêng được chuẩn bị từ cùng một nguồn DNA, ở các thời điểm khác nhau. Các tập con được tạo ở mức mục tiêu **x100** và **x200** cho từng nền tảng. Dữ liệu độ sâu đầy đủ (627–742× trung bình trên vùng đích) không được đưa vào phân tích này. Trong loạt bài này, **x100** là mốc độ sâu WES tiêu chuẩn, còn **x200** dành cho các trường hợp cụ thể cần giải trình tự siêu sâu hơn.

Bộ chuẩn đối chiếu là **GIAB HG001 GRCh38 v4.2.1** trong vùng đích **SureSelect V6 GRCh38**.

:::info
**Các nền tảng giải trình tự đoạn ngắn tiết kiệm chi phí tại Việt Nam.** MGI và GeneMind đang được sử dụng ngày càng phổ biến tại Việt Nam với chi phí đầu tư thiết bị và vật tư thường thấp hơn Illumina. Hai nền tảng này đang trở thành lựa chọn phổ biến cho các phân tích NGS có ngân sách hạn chế tại Việt Nam, trong đó WES là một ứng dụng tiêu biểu. Chi phí thấp hơn không thay thế việc kiểm định trên bộ mẫu và vùng đích dự kiến; các so sánh trong loạt bài này được xem như một phần bằng chứng cho đánh giá đó.
:::

## 2. Phương pháp

- **Pipeline:** `nf-variants`, pipeline Nextflow tiêu chuẩn tuân theo các thực hành tốt nhất của Nextflow, chạy trên GRCh38.
- **Gióng hàng:** BWA-MEM3.
- **Gọi biến thể:** GATK, FreeBayes, DeepVariant và omxvar (bộ gọi biến thể nội bộ của Omicslab, viết tắt của omicslab-variant-caller). Liên hệ Omicslab để biết chi tiết cấu hình quy trình.
- **Kiểm chuẩn:** đối chiếu với GIAB HG001 GRCh38 v4.2.1 trên vùng đích SureSelect V6.

Lưu ý so sánh: bản phát hành công khai dùng phiên bản quy trình cũ hơn; có thể vẫn còn sai khác nhỏ do phiên bản.

## 3. Kết quả đối chiếu GIAB v4.2.1

### 3.1 Bản phát hành kiểm chuẩn và tất cả bộ gọi ở x100 và x200

Bảng theo từng nền tảng dưới đây so sánh GATK và DeepVariant với bản phát hành kiểm chuẩn ở x100 và x200.

| Nền tảng | Độ sâu | Bộ gọi | SNP F1 của chúng tôi | SNP F1 bản phát hành | InDel F1 của chúng tôi | InDel F1 bản phát hành |
|---|---|---|---:|---:|---:|---:|
| Illumina | x100 | GATK | 0.9784 | 0.9796 | 0.8603 | 0.8599 |
| Illumina | x100 | DeepVariant | 0.9887 | 0.9887 | 0.9644 | 0.9642 |
| Illumina | x200 | GATK | 0.9804 | 0.9812 | 0.8740 | 0.8739 |
| Illumina | x200 | DeepVariant | 0.9907 | 0.9907 | 0.9738 | 0.9757 |
| MGI DNBSEQ | x100 | GATK | 0.9797 | 0.9799 | 0.8428 | 0.8426 |
| MGI DNBSEQ | x100 | DeepVariant | 0.9875 | 0.9875 | 0.9601 | 0.9589 |
| MGI DNBSEQ | x200 | GATK | 0.9815 | 0.9817 | 0.8533 | 0.8539 |
| MGI DNBSEQ | x200 | DeepVariant | 0.9903 | 0.9904 | 0.9674 | 0.9650 |
| GeneMind | x100 | GATK | 0.9799 | 0.9812 | 0.9185 | 0.9193 |
| GeneMind | x100 | DeepVariant | 0.9917 | 0.9920 | 0.9852 | 0.9861 |
| GeneMind | x200 | GATK | 0.9803 | 0.9820 | 0.9215 | 0.9213 |
| GeneMind | x200 | DeepVariant | 0.9923 | 0.9923 | 0.9832 | 0.9845 |

Toàn bộ giá trị F1 của GATK và DeepVariant lệch tối đa **0.0024** so với bản phát hành kiểm chuẩn. GATK trở lại mức SNP F1 **0.9784–0.9815** và InDel **0.8428–0.9215**; DeepVariant đạt SNP F1 **0.9875–0.9923** và InDel **0.9601–0.9852**.

Bảng tóm tắt dưới đây so sánh cả bốn bộ gọi, lấy trung bình trên ba nền tảng, với giá trị bản phát hành kiểm chuẩn được ghi ở nơi có số liệu.

| Bộ gọi | SNP F1 x100 (của chúng tôi / bản phát hành) | InDel F1 x100 (của chúng tôi / bản phát hành) | SNP F1 x200 (của chúng tôi / bản phát hành) | InDel F1 x200 (của chúng tôi / bản phát hành) |
|---|---:|---:|---:|---:|
| GATK | 0.9793 / 0.9802 | 0.8739 / 0.8739 | 0.9807 / 0.9816 | 0.8829 / 0.8830 |
| DeepVariant | 0.9893 / 0.9894 | 0.9699 / 0.9697 | 0.9911 / 0.9911 | 0.9748 / 0.9751 |
| FreeBayes | 0.9651 / — | 0.7780 / — | 0.9736 / — | 0.7882 / — |
| omxvar | 0.9830 / — | 0.8928 / — | 0.9847 / — | 0.8998 / — |

“—” nghĩa là không có giá trị bản phát hành kiểm chuẩn tương ứng trong so sánh này cho bộ gọi đó.

### 3.2 So sánh tất cả bộ gọi biến thể ở x100 và x200

| Độ sâu | Bộ gọi | SNP F1 (min–max, trung bình) | InDel F1 (min–max, trung bình) |
|---|---|---:|---:|
| x100 | GATK | 0.9784–0.9799 (0.9793) | 0.8428–0.9185 (0.8739) |
| x100 | DeepVariant | 0.9875–0.9917 (0.9893) | 0.9601–0.9852 (0.9699) |
| x100 | FreeBayes | 0.9592–0.9716 (0.9651) | 0.7387–0.8321 (0.7780) |
| x100 | omxvar | 0.9817–0.9848 (0.9830) | 0.8593–0.9351 (0.8928) |
| x200 | GATK | 0.9803–0.9815 (0.9807) | 0.8533–0.9215 (0.8829) |
| x200 | DeepVariant | 0.9903–0.9923 (0.9911) | 0.9674–0.9832 (0.9748) |
| x200 | FreeBayes | 0.9687–0.9766 (0.9736) | 0.7446–0.8413 (0.7882) |
| x200 | omxvar | 0.9843–0.9855 (0.9847) | 0.8684–0.9375 (0.8998) |

DeepVariant dẫn đầu trên cả SNP và InDel. omxvar cải thiện so với GATK đơn lẻ nhưng chưa vượt DeepVariant; FreeBayes có recall SNP tốt nhưng precision thấp hơn và InDel F1 thấp hơn rõ rệt. GeneMind cho kết quả cao nhất trên cả hai độ sâu trong bộ dữ liệu này (đặc biệt InDel F1 lên tới 0.9852 ở x100).

### 3.3 Mức đồng thuận giữa các nền tảng và cải thiện từ x100 lên x200

So với Illumina làm mốc, trùng khớp tập biến thể PASS ở mức allele chuẩn hóa (site-level F1):

| Độ sâu | Bộ gọi | MGI SNP F1 | MGI InDel F1 | GeneMind SNP F1 | GeneMind InDel F1 |
|---|---|---|---:|---:|---:|
| x100 | GATK | 0.9809 | 0.8544 | 0.9718 | 0.8595 |
| x100 | DeepVariant | 0.9846 | 0.9150 | 0.9836 | 0.9278 |
| x100 | omxvar | 0.9826 | 0.8635 | 0.9780 | 0.8873 |
| x200 | GATK | 0.9835 | 0.8754 | 0.9736 | 0.8775 |
| x200 | DeepVariant | 0.9863 | 0.9230 | 0.9851 | 0.9393 |
| x200 | omxvar | 0.9851 | 0.8843 | 0.9799 | 0.9042 |

Mức đồng thuận SNP giữa ba nền tảng rất cao ở cả hai độ sâu (F1 ~0.97–0.986), trong khi InDel nhạy hơn: MGI so với Illumina đạt SNP F1 0.9846–0.9863 và InDel 0.9150–0.9230 bằng DeepVariant; GeneMind đạt SNP F1 0.9836–0.9851 và InDel 0.9278–0.9393. Đây là kết quả khớp với nhận định của tài liệu bản phát hành: SNP ổn định giữa các nền tảng, InDel thay đổi nhiều hơn theo nền tảng/bộ gọi.

So sánh x100 với x200, F1 trung bình tăng ở mọi bộ gọi. Với SNP, mức tăng là +0.0014 cho GATK, +0.0018 cho DeepVariant, +0.0085 cho FreeBayes và +0.0017 cho omxvar. Với InDel, mức tăng lớn hơn: +0.0090 cho GATK, +0.0049 cho DeepVariant, +0.0102 cho FreeBayes và +0.0070 cho omxvar. Mức đồng thuận site-level giữa các nền tảng cũng tăng nhẹ từ x100 lên x200, chủ yếu ở InDel: so với Illumina, InDel F1 của MGI tăng +0.0210 cho GATK, +0.0080 cho DeepVariant và +0.0208 cho omxvar, còn GeneMind tăng +0.0180, +0.0115 và +0.0169. Mức đồng thuận SNP thay đổi không đáng kể (+0.0015 đến +0.0026). Bảng đồng thuận nền tảng ghi các bộ gọi có số liệu site-level tương ứng trong so sánh này.

Trên Illumina, MGI và GeneMind, DeepVariant (Google) đạt SNP F1 trung bình **0.9893–0.9911** và InDel F1 **0.9699–0.9748** ở x100/x200, còn omxvar (Vieomics) đạt SNP F1 **0.9830–0.9847** và InDel F1 **0.8928–0.8998**. Chênh lệch giữa ba nền tảng nhỏ với cả hai bộ gọi, đặc biệt ở SNP (khoảng biến thiên của DeepVariant 0.9875–0.9923; của omxvar 0.9817–0.9855 xét trên cả hai độ sâu và ba nền tảng), trong khi InDel biến thiên nhiều hơn. Nói cách khác, trong bộ dữ liệu này lựa chọn nền tảng (GeneMind, MGI hay Illumina) thay đổi kết quả ít hơn lựa chọn bộ gọi; DeepVariant giữ lợi thế nhỏ ở SNP so với omxvar và khoảng cách lớn hơn ở InDel. Các quan sát này ủng hộ việc cân nhắc hiệu quả chi phí song song với hiệu năng phân tích, đồng thời vẫn cần kiểm định trên xét nghiệm dự kiến với nền tảng được chọn.

## 4. Giới hạn

- **Chỉ dòng mầm:** đây là mẫu HG001 bình thường; không có tumor/matched normal hay truth set cho biến thể soma/khảm. Các tập con 100×/200× không dùng để tuyên bố độ nhạy soma tần suất allele thấp.
- **Một seed:** các tập con dùng một seed lấy mẫu; chưa đánh giá độ biến thiên giữa các seed hoặc dữ liệu độ sâu đầy đủ.
- **Thiết kế thư viện:** ba thư viện được chuẩn bị riêng từ cùng nguồn DNA, ở các thời điểm khác nhau; khác biệt nền tảng bao gồm cả ảnh hưởng của chuẩn bị thư viện và lưu trữ.
- **Phạm vi đầu ra:** phần này báo cáo gọi biến thể và kiểm chuẩn GIAB/đồng thuận nền tảng; chú giải ACMG/AMP và báo cáo đầu-cuối không nằm trong bước benchmark này.
- Bản phát hành tham chiếu trên Zenodo/GitHub hiện là bộ dữ liệu/phân tích công khai; tại thời điểm viết, chưa có bài báo khoa học đã bình duyệt đi kèm.

## 5. Kết luận

`nf-variants` tái lập được kết quả của bản phát hành kiểm chuẩn HG001 ở cả 100× và 200× cho GATK và DeepVariant, đồng thời cho thấy mức đồng thuận cao giữa Illumina, MGI DNBSEQ-T7 và GeneMind. Đây là nền tảng để chuyển sang Phần 3 (bộ HG001 cùng thư viện trên hg19) và Phần 4 (HD832 FFPE).

## Tài liệu tham khảo

- NCBI BioProject PRJNA1506792 và SRA study SRP723789. [BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792), [SRA](https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789)
- na12878-wes-benchmark (v1.1.0). Zenodo. [doi:10.5281/zenodo.23984550](https://doi.org/10.5281/zenodo.23984550)
- GitHub repository: [github.com/felixfan/na12878-wes-benchmark](https://github.com/felixfan/na12878-wes-benchmark)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
- Phần 1 của loạt bài: [Kiểm chứng nf-variants trên WES (P1)](/blogs/nf-variants-wes-validation-part1/)
- Phần 3 của loạt bài: [Kiểm chứng nf-variants trên WES (P3)](/blogs/nf-variants-wes-validation-part3/)
- Phần 4 của loạt bài: [Kiểm chứng nf-variants trên WES (P4)](/blogs/nf-variants-wes-validation-part4/)
