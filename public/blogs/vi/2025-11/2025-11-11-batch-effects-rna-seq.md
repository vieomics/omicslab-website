---
slug: batch-effects-rna-seq
title: "Hiệu ứng lô trong RNA-seq: kiểm tra trước khi đưa vào mô hình"
description: "Lô là nhóm mẫu được xử lý cùng nhau. Khi lô trùng với nhóm đang so sánh, tác động của nó không tách được khỏi sinh học. Cách tìm cấu trúc lô, thiết kế để tránh và hiệu chỉnh khi cần."
authors: [vieomics]
tags: [genomics, statistics, article]
image: ./imgs/batch-effects-rna-seq-cover.jpg
---

:::info
Một lô là nhóm mẫu được xử lý cùng nhau: cùng ngày chuẩn bị thư viện, cùng lượt giải trình tự, cùng người thực hiện hoặc cùng lô kit tách RNA. Nếu lô trùng với nhóm đang so sánh, tác động của nó không tách được khỏi hiệu ứng cần đo, và hiệu chỉnh không lấy lại được khác biệt đó. Kiểm tra cấu trúc lô trước khi lắp mô hình rẻ hơn việc về sau phải giải thích vì sao kết quả không tái lập.
:::

## Một lô có thể gây ra gì

Hiệu ứng lô là những dịch chuyển trong biểu hiện đo được đi theo nhóm xử lý chứ không theo sinh học. Trong một tổng quan các nghiên cứu thông lượng cao, hiệu ứng lô được mô tả là phổ biến, có thể tạo cả dương tính giả lẫn âm tính giả, và thường lớn hơn hiệu ứng sinh học đang nghiên cứu (Leek và cộng sự, 2010).

## Cách tìm

Kiểm tra chuẩn là phân tích thành phần chính trên số đếm đã biến đổi, tô màu điểm hai lần — một lần theo lô, một lần theo nhóm. Nếu thành phần đầu tiên tách các lô thay vì tách điều kiện, đó là điều nên xem trước. Phân cụm thứ bậc cho góc nhìn thứ hai, và tương quan giữa các thành phần với covariate đã ghi cho biết biến kỹ thuật nào mang cấu trúc đó. Khi không ghi được covariate nào, phương pháp biến thay thế có thể ước lượng những thành phần giải thích tính không đồng nhất (Leek & Storey, 2007), nhưng chỉ hữu ích nếu thiết kế không bị nhiễu hoàn toàn.

## Thiết kế đi trước

Cách hiệu chỉnh rẻ nhất là một thiết kế trong đó các lô trải trên các nhóm: mỗi nhóm được xử lý trong hơn một ngày, hoặc xếp đĩa sao cho không đĩa nào chỉ chứa một điều kiện. Metadata cần được ghi tại bàn thí nghiệm — ngày tách, kit thư viện, lượt chạy và lane, người thực hiện, RIN — vì một biến không được ghi lại thì không thể kiểm định hay đưa vào mô hình. Thiết kế mà nhóm và lô trùng khít không phải là vấn đề mô hình hoá; đó là thí nghiệm cần làm lại.

## Hiệu chỉnh, và khi nào không nên

Đưa lô vào mô hình như một số hạng, ví dụ `~ batch + condition`, ước lượng hiệu ứng điều kiện trong khi cho phép có dịch chuyển theo lô, và để nguyên số đếm. Hiệu chỉnh trước bằng ComBat hoặc ComBat-seq chỉnh sửa chính ma trận; ComBat-seq mô hình hoá số đếm thay vì log-biểu hiện, phù hợp với RNA-seq hơn phương pháp gốc dành cho microarray (Johnson và cộng sự, 2007; Zhang và cộng sự, 2020). Hiệu chỉnh trước hữu ích cho khám phá và phân cụm, nhưng chỉnh số đếm trước khi kiểm định có thể làm lệch ước lượng dispersion. Dù theo cách nào, hãy báo cáo cấu trúc lô và cách hiệu chỉnh trong phần phương pháp.

| Quan sát | Cách đọc khả dĩ |
|---|---|
| PC1 tách lô, các nhóm xen nhau | Cấu trúc kỹ thuật, hiệu chỉnh được trong mô hình |
| PC1 tách nhóm, mỗi nhóm một lô | Thiết kế nhiễu, không hiệu chỉnh được |
| PCA không có cấu trúc, nhưng QC các mẫu lệch nhau | Xem chất lượng RNA và chỉ số thư viện trước |

*Bảng 1 — Ba kiểu quan sát và điều chúng gợi ý trước khi hiệu chỉnh.*

![Bốn panel PCA của cùng các mẫu RNA-seq trước và sau hiệu chỉnh lô, tô màu theo lô và ký hiệu theo nhóm can thiệp, kèm boxplot phần phương sai được giải thích](./imgs/batch-pca-combatseq.jpg)

*Hình 1 — Trước và sau hiệu chỉnh. Cùng các mẫu RNA-seq của một bộ dữ liệu kích hoạt con đường tín hiệu, đến từ ba lô xử lý, được chiếu lên hai thành phần chính đầu: điểm tô màu theo lô và ký hiệu theo nhóm can thiệp. Ở dữ liệu chưa hiệu chỉnh (trên), ba lô chiếm những vùng riêng trên đồ thị, và riêng PC1 đã mang 85,4% phương sai; hai panel giữa là cùng dữ liệu sau RUV-Seq và ComBat gốc. Sau ComBat-seq (dưới), mức tách biệt theo lô giảm — PC1 từ 85,4% xuống 49,3% — nhưng các lô chưa hoàn toàn trộn lẫn. Thiết kế không cân bằng — mỗi điều kiện can thiệp chỉ có trong một lô — nên nhóm tác giả dùng các mẫu đối chứng làm phép kiểm cho việc hiệu chỉnh đã hành xử đúng, thay vì khẳng định các nhóm can thiệp đã tách biệt hoàn toàn. Cột bên phải cho thấy phần phương sai được giải thích bởi điều kiện và lô trước và sau hiệu chỉnh, trong đó thành phần lô giảm mạnh. Hình 4 từ [Zhang, Parmigiani & Johnson (2020), *NAR Genomics and Bioinformatics* 2:lqaa078](https://doi.org/10.1093/nargab/lqaa078), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); ảnh qua [PMC7518324](https://pmc.ncbi.nlm.nih.gov/articles/PMC7518324/), thu nhỏ còn 1400 px chiều rộng, các phần còn lại không đổi.*

## Thực hành

Mô phỏng dựng một bảng 6 gene × 8 mẫu: dịch chuyển +1.5 ở lô B trên mọi gene, hiệu ứng can thiệp trên 3 trong 6 gene, và can thiệp được cân bằng giữa các lô. PC1 tính bằng power iteration trên ma trận hiệp phương sai, còn chênh lệch là khác biệt về điểm PC1 trung bình.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run batch-effects-rna   # hoặc: python bin/batch_effects_rna.py
```

Kết quả dự kiến:

```text
before: batch gap=8.18  group gap=3.65
after: batch gap=0.00  group gap=3.33
```

- Trước hiệu chỉnh, PC1 đi theo lô: chênh lệch giữa các lô (8.18) hơn gấp đôi chênh lệch giữa các nhóm (3.65). Đây đúng kiểu "PC1 tách lô, các nhóm xen nhau" trong Bảng 1, và là điều cần xem trước.
- Hiệu ứng can thiệp được cân bằng giữa các lô, nên nó sống sót qua hiệu chỉnh: sau khi lấy trung bình từng gene theo lô, chênh lệch lô về 0.00 và chênh lệch nhóm gần như không đổi (3.33).
- Nếu mọi mẫu can thiệp nằm hết ở lô B, hiệu chỉnh sẽ xoá luôn tín hiệu nhóm — `batch_correction.py` thể hiện rõ trường hợp đó.
- Dịch chuyển ở đây là một hằng số trên từng gene, đúng thứ mà số hạng `~ batch + condition` hấp thụ; bản thân số đếm không bị động đến.

Ví dụ đầy đủ: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## Trên nền tảng

Samplesheet của `nf-core/rnaseq` ([nf-co.re/rnaseq](https://nf-co.re/rnaseq)) cũng là chỗ tự nhiên để mang theo cột lô, nhờ đó việc phân nhóm và gán lô đi cùng dữ liệu sang bước phân tích khác biệt thay vì được dựng lại sau đó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích RNA-seq trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Leek, J. T. và cộng sự (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
2. Johnson, W. E., Li, C. & Rabinovic, A. (2007). Adjusting batch effects in microarray expression data using empirical Bayes methods. *Biostatistics*, 8, 118–127. https://doi.org/10.1093/biostatistics/kxj037
3. Leek, J. T. & Storey, J. D. (2007). Capturing heterogeneity in gene expression studies by surrogate variable analysis. *PLoS Genetics*, 3, e161. https://doi.org/10.1371/journal.pgen.0030161
4. Zhang, Y., Parmigiani, G. & Johnson, W. E. (2020). ComBat-seq: batch effect adjustment for RNA-seq count data. *NAR Genomics and Bioinformatics*, 2, lqaa078. https://doi.org/10.1093/nargab/lqaa078

- Ảnh bìa: [Agar plates](https://commons.wikimedia.org/wiki/File:Agar_plates.jpg) — Bill Branson, National Cancer Institute, Wikimedia Commons, Public domain
