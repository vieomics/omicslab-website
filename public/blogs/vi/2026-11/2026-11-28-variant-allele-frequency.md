---
slug: variant-allele-frequency
title: "Tần số allele biến thể: VAF 20% có nghĩa gì và không có nghĩa gì"
description: "VAF là tỉ lệ read mang một allele tại một vị trí. Vì sao dị hợp tử dòng mầm thường quanh 50%, vì sao biến thể soma có thể thấp hơn nhiều, và độ tinh khiết, số bản sao, độ sâu ảnh hưởng thế nào."
authors: [vieomics]
tags: [fundamental, variant-calling]
image: ./imgs/variant-allele-frequency-cover.jpg
---

:::info
Tần số allele biến thể (VAF) là số read mang allele thay thế chia cho tổng số read phủ vị trí đó. Nó mô tả các read trong một mẫu, không phải tỉ lệ tế bào trong mô. Độ tinh khiết, số bản sao cục bộ, tính subclone và độ sâu giải trình tự đều thay đổi cách đọc một VAF.
:::

## Phép tính

Tại một vị trí có 40 read mang allele tham chiếu và 10 read mang allele thay thế, VAF = 10 / (40 + 10) = 0,20, tức 20%. Mẫu số là các read qua bộ lọc của công cụ gọi tại vị trí đó, nên VAF thừa hưởng mọi quyết định về mapping, chất lượng base và lọc read.

Với biến thể dòng mầm ở vùng lưỡng bội, vị trí dị hợp tử được kỳ vọng quanh 50% và vị trí đồng hợp thay thế quanh 100%. Giá trị thực tế dao động quanh các kỳ vọng đó do lấy mẫu, thiên lệch mapping và biến thiên số bản sao, nhưng một lời gọi dị hợp tử dòng mầm ở 5% là bất thường và đáng kiểm tra.

## Vì sao VAF soma thấp hơn và biến thiên hơn

Trong mẫu u, read đến từ hỗn hợp tế bào u và tế bào bình thường. Nếu tỉ lệ tế bào u là 40% và biến thể dị hợp tử trong u, VAF kỳ vọng ở vùng lưỡng bội xấp xỉ 40% / 2 = 20%. Cùng 20% đó sẽ tương ứng với tỉ lệ u khác nếu biến thể nằm ở vùng tăng hoặc mất bản sao, hoặc nếu nó chỉ có trong một subclone.

Một biểu thức đơn giản cho vùng lưỡng bội là:

```text
VAF ≈ độ tinh khiết / (độ tinh khiết × số bản sao cục bộ + 2 × (1 − độ tinh khiết))
```

Với biến thể dị hợp tử ở vùng không đổi số bản sao, biểu thức rút gọn thành độ tinh khiết / 2. Với biến thể ở vùng mất dị hợp tử, nơi allele thay thế là bản sao duy nhất, VAF có thể tiến gần độ tinh khiết. Cùng một VAF quan sát được vì thế hỗ trợ các diễn giải khác nhau tuỳ bối cảnh số bản sao, nên độ tinh khiết và ploidy được báo cùng lời gọi soma (Van Loo et al., 2010; Cibulskis et al., 2013).

## Điều gì giới hạn VAF thấp

Phát hiện biến thể ở 5% cần đủ read tại vị trí và nền lỗi đủ thấp. Ở độ sâu 100×, 5% là khoảng năm read thay thế; ở 20×, đó là một read, không phân biệt được với lỗi giải trình tự hay read mapping sai. Chất lượng base, thiên lệch sợi, read duplicate và độ khó mapping cục bộ đều ảnh hưởng đến giới hạn hiệu dụng.

Đó là lý do công cụ gọi soma mô hình hoá tỉ lệ lỗi thay vì áp một ngưỡng VAF duy nhất, và vì sao một xét nghiệm đã validation phải nêu giới hạn phát hiện cùng điều kiện độ sâu và độ tinh khiết mà nó được đo (Koboldt et al., 2012; Strom, 2016). Một ngưỡng VAF sao từ xét nghiệm khác không phải là validation.

## Đọc VAF trong báo cáo

Vài câu hỏi làm VAF dễ diễn giải hơn:

- **Mẫu số là gì?** Read tại vị trí sau lọc, không phải toàn bộ read của mẫu.
- **Tỉ lệ tế bào u là bao nhiêu?** VAF thấp có thể phản ánh độ tinh khiết thấp chứ không phải clone nhỏ.
- **Số bản sao cục bộ là bao nhiêu?** Tăng và mất bản sao dịch chuyển VAF kỳ vọng.
- **Biến thể có tính subclone không?** VAF dưới kỳ vọng đã hiệu chỉnh theo độ tinh khiết có thể gợi ý subclone, nhưng nhiễu lấy mẫu cũng tạo ra kiểu tương tự.
- **Lời gọi đã được xác nhận chưa?** Validation độc lập thay đổi độ tin cậy, không thay đổi bản thân VAF.

VAF là một con số hữu ích và yếu khi đứng một mình. Nó trở nên có thông tin khi đọc cùng độ tinh khiết, số bản sao, độ sâu và giới hạn đã validation của xét nghiệm.

## Thực hành

Bốn vị trí nhúng mang trường độ sâu và số lượng allele, và script chia số lượng allele alt cho độ sâu theo cách một báo cáo làm:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/vaf.py
```

Đầu ra dự kiến:

```text
site          DP   AD (ref,alt)  VAF
chr1:100 A>T  50   40,10         0.200 (20.0%)
chr1:200 C>G  30   15,15         0.500 (50.0%)
chr1:300 G>A  20   19,1          0.050 (5.0%)
chr1:400 T>C  100  95,5          0.050 (5.0%)
```

Cần chú ý:

- Vị trí đầu tiên chính là phép tính trong bài: 10 read alt trên 50 là 0.200.
- Vị trí 0.500 nằm đúng nơi một biến dị germline dị hợp được kỳ vọng ở vùng lô nhị thể.
- Hai vị trí cuối chia sẻ VAF 0.050 ở DP 20 và DP 100: ở DP 20, con số đó chỉ là một read alt.
- Mẫu số là độ sâu còn lại tại vị trí sau khi lọc, nên VAF thừa hưởng mọi quyết định mapping và chất lượng base.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Cibulskis, K., Lawrence, M. S., Carter, S. L. et al. (2013). Sensitive detection of somatic point mutations in impure and heterogeneous cancer samples. *Nature Biotechnology*, 31, 213–219. [doi:10.1038/nbt.2514](https://doi.org/10.1038/nbt.2514)
- Koboldt, D. C., Zhang, Q., Larson, D. E. et al. (2012). VarScan 2: somatic mutation and copy number alteration discovery in cancer by exome sequencing. *Genome Research*, 22, 568–576. [doi:10.1101/gr.129684.111](https://doi.org/10.1101/gr.129684.111)
- Van Loo, P., Nordgard, S. H., Lingjærde, O. C. et al. (2010). Allele-specific copy number analysis of tumors. *PNAS*, 107, 16910–16915. [doi:10.1073/pnas.1009843107](https://doi.org/10.1073/pnas.1009843107)
- Strom, S. P. (2016). Current practices and guidelines for clinical next-generation sequencing oncology testing. *Cancer Biology & Medicine*, 13, 3–11. [doi:10.20892/j.issn.2095-3941.2016.0004](https://doi.org/10.20892/j.issn.2095-3941.2016.0004)

- Ảnh bìa: [Clonal evolution and development of tumor heterogeneity](https://commons.wikimedia.org/wiki/File:Clonal_evolution_and_development_of_tumor_heterogeneity.png) — El-Sayes, N., Vito, A. & Mossman, K., Wikimedia Commons, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0); đã cắt và đổi kích thước
