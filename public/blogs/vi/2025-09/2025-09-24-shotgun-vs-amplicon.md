---
slug: shotgun-vs-amplicon
title: "Metagenomics shotgun hay giải trình tự amplicon: chọn theo câu hỏi"
description: "Hai phương pháp trả lời các câu hỏi khác nhau, cần độ sâu khác nhau và sai theo cách khác nhau. Bài viết mô tả cách chúng tôi chọn giữa hai hướng, và vì sao quyết định nên theo câu hỏi nghiên cứu chứ không theo thiết bị."
tags: [metagenomics, statistics, article]
authors: [vieomics]
image: ./imgs/shotgun-vs-amplicon-cover.jpg
---

:::info
Giải trình tự amplicon và metagenomics shotgun đôi khi được trình bày như hai mức của cùng một phân tích, nhưng chúng đo những thứ khác nhau. Thư viện amplicon cho biết những taxon nào có mặt, trong giới hạn của mồi được dùng. Thư viện shotgun lấy mẫu DNA của quần xã rộng hơn và có thể trả lời câu hỏi ở mức gene và mức genome. Lựa chọn chủ yếu dựa vào câu hỏi, số mẫu và lượng DNA có được, và một nghiên cứu có thể dùng cả hai.
:::

## Bắt đầu từ câu hỏi

Quyết định đầu tiên là nghiên cứu cần thành phần loài, chức năng, hay cả hai. Một khảo sát so sánh thành phần quần xã giữa nhiều mẫu thường phù hợp với giải trình tự amplicon: chi phí mỗi mẫu thấp hơn, chấp nhận lượng DNA khiêm tốn và phân tích đã được chuẩn hóa. Một nghiên cứu hỏi gene nào có mặt, có mang yếu tố kháng thuốc hay độc lực không, hoặc có thể thu hồi genome nào, cần dữ liệu shotgun. Chọn nền tảng trước khi chốt câu hỏi thường tạo ra dữ liệu trả lời một câu hơi lệch so với mục tiêu.

## Giải trình tự amplicon trả lời được gì

Phương pháp amplicon khuếch đại một vùng chỉ thị, thường là gene 16S rRNA cho vi khuẩn và archaea, ITS cho nấm, hoặc 18S cho sinh vật nhân thực. Các cặp read được khử nhiễu thành biến thể trình tự amplicon bằng công cụ như DADA2, rồi được phân loại dựa trên cơ sở dữ liệu tham chiếu. Độ phân giải thường đến mức chi, đôi khi đến loài nếu vùng và cơ sở dữ liệu cho phép.

Hai giới hạn cần lưu ý. Việc chọn mồi loại trừ một số taxon và khuếch đại taxon khác với hiệu suất khác nhau, nên một taxon không có trong bảng vẫn có thể đã có mặt dưới ngưỡng phát hiện của mồi. Gene 16S cũng có số bản sao khác nhau giữa các taxon, thường từ một đến hơn mười bản sao mỗi genome, nên tỉ lệ read không phải tỉ lệ tế bào. Phương pháp này nói rất ít về chức năng; dự đoán chức năng từ dữ liệu amplicon là suy luận từ phân loại, không phải đo lường.

## Shotgun thêm được gì và tốn gì

Thư viện shotgun giải trình tự các đoạn của toàn bộ DNA trong mẫu. Read có thể được phân loại, lắp ráp thành contig, phân nhóm thành metagenome-assembled genome, hoặc ánh xạ vào họ gene và con đường chuyển hóa. Đây là hướng short-read cho phép có tiềm năng chức năng và genome thu hồi được từ cùng một phần mẫu.

![Các hướng của một phân tích metagenomics shotgun: xử lý chất lượng, rồi hướng lắp ráp qua assembly, binning và MAG, hoặc hướng không cần lắp ráp qua định danh phân loại và phân tích chức năng](./imgs/shotgun-wgs-analysis-overview.png)

*Hình 1 — Thư viện shotgun hỗ trợ được những gì trong một bức tranh: định danh phân loại và phân tích chức năng không cần lắp ráp chạy song song với hướng lắp ráp–phân nhóm bin tạo ra MAG, kèm nhóm công cụ cho từng bước. Từ Pérez-Cobas AE, Gomez-Valero L và Buchrieser C, "Metagenomic approaches in microbial ecology: an update on whole-genome and marker gene sequencing analyses", *Microbial Genomics* 6 (2020), qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:WGS_metagenomics_analysis_steps.gif), CC BY 4.0; chuyển từ GIF sang PNG và thu nhỏ về 1920 px, ngoài ra không chỉnh sửa.*

Cái giá là độ sâu. Để phát hiện một taxon ở mức dưới một phần trăm, thư viện shotgun thường cần vài gigabase mỗi mẫu, nhiều hơn một lần chạy amplicon thông thường. DNA vật chủ trong sinh thiết, tăm bông hoặc máu có thể chiếm phần lớn read nếu không được loại bớt. Lắp ráp và phân nhóm bin thêm chi phí tính toán và công kiểm tra. Dữ liệu shotgun cũng không tránh được hiệu ứng PCR và hiệu ứng lô, và mẫu sinh khối thấp vẫn dễ bị nhiễm tạp ở cả hai phương pháp.

## So sánh trong thực tế

| Câu hỏi | Amplicon | Shotgun |
|---|---|---|
| Taxon nào có mặt và tỉ lệ ra sao? | Trực tiếp, nhưng lệch do mồi và thường đến mức chi | Có thể, nhưng taxon hiếm cần độ sâu |
| Quần xã có thể mang chức năng gì? | Không đo; chỉ dự đoán | Bằng chứng ở mức gene |
| Thu hồi được genome nào? | Không | Có, qua lắp ráp và phân nhóm bin |
| Chi phí khảo sát ban đầu? | Thấp hơn mỗi mẫu | Cao hơn mỗi mẫu và về tính toán |
| Điều gì giới hạn phát hiện? | Thiên lệch mồi, số bản sao, chimera | DNA vật chủ, độ sâu, thiên lệch cơ sở dữ liệu |

*Bảng 1 — Mỗi hướng hỗ trợ điều gì, và yếu ở đâu.*

## Một lựa chọn chúng tôi thường dùng

Với một nhóm vài trăm mẫu tăm bông và câu hỏi về thành phần quần xã, chúng tôi thường chạy amplicon cho toàn bộ mẫu và dành shotgun cho một tập con đại diện. Với vài mẫu đất hoặc bể phản ứng sinh học cần biết hàm lượng gene hoặc thu hồi quần thể, shotgun là điểm khởi đầu. Khi cả hai câu hỏi đều quan trọng, hai bộ dữ liệu có thể được phân tích cùng nhau, miễn là kết quả amplicon và shotgun được trình bày như hai nguồn bằng chứng riêng thay vì gộp vào một bảng độ phong phú.

## Thực hành

Cả hai phương pháp được đếm trên cùng tám mục tiêu trong một mẫu, nên bảng dưới đây tách cái mỗi phương pháp nhìn thấy khỏi cái quần xã thực sự mang.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run assays
```

Đầu ra dự kiến:

```text
target                kind   amplicon_%  shotgun_%
--------------------  -----  ----------  ---------
Bacteroides           taxon  46.2        53.6
Escherichia/Shigella  taxon  24.6        19.0
Bifidobacterium       taxon  16.1        6.5
Streptococcus         taxon  13.1        17.3
Candida (ITS)         taxon  -           1.1
blaTEM-1              gene   -           1.0
tet(W)                gene   -           1.3
mcr-1                 gene   -           0.2

assay     targets_detected  total_reads
--------  ----------------  -----------
amplicon  4/8               3980
shotgun   8/8               3991

detected only by shotgun: Candida (ITS), blaTEM-1, tet(W), mcr-1
```

- Cột amplicon dừng ở 4/8 vì read của nó đến từ một vùng chỉ thị: các dòng nấm và gene kháng thuốc bằng 0 vì không có mồi nào nhắm tới chúng, không phải vì sinh vật vắng mặt.
- Tỉ lệ tính trong từng phương pháp, nên Bacteroides là 46,2% read amplicon và 53,6% read shotgun từ cùng một mẫu, và số bản sao 16S giữa các taxon đẩy con số thứ nhất xa hơn tỉ lệ tế bào.
- Shotgun trải khoảng cùng số read lên gấp đôi số mục tiêu, đó là cái giá về độ sâu khi đặt câu hỏi mức gene bên cạnh câu hỏi phân loại.
- Hai cột vẫn là hai nguồn bằng chứng riêng; cộng chúng lại sẽ trộn một đếm vùng chỉ thị với một đếm toàn quần xã.

Ví dụ đầy đủ: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## Trên nền tảng

Thư viện amplicon được xử lý bằng [nf-core/ampliseq](https://nf-co.re/ampliseq), bao gồm khử nhiễu, phân loại và phân tích đa dạng. Thư viện shotgun đi qua [nf-core/taxprofiler](https://nf-co.re/taxprofiler) để định danh phân loại, và qua quy trình lắp ráp, phân nhóm bin được mô tả ở bài sau. Trên Omicslab, mỗi lần chạy được lưu như một tác vụ cùng tham số và phiên bản cơ sở dữ liệu, để hai loại dữ liệu có thể so sánh về sau mà không phải dựng lại phân tích.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích metagenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Quince C và cộng sự (2017), *Nature Biotechnology* 35(9):833–844 — [doi:10.1038/nbt.3935](https://doi.org/10.1038/nbt.3935)
- Callahan BJ và cộng sự (2016), *Nature Methods* 13(7):581–583 — [doi:10.1038/nmeth.3869](https://doi.org/10.1038/nmeth.3869)
- Bolyen E và cộng sự (2019), *Nature Biotechnology* 37(8):852–857 — [doi:10.1038/s41587-019-0209-9](https://doi.org/10.1038/s41587-019-0209-9)
- Liu YX và cộng sự (2021), *Protein & Cell* 12(5):315–330 — [doi:10.1007/s13238-020-00724-8](https://doi.org/10.1007/s13238-020-00724-8)
