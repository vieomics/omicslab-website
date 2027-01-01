---
slug: nf-variants-wes-validation-part5
title: "Kiểm chứng nf-variants trên giải trình tự toàn exome (P5): GeneMind SURFSeq 5000 ngang với Illumina NovaSeq 6000 trong gọi biến thể dòng mầm"
description: "Phần 5 của loạt bài kiểm chứng nf-variants trên WES: thư viện HG001 trên năm nền tảng từ CNP0005581 được gióng hàng lại trên GRCh38 và kiểm chuẩn theo tiêu chí Phần 2; GeneMind SURFSeq 5000 tương đương Illumina NovaSeq 6000, và chênh lệch F1 ở Phần 3 hg19 được xem xét qua bộ chuẩn và giao thức đánh giá."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part5-cover.png
updated: 2027-01-01
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0005581/
  - https://www.nist.gov/programs-projects/genome-bottle
  - https://github.com/Illumina/hap.py
---

:::info
Phần 5 của loạt bài kiểm chứng `nf-variants` trên WES trở lại bộ dữ liệu **CNP0005581** của Phần 3: một thư viện Agilent SureSelect V6 duy nhất từ HG001/NA12878 được chia sang năm nền tảng — Illumina NovaSeq 6000 (`NS`), Illumina NextSeq 550 (`NX`) và GeneMind FASTASeq 300 (`FA`), GenoLab M (`GL`), SURFSeq 5000 (`SF`).

Phần 3 theo thiết kế của Sun et al. (2024) trên **hg19/GRCh37** và báo cáo F1 tuyệt đối thấp hơn Phần 2. Phần 5 gióng hàng lại cùng dữ liệu đọc trên **GRCh38** và kiểm chuẩn theo **tiêu chí Phần 2** (GRCh38, vùng đích SureSelect V6 GRCh38, bộ chuẩn GIAB HG001 GRCh38 v4.2.1, hap.py `vcfeval`). So sánh khớp giao thức đặt GeneMind SURFSeq 5000 trong khoảng 0.05 điểm phần trăm so với Illumina NovaSeq 6000 ở cả SNP và InDel F1 trên một thư viện này.
:::

## 1. Vì sao cần một so sánh khớp giao thức

Phần 2 kiểm chuẩn WES HG001 từ PRJNA1506792 trên GRCh38 và ghi nhận khác biệt giữa các nền tảng nhỏ hơn khác biệt giữa các bộ gọi biến thể. Phần 3 giữ thiết kế hg19/GRCh37 của Sun et al. (2024) cho CNP0005581 và tái lập khá sát bài báo: GATK-HC trung bình năm nền tảng đạt SNP F1 **0.9209** (bài báo 0.9142) và InDel F1 **0.7281** (bài báo 0.6826).

Tuy nhiên, F1 tuyệt đối ở Phần 2 và Phần 3 đến từ các bản tham chiếu, phiên bản bộ chuẩn, BED vùng đích và cấu hình hap.py khác nhau. Phần 5 đặt một câu hỏi hẹp hơn: khi dữ liệu đọc của Phần 3 được gióng hàng trên GRCh38 và đánh giá theo giao thức Phần 2, kết luận về nền tảng có giữ nguyên không, và GeneMind SURFSeq 5000 có ngang với Illumina NovaSeq 6000 không?

## 2. Bộ dữ liệu và thiết kế

| Mã mẫu | Nền tảng | Thiết bị | Vai trò trong so sánh này |
|---|---|---|---|
| `NS` | Illumina | NovaSeq 6000 | Nền tảng tham chiếu |
| `NX` | Illumina | NextSeq 550 | So sánh |
| `FA` | GeneMind | FASTASeq 300 | So sánh |
| `GL` | GeneMind | GenoLab M | So sánh |
| `SF` | GeneMind | SURFSeq 5000 | So sánh |

- **Đầu vào:** năm file CRAM hg19 của Phần 3 từ cùng một thư viện SureSelect V6 HG001 (khoảng 182–187× trên chiều dài vùng đích V6 trước khi hiệu chỉnh theo độ phủ trên vùng đích).
- **Tham chiếu:** Broad GRCh38 (`Homo_sapiens_assembly38.fasta`).
- **Vùng đích:** BED vùng đích Agilent SureSelect Human All Exome V6 GRCh38, đệm 0.
- **Bộ chuẩn:** GIAB HG001 GRCh38 v4.2.1.
- **Bộ gọi biến thể:** DeepVariant 1.10.0 (mô hình `WES`).
- **Đánh giá:** hap.py 0.3.15 với `--engine vcfeval`, BED vùng tin cậy của GIAB (`-f`) và BED vùng đích SureSelect V6 GRCh38 (`-T`), khớp giao thức Phần 2.

## 3. Phương pháp

### 3.1 Vì sao gióng hàng lại thay vì chuyển tọa độ

Bộ chuẩn GIAB và BED vùng đích Agilent được định nghĩa riêng cho GRCh37 và GRCh38, và tổng số biến thể chuẩn được đánh giá cũng khác nhau. Chuyển tọa độ các lệnh gọi từ hg19 sang sẽ di chuyển vị trí nhưng giữ nguyên cách gióng hàng và cách biểu diễn biến thể đã tạo trên hg19; BED vùng đích sau chuyển đổi cũng không giống file thiết kế GRCh38.

Do đó, lần chạy lại khớp giao thức bắt đầu từ cùng dữ liệu đọc: CRAM hg19 → BAM/FASTQ → BWA-MEM3 trên chỉ mục GRCh38 có xử lý alt → dupblaster → mako → DeepVariant 1.10.0 `WES`. Cách này giữ dữ liệu đọc đầu vào cố định và thay đổi đồng thời bản tham chiếu, BED vùng đích, bộ chuẩn và giao thức đánh giá.

## 4. Kết quả

### 4.1 Năm nền tảng so với GIAB HG001 GRCh38 v4.2.1

| Nền tảng (mẫu) | SNP recall / precision | SNP F1 | InDel recall / precision | InDel F1 |
|---|---:|---:|---:|---:|
| `NS` — Illumina NovaSeq 6000 | 97.95% / 99.63% | 0.9878 | 94.45% / 97.61% | 0.9600 |
| `NX` — Illumina NextSeq 550 | 97.27% / 99.33% | 0.9829 | 83.07% / 96.04% | 0.8908 |
| `FA` — GeneMind FASTASeq 300 | 97.90% / 99.59% | 0.9873 | 94.08% / 97.40% | 0.9571 |
| `GL` — GeneMind GenoLab M | 97.87% / 99.54% | 0.9870 | 94.05% / 97.31% | 0.9565 |
| `SF` — GeneMind SURFSeq 5000 | 98.03% / 99.63% | **0.9882** | 94.65% / 97.50% | **0.9605** |
| **Trung bình năm nền tảng** | **97.80% / 99.54%** | **0.9867** | **92.06% / 97.17%** | **0.9450** |

*Bảng 1 — DeepVariant 1.10.0 (`WES`) trên năm mẫu CNP0005581 được gióng hàng lại trên GRCh38 và đánh giá theo giao thức Phần 2. Tổng biến thể chuẩn được đánh giá: 46.230 SNP và 3.496 InDel.*

Trên thư viện này, GeneMind SURFSeq 5000 (`SF`) đạt SNP F1 **0.9882** và InDel F1 **0.9605**, so với **0.9878** và **0.9600** của Illumina NovaSeq 6000 (`NS`). Chênh lệch lần lượt là 0.04 và 0.05 điểm phần trăm nghiêng về `SF`; với một thư viện và không có lặp, nên đọc kết quả này như **ngang nhau**, không phải bằng chứng nền tảng này tốt hơn nền tảng kia. Hai nền tảng GeneMind còn lại (`FA`, `GL`) cũng nằm trong khoảng 0.0012 SNP F1 và 0.0040 InDel F1 so với `NS`. NextSeq 550 (`NX`) có SNP F1 tương đương (0.9829) nhưng InDel F1 thấp hơn (0.8908), chủ yếu do InDel recall thấp hơn (83.07%).

### 4.2 Độ nhất quán với Phần 2

| Nền tảng | Mẫu Phần 5 | Mốc so sánh Phần 2 | Δ SNP F1 | Δ InDel F1 |
|---|---|---|---:|---:|
| NovaSeq 6000 | `NS` | Illumina 100× | −0.08 pp | −0.44 pp |
| NovaSeq 6000 | `NS` | Illumina 200× | −0.28 pp | −1.38 pp |
| SURFSeq 5000 | `SF` | GeneMind 100× | −0.35 pp | −2.47 pp |
| SURFSeq 5000 | `SF` | GeneMind 200× | −0.41 pp | −2.26 pp |

*Bảng 2 — Lần chạy lại khớp giao thức ở Phần 5 so với kết quả DeepVariant ở Phần 2. Δ = Phần 5 − Phần 2; giá trị âm nghĩa là F1 thấp hơn ở lần chạy lại của Phần 5.*

Lần chạy lại nằm trong khoảng **0.41 điểm phần trăm cho SNP F1** và **2.47 điểm cho InDel F1** so với Phần 2. Ở Phần 2, DeepVariant đạt SNP F1 0.9887/InDel 0.9644 cho Illumina ở 100× và 0.9907/0.9738 ở 200×; GeneMind SURFSeq 5000 đạt 0.9917/0.9852 ở 100× và 0.9923/0.9832 ở 200×. Chênh lệch âm nhỏ trong lần chạy lại của Phần 5 phù hợp với khác biệt giữa một thư viện thực ở độ sâu lâm sàng với các thư viện riêng của Phần 2, cùng với việc gióng hàng lại từ GRCh37 sang GRCh38; các chênh lệch này không thay đổi thứ tự bộ gọi hay nền tảng.

### 4.3 Mức đồng thuận với Illumina NovaSeq 6000

Lần chạy lại khớp giao thức trên GRCh38 trong phân tích này báo cáo độ chính xác theo từng nền tảng so với GIAB, không có bảng đồng thuận theo vị trí giữa các nền tảng mới. Để tham khảo, Bảng 3 tập hợp các phép đo đồng thuận từ Phần 3 (hg19, cùng thư viện) và Phần 2 (GRCh38, các thư viện riêng) cho DeepVariant.

| Bộ dữ liệu và bản tham chiếu | So sánh | SNP site F1 | InDel site F1 |
|---|---|---:|---:|
| Phần 3, hg19, cùng thư viện | `SF` so với `NS` | 0.9836 | 0.9295 |
| Phần 2, GRCh38, 100× | GeneMind so với Illumina | 0.9836 | 0.9278 |
| Phần 2, GRCh38, 200× | GeneMind so với Illumina | 0.9851 | 0.9393 |

*Bảng 3 — Mức đồng thuận theo vị trí của các lệnh gọi PASS (F1 theo allele đã chuẩn hóa). Giá trị lấy từ các phân tích Phần 3 và Phần 2, không phải từ lần chạy lại khớp giao thức trên GRCh38.*

Trong các phân tích này, GeneMind SURFSeq 5000 và Illumina NovaSeq 6000 có độ chính xác so với GIAB tương đương và mức đồng thuận theo vị trí tương đương; InDel có mức đồng thuận thấp hơn SNP, như phần còn lại của loạt bài.

## 5. Vì sao F1 ở Phần 3 hg19 thấp hơn

Cùng năm thư viện và cùng quy trình `nf-variants` cho F1 tuyệt đối khác nhau rõ rệt tùy theo bản tham chiếu và giao thức kiểm chuẩn:

| Chỉ số | Phần 3 hg19 | Phần 5 GRCh38 khớp giao thức |
|---|---:|---:|
| Khoảng SNP F1 của DeepVariant | 0.9367–0.9399 | 0.9829–0.9882 |
| Khoảng InDel F1 của DeepVariant | 0.8052–0.8523 | 0.8908–0.9605 |
| Trung bình SNP / InDel F1 của DeepVariant trên năm nền tảng | 0.9390 / 0.8406 | 0.9867 / 0.9450 |
| Trung bình SNP / InDel F1 của GATK-HC trên năm nền tảng | 0.9209 / 0.7281 | — |

*Bảng 4 — Cùng các thư viện CNP0005581 dưới kiểm chuẩn hg19/GRCh37 dùng ở Phần 3 và kiểm chuẩn GRCh38 khớp giao thức Phần 2 dùng ở Phần 5. Dòng GATK-HC chỉ được trình bày cho giao thức hg19; GATK không nằm trong lần chạy lại khớp giao thức trên GRCh38.*

Lần chạy lại khớp giao thức cho thấy F1 thấp hơn ở hg19 không phải do bộ gọi biến thể hay quy trình suy giảm: cùng dữ liệu đọc và cùng mô hình DeepVariant trở lại mức hiệu năng của Phần 2 khi được đánh giá trên GRCh38 theo giao thức Phần 2. Có hai yếu tố thay đổi cùng lúc — bộ chuẩn/vùng đánh giá và giao thức đánh giá.

### 5.1 Bộ chuẩn khác nhau ở điểm nào

Để định lượng khác biệt bộ chuẩn, BED tin cậy của GIAB HG001 GRCh37 và GRCh38 v4.2.1 được giao với BED vùng đích SureSelect V6 tương ứng dùng trong loạt bài này. Số khoảng và độ dài được trình bày ở Bảng 5; tổng biến thể chuẩn được đánh giá là tổng mà hap.py ghi nhận trong hai lần kiểm chuẩn.

| Chỉ số | GRCh37 (hg19) | GRCh38 | So sánh |
|---|---:|---:|---|
| Số khoảng / độ dài vùng đích SureSelect V6 | 243.190 / 60.46 Mb | 243.559 / 60.51 Mb | GRCh38 dài hơn 0.08% |
| Số khoảng / độ dài BED tin cậy của bộ chuẩn | 636.862 / 2.50 Gb | 648.870 / 2.51 Gb | GRCh38 dài hơn 0.42% |
| Số khoảng / độ dài vùng giao giữa vùng đích và BED tin cậy | 225.365 / 54.51 Mb | 226.786 / 54.76 Mb | GRCh38 dài hơn 0.46% |
| Tỷ lệ vùng đích nằm trong BED tin cậy | 90.17% | 90.50% | GRCh38 cao hơn 0.33 pp |
| SNP chuẩn được đánh giá | 47.165 | 46.230 | GRCh37 nhiều hơn 935 (+2.0%) |
| InDel chuẩn được đánh giá | 3.950 | 3.496 | GRCh37 nhiều hơn 454 (+13.0%) |
| Tỷ lệ InDel trong bộ chuẩn được đánh giá | 7.73% | 7.03% | GRCh37 cao hơn 0.70 pp |

*Bảng 5 — Các chỉ số về bộ chuẩn và vùng đích của hai lần kiểm chuẩn. Vùng giao giữa vùng đích và bộ chuẩn trên GRCh37 nhỏ hơn một chút, nhưng chứa nhiều SNP chuẩn hơn và nhiều InDel chuẩn hơn đáng kể; bộ chuẩn hg19 cũng có tỷ lệ InDel cao hơn. Số khoảng và độ dài BED được tính từ BED tin cậy GIAB HG001 v4.2.1 công khai và các BED vùng đích SureSelect V6; tổng biến thể chuẩn được đánh giá lấy từ hồ sơ kiểm chuẩn hap.py.*

Do đó, kiểm chuẩn hg19 đánh giá ít base vùng đích hơn một chút (54.51 so với 54.76 Mb) nhưng so với **nhiều hơn 935 SNP chuẩn (+2.0%) và 454 InDel chuẩn (+13.0%)**, với tỷ lệ InDel cao hơn (7.73% so với 7.03%). Gánh nặng bộ chuẩn lớn hơn có thể làm giảm recall và thay đổi cách so sánh biểu diễn InDel, đặc biệt ở những vị trí mà hai bản tham chiếu đặt InDel khác nhau.

Tuy nhiên, khác biệt bộ chuẩn một mình không giải thích toàn bộ khoảng cách F1. Trong hồ sơ GATK-HC hg19, nơi có cả recall và precision, recall vẫn ở mức tương đối cao trong khi precision thấp hơn nhiều:

- SNP: recall **96.47%**, precision **88.17%** (NovaSeq 6000 `NS`).
- InDel: recall **86.66%**, precision **63.33%** (NovaSeq 6000 `NS`).

Mẫu số liệu này gợi ý rằng ngoài các biến thể chuẩn bị bỏ sót, còn có thêm các lệnh gọi bị tính là dương tính giả. Một số khác biệt giao thức góp phần vào điều đó trong so sánh hg19: bối cảnh gióng hàng trên chỉ mục hg19 không có chỉ mục GRCh38 xử lý alt như lần chạy lại khớp giao thức Phần 2; cấu hình đánh giá được ghi cho hai phân tích cũng khác nhau — lần chạy lại khớp giao thức Phần 2 dùng đệm 0, `-f` BED bộ chuẩn, `-T` BED vùng đích và `--engine vcfeval`, trong khi hồ sơ hg19 ghi `--pass-only` mà không có các tùy chọn rõ ràng đó, và đường kiểm chuẩn mặc định hiện tại của quy trình có đệm các khoảng vùng đích — và BED vùng đích cùng BED tin cậy khác nhau giữa hai bản tham chiếu. Ở đây chúng tôi chưa tách riêng phần đóng góp của từng yếu tố; lần chạy lại khớp giao thức đo tác động tổng hợp của chúng.

### 5.2 Điều này có nghĩa gì khi so sánh giữa các phần

Kết quả hg19 vẫn hữu ích cho một câu hỏi khác: nó tái lập Sun et al. (2024) khá sát trên cùng thiết lập hg19. Không nên so sánh trực tiếp kết quả này với giá trị GRCh38 của Phần 2, vì như vậy sẽ trộn các bản tham chiếu, phiên bản bộ chuẩn, BED vùng đích và cấu hình đánh giá. So sánh hợp lệ giữa các phần là lần chạy lại khớp giao thức GRCh38 ở Phần 5, vốn trở lại mức chính xác của Phần 2 và ủng hộ kết luận về nền tảng.

## 6. Giới hạn

- **Một thư viện, không lặp:** cả năm mẫu đến từ một thư viện HG001 được chia sang các nền tảng. Không thể tách hoàn toàn ảnh hưởng nền tảng khỏi biến thiên của một lần chuẩn bị thư viện, và chênh lệch 0.04–0.05 điểm phần trăm giữa `SF` và `NS` không đủ để kết luận tương đương hay vượt trội.
- **Một mẫu và một bộ gọi trong lần chạy lại khớp giao thức:** so sánh GRCh38 ở Phần 5 chỉ dùng HG001 và DeepVariant. GATK, FreeBayes và omxvar không được chạy lại theo giao thức GRCh38 khớp; kết quả hg19 của các bộ gọi này ở Phần 3 không so sánh trực tiếp được.
- **Không có MGI:** CNP0005581 không có dữ liệu MGI; PRJNA1506792 ở Phần 2 vẫn là nguồn MGI duy nhất của loạt bài.
- **Ảnh hưởng của bộ chuẩn và giao thức đi cùng nhau:** Bảng 5 định lượng khác biệt bộ chuẩn, nhưng chưa tách riêng phần đóng góp của chúng so với tùy chọn hap.py, đệm vùng đích và bối cảnh gióng hàng hg19.
- **Phạm vi:** đây là kết quả biến thể nhỏ dòng mầm trên một mẫu tham chiếu (HG001). Kết quả không thiết lập hiệu năng cho biến thể soma tần suất allele thấp, hiệu năng chú giải ACMG/AMP hay giá trị lâm sàng.

## 7. Kết luận

Khi các thư viện CNP0005581 của Phần 3 được gióng hàng lại trên GRCh38 và đánh giá theo tiêu chí Phần 2, `nf-variants` với DeepVariant trở lại mức chính xác của Phần 2: trung bình năm nền tảng đạt SNP F1 **0.9867** và InDel F1 **0.9450**. Trên một thư viện này, GeneMind SURFSeq 5000 ngang với Illumina NovaSeq 6000 — SNP F1 **0.9882 so với 0.9878** và InDel F1 **0.9605 so với 0.9600** — và các nền tảng GeneMind khác cũng ở gần mức đó. F1 tuyệt đối thấp hơn được báo cáo ở Phần 3 được giải thích bởi bối cảnh kiểm chuẩn hg19/GRCh37: bộ chuẩn hg19 chứa nhiều biến thể chuẩn hơn, đặc biệt là InDel (+13.0%), và giao thức đánh giá khác. Phần 3 vẫn có giá trị như một tái lập của Sun et al. (2024); Phần 5 cung cấp so sánh GRCh38 khớp giao thức với Phần 2.

## Tài liệu tham khảo

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). [CNP0005581](https://db.cngb.org/search/project/CNP0005581/)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
- Illumina. hap.py vcfeval benchmarking tool. [github.com/Illumina/hap.py](https://github.com/Illumina/hap.py)
- Phần 1 của loạt bài: [Kiểm chứng nf-variants trên WES (P1)](/blogs/nf-variants-wes-validation-part1/)
- Phần 2 của loạt bài: [Kiểm chứng nf-variants trên WES (P2)](/blogs/nf-variants-wes-validation-part2/)
- Phần 3 của loạt bài: [Kiểm chứng nf-variants trên WES (P3)](/blogs/nf-variants-wes-validation-part3/)
- Phần 4 của loạt bài: [Kiểm chứng nf-variants trên WES (P4)](/blogs/nf-variants-wes-validation-part4/)
