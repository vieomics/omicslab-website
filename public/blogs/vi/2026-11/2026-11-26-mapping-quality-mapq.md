---
slug: mapping-quality-mapq
title: "Chất lượng mapping (MAPQ): con số cạnh một alignment nghĩa là gì"
description: "MAPQ là độ tin cậy của aligner rằng read được đặt đúng vị trí. Vì sao 0 nghĩa là mơ hồ chứ không phải read xấu, vì sao 60 không phải ngưỡng tối đa phổ quát, và nên tin điểm này ở đâu."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/mapping-quality-mapq-cover.jpg
---

:::info
Chất lượng mapping (MAPQ) là ước lượng theo thang Phred rằng vị trí alignment được báo của một read là sai. MAPQ 0 nghĩa là read khớp tốt như nhau ở nhiều vị trí, nên vị trí là mơ hồ; giá trị cao nghĩa là aligner tìm được một vị trí tốt hơn hẳn các lựa chọn còn lại. Nó mô tả vị trí đặt read, không phải độ chính xác của base.
:::

## Thang đo

MAPQ được ghi trong bản ghi SAM/BAM và, giống chất lượng base, dùng thang Phred: MAPQ 20 tương ứng ước lượng 1% khả năng alignment bị đặt sai, MAPQ 30 là 0,1%. Giá trị tối đa phụ thuộc aligner. BWA-MEM tối đa 60; aligner khác có thể dùng dải khác, nên MAPQ 60 từ công cụ này không cùng nghĩa với 60 từ công cụ khác (Li, 2013).

Điểm này không phải xác suất từ một mô hình vật lý như chất lượng base. Aligner tính nó từ điểm alignment của vị trí tốt nhất so với vị trí tốt thứ hai, cùng các heuristic cho vùng lặp và tính nhất quán của cặp read. Vì vậy MAPQ hữu ích nhưng không so sánh trực tiếp giữa các công cụ.

## Điều gì tạo MAPQ thấp

MAPQ thấp thường nghĩa là read có thể đến từ nhiều hơn một vị trí:

- **Vùng lặp và paralogue.** Một read trong vùng nhân bản khớp tốt như nhau ở nhiều locus.
- **Multi-mapping.** Aligner báo một vị trí nhưng đánh dấu sự mơ hồ bằng MAPQ 0.
- **Alignment kém.** Nhiều mismatch, indel hoặc đoạn khớp ngắn làm giảm điểm.
- **Cặp mơ hồ.** Cặp read có hai đầu gợi ý vị trí không nhất quán có thể bị hạ điểm.

MAPQ 0 không có nghĩa read xấu. Nó có nghĩa alignment không thể đặt duy nhất, đúng như điều xảy ra trong trình tự lặp.

## MAPQ được dùng ở đâu

Công cụ gọi biến thể thường bỏ qua alignment dưới một ngưỡng, hay là MAPQ 20, vì read đặt sai có thể tạo biến thể giả hoặc che biến thể thật. Công cụ tính độ phủ áp ngưỡng tương tự: độ sâu trong vùng lặp không tương đương độ sâu trong trình tự duy nhất. Công cụ gọi biến thể cấu trúc dùng chất lượng mapping cùng hướng cặp và kích thước đoạn chèn.

Việc chọn ngưỡng cần được ghi trong phương pháp. Pipeline lọc ở MAPQ 20 và pipeline lọc ở 0 có thể báo độ phủ và số biến thể khác nhau từ cùng một BAM.

## Nơi nó có thể gây hiểu lầm

MAPQ cao không phải bằng chứng đúng. Một read từ paralogue có thể khớp duy nhất vào bản sao sai nếu bản sao đó gần hơn trong reference, và aligner vẫn báo điểm tự tin. Read ở vùng có trình tự lặp bị thiếu hoặc gộp trong reference cũng có thể hành xử như vậy.

MAPQ cũng không phải chất lượng base và không phải điểm chất lượng read. Một read có thể có chất lượng base tốt và MAPQ 0, hoặc chất lượng base kém và vị trí duy nhất. Hai con số trả lời hai câu hỏi khác nhau và nên được lọc riêng.

## Cách đọc thực tế

- Dùng MAPQ để loại các vị trí mơ hồ, không dùng để xếp hạng chất lượng tổng thể của read.
- Nêu ngưỡng; nó làm thay đổi độ phủ và kết quả biến thể.
- Xem các vùng MAPQ thấp trước khi diễn giải độ sâu hoặc lời gọi ở đó.
- Không so MAPQ giữa các aligner mà không kiểm tra cách mỗi công cụ định nghĩa nó.

## Thực hành

Chín dòng căn chỉnh nhúng mang MAPQ từ 0 đến 60, và script đếm theo các bin rồi áp một ngưỡng:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/mapq_summary.py
```

Đầu ra dự kiến:

```text
alignments: 9

MAPQ bin  count  percent
0         2      22.2%
1-9       1      11.1%
10-29     2      22.2%
30-59     1      11.1%
60        3      33.3%

alignments with MAPQ >= 20: 5/9 (55.6%)
```

Cần chú ý:

- Hai căn chỉnh nằm ở MAPQ 0: vị trí mơ hồ chứ không phải read kém — đúng thứ mà repeat tạo ra.
- Lọc ở MAPQ 20 giữ 5/9; cùng các căn chỉnh ở ngưỡng 0 giữ cả 9, nên độ sâu và số biến thể đổi theo ngưỡng.
- MAPQ 60 là mức trần của BWA-MEM, không phải trần phổ biến; 60 từ aligner khác là một thang khác.
- MAPQ diễn tả độ tin cậy về vị trí, không phải chất lượng base — hai thứ được lọc riêng nhau.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Li, H., Handsaker, B., Wysoker, A. et al. (2009). The Sequence Alignment/Map format and SAMtools. *Bioinformatics*, 25, 2078–2079. [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- Li, H. (2013). Aligning sequence reads, clone sequences and assembly contigs with BWA-MEM. *arXiv*, 1303.3997. [arxiv.org/abs/1303.3997](https://arxiv.org/abs/1303.3997)
- Danecek, P., Bonfield, J. K., Liddle, J. et al. (2021). Twelve years of SAMtools and BCFtools. *GigaScience*, 10, giab008. [doi:10.1093/gigascience/giab008](https://doi.org/10.1093/gigascience/giab008)

- Ảnh bìa: [Human karyotype diagram showing autosomes and sex chromosomes](https://commons.wikimedia.org/wiki/File:Human_karyotype_diagram_showing_autosomes_and_sex_chromosomes_-_NHGRI.jpg) — National Human Genome Research Institute (NHGRI), Wikimedia Commons, phạm vi công cộng
