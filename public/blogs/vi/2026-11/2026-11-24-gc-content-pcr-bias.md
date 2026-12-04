---
slug: gc-content-pcr-bias
title: "Hàm lượng GC và thiên lệch PCR trong giải trình tự đọc ngắn"
description: "Đoạn giàu GC và đoạn nghèo GC không phải lúc nào cũng được khuếch đại với hiệu suất như nhau. Phân bố GC trong báo cáo QC nói được gì, không nói được gì, và vì sao độ phủ đôi khi đi theo GC."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/gc-content-pcr-bias-cover.jpg
---

:::info
Hàm lượng GC là tỉ lệ base guanine và cytosine trong một trình tự. PCR không sao chép mọi đoạn với hiệu suất hoàn toàn giống nhau, và chiều của thiên lệch phụ thuộc polymerase, dung dịch đệm, số chu kỳ và lượng đầu vào. Kết quả có thể là độ phủ đi theo GC thay vì theo sinh học.
:::

## Hàm lượng GC đo cái gì

Hàm lượng GC là số base G và C chia cho tổng số base, thường báo theo phần trăm. Giá trị thường được tính trên một cửa sổ — một gen, một exon, một bin 1 kb — vì con số của cả hệ gen che mất biến thiên cục bộ. Một read thừa hưởng hàm lượng GC của đoạn DNA tạo ra nó, nên chồng read trên vùng giàu GC cũng sẽ giàu GC.

Hàm lượng GC khác nhau nhiều giữa các hệ gen và giữa các vùng trong cùng một hệ gen. Biến thiên đó là thật, và một phân bố GC dịch chuyển tự nó không phải bằng chứng của lỗi.

## Vì sao PCR có thể thiên về một phía

Khuếch đại thư viện trải qua nhiều vòng biến tính, gắn mồi và kéo dài. Khuôn giàu GC có xếp chồng base mạnh hơn và xu hướng tạo cấu trúc bậc hai, có thể làm việc biến tính và kéo dài kém hiệu quả hơn. Khuôn giàu AT tách mạch dễ hơn nhưng mồi có thể gắn kém bền hơn. Kết quả ròng không phải quy tắc đơn giản "giàu GC luôn khuếch đại kém": Aird và cộng sự (2011) ghi nhận sự thiếu hụt ở cả hai đầu của dải GC tuỳ polymerase và dung dịch đệm, còn Benjamini và Speed (2012) mô tả thiên lệch GC như một méo dạng phổ biến, đo được, chứ không phải một lỗi hiếm gặp.

Hệ quả thực tế là thiên lệch mang tính đặc thù của quy trình. Một thư viện dùng polymerase khác, số chu kỳ khác hoặc quy trình không PCR có thể cho kiểu khác trên cùng một mẫu DNA.

## Thiên lệch xuất hiện trong dữ liệu thế nào

Ba quan sát nên được tách riêng:

1. **Phân bố GC dịch chuyển trong FastQC.** Module này so mẫu với một phân bố lý thuyết. Dịch chuyển có thể phản ánh hệ gen giàu AT hoặc giàu GC thật, một panel amplicon, hoặc một mẫu metagenome; đó là gợi ý để so sánh, không phải chẩn đoán.
2. **Độ phủ tương quan với GC.** Chia reference thành các cửa sổ rồi vẽ độ sâu trung bình theo GC thường cho một đường cong thay vì một đường phẳng. Hình dạng đường cong hữu ích hơn một hệ số tương quan đơn lẻ.
3. **Mất phủ cục bộ.** Các exon giàu GC hoặc vùng gian gen nghèo GC có thể được phủ thấp hơn nhiều so với trung bình hệ gen trong khi trung bình tổng thể vẫn ổn. Đây là một lý do nên báo breadth của độ phủ cùng với độ sâu trung bình.

![Độ phủ vùng theo hàm lượng GC trong ba panel, với độ dốc âm, phẳng và dương](./imgs/gc-coverage-vs-gc-content.jpg)

*Hình 1 — Độ phủ được vẽ theo hàm lượng GC trong ba panel. Mỗi điểm là một cửa sổ hệ gen và đường thẳng là quan hệ được khớp giữa độ phủ vùng (chuẩn hoá theo trung bình) và hàm lượng GC của cửa sổ; phần chú giải ghi độ dốc −3,82; 0,04 và 3,71. Ở panel đầu, độ phủ giảm khi GC tăng; panel thứ hai gần như phẳng; panel thứ ba tăng theo GC, nên hướng và độ mạnh của thiên lệch là thuộc tính của thư viện và quy trình. Vì thế nên so đường cong giữa các mẫu trong cùng lượt chạy hơn là hiệu chỉnh dựa trên giả định rằng giàu GC luôn khuếch đại kém hơn. Từ [File:GC plot slope.jpg](https://commons.wikimedia.org/wiki/File:GC_plot_slope.jpg), Mindaugas, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).*

Duplicate có thể xuất hiện cùng thiên lệch GC — các đoạn khuếch đại kém có thể bị khuếch đại bù — nhưng cái này không chứng minh cái kia.

## Kiểm tra gì trước khi hiệu chỉnh

Trước khi áp một phép hiệu chỉnh, nên xác định xem kiểu hình có phải kỹ thuật hay không:

- so phân bố GC của mẫu với reference và với các thư viện khác trong cùng lượt chạy;
- vẽ độ sâu theo GC trong các cửa sổ và xem đường cong có nhất quán giữa các mẫu không;
- xem mẫu đối chứng âm và quy trình thư viện, đặc biệt số chu kỳ PCR;
- kiểm tra xem một thư viện không PCR từ cùng vật liệu có cùng kiểu hình không.

Các công cụ như `computeGCBias` và `correctGCBias` trong deepTools có hiện thực một phép hiệu chỉnh, nhưng hiệu chỉnh là một mô hình. Nếu hàm lượng GC của reference sai, hoặc thiên lệch thực ra là sinh học, phép hiệu chỉnh có thể loại bỏ tín hiệu thay vì nhiễu. Hãy báo cáo phép hiệu chỉnh và tham số, rồi kiểm tra xem kết quả gọi biến thể hoặc ước lượng biểu hiện có đổi sau đó không.

## Điều nó không có nghĩa

Dịch chuyển GC không tự động là nhiễm, và profile GC phẳng không tự động là sạch. Giải trình tự amplicon, mẫu metagenome và sinh vật có thành phần base cực đoan đều tạo ra phân bố khác mặc định. Câu hỏi hữu ích là kiểu GC quan sát được có khớp với điều thư viện và mẫu được kỳ vọng tạo ra hay không.

## Thực hành

Bốn read nhúng dài 10 bp có thành phần chủ ý khác nhau, và script báo GC theo từng read và cho toàn bộ:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/gc_content.py
```

Đầu ra dự kiến:

```text
read   length  GC  GC%
read1  10      6   60.0%
read2  10      0   0.0%
read3  10      6   60.0%
read4  10      5   50.0%

overall: 17/40 bases GC = 42.5%
```

Cần chú ý:

- GC theo read trải từ 0–60% trong khi giá trị tổng thể là 42.5%: trung bình che mất độ phân tán, cả hai chiều.
- Các read cùng độ dài và chỉ khác thành phần, nên độ phân tán đến từ trình tự, không từ độ dài.
- Phân bố dịch khỏi kỳ vọng là cớ để so với hệ tham chiếu và các thư viện khác, không phải chẩn đoán nhiễm.
- Thiên lệch PCR tác động lên fragment trước khi chúng thành read, nên read phủ vùng giàu GC thừa hưởng GC của vùng đó.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Aird, D., Ross, M. G., Chen, W.-S. et al. (2011). Analyzing and minimizing PCR amplification bias in Illumina sequencing libraries. *Genome Biology*, 12, R18. [doi:10.1186/gb-2011-12-2-r18](https://doi.org/10.1186/gb-2011-12-2-r18)
- Benjamini, Y. & Speed, T. P. (2012). Summarizing and correcting the GC content bias in high-throughput sequencing. *Nucleic Acids Research*, 40, e72. [doi:10.1093/nar/gks001](https://doi.org/10.1093/nar/gks001)
- Ross, M. G., Russ, C., Costello, M. et al. (2013). Characterizing and measuring bias in sequence data. *Genome Biology*, 14, R51. [doi:10.1186/gb-2013-14-5-r51](https://doi.org/10.1186/gb-2013-14-5-r51)
- Ramírez, F., Dündar, F., Diehl, S., Grüning, B. A. & Manke, T. (2014). deepTools: a flexible platform for exploring deep-sequencing data. *Nucleic Acids Research*, 42, W187–W191. [doi:10.1093/nar/gku365](https://doi.org/10.1093/nar/gku365)

- Ảnh bìa: [PCR machine](https://commons.wikimedia.org/wiki/File:PCR_machine.jpg) — Tinojasontran, Wikimedia Commons, phạm vi công cộng
