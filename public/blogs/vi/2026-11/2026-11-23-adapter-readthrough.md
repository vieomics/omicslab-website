---
slug: adapter-readthrough
title: "Adapter read-through: vì sao trình tự adapter xuất hiện trong read"
description: "Khi đoạn chèn ngắn hơn read, thiết bị đọc tiếp vào adapter. Vì sao điều đó xảy ra, công cụ cắt tỉa phát hiện thế nào, và biểu đồ adapter content đang nói gì."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/adapter-readthrough-cover.jpg
---

:::info
Adapter là các trình tự đặc thù của nền tảng được gắn vào hai đầu đoạn DNA để nó bám được lên flow cell và được giải trình tự. Nếu đoạn chèn ngắn hơn chiều dài read, thiết bị đọc tiếp qua đoạn chèn và đọc vào adapter. Các base adapter không phải hệ gen, nên được cắt bỏ trước khi alignment.
:::

## Thư viện, theo thứ tự thiết bị nhìn thấy

Một thư viện giải trình tự không chỉ gồm đoạn chèn sinh học. Mỗi đoạn mang:

- một đầu adapter **P5** và một đầu **P7** để bám lên flow cell;
- vị trí gắn **mồi giải trình tự**;
- một **index** tuỳ chọn để phân mẫu;
- **đoạn chèn**, phần có nguồn gốc từ mẫu.

![Phân tử thư viện Illumina với adapter, vị trí gắn mồi, index và trình tự đầu cuối ở mỗi đầu](./imgs/illumina-library-adapter-structure.jpg)

*Hình 1 — Vị trí của adapter trong một phân tử thư viện. DNA sợi đôi (xanh dương) được transposome (tím sẫm) cắt nhỏ, rồi adapter (hồng/xanh lá), vị trí gắn mồi (tím/vàng), index (đỏ sẫm/tím nhạt) và trình tự đầu cuối (xanh lơ/ô-liu) được gắn vào cả hai đầu. Thiết bị vì thế đọc cả adapter và index bên cạnh đoạn chèn, nên hai đầu read có thể chứa trình tự không có trong reference. Sơ đồ minh hoạ quy trình dựa trên tagmentation; thư viện nối adapter gắn cùng các thành phần chức năng theo thứ tự khác. Từ [File:DNA prep for illumina sequencing.jpg](https://commons.wikimedia.org/wiki/File:DNA_prep_for_illumina_sequencing.jpg), DMLapato, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).*

Với paired-end, read 1 bắt đầu từ một đầu đoạn chèn và read 2 từ đầu kia. Chiều dài read do lượt chạy chọn, còn chiều dài đoạn chèn là thuộc tính của thư viện. Khi đoạn chèn ([kích thước đoạn chèn nghĩa là gì](/blogs/insert-size)) ngắn hơn read, polymerase không còn gì để sao chép và đọc tiếp vào adapter.

## Vì sao xảy ra

Adapter read-through phổ biến khi:

- phân bố kích thước đoạn chèn có các đoạn ngắn hơn chiều dài read;
- không chọn kích thước, hoặc chọn dải rộng;
- thư viện làm từ RNA hoặc DNA bị phân huỷ, nơi đoạn ngắn thường gặp;
- thư viện amplicon có đoạn chèn ngắn cố định;
- tăng chiều dài read mà không đổi thư viện.

Tỉ lệ read bị ảnh hưởng thay đổi. Một tỉ lệ nhỏ là bình thường; tỉ lệ lớn nghĩa là một phần đáng kể của mỗi read không phải trình tự mẫu.

## Vì sao quan trọng

Base adapter không có trong reference. Tuỳ aligner, chúng thành mismatch, base bị soft-clip hoặc đuôi không align được. Hệ quả gồm:

- chiều dài read hiệu dụng ngắn hơn danh nghĩa;
- bộ gọi biến thể có thể thấy cụm mismatch gần cuối read, trông như biến thể nếu vùng đó cũng được các read khác phủ;
- lắp ráp và định lượng mất trình tự dùng được;
- lượt chạy dùng chu kỳ để đọc adapter thay vì mẫu.

Cắt tỉa loại bỏ adapter nhưng không lấy lại được trình tự chưa từng được đọc. Nếu phần lớn đoạn chèn ngắn hơn read, thiết kế thư viện là vấn đề cần sửa.

## Công cụ cắt tỉa tìm adapter thế nào

Các công cụ như Cutadapt, Trimmomatic và fastp dùng vài chiến lược bổ trợ (Martin, 2011; Bolger et al., 2014; Chen et al., 2018):

- **khớp chính xác hoặc gần chính xác** với trình tự adapter đã biết;
- **khớp seed**, tìm một seed chính xác ngắn rồi mở rộng alignment;
- **phân tích chồng lấp paired-end**, dựa trên việc read 2 phải chồng lấn read 1 khi đoạn chèn ngắn;
- **cắt theo chất lượng**, loại đuôi chất lượng thấp ngay cả khi không nhận diện được adapter.

Chồng lấp paired-end thường là cách nhạy nhất với đoạn chèn ngắn, vì không cần biết chính xác trình tự adapter. Nó cũng giúp phân biệt adapter thật với một khớp ngẫu nhiên.

## Đọc biểu đồ adapter content

Module adapter content của FastQC vẽ phần trăm tích luỹ read có adapter tại mỗi vị trí. Đường cong tăng về đầu 3′ là dấu hiệu kỳ vọng của read-through: càng nhiều read chạm adapter khi read càng dài. Một đường cao và phẳng từ các vị trí đầu gợi ý vấn đề khác, như primer dimer hoặc thư viện bị chi phối bởi đoạn rất ngắn.

Sau khi cắt tỉa, xem lại phân bố độ dài. Nếu read sau cắt ngắn hơn nhiều so với kỳ vọng, hoặc adapter content vẫn cao, nên xem lại phân bố đoạn chèn và quy trình thư viện trước khi đặt thêm giải trình tự.

## Thực hành

Script tìm motif TruSeq `AGATCGGAAGAGC` trong ba read nhúng và báo vị trí bắt đầu của mỗi lần khớp:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/find_adapter.py
```

Đầu ra dự kiến:

```text
motif: AGATCGGAAGAGC (13 bp)

read   read length  adapter position
read1  17           -
read2  43           11
read3  39           1

2/3 reads contain the motif
```

Cần chú ý:

- `read2` khớp tại vị trí 11 trên 43: đoạn chèn hết và read tiếp tục vào adapter — read-through.
- `read3` khớp tại vị trí 1: dimer adapter, một vấn đề khác với đoạn chèn ngắn.
- Matching chính xác tìm được cả hai trường hợp; công cụ cắt tỉa thêm seed matching và phân tích chồng cặp để bắt khớp sai và adapter chưa biết.
- 2/3 chỉ là phân số thử nghiệm — trên dữ liệu thật, biểu đồ adapter content cho thấy phần bị ảnh hưởng tăng dần theo read.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Chen, S., Zhou, Y., Chen, Y. & Gu, J. (2018). fastp: an ultra-fast all-in-one FASTQ preprocessor. *Bioinformatics*, 34, i884–i890. [doi:10.1093/bioinformatics/bty560](https://doi.org/10.1093/bioinformatics/bty560)
- Bolger, A. M., Lohse, M. & Usadel, B. (2014). Trimmomatic: a flexible trimmer for Illumina sequence data. *Bioinformatics*, 30, 2114–2120. [doi:10.1093/bioinformatics/btu170](https://doi.org/10.1093/bioinformatics/btu170)
- Martin, M. (2011). Cutadapt removes adapter sequences from high-throughput sequencing reads. *EMBnet.journal*, 17, 10–12. [doi:10.14806/ej.17.1.200](https://doi.org/10.14806/ej.17.1.200)
- Head, S. R., Komori, H. K., LaMere, S. A. et al. (2014). Library construction for next-generation sequencing: overviews and challenges. *BioTechniques*, 56, 61–77. [doi:10.2144/000114133](https://doi.org/10.2144/000114133)

- Ảnh bìa: [Agarose gel with DNA ladders on a UV transilluminator](https://commons.wikimedia.org/wiki/File:Agarose_gel_with_DNA_ladders_on_a_UV_transilluminator.jpg) — Joseph Elsbernd, Wikimedia Commons, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0); đã cắt và đổi kích thước
