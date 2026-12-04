---
slug: duplication-rate
title: "Đọc trùng lặp: tỉ lệ duplication đo được gì và khi nào cần xử lý"
description: "Đọc trùng lặp đến từ đâu, tỉ lệ duplication cho và không cho biết điều gì về thư viện, và khi nào việc đánh dấu hay loại bỏ duplicate thay đổi kết quả."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/duplication-rate-cover.jpg
---

:::info
Tỉ lệ duplication xuất hiện trong gần mọi báo cáo QC giải trình tự, nhưng lại được đọc theo nhiều cách: như một lỗi của thư viện, như thước đo độ sâu giải trình tự, hoặc như một artifact cần loại bỏ. Không cách nào trong số đó chính xác khi đứng riêng. Tỉ lệ này là một chỉ báo gián tiếp cho độ phức tạp của thư viện, giá trị kỳ vọng phụ thuộc vào loại thư viện, và quyết định đi kèm thường là đánh dấu duplicate thay vì xóa chúng.
:::

<!--truncate-->

## Đọc trùng lặp đến từ đâu

Hai đọc được gọi là duplicate khi được kết luận là bắt nguồn từ cùng một fragment gốc. Đường phổ biến nhất là PCR: trong quá trình khuếch đại thư viện, một fragment được sao chép nhiều lần, và mỗi bản sao được giải trình tự riêng. Đường thứ hai là duplicate quang học (optical duplicate), khi các cụm kế cận trên flow cell đến từ cùng một template và được đánh dấu theo tọa độ vật lý của chúng.

![Chu kỳ PCR với các phân tử mẫu ở từng giai đoạn và số bản sao tăng dần](./imgs/pcr-amplification-cycle.png)

*Hình — Chu kỳ PCR phía sau đường thứ nhất: cặp song bị tách ra, mồi gắn vào và mỗi sợi được kéo dài, nên vài phân tử mẫu lúc đầu kết thúc bằng số bản sao ở bên phải hình. Nguồn: Wikimedia Commons, [File:202202 PCR cycle.svg](https://commons.wikimedia.org/wiki/File:202202_PCR_cycle.svg); DataBase Center for Life Science (DBCLS), CC BY 4.0 (chuyển từ SVG sang PNG).*

Cả hai đường đều tạo ra các đọc có tọa độ ánh xạ giống hoặc gần giống nhau. Các công cụ dựa trên alignment như Picard MarkDuplicates hay sambamba vì thế suy ra duplicate từ vị trí và hướng ánh xạ, không phải từ độ giống trình tự — hai fragment thật sự khác nhau có thể trùng ngẫu nhiên, nhất là trên genome nhỏ.

## Tỉ lệ duplication đo được gì

Tỉ lệ duplication, thực chất, là ước lượng về số phân tử mà thư viện chứa so với độ sâu giải trình tự. Tỉ lệ thấp cho thấy thư viện có đủ các fragment phân biệt nên máy hiếm khi đọc cùng một phân tử hai lần. Tỉ lệ cao cho thấy thư viện được khuếch đại mạnh, khởi đầu từ ít vật liệu, hoặc đơn giản được giải trình tự sâu hơn mức độ phức tạp cho phép.

Cách hiểu đó cũng đặt ra giới hạn. Tỉ lệ này ít nói về độ chính xác từng base: một đọc duplicate không dễ sai hơn đọc độc lập, nó chỉ không phải là bằng chứng độc lập thêm. Và vì tỉ lệ phụ thuộc vào cả thư viện lẫn độ sâu, so sánh tỉ lệ giữa các mẫu có độ sâu khác nhau chỉ là so sánh gần đúng.

## Khi nào cần xử lý

Với phần lớn phân tích germline trên genome toàn bộ, duplicate được đánh dấu và loại khỏi bước gọi biến thể thay vì xóa khỏi tệp — quy trình thực hành chuẩn GATK được DePristo và cộng sự mô tả đánh dấu duplicate ở bước này và giữ nguyên phần còn lại của alignment. Với panel đích và thư viện amplicon, tỉ lệ duplicate cao là điều được kỳ vọng, và việc loại mọi coordinate-duplicate có thể xóa mất cả tín hiệu, vì nhiều fragment có cùng vị trí bắt đầu theo thiết kế.

Khi câu hỏi là phát hiện biến thể tần suất thấp hay đếm phân tử, đánh dấu theo tọa độ không đủ, và unique molecular identifier (UMI) được dùng để gắn nhãn phân tử gốc trước khi khuếch đại; nghiên cứu của Kivioja và cộng sự là nền tảng cho cách đếm này. Vì vậy, xử lý duplicate là hệ quả của thiết kế thí nghiệm, không phải một tham số cố định.

![Phân tử được gắn tag, khuếch đại thành gia đình read và quy về một chuỗi consensus](./imgs/duplex-tag-family-consensus.png)

*Hình — Gom cụm theo phân tử tag: phân tử được gắn tag trước khi khuếch đại, các read mang cùng tag được gộp thành một gia đình, và gia đình đó được quy về một chuỗi consensus — minh họa theo lược đồ duplex sequencing. Nguồn: Wikimedia Commons, [File:Duplex sequencing overview alphabeta fix.svg](https://commons.wikimedia.org/wiki/File:Duplex_sequencing_overview_alphabeta_fix.svg); tác giả Arezoo Mohajeri, CC BY-SA 4.0 (chuyển từ SVG sang PNG, thu về 1200 px chiều rộng).*

| Loại thư viện | Tỉ lệ thường gặp | Cách xử lý thông thường |
|---|---|---|
| Genome toàn bộ, độ sâu thấp | Thấp | Đánh dấu và bỏ qua khi gọi biến thể |
| Whole exome / capture đích | Trung bình đến cao | Đánh dấu; diễn giải cùng thiết kế capture |
| Panel amplicon | Rất cao | Không deduplicate chỉ theo tọa độ |
| Thư viện gắn UMI | Báo cáo sau consensus theo UMI | Collapse theo UMI, không theo tọa độ |

*Bảng 1 — Hành vi duplicate kỳ vọng và cách xử lý theo từng loại thư viện phổ biến.*

## Thực hành

Generator ghi 100 cặp read rồi 100 bản sao y hệt, nên tỉ lệ duplicate biết trước khi đánh dấu: 50%. Ví dụ cho thấy chỗ thường sai — đánh dấu cần thông tin mate, nghĩa là phải sort theo tên và chạy `fixmate -m` trước khi sort theo toạ độ.

![Quy trình: cặp read và bản sao, fixmate và markdup, flagstat đếm](./imgs/duplication-workflow.svg)

*Hình — Bản sao y hệt làm tỉ lệ dự kiến kiểm tra được; pipeline mới là điều ví dụ muốn dạy.*

Dữ liệu thử:

```text
orig_0  99   ref  100  60  100M  =  300   300  GGATGAAGGCTTCCGATCCGTCGTCGCGTCGTAGTTAAAAGCTT
orig_0  147  ref  300  60  100M  =  100  -300  GGATGAAGGCTTCCGATCCGTCGTCGCGTCGTAGTTAAAAGC
```

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/duplication-markdup
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
samtools sort -n -o namesort.bam data/reads.sam
samtools fixmate -m namesort.bam fixmate.bam
samtools sort -o possort.bam fixmate.bam
samtools markdup possort.bam markdup.bam
samtools flagstat markdup.bam
```

Dự kiến:

```text
200 + 0 duplicates
400 + 0 in total (QC-passed reads + QC-failed reads)
```

Đánh dấu không phải loại bỏ. `samtools view -F 1024` mới là bước bỏ các read đã gắn cờ, và đó là quyết định riêng: duplicate vẫn có thông tin về độ phủ và chất lượng thư viện.

Ví dụ đầy đủ: [duplication-markdup](https://github.com/vieomics/solutions/tree/main/duplication-markdup).

## Trên nền tảng

`nf-core/sarek` đánh dấu duplicate bằng GATK MarkDuplicates trong bước tiền xử lý và đưa các chỉ số kết quả vào tóm tắt MultiQC; bước này cũng có thể dùng làm điểm vào quy trình với `--step markduplicates`. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), nên các chỉ số duplicate có sẵn trong báo cáo chạy trước khi bước gọi biến thể diễn ra.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- DePristo và cộng sự (2011), *Nature Genetics* — [doi:10.1038/ng.806](https://doi.org/10.1038/ng.806)
- Kivioja và cộng sự (2012), *Nature Methods* — [doi:10.1038/nmeth.1778](https://doi.org/10.1038/nmeth.1778)
- Tarasov và cộng sự (2015), *Bioinformatics* — [doi:10.1093/bioinformatics/btv098](https://doi.org/10.1093/bioinformatics/btv098)
- Li và cộng sự (2009), *Bioinformatics* — [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
