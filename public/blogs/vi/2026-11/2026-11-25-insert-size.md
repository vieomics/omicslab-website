---
slug: insert-size
title: "Kích thước đoạn chèn: độ dài quyết định mapping, cắt tỉa và gọi SV"
description: "Kích thước đoạn chèn là khoảng cách giữa hai đầu ngoài của một đoạn paired-end. Vì sao phân bố này quan trọng, cách ước lượng từ alignment, và đuôi đoạn ngắn ảnh hưởng gì đến thư viện."
authors: [vieomics]
tags: [fundamental, sequencing]
image: ./imgs/insert-size-cover.jpg
---

:::info
Kích thước đoạn chèn là chiều dài đoạn DNA giữa hai đầu adapter, không phải chiều dài của từng read. Với dữ liệu paired-end, nó được ước lượng từ vị trí alignment của read 1 và read 2. Phân bố này là thuộc tính của thư viện, và nó ảnh hưởng đến adapter read-through, mapping, đánh dấu duplicate và phát hiện biến thể cấu trúc.
:::

## Con số chỉ cái gì

Một read paired-end đến từ một đoạn DNA: read 1 từ một đầu, read 2 từ đầu kia. Nếu mỗi read dài 150 bp và đoạn dài 400 bp, hai read phủ 300 bp và để lại khoảng trống 100 bp ở giữa. Kích thước đoạn chèn là 400 bp — khoảng cách hai đầu ngoài — trong khi trường `TLEN` trong SAM thường ghi cùng giá trị với dấu cho biết read nào ở bên trái.

![Read paired-end được mapping lên reference, với phần giữa đoạn chèn chưa được đọc](./imgs/paired-end-insert-span.png)

*Hình 1 — Read paired-end trên một reference. Mỗi đoạn đóng góp một read từ mỗi đầu (khối đỏ, 35 bp trong ví dụ này), cách nhau bởi phần giữa đoạn chèn chưa được đọc (330–430 bp ở ví dụ phía dưới). Kích thước đoạn chèn là khoảng cách giữa hai đầu ngoài của hai read, không phải chiều dài của read nào; khoảng trống ở giữa là phần mà read dài hơn hoặc đoạn chèn ngắn hơn sẽ lấp kín. Từ [File:Mapping Reads.png](https://commons.wikimedia.org/wiki/File:Mapping_Reads.png), Suspencewl, Wikimedia Commons, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).*

Kích thước đoạn chèn vì thế là thuộc tính của quy trình chuẩn bị thư viện, không phải của lượt chạy giải trình tự. Bước cắt đoạn, chọn kích thước và vật liệu đầu vào quyết định nó; chiều dài read được chọn sau. Một thư viện có thể có phân bố hẹp quanh 350 bp hoặc rộng từ 200 đến 800 bp, và cả hai đều có thể phù hợp với các ứng dụng khác nhau.

## Cách ước lượng

Aligner suy ra kích thước đoạn chèn từ vị trí và hướng của các cặp read được coi là proper pair. Ước lượng được thu thập trên nhiều cặp, và các công cụ như `CollectInsertSizeMetrics` của Picard tóm tắt phân bố thành histogram với trung vị và độ phân tán (Broad Institute, n.d.). Ước lượng chỉ tốt bằng alignment: cặp bị mapping sai, vùng lặp và read bị soft-clip kéo phân bố lệch.

Để kiểm tra nhanh, trường `TLEN` của các proper pair trong SAM là đủ. Histogram có một đỉnh nhọn gợi ý thư viện được kiểm soát tốt; đuôi dài về phía đoạn ngắn gợi ý một phần đáng kể đoạn ngắn hơn chiều dài read.

## Vì sao phân bố quan trọng

- **Adapter read-through.** Đoạn ngắn hơn chiều dài read sẽ được đọc tiếp vào adapter. Đuôi đoạn ngắn là lời giải thích ở mức thư viện cho adapter content ở đầu 3′.
- **Mapping.** Aligner dùng hướng và khoảng cách của cặp để đặt read. Một cặp gần hoặc xa hơn nhiều so với kỳ vọng có thể bị hạ điểm hoặc gắn cờ.
- **Đánh dấu duplicate.** Công cụ duplicate dùng toạ độ đoạn chèn, không chỉ điểm bắt đầu read, nên kích thước đoạn chèn là một phần của định nghĩa duplicate.
- **Biến thể cấu trúc.** Cặp bất thường — sai hướng hoặc kích thước đoạn chèn nằm ngoài phân bố — là một tín hiệu cho mất đoạn, chèn đoạn và tái sắp xếp (Medvedev et al., 2009).
- **Lắp ráp và scaffolding.** Thư viện paired-end với kích thước đoạn chèn đã biết ràng buộc khoảng cách giữa các contig.

## Đọc đồ thị kích thước đoạn chèn

Vài kiểu hình đáng nhận ra:

- một đỉnh hẹp: thư viện hoạt động như thiết kế;
- vai ở phía đoạn ngắn: một số đoạn ngắn hơn kỳ vọng, và bước cắt adapter sẽ hoạt động nhiều hơn;
- phân bố rộng hoặc hai đỉnh: chọn kích thước yếu, hoặc hai thư viện bị trộn;
- đỉnh cách xa mục tiêu của quy trình: bước cắt đoạn hoặc chọn kích thước khác với mô tả trong phương pháp.

![Phân bố kích thước đoạn chèn đo từ alignment, đỉnh gần 175 bp và đuôi về phía đoạn dài](./imgs/insert-size-distribution.jpg)

*Hình 2 — Phân bố kích thước đoạn chèn đo từ alignment. Đường xám là phân bố chiều dài đoạn chèn thu được khi mapping các read gốc lên reference, đường đỏ là chiều dài các read composite được giữ lại sau khi gộp các cặp chồng lấn. Đỉnh gần 175 bp và đuôi dài về bên phải là thuộc tính của thư viện này; một vai ở phía đoạn ngắn, như trong danh sách trên, sẽ là phần phân bố nơi adapter read-through trở nên phổ biến. Từ Hình 4 của Rodrigue et al. (2010), [PLOS ONE 5(8):e11840](https://doi.org/10.1371/journal.pone.0011840), CC BY 3.0; tệp ảnh từ [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unlocking-Short-Read-Sequencing-for-Metagenomics-pone.0011840.g004.jpg).*

Không kiểu nào tự động là thất bại. Câu hỏi là phân bố có khớp với quy trình không, và bước hạ nguồn — mapping, lắp ráp hay gọi SV — có phụ thuộc vào thuộc tính đã thay đổi không.

## Nó không phải gì

Kích thước đoạn chèn không phải chiều dài read và không phải độ phủ. Một lượt chạy 2×150 bp trên thư viện 400 bp có 300 bp trình tự mỗi đoạn và khoảng trống 100 bp; một lượt 2×250 bp trên cùng thư viện phủ kín đoạn. Kích thước đoạn chèn giữ nguyên trong cả hai trường hợp, trong khi lượng thông tin dùng được thay đổi.

## Thực hành

Script lấy `TLEN` từ mười hai dòng SAM nhúng — năm cặp proper và một cặp không được gắn cờ proper — và tóm tắt phân bố:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/insert_size.py
```

Đầu ra dự kiến:

```text
alignments: 12 (7 excluded: one mate per proper pair, or not flagged proper)
proper pairs: 5
insert size (|TLEN|): min 150  median 400  mean 370.0  max 500

bin      count
<200     1
200-399  1
400-499  2
>=500    1
```

Cần chú ý:

- Chỉ cặp proper (`0x2`) được tính, và chỉ một mate mỗi cặp: mate thứ hai và cặp không proper bị loại.
- Median (400) là mục tiêu của thư viện, trong khi trung bình (370) bị cặp 150 bp kéo xuống.
- Cặp ngắn đó chính là vai ở đoạn chèn ngắn, nơi read-through adapter bắt đầu.
- `TLEN` là khoảng cách ngoài giữa hai read, nên khớp với fragment, không phải độ dài read.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Li, H., Handsaker, B., Wysoker, A. et al. (2009). The Sequence Alignment/Map format and SAMtools. *Bioinformatics*, 25, 2078–2079. [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- Broad Institute (n.d.). Picard toolkit: CollectInsertSizeMetrics. [broadinstitute.github.io/picard](https://broadinstitute.github.io/picard/command-line-overview.html#CollectInsertSizeMetrics)
- Medvedev, P., Stanciu, M. & Brudno, M. (2009). Computational methods for discovering structural variation with next-generation sequencing. *Nature Methods*, 6, S13–S20. [doi:10.1038/nmeth.1374](https://doi.org/10.1038/nmeth.1374)

- Ảnh bìa: [Agarose gel with DNA ladders](https://commons.wikimedia.org/wiki/File:Agarose_gel_with_DNA_ladders.jpg) — Joseph Elsbernd, Wikimedia Commons, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0); đã cắt và đổi kích thước
