---
slug: pa-st1971-genome-amr-analysis
title: "Giải mã genome của Pseudomonas aeruginosa ST1971: Thực hành phân tích kháng kháng sinh bằng tin sinh học"
description: "Một chủng Pseudomonas aeruginosa XDR phân lập từ nước tiểu của bệnh nhân tại Hà Nội: genome 6,59 Mb, 18 gene kháng thuốc, cụm tmexCD2–toprJ2 kẹp giữa hai vùng prophage. Bài viết đi qua cách dựng lại genome hoàn chỉnh bằng hybrid sequencing, cách đọc dữ liệu để hiểu vì sao chủng này nguy cơ cao, và cách chạy quy trình ở quy mô hàng nghìn mẫu."
authors: [vieomics]
tags: [genomics, platform, article, custom-solutions, sequencing]
image: ./imgs/pa-st1971-genome-amr-cover.jpg
citations:
  - "https://doi.org/10.1016/j.jgar.2026.03.007"
  - "https://doi.org/10.1038/s41598-021-91456-0"
  - "https://doi.org/10.1093/nar/gkac920"
  - "https://doi.org/10.1093/infdis/jiab398"
---

:::info
**Một bảng kháng sinh đồ gần như không còn lựa chọn, một chủng XDR ở Hà Nội, và một câu hỏi mà đĩa giấy tẩm kháng sinh không thể trả lời: chủng này là ai, và nó có thể đi tới đâu?** Bài viết đi theo cách một genome hoàn chỉnh được dựng lại và đọc, để trả lời hai câu hỏi đó.

Đây là thảo luận phương pháp, không phải kết luận lâm sàng.
:::

## Một chủng đa kháng tại Hà Nội

Kháng kháng sinh là một trong những thách thức lớn nhất của y học hiện đại. Khi một chủng vi khuẩn kháng đồng thời nhiều nhóm kháng sinh, lựa chọn điều trị thu hẹp rất nhanh — và mỗi ca nhiễm như vậy thường là điểm cuối của một chuỗi lan truyền dài hơn nhiều so với những gì phòng xét nghiệm ghi nhận được.

Năm 2026, một nghiên cứu đăng trên *Journal of Global Antimicrobial Resistance* mô tả chủng *Pseudomonas aeruginosa* ST1971 mang kiểu hình kháng thuốc diện rộng (XDR), phân lập từ mẫu nước tiểu của một bệnh nhân tại Hà Nội ([Nguyen và cộng sự, 2026](https://doi.org/10.1016/j.jgar.2026.03.007)). Trước đó, ST1971 được biết đến như một dòng nguy cơ cao chủ yếu tại Trung Quốc; theo nhóm tác giả, đây là ghi nhận đầu tiên của dòng này tại Việt Nam. Từ đây, câu hỏi đặt ra không chỉ là chủng vi khuẩn này kháng thuốc gì, mà còn là nó đã xuất hiện và đi tới đây bằng con đường nào.

Bộ genome được công bố là một nhiễm sắc thể vòng hoàn chỉnh, kích thước 6,59 Mb với hàm lượng GC 66,17%. Bên trong đó hội tụ hàng loạt yếu tố đáng chú ý:

- **18 gene kháng thuốc thu nhận**, tiêu biểu như `blaPDC-142`, `blaPME-1` và `blaOXA-395`.
- **Các đột biến điểm** liên quan đến tình trạng kháng colistin, carbapenem và fluoroquinolone.
- **Cụm `tmexCD2–toprJ2`**, một hệ bơm đẩy kháng sinh giúp vi khuẩn tống thuốc ra ngoài.

![Bản đồ nhiễm sắc thể tròn của chủng 71, kèm vùng tmexCD2–toprJ2 nằm giữa các yếu tố di động và tàn dư prophage](./imgs/pa-st1971-paper-fig2.jpg)

*Hình 1 — Bản đồ nhiễm sắc thể tròn 6,59 Mb của chủng 71 và vùng `tmexCD2–toprJ2`, với các yếu tố di động và tàn dư prophage hai bên. Nguồn: Nguyen và cộng sự (2026), Fig. 2.*

Điểm đặc biệt nhất nằm ở vị trí của cụm `tmexCD2–toprJ2`: nó nằm kẹp giữa hai vùng prophage trên nhiễm sắc thể — một bên là Bacteriophage Lily (`NC_028841`) và bên kia là Escherichia phage `vB_EcoM-ep3` (`NC_025439`).

Cách sắp xếp này mở ra một giả thuyết thú vị: khi gene kháng thuốc nằm sát các yếu tố di truyền có khả năng dịch chuyển, bacteriophage có thể đóng vai trò như một con đường phát tán, bên cạnh những tác nhân quen thuộc hơn như plasmid hay transposon. Dù vậy, đây vẫn chỉ là giả thuyết chứ chưa phải kết luận. Từ một bộ genome đơn lẻ, chưa thể khẳng định gene kháng thuốc đã thực sự được vận chuyển qua phage hay chỉ tình cờ nằm cạnh tàn dư của chúng; tương tự, một ca phân lập duy nhất cũng chưa đủ để kết luận về đường lây truyền xuyên biên giới giữa hai quốc gia.

## Từ dữ liệu đọc thô đến hệ gen, và câu chuyện dịch tễ

Nghiên cứu kết hợp hai nền tảng giải trình tự: Illumina NovaSeq cung cấp các đoạn đọc ngắn (short-read) có độ chính xác cao, còn Oxford Nanopore MinION tạo ra các đoạn đọc dài (long-read) giúp vượt qua các vùng lặp và cấu trúc phức tạp. Hai nguồn dữ liệu này được phối hợp bằng phương pháp lắp ráp lai (hybrid assembly) thông qua công cụ Unicycler để dựng nên một nhiễm sắc thể vòng hoàn chỉnh. Các bước phân tích tiếp theo bao gồm:

- **Kiểm soát chất lượng** — lọc bỏ adapter và các đoạn đọc chất lượng thấp.
- **Đánh giá hệ gen** — CheckM và QUAST.
- **Chú giải gene** — Bakta, sau đó phân loại chức năng bằng COGclassifier.
- **Kháng kháng sinh** — CARD-RGI và AMRFinderPlus.
- **Yếu tố độc lực** — tra cứu trên cơ sở dữ liệu VFDB.
- **Yếu tố di truyền di động** — MobileElementFinder và PHASTER.
- **So sánh hệ gen** — chỉ số tương đồng ANI và phân tích đa hình đơn nucleotide vùng lõi (core-genome SNP).

Đó là toàn bộ quy trình trên lý thuyết. Tuy nhiên, có một chi tiết quyết định phần nào của nghiên cứu có thể tái hiện được: dữ liệu công bố chỉ bao gồm trình tự nhiễm sắc thể đã lắp ráp hoàn chỉnh chứ không có dữ liệu đọc thô (raw reads). Truy vấn trên ENA và SRA đối với BioProject PRJNA1285411 vào ngày 18/11/2026 không trả về bất kỳ lượt chạy (run) nào. Việc thiếu vắng tệp FASTQ công khai đồng nghĩa với việc không thể thực hiện lại quá trình lắp ráp lai từ đầu. Bù lại, các phân tích về gene kháng thuốc, định type (MLST) và độc lực hoàn toàn có thể chạy lại trên trình tự hệ gen đã công bố, bởi các công cụ này chỉ cần đầu vào là trình tự nucleotide hoặc protein.

Đây cũng là cách trực diện nhất để kiểm chứng kết quả của một công bố khoa học: tải bộ nhiễm sắc thể công khai, chạy đúng bộ công cụ cùng phiên bản cơ sở dữ liệu tương ứng, rồi đối chiếu từng thông số.

| Hạng mục | Báo cáo gốc | Chạy lại trên hệ gen công khai |
| --- | --- | --- |
| Kích thước hệ gen | 6.589.538 bp | 6.589.538 bp |
| Sequence type | ST1971 | ST1971 |
| Gene thu nhận được nêu tên | `blaPDC-142`, `blaPME-1`, `blaOXA-395` | Khớp cả ba gene |
| Số lượng gene kháng thuốc | 18 gene thu nhận | 23 ký hiệu (gồm 4 đột biến điểm; còn 19 nếu chỉ tính gene) |
| Cụm `tmexCD2–toprJ2` | Có | `tmexC`, `tmexD2`, `toprJ` |
| Đột biến liên quan colistin | 10 biến thể | `pmrB_V15I` (non-wildtype) |
| CARD ARO | Không báo cáo | 62 |
| Yếu tố độc lực VFDB | 213 | 265 gene |

*Bảng 1 — Cùng một hệ gen, hai cách đếm. Nguồn: `pa-st1971-amr-reanalysis/manifests/paper_comparison.tsv`.*

Sự chênh lệch giữa con số 18 và 19 thực chất không hề mâu thuẫn. Trong 19 ký hiệu gene được ghi nhận, có sự xuất hiện của `blaKBL` với nhãn `PARTIALP` — tức chỉ khớp một phần trình tự. Nếu loại bỏ kết quả khớp một phần này, con số sẽ về đúng 18 như báo cáo gốc. Cả hai kết quả đều chính xác theo quy tắc lọc riêng của từng cách chạy; điều quan trọng cần minh bạch khi báo cáo chính là quy tắc đếm chứ không chỉ là con số cuối cùng. Việc cố tình hạ ngưỡng thông số chỉ để ép ra con số 18 là cách nhanh nhất làm sai lệch một dữ liệu vốn dĩ đã khớp.

Ba điểm khác biệt còn lại trong bảng cũng cần được đặt vào đúng ngữ cảnh để lý giải:

- **Nhãn `PARTIALP`** cho thấy trình tự chỉ phủ một phần của gene — nguyên nhân có thể do đoạn lắp ráp (contig) bị ngắt quãng hoặc đó là một gene giả (pseudogene). Để xác định chính xác, bắt buộc phải kiểm tra ngược lại dữ liệu đọc thô, tương tự trường hợp ba gene `blaNDM` tưởng như bị mất đoạn trên bản lắp ráp nhưng dữ liệu đọc thô lại cho thấy một yếu tố thuộc họ IS26 chèn ngay phía trước ([bài phân tích blaNDM](/blogs/bla-ndm-on-omicslab)).
- **Con số 62 từ CARD** cao hơn hẳn mức 18 vì cơ sở dữ liệu CARD thống kê cả các hệ thống bơm đẩy kháng sinh nội tại đặc trưng của loài, chứ không giới hạn ở các gene kháng thuốc thu nhận từ bên ngoài.
- **Chênh lệch 265 so với 213 ở VFDB** phần lớn bắt nguồn từ việc sử dụng phiên bản cơ sở dữ liệu VFDB mới hơn, kết hợp với cách công cụ ABRicate đếm tổng số vị trí khớp thay vì gộp theo số lượng gene duy nhất; chi tiết cách đọc các nhóm kết quả này được giải thích rõ hơn trong bài [Phát hiện gene kháng kháng sinh từ bộ genome đã lắp ráp](/blogs/amr-gene-detection).

Bên cạnh việc đối chiếu, cũng cần làm rõ những phần không thể tái hiện — đây là giới hạn khách quan từ dữ liệu được chia sẻ chứ không phải hạn chế của công cụ phân tích:

| Nhóm phân tích | Khả năng tái hiện | Lý do |
| --- | --- | --- |
| Lắp ráp lai Illumina + Nanopore | Không | Dữ liệu đọc thô không được công khai |
| QC read, CheckM, QUAST | Không | Yêu cầu dữ liệu đọc thô đầu vào |
| Bakta và COGclassifier | Tùy chọn | Mặc định sử dụng sẵn bản chú giải GenBank của nhóm tác giả |
| AMRFinderPlus, CARD-RGI, MLST, VFDB | Có | Chỉ cần trình tự nucleotide hoặc protein đã lắp ráp |
| MobileElementFinder, PHASTER | Không | Nằm ngoài phạm vi phân tích đơn hệ gen tại đây |
| ANI, core-genome SNP | Không | Cần tập hợp nhiều hệ gen và dữ liệu đọc thô (cho 12 chủng chỉ có mã SRR) |

*Bảng 2 — Mức độ khả thi khi tái hiện phân tích từ dữ liệu công khai.*

Góc nhìn dịch tễ học nằm ở nhóm phân tích cuối cùng. Nhóm tác giả gốc đã so sánh 25 hệ gen ST1971, xác định được sáu cụm có độ tương đồng ANI đạt 99,90–99,99%, đồng thời phân tích core-genome SNP cho thấy chủng phân lập tại Việt Nam chỉ cách các chủng từ Trung Quốc khoảng 34–57 SNP. Những chỉ số này phản ánh mức độ gần gũi về mặt di truyền giữa các chủng, chứ tự thân chúng không chỉ ra chiều hướng lây lan — và bản thân bài báo gốc cũng không đưa ra kết luận về hướng lây. Khoảng cách 34–57 SNP ủng hộ giả thuyết các chủng này có chung một tổ tiên gần đây, nhưng để trả lời câu hỏi "nguồn lây từ đâu tới", giới nghiên cứu cần bổ sung dữ liệu thu thập mẫu theo chuỗi thời gian và phân bố địa lý chi tiết hơn.

Bài báo gốc có Fig 1 gồm hai phần: 1A là ANI của 25 hệ gen, 1B là heatmap gene kháng thuốc của 25 hệ gen; Fig 2 là bản đồ nhiễm sắc thể tròn ở trên. Fig 1B có đủ 25 hàng, trong đó 12 hệ gen chỉ công bố read thô.

![Fig. 1 của bài báo: heatmap ANI (trái) và heatmap gene kháng thuốc (phải) của 25 hệ gen ST1971](./imgs/pa-st1971-paper-fig1.jpg)

*Hình 2 — Fig. 1 của bài báo: ANI (trái) và gene kháng thuốc (phải) của 25 hệ gen. Nguồn: Nguyen và cộng sự (2026), Fig. 1.*

Ở 13 hệ gen có bản lắp ráp công khai, bức tranh thu hẹp lại nhưng giữ nguyên hình dạng.

Số lượng bản sao gene kháng thuốc trên mỗi hệ gen dao động từ 12 đến 28; trong đó sáu hệ gen dừng ở mức 12, còn chủng tại Hà Nội mang tới 21 bản sao. Có 10 gene hiện diện đồng loạt ở cả 13 hệ gen, tạo nên bộ khung kháng thuốc cốt lõi (core resistome) của nhóm dòng này. Riêng cụm `tmexCD–toprJ` — tâm điểm khiến chủng tại Hà Nội được chú ý — chỉ xuất hiện ở 2/13 hệ gen, và mang hai tổ hợp allele khác nhau: chủng tại Hà Nội mang `tmexC`, `tmexD2`, `toprJ`, trong khi một hệ gen từ Trung Quốc lại mang `tmexC3`, `tmexD3`, `toprJ1`. Nếu xét khắt khe theo đúng tên allele cụ thể (`tmexCD2–toprJ2`), tỷ lệ này chỉ là 1/13. Heatmap gene kháng thuốc của 13 hệ gen — bản dựng lại dạng Fig 1B — nằm ở phần Thực hành.

Rõ ràng, ngay cả khi cùng một loài và chung một sequence type, đặc điểm di truyền của các chủng vẫn có những khác biệt đáng kể. Sự hiện diện của một gene kháng thuốc không phải là đặc tính cố định của cả loài, mà là dấu ấn riêng của từng hệ gen cụ thể — gắn liền với hệ sinh thái các yếu tố di truyền di động mà nó mang theo.

Đọc đến đây, điều đáng chú ý không chỉ là danh sách gene. Một genome vi khuẩn là một văn bản bị viết đè nhiều lần: có đoạn do tổ tiên để lại, có đoạn du nhập từ loài khác, có đoạn là xác phage nằm im trong nhiễm sắc thể. Nhìn theo cách đó, một ca bệnh ở Hà Nội và một dòng vi khuẩn cách nó 34–57 SNP không phải hai câu chuyện rời rạc, mà là hai trang của cùng một cuốn sách; và tin sinh học là cách đọc cuốn sách ấy bằng dữ liệu.

**Mười hai hệ gen còn lại đang chờ lắp ráp.** Fig 1B của bài báo có 25 hệ gen; 12 hệ gen trong đó chỉ công bố read thô, không có FASTA, nên chưa thể nằm trên heatmap:

```text
SRR19860581  SRR19860580  SRR18959489  SRR19860452
SRR18959485  SRR18959490  SRR19860462  SRR19859522
SRR19860415  SRR18959434  SRR18959386  SRR18959387
```

Lắp ráp 12 bộ read này là phần còn thiếu để heatmap đủ 25 hàng và so sánh trực tiếp với Fig 1B. Trên nền tảng, đó là một samplesheet 12 dòng chạy qua `nf-core/bacass`; khi có FASTA, chỉ cần thêm 12 hàng vào `results/heatmap/genomes.tsv` rồi chạy lại `plot_heatmap.py`, vì quy trình đã viết dạng vòng lặp theo manifest. Đây cũng là ví dụ rõ nhất cho việc dữ liệu công khai chưa đủ: một bài báo có thể công bố kết luận mà không công bố dữ liệu thô, và phần việc còn lại trở thành một bài toán lắp ráp.

## Thực hành

Toàn bộ phần tái phân tích đã được đóng gói thành một giải pháp có thể thực thi trực tiếp: công cụ `pixi` quản lý sáu môi trường tách biệt với các phiên bản phần mềm được khóa chặt, từng bước xử lý đều là các tệp lệnh Bash hoặc Python tường minh, và toàn bộ bảng biểu đối chiếu được lưu trữ gọn gàng trong thư mục `manifests/`.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/pa-st1971-amr-reanalysis
pixi install --all
bash bin/run_all.sh
```

**Đầu vào**

- Hệ gen công khai `CP196749.1` (FASTA 6,4 MB, kèm bản GenBank 16 MB) — `bin/01_download_genome.sh` tải và kiểm tra MD5.
- Cơ sở dữ liệu AMRFinderPlus 2025-07-16.1 và CARD 4.0.2, lấy từ workspace công khai của Omicslab; nếu không có `omx`, script tự lùi về lệnh tải gốc.
- Một máy 8 CPU, hoặc một workspace trên nền tảng nếu muốn chạy không cần cài đặt.

**Các bước**

1. `pixi install --all` — dựng sáu môi trường tách biệt, mỗi môi trường ghim đúng phiên bản công cụ.
2. `bash bin/00_stage_databases.sh` — đưa AMRFinderPlus và CARD từ workspace vào `db/`, ghi lại phiên bản đã dùng.
3. `bash bin/01_download_genome.sh` — tải nhiễm sắc thể và bản GenBank, kiểm tra MD5 trước khi phân tích.
4. `bash bin/run_all.sh` — chạy lần lượt QC, chú giải, MLST, AMRFinderPlus, CARD-RGI, VFDB, tổng hợp kết quả và vẽ hình.
5. Đọc `results/summary.md` để xem bảng tổng hợp, rồi đối chiếu `manifests/paper_comparison.tsv` với báo cáo gốc.

**Đầu ra dự kiến**

```text
results/
├── qc/seqkit_stats.tsv          kích thước, GC, gap
├── mlst/mlst.tsv                sequence type
├── amrfinder/amrfinder.tsv      gene kháng thuốc và đột biến điểm
├── rgi/strain71.txt             đối chiếu CARD
├── virulence/vfdb.tsv           yếu tố độc lực
├── figures/amr_gene_map.png     bản đồ gene trên nhiễm sắc thể
└── summary.md                   bảng tổng hợp
manifests/paper_comparison.tsv   đối chiếu từng thông số với báo cáo gốc
```

Ba hình dưới đây là đầu ra đã commit trong giải pháp, dùng đúng dữ liệu của lần chạy này.

![Bản đồ gene kháng thuốc thu nhận trên nhiễm sắc thể 6,59 Mb](./imgs/pa-st1971-amr-gene-map.png)

*Hình 3 — Vị trí các gene kháng thuốc thu nhận và bốn đột biến điểm trên nhiễm sắc thể 6,59 Mb; cụm `tmexC`–`tmexD2`–`toprJ` nằm quanh 1,47 Mb. Nguồn: `results/figures/amr_gene_map.png`.*

![Số bản sao gene kháng thuốc của chủng 71, chia theo lớp kháng sinh](./imgs/pa-st1971-amr-classes.png)

*Hình 4 — Số bản sao gene kháng thuốc của chủng 71, chia theo lớp kháng sinh. Nguồn: `results/figures/amr_classes.png`.*

![Heatmap gene kháng thuốc của 13 hệ gen ST1971, hàng sắp theo hồ sơ gene, cột nhóm theo lớp kháng sinh](./imgs/pa-st1971-arg-heatmap.png)

*Hình 5 — Gene kháng thuốc thu nhận của 13 hệ gen ST1971: bản dựng lại dạng Fig 1B, nhưng chỉ với 13 hệ gen có bản lắp ráp công khai. Hàng sắp theo hồ sơ gene, cột nhóm theo lớp kháng sinh, thang màu là số bản sao (0–3, chặn ở 3). Nguồn: `results/heatmap/arg_heatmap.png`, AMRFinderPlus 4.0.19, cơ sở dữ liệu 2025-07-16.1.*

Trên một hệ thống 8 CPU, khi môi trường và cơ sở dữ liệu đã được thiết lập sẵn, toàn bộ quá trình chạy chỉ mất vài phút. Các cơ sở dữ liệu như AMRFinderPlus và CARD được trích xuất trực tiếp từ không gian làm việc (workspace) công khai của Omicslab nên không cần tải lại từ nguồn gốc; trường hợp chạy độc lập trên máy cá nhân, mã nguồn sẽ tự động chuyển sang phương án tải từ máy chủ gốc. Hướng dẫn chi tiết từng bước được trình bày đầy đủ trong tệp `README.md` của kho lưu trữ.

Với quy mô một chủng đơn lẻ, chi phí tính toán gần như không đáng kể. Chẳng hạn, một tác vụ tương đương chạy quy trình `nf-core/bacass` (với cấu hình `test_full`) trên hạ tầng 16 CPU, 32 GB RAM và 100 GB lưu trữ tiêu tốn 19 phút với tổng chi phí chỉ **3.184 VND** — bao gồm 2.841 VND phí tài nguyên tính toán (compute) và 343 VND phí nền tảng ([chi tiết tại bài ghi lại lần chạy](/blogs/bacass-test-full-19-minutes)). Đây là số liệu thực tế của một lượt chạy cụ thể chứ không phải bảng báo giá cố định, nhưng nó phản ánh rõ một thực tế về quy mô chi phí: năng lực tính toán không phải là rào cản tốn kém nhất. Phần chi phí cố định và đáng kể nhất thực chất nằm ở khâu thu thập dữ liệu, duy trì cơ sở dữ liệu và thời gian của nhân sự nghiên cứu.

Tuy nhiên, khi mở rộng lên quy mô giám sát dịch tễ — hàng nghìn hệ gen đơn lẻ hoặc hàng nghìn mẫu metagenome nếu mục tiêu là khảo sát cả quần xã vi sinh vật — bài toán khó sẽ dịch chuyển từ phân tích chuyên môn sang vận hành hệ thống: cài đặt đồng bộ phiên bản công cụ, quản lý cơ sở dữ liệu, phân bổ tài nguyên cho từng lô (batch) và lưu vết đầy đủ để đảm bảo khả năng tái lập. Đây chính là phần việc mà nền tảng công khai đảm nhận thay; trong khi đó, việc đặt câu hỏi khoa học, diễn giải kết quả và kiểm chứng sinh học vẫn thuộc về nhóm nghiên cứu.

Để đảm bảo một tập dữ liệu lớn (cohort) có thể tái hiện trọn vẹn kết quả bất cứ lúc nào, quy trình vận hành cần hội tụ đủ ba yếu tố cốt lõi:

1. **Quản lý lô (batch) và hệ thống LIMS/Cohort.** Các mẫu được gom nhóm theo từng cohort, bảng danh sách mẫu (samplesheet) được khởi tạo tự động và quy trình phân tích tự động kích hoạt dựa trên cấu hình đã lưu. Chẳng hạn, 1.200 mẫu có thể chia thành 1.200 batch, mỗi batch một mẫu, dùng chung một cấu hình chuẩn (manifest); các batch chạy song song khi còn tài nguyên. Con số 1.200 ở đây là phép nhân quy mô từ một lần chạy đơn lẻ, không phải cam kết cứng nhắc về thời gian hoàn tất.
2. **Tệp cấu hình chuẩn (manifest) cho từng lô.** Manifest lưu trữ toàn bộ thông tin về phiên bản pipeline, tham số chạy, cấu hình tài nguyên và đường dẫn dữ liệu — đây chính là bằng chứng kỹ thuật mà người phản biện cần để tái hiện chính xác kết quả đó.
3. **Thống nhất một quy tắc đếm cho toàn bộ cohort.** Nếu lô đầu tiên ghi nhận 19 gene nhưng lô sau chỉ báo 18 chỉ vì một kết quả khớp một phần (`PARTIALP`) bị loại bỏ, sự chênh lệch này không hề mang ý nghĩa sinh học. Do đó, quy tắc đếm, phiên bản cơ sở dữ liệu và ngưỡng lọc bắt buộc phải được khóa cứng trong tệp manifest, thay vì phụ thuộc vào thao tác hay trí nhớ của người vận hành.

![Sơ đồ: mỗi mẫu là một batch, các batch chạy cùng lúc trên GreenNode, dấu … là các batch còn lại xếp hàng](./imgs/pa-st1971-platform-job.png)

*Hình 6 — Mỗi mẫu là một batch, kích thước batch bằng 1. Các batch chạy cùng lúc trên GreenNode (mẫu 01, 02 … 11, 12); dấu … là các batch còn lại, được khởi chạy khi tài nguyên trống. Mỗi batch đọc mẫu của mình từ bucket và ghi kết quả trở lại. Biểu mẫu và manifest thay cho một câu lệnh, bucket thay cho đĩa cục bộ. Sơ đồ: Omicslab.*

Đọc sơ đồ theo ba bước: biểu mẫu chọn pipeline, tag và tài nguyên; bucket giữ dữ liệu vào và kết quả ra; mỗi mẫu vào một batch riêng, và các batch chạy song song trên GreenNode, mỗi batch ghi kết quả vào `analysis/<mẫu>/`. Không có hàng đợi để quản, không có đường dẫn mount phải giữ khớp, và không phải cài container.

Trên nền tảng Omicslab, quy trình `nf-core/bacass` đảm nhận khâu lắp ráp và chú giải hệ gen, còn `nf-core/funcscan` thực hiện sàng lọc gene kháng thuốc và yếu tố độc lực. Toàn bộ cơ sở dữ liệu và môi trường đóng gói (container) đều được gắn nhãn phiên bản (tag) cố định, đảm bảo việc chạy lại cùng một tag luôn gọi đúng bộ công cụ ban đầu. Nếu chưa quen thuộc với hệ sinh thái nf-core và Nextflow, người dùng có thể tham khảo bài [Cách chạy pipeline nf-core trên nền tảng Omicslab](/blogs/how-to-run-nf-core-pipelines-on-omicslab) để nắm vững các khái niệm nền tảng trước khi bắt tay vào thao tác.

:::note
**Lưu ý về bảo mật dữ liệu.** Dữ liệu di truyền của người và dữ liệu bệnh án lâm sàng không thuộc phạm vi xử lý của nền tảng công khai. Đối với các loại dữ liệu nhạy cảm này, giải pháp phù hợp là triển khai hệ thống tự vận hành ngay trên hạ tầng nội bộ của đơn vị nghiên cứu (chi tiết xem tại [Giải pháp tùy chỉnh](/solutions/custom-solutions)).
:::

:::note
**Cần tư vấn?** Một nghiên cứu như thế này vẫn cần khá nhiều công sức phân tích tùy chỉnh: lắp ráp 12 bộ read còn thiếu, chọn lại ngưỡng và phiên bản cơ sở dữ liệu cho từng câu hỏi, đối chiếu với dữ liệu lâm sàng, và diễn giải kết quả thành một kết luận dùng được. Omicslab có thể tư vấn và nhận phần việc đó. Gửi số mẫu, loại dữ liệu và câu hỏi nghiên cứu tới [contact@omicslab.io](mailto:contact@omicslab.io) hoặc qua [trang liên hệ](/contact) để trao đổi phạm vi trước khi bắt đầu.
:::

## Tài liệu tham khảo

- Nguyen QH, Nguyen TS, Tran TTT và cộng sự (2026), *Journal of Global Antimicrobial Resistance* 48:127–130 — [doi:10.1016/j.jgar.2026.03.007](https://doi.org/10.1016/j.jgar.2026.03.007)
- Feldgarden M và cộng sự (2021), *Scientific Reports* 11(1):12728 — [doi:10.1038/s41598-021-91456-0](https://doi.org/10.1038/s41598-021-91456-0)
- Alcock BP và cộng sự (2023), *Nucleic Acids Research* 51(D1):D690–D699 — [doi:10.1093/nar/gkac920](https://doi.org/10.1093/nar/gkac920)
- Pereira-Dias J và cộng sự (2021), *The Journal of Infectious Diseases* 224(Suppl 7):S840–S847 — [doi:10.1093/infdis/jiab398](https://doi.org/10.1093/infdis/jiab398)
- `pa-st1971-amr-reanalysis` — [github.com/vieomics/solutions/tree/main/pa-st1971-amr-reanalysis](https://github.com/vieomics/solutions/tree/main/pa-st1971-amr-reanalysis)
- `nf-core/bacass` — [nf-co.re/bacass](https://nf-co.re/bacass); `nf-core/funcscan` — [nf-co.re/funcscan](https://nf-co.re/funcscan)
- Ảnh bìa: [Scientist with a Petri dish](https://commons.wikimedia.org/wiki/File:Scientist_with_a_Petri_dish_(Unsplash).jpg) — Drew Hays, Wikimedia Commons, CC0
