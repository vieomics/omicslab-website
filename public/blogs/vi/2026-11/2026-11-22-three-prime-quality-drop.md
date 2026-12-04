---
slug: three-prime-quality-drop
title: "Vì sao chất lượng base giảm ở đầu 3′ của read Illumina"
description: "Chất lượng giảm dần ở cuối read là thuộc tính của sequencing by synthesis, không phải dấu hiệu lượt chạy hỏng. Nguyên nhân, khi nào là bất thường, và vì sao cắt tỉa là một đánh đổi."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/three-prime-quality-drop-cover.jpg
---

:::info
Trên nhiều lượt chạy Illumina, chất lượng theo base cao nhất ở đầu read và giảm dần về đầu 3′. Đây là hành vi được kỳ vọng của sequencing by synthesis: mỗi chu kỳ thêm suy giảm tín hiệu và một phần nhỏ cluster lệch pha. Độ dốc thay đổi theo thiết bị, hoá học và thư viện, nên hình dạng đường cong quan trọng hơn một giá trị đơn lẻ.
:::

## Hoá học trong một đoạn

Giải trình tự Illumina dùng terminator thuận nghịch: mỗi chu kỳ một base có gắn huỳnh quang được gắn vào mỗi cluster, chụp ảnh, rồi terminator và thuốc nhuộm được loại bỏ để chu kỳ sau tiếp tục. Tín hiệu vì thế mang tính tích luỹ. Một cluster không gắn được base, hoặc không cắt được terminator, sẽ tụt lại so với các cluster khác, và camera bắt đầu đọc hỗn hợp nhiều vị trí thay vì một vị trí. Đó là phasing và pre-phasing (Kircher et al., 2009).

Khi số chu kỳ tăng, tỉ lệ cluster đúng pha giảm và tỉ lệ tín hiệu trên nhiễu giảm. Bộ gọi base nhận ra điều này và hạ độ tin cậy, biểu hiện thành độ dốc đi xuống trên đồ thị chất lượng theo base.

![Chất lượng theo base của một read Illumina 75 bp, cao nhất ở đầu và giảm về đầu 3'](./imgs/fastqc-per-base-quality.jpg)

*Hình 1 — Hồ sơ chất lượng theo base của một lượt chạy đọc ngắn 75 bp: điểm Phred trung bình tại mỗi chu kỳ (đường xanh dương), trung vị và tứ phân vị (hộp vàng) cùng khoảng 10–90 phân vị (râu), đặt trên các dải chất lượng của thiết bị. Chất lượng cao nhất ở những chu kỳ đầu và giảm về đầu 3′, đúng hình dạng kỳ vọng từ phasing, suy giảm tín hiệu và giảm độ phân giải cluster; độ phân tán rộng dần cho thấy một số read mất chất lượng nhanh hơn nhiều so với phần còn lại. Từ [File:FastQC graph.jpg](https://commons.wikimedia.org/wiki/File:FastQC_graph.jpg), Mindaugas, Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).*

## Độ dốc gồm những gì

Một số hiệu ứng cộng vào cùng một đường cong:

- **Phasing và pre-phasing.** Gắn base hoặc cắt terminator không hoàn toàn tích luỹ qua các chu kỳ; bộ gọi base ước lượng tốc độ này và hiệu chỉnh, nhưng hiệu chỉnh không hoàn hảo.
- **Suy giảm tín hiệu.** Thuốc nhuộm có thể phai hoặc không được loại bỏ hoàn toàn; hoá học cũ và read dài bị ảnh hưởng nhiều hơn.
- **Mật độ cluster và lấy nét.** Cluster dày hoặc lấy nét kém khó phân giải hơn, và hiệu ứng có thể tăng khi lượt chạy tiếp diễn.
- **Thành phần thư viện.** Khuôn giàu GC, cấu trúc bậc hai và homopolymer có thể làm chậm gắn base và giảm chất lượng tín hiệu tại các vị trí cụ thể.

Tỉ trọng tương đối phụ thuộc nền tảng và lượt chạy, nên một độ dốc bình thường trên thiết bị này có thể là bất thường trên thiết bị khác.

## Bình thường và bất thường

Giảm dần trên suốt read là phổ biến. Giảm đột ngột tại một vị trí cố định, giảm chỉ ở một kênh màu, hoặc read bắt đầu thấp và giữ thấp là các tín hiệu khác:

- giảm đột ngột thường trùng với điểm kết thúc đoạn chèn và adapter read-through;
- vấn đề theo kênh màu gợi ý lỗi kênh hoặc hoá học chứ không phải sinh học;
- chất lượng thấp đồng đều từ chu kỳ đầu chỉ đến thiết lập lượt chạy hoặc thư viện, không phải các chu kỳ sau.

So các mẫu trong cùng lượt chạy hữu ích hơn so với một ngưỡng ghi nhớ. Một mẫu có độ dốc dốc hơn giữa các thư viện tương tự đáng để xem lại thư viện và kích thước đoạn chèn.

## Vì sao cắt tỉa là đánh đổi

Cắt đuôi chất lượng thấp loại bỏ các base dễ sai, có thể cải thiện alignment và giảm biến thể giả. Nó cũng làm read ngắn hơn, và read ngắn khó mapping duy nhất hơn, đặc biệt ở vùng lặp. Ngưỡng Q20 hay Q30 vì thế là lựa chọn về loại lỗi nào quan trọng với câu hỏi, không phải cách sửa vạn năng.

Nếu độ giảm bắt đầu sớm bất thường, cắt tỉa chỉ chữa triệu chứng. Thư viện, nồng độ nạp hoặc lượt chạy thiết bị là nơi cần xem, và chạy lại có thể rẻ hơn bù đắp ở hạ nguồn.

## Thực hành

Bốn read nhúng dài 8 bp rơi từ Q40 xuống Q20 về phía đầu 3′, và script tính trung bình từng vị trí qua các read:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/quality_profile.py
```

Đầu ra dự kiến:

```text
pos  mean Q
1    40.0
2    40.0
3    40.0
4    35.0
5    35.0
6    35.0
7    30.0
8    30.0

4 reads x 8 bp, overall mean Q 35.6
```

Cần chú ý:

- Profile cao nhất ở đầu read và giảm về phía đầu 3′ — mẫu hình do phasing và suy giảm tín hiệu tạo ra.
- Ở đây giảm thành bậc vì chỉ hai trong bốn read bị giảm; trên dữ liệu thật, giảm là dần và độ phân tán giữa các read cũng rộng ra theo.
- Một giảm đột ngột tại một vị trí cố định sớm sẽ chỉ đến adapter read-through, không phải độ dốc tổng thể.
- Trung bình tổng thể (35.6) giấu mất phần giảm xảy ra ở đâu; profile theo vị trí mới là thứ cần vẽ và so sánh giữa các mẫu.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Bentley, D. R., Balasubramanian, S., Swerdlow, H. P. et al. (2008). Accurate whole human genome sequencing using reversible terminator chemistry. *Nature*, 456, 53–59. [doi:10.1038/nature07517](https://doi.org/10.1038/nature07517)
- Fuller, C. W., Middendorf, L. R., Benner, S. A. et al. (2009). The challenges of sequencing by synthesis. *Nature Biotechnology*, 27, 1013–1023. [doi:10.1038/nbt.1585](https://doi.org/10.1038/nbt.1585)
- Kircher, M., Stenzel, U. & Kelso, J. (2009). Improved base calling for the Illumina Genome Analyzer using machine learning strategies. *Genome Biology*, 10, R83. [doi:10.1186/gb-2009-10-8-r83](https://doi.org/10.1186/gb-2009-10-8-r83)
- Ledergerber, C. & Dessimoz, C. (2011). Base-calling for next-generation sequencing platforms. *Briefings in Bioinformatics*, 12, 489–497. [doi:10.1093/bib/bbq077](https://doi.org/10.1093/bib/bbq077)

- Ảnh bìa: [Illumina MiSeq sequencer](https://commons.wikimedia.org/wiki/File:Illumina_MiSeq_sequencer.jpg) — Konrad Förstner, Wikimedia Commons, [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en)
