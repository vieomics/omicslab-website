---
slug: 16s-full-length-vs-short-read
title: "16S toàn chiều dài hay short-read: lựa chọn đổi câu trả lời, không chỉ đổi chi phí"
description: "Amplicon ngắn rẻ và đã chín; 16S toàn chiều dài trên Nanopore phân giải nhiều loài hơn nhưng nhiều lỗi hơn. Bài ngắn về cách chọn theo câu hỏi thay vì theo giá."
tags: [metagenomics, sequencing, article]
authors: [vieomics]
image: ./imgs/16s-full-length-vs-short-read-cover.jpg
citations:
  - "https://doi.org/10.1038/nmeth.3869"
  - "https://doi.org/10.1038/s41467-019-13036-1"
  - "https://doi.org/10.1038/s41587-019-0209-9"
---

:::info
Hai phương pháp giải trình tự cùng một gene đánh dấu. Amplicon ngắn đọc một hoặc hai vùng biến đổi; 16S toàn chiều dài đọc cả gene trên Nanopore. Đánh đổi là độ phân giải so với tỉ lệ lỗi và chi phí — và lựa chọn đúng phụ thuộc vào việc bạn cần thành phần đến chi hay đến loài.
:::

## Mỗi phương pháp nhìn thấy gì

Amplicon V3–V4 dài khoảng 460 bp phân giải chi ổn định, loài không nhất quán. Gene đầy đủ (~1.500 bp) chứa cả chín vùng biến đổi, nơi khác biệt giữa chủng nằm ở đó. Các nghiên cứu so sánh báo cáo độ phân giải loài tốt hơn từ read toàn chiều dài, với lưu ý rằng lựa chọn mồi và cơ sở dữ liệu vẫn chi phối kết quả [2].

Dữ liệu amplicon ngắn cũng được hưởng lợi từ một thập kỷ công cụ: DADA2 và tương tự tạo amplicon sequence variant với mô hình lỗi rõ ràng [1], và cơ sở dữ liệu tham chiếu được xây quanh đúng các vùng đó.

## Toàn chiều dài tốn gì

- **Tỉ lệ lỗi.** Read Nanopore có indel; phân tích cần mô hình lỗi phù hợp và thường lọc nhiều hơn.
- **Thông lượng và giá.** Ít read hơn mỗi lượt; chi phí mỗi mẫu cao hơn amplicon ngắn.
- **Khớp cơ sở dữ liệu.** Tham chiếu toàn chiều dài ít đầy đủ hơn, nên "best hit" vẫn có thể sai.
- **Độ chín của công cụ.** Ít pipeline đã kiểm định hơn, và lựa chọn bộ phân loại quan trọng hơn.

## Chọn theo câu hỏi

- **Thành phần giữa các nhóm, nhiều mẫu** → amplicon ngắn, nhiều lặp lại.
- **Đến loài hoặc chủng, ít mẫu** → 16S toàn chiều dài, kèm bộ phân loại được ghi rõ.
- **Cả hai** → amplicon ngắn để có độ phủ rộng, toàn chiều dài trên một tập con để kiểm tra độ phân giải.
- **Câu hỏi chức năng** → không dùng cả hai; dùng shotgun metagenomics.

Dù chọn hướng nào, hãy báo cáo mồi, vùng, bộ phân loại, phiên bản cơ sở dữ liệu và số read sau lọc. Năm mục đó quyết định hai nghiên cứu có so sánh được hay không.

## Thực hành

Thống kê độ dài là bước kiểm tra đầu tiên trước mọi quyết định phân loại. Ví dụ tạo 50 amplicon toàn chiều dài và hỏi `seqkit stats`, đúng câu lệnh sẽ chạy trên dữ liệu thật.

![Quy trình: amplicon qua seqkit stats tới độ dài và N50](./imgs/16s-workflow.svg)

*Hình — N50 trả lời câu hỏi hẹp hơn bộ phân loại: lượt chạy có tạo ra amplicon toàn chiều dài không?*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/seqkit-16s-stats
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/amplicons.fasta
seqkit stats -a data/amplicons.fasta
```

Tóm tắt dự kiến (bỏ bớt cột):

```text
num_seqs  sum_len  min_len  avg_len  max_len  N50
50        68,408   1,206    1,368.2  1,589    1,347
```

Trình tự tổng hợp là ngẫu nhiên nên GC gần 50% và không có gap; trên dữ liệu thật, cùng câu lệnh phơi ra sự phân mảnh, read ngắn và phân bố độ dài mà bảng phân loại che mất.

Ví dụ đầy đủ: [seqkit-16s-stats](https://github.com/vieomics/solutions/tree/main/seqkit-16s-stats).

## Trên nền tảng

Cả hai thiết kế đều dùng được `nf-core/ampliseq`, xử lý cắt mồi, suy luận ASV và gán taxon cho amplicon ngắn và toàn chiều dài ([nf-co.re/ampliseq](https://nf-co.re/ampliseq)).

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Đang lên kế hoạch nghiên cứu microbiome?** Omicslab chạy amplicon và shotgun trên nền tảng, từ read thô đến bảng kết quả. [Liên hệ](/contact) để chọn thiết kế.
:::

## Tài liệu tham khảo

1. Callahan BJ, McMurdie PJ, Rosen MJ, et al. (2016). DADA2: high-resolution sample inference from Illumina amplicon data. *Nature Methods* 13:581–583. [doi:10.1038/nmeth.3869](https://doi.org/10.1038/nmeth.3869)
2. Johnson JS, Spakowicz DJ, Hong BY, et al. (2019). Evaluation of 16S rRNA gene sequencing for species and strain-level microbiome analysis. *Nature Communications* 10:5029. [doi:10.1038/s41467-019-13036-1](https://doi.org/10.1038/s41467-019-13036-1)
3. Bolyen E, Rideout JR, Dillon MR, et al. (2019). Reproducible, interactive, scalable and extensible microbiome data science using QIIME 2. *Nature Biotechnology* 37:852–857. [doi:10.1038/s41587-019-0209-9](https://doi.org/10.1038/s41587-019-0209-9)
