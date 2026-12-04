---
slug: n50-and-assembly-metrics
title: "N50 và các chỉ số lắp ráp: những con số mô tả điều gì"
description: "N50 là trung vị có trọng số theo chiều dài contig, không phải trung bình và không phải điểm chất lượng. Cách đọc nó cùng L50, tổng chiều dài và các chỉ số dựa trên reference như genome fraction."
authors: [vieomics]
tags: [fundamental, genomics]
image: ./imgs/n50-and-assembly-metrics-cover.jpg
---

:::info
N50 trả lời một câu hỏi: các contig chứa một nửa bản lắp ráp dài bao nhiêu? Sắp contig từ dài đến ngắn, cộng chiều dài đến khi tổng chạy đạt 50% tổng chiều dài bản lắp ráp, contig vượt mốc đó có chiều dài là N50. Nó thưởng cho contig dài và không nói gì về việc chúng có đúng hay không.
:::

## Một ví dụ tính tay

Giả sử một bản lắp ráp có bốn contig dài 4, 3, 2 và 1 kb, tổng 10 kb. Một nửa tổng là 5 kb. Cộng từ contig dài nhất:

- 4 kb → 4 kb (40%);
- 3 kb → 7 kb (70%), vượt mốc 50%.

Contig vượt mốc là contig 3 kb, nên N50 = 3 kb. L50 là 2, số contig cần để đạt một nửa bản lắp ráp.

Đó là lý do N50 được mô tả là trung vị có trọng số. Nó không phải chiều dài contig trung bình (ở đây là 2,5 kb) và cũng không phải trung vị chiều dài contig (cũng 2,5 kb); nó cân mỗi contig theo chiều dài, nên vài contig dài chi phối kết quả.

## N50 thưởng gì và che gì

Vì chỉ số có trọng số theo chiều dài, nối hai contig hoặc loại bỏ nhiều contig ngắn đều làm N50 tăng. Loại contig ngắn cũng làm giảm tổng chiều dài bản lắp ráp, nên không bao giờ nên báo N50 một mình. Một bản lắp ráp đã lọc có thể có N50 tốt hơn và genome fraction kém hơn bản chưa lọc.

N50 cũng không nói gì về độ chính xác base, tính đúng cấu trúc hay độ đầy đủ. Một bản lắp ráp có thể có N50 cao mà vẫn chứa một mối nối sai làm dính hai nhiễm sắc thể. Đó là việc của các kiểm tra dựa trên reference.

## Các chỉ số nên báo cùng nhau

| Chỉ số | Mô tả | Lưu ý thường gặp |
| --- | --- | --- |
| Tổng chiều dài | Tổng chiều dài các contig | So với kích thước hệ gen kỳ vọng |
| Số contig | Độ phân mảnh | Có thể giảm bằng lọc |
| N50 / L50 | Độ liền mạch, có trọng số chiều dài | Không nhạy với lỗi |
| Contig dài nhất | Đoạn liên tục dài nhất | Một contig có thể chi phối |
| Genome fraction | Phần reference được phủ | Cần reference |
| Mismatch / indel | Mức khớp ở mức base | Cần reference |

QUAST báo các chỉ số này cùng nhau và thêm số đếm dựa trên reference khi có `-r` (Gurevich et al., 2013). Không có reference, công cụ vẫn báo N50 và chiều dài, nhưng không có genome fraction hay tỉ lệ mismatch — những con số cho biết contig có đúng không.

## Đọc báo cáo trong ngữ cảnh

Một isolate vi khuẩn với hệ gen 5 Mb và N50 2,5 Mb là kết quả khác với một bản lắp ráp metagenome có cùng N50. Hãy so các bản lắp ráp có kích thước hệ gen, công nghệ giải trình tự và cách lọc tương tự. Với một ví dụ tổng hợp nhỏ, N50 2.500 bp trên hai contig là kỳ vọng; với một hệ gen vi khuẩn hoàn thiện, con số đó cho thấy phân mảnh nặng.

Cùng lưu ý đó áp dụng cho công cụ đánh giá độ đầy đủ. Phần trăm BUSCO và N50 trả lời hai câu hỏi khác nhau: một cái hỏi các gen kỳ vọng có mặt không, cái kia hỏi trình tự được sắp xếp thế nào. Không cái nào thay thế cái kia, và khi có reference, cả hai không thay thế phép so với reference.

## Thực hành

Script dựng lắp ráp bốn contig từ ví dụ tính tay — 4, 3, 2 và 1 kb — rồi tính N50 và L50:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/n50.py
```

Đầu ra dự kiến:

```text
contigs:      4
total length: 10000 bp
largest:      4000 bp
N50:          3000 bp
L50:          2 contigs (half of the assembly is 5000 bp)
```

Cần chú ý:

- N50 là 3000 bp và L50 là 2: tổng chạy qua 5 kb tại contig 3 kb — đúng phép tính ở trên.
- Tổng độ dài và số contig đi kèm N50 — bỏ các contig ngắn sẽ nâng N50 và hạ tổng.
- Độ dài trung bình contig là 2500 bp, thấp hơn N50: N50 có trọng số theo độ dài, không phải trung bình.
- Không điều nào ở đây nói contig là đúng; genome fraction và số mismatch cần hệ tham chiếu.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Gurevich, A., Saveliev, V., Vyahhi, N. & Tesler, G. (2013). QUAST: quality assessment tool for genome assemblies. *Bioinformatics*, 29, 1072–1075. [doi:10.1093/bioinformatics/btt086](https://doi.org/10.1093/bioinformatics/btt086)
- Salzberg, S. L., Phillippy, A. M., Zimin, A. et al. (2012). GAGE: a critical evaluation of genome assemblies and assembly algorithms. *Genome Research*, 22, 557–567. [doi:10.1101/gr.131383.111](https://doi.org/10.1101/gr.131383.111)
- Miller, J. R., Koren, S. & Sutton, G. (2010). Assembly algorithms for next-generation sequencing data. *Genomics*, 95, 315–327. [doi:10.1016/j.ygeno.2010.03.001](https://doi.org/10.1016/j.ygeno.2010.03.001)

- Ảnh bìa: [Whole genome sequencing process](https://commons.wikimedia.org/wiki/File:Whole_genome_sequencing_process.jpg) — Centers for Disease Control and Prevention, Wikimedia Commons, phạm vi công cộng
