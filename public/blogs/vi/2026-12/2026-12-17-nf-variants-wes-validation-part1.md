---
slug: nf-variants-wes-validation-part1
title: "Kiểm chứng nf-variants trên giải trình tự toàn exome (P1): HG001, HD832 và bộ chuẩn vàng GIAB trên Illumina, MGI và GeneMind"
description: "Phần 1 của loạt bài kiểm chứng nf-variants trên WES: hai mẫu tham chiếu (HG001/NA12878 và HD832) từ ba bộ dữ liệu công khai trên các nền tảng Illumina, MGI và GeneMind, đối chiếu với bộ chuẩn vàng GIAB v4.2.1 và bộ chuẩn Horizon OncoSpan/ddPCR — mỗi bộ dữ liệu có thể và không thể chứng minh điều gì."
tags: [variant, sequencing, article, clinical-genomics]
authors: [vieomics]
image: ./imgs/nf-variants-wes-validation-part1-cover.png
updated: 2026-12-25
citations:
  - https://doi.org/10.3389/fgene.2024.1334075
  - https://db.cngb.org/search/project/CNP0005581/
  - https://db.cngb.org/search/project/CNP0003701/
  - https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792
  - https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789
  - https://doi.org/10.5281/zenodo.23984550
  - https://github.com/felixfan/na12878-wes-benchmark
  - https://www.nist.gov/programs-projects/genome-bottle
---

:::info
`nf-variants` là pipeline của Omicslab chạy phân tích biến thể từ gióng hàng, gọi biến thể, chú giải ACMG/AMP đến báo cáo kết quả trên dữ liệu WES công khai. Pipeline được xây dựng như một pipeline Nextflow tiêu chuẩn, tuân theo các thực hành tốt nhất của Nextflow. Loạt bài tập trung vào whole exome sequencing trên ba nền tảng giải trình tự đoạn ngắn chính đang được dùng phổ biến tại Việt Nam — Illumina, MGI và GeneMind (một lựa chọn mới hơn trên thị trường Việt Nam) — nhằm cho thấy dữ liệu từ các nền tảng này có tính tương đồng cao dưới cùng một quy trình và có thể dùng thay thế cho nhau khi đáp ứng yêu cầu chất lượng.

Khi dữ liệu đầu vào đạt chất lượng và đã có bài báo công bố phân tích, `nf-variants` cũng tái lập được kết quả tương đồng, qua đó thể hiện khả năng kiểm định độc lập đáng tin cậy.

Trong Phần 1, loạt bài tập trung vào ba điểm:

1. **Cách Omicslab tiếp cận kiểm định:** từ dữ liệu đọc thô đến biến thể cuối cùng, trên một quy trình thống nhất với bản dựng tham chiếu được chọn theo từng bộ dữ liệu gốc (GRCh38 cho PRJNA1506792; hg19/GRCh37 cho CNP0005581 và HD832).
2. **Bộ dữ liệu kiểm định phù hợp với nghiên cứu quốc tế:** sử dụng dữ liệu công khai có mã truy cập, bộ chuẩn GIAB v4.2.1 và các tiêu chí đối chiếu được quốc tế sử dụng.
3. **Giới hạn và phạm vi:** chỉ rõ điều mỗi bộ dữ liệu có thể và không thể chứng minh; kết quả chi tiết về độ chính xác và mức đồng thuận được dành cho Phần 2 trở đi.
:::

## 1. Kiểm định pipeline nf-variants ứng dụng trong whole exome sequencing cho giải trình tự đoạn ngắn

Kiểm định một pipeline phân tích chỉ có giá trị khi đứng trên dữ liệu đáng tin cậy và có thước đo rõ ràng từ dữ liệu đầu vào tới danh sách biến thể cuối cùng. Với `nf-variants`, việc kiểm định cần hội đủ dữ liệu công khai có mã truy cập để người đọc tự đối chiếu, bộ chuẩn đối chiếu (truth set) ở nhiều mức độ khắt khe, và các chỉ số định lượng phản ánh độ tin cậy xuyên suốt từ đọc thô, gióng hàng, gọi biến thể đến chú giải.

Không có một dự án đơn lẻ nào so sánh đủ cả ba nền tảng Illumina, MGI và GeneMind trên cùng một thư viện, nên loạt bài dùng ba bộ dữ liệu bổ trợ cho nhau trên cùng một quy trình, với bản dựng hệ gen tham chiếu được chọn theo từng bộ dữ liệu gốc: GRCh38 cho PRJNA1506792 và hg19/GRCh37 cho CNP0005581 và HD832 để bám sát thiết kế của các bài báo gốc, đồng thời chỉ ra giới hạn của từng bộ dữ liệu đối với kết luận có thể rút ra. Cách tiếp cận này gồm 3 tầng kiểm chứng, trình bày dưới đây và trong Hình 1.

![Thiết kế kiểm định ba tầng: bộ chuẩn vàng GIAB, đồng thuận giữa các nền tảng và mẫu khó với QC đầu cuối](./imgs/nf-variants-wes-validation-three-tiers.png)

*Hình 1 — Thiết kế kiểm định ba tầng. Tầng 1 đối chiếu HG001/NA12878 với GIAB v4.2.1; tầng 2 dùng Illumina làm mốc để so sánh MGI và GeneMind; tầng 3 đánh giá mẫu FFPE, biến thể tần suất allele thấp và biến thiên giữa các lần lặp trên HD832, theo dõi chỉ số chất lượng xuyên suốt từ đọc thô đến báo cáo.*

### 1.1 Đối chiếu với bộ chuẩn vàng (truth set) khắt khe

Đánh giá độ chính xác gọi biến thể trên mẫu HG001/NA12878 so với Genome in a Bottle (GIAB) v4.2.1. Việc `nf-variants` tái lập sát kết quả truth set củng cố trực tiếp độ tin cậy của khâu gọi biến thể.

### 1.2 Kiểm chứng mức độ đồng thuận giữa các nền tảng

Dùng Illumina làm mốc đối chiếu thực tế để xem cùng một mẫu trên MGI và GeneMind có cho tập biến thể tương đồng hay không, qua đó đánh giá **tính nhất quán khi chuyển đổi nền tảng**.

:::tip
**Giảm phụ thuộc một nền tảng.** MGI và GeneMind là lựa chọn đáng cân nhắc nhờ **chi phí thấp hơn** và **đã có nhà phân phối tại Việt Nam**. Tuy vậy, **chi phí thấp không thay thế bằng chứng về độ chính xác**: mỗi xét nghiệm vẫn cần được kiểm định trên bộ mẫu và vùng đích dự kiến.
:::

### 1.3 Thử thách trên mẫu khó và chỉ số độ tin cậy đầu cuối

Đánh giá cách pipeline xử lý mẫu FFPE, biến thể tần suất allele thấp và độ biến thiên giữa các lần lặp qua mẫu tham chiếu HD832, đồng thời theo dõi các chỉ số chất lượng từ dữ liệu đầu vào, vùng mục tiêu đến danh sách biến thể cuối cùng để xác định rõ mức độ tin cậy và giới hạn từ chất lượng mẫu hay độ phủ.

Để nắm bối cảnh về WES và những vùng dễ bị bỏ sót qua bước thu giữ, xem thêm bài [WGS và WES](/blogs/wgs-vs-wes); để hiểu đặc điểm từng nhóm máy, xem [So sánh các nền tảng giải trình tự](/blogs/ngs-platforms-comparison).

## 2. Bộ chuẩn vàng GIAB và các bộ dữ liệu HG001

### 2.1 GIAB v4.2.1 cung cấp gì

Genome in a Bottle Consortium xác định các vùng có độ tin cậy cao trên hệ gen HG001/NA12878, nơi nhiều công nghệ và nhiều lệnh gọi biến thể cùng đồng thuận. Bộ chuẩn v4.2.1 được phân phối cho cả GRCh38 và GRCh37/hg19, cung cấp các biến thể chuẩn và các vùng có thể gọi biến thể cần thiết để tính precision, recall và F-score cho biến thể nhỏ. Đây là lý do HG001 là trục chính của loạt bài: một lệnh gọi biến thể được chấm điểm so với một chuẩn được định nghĩa, thay vì so với đầu ra của một bộ gọi biến thể khác.

Cách xây dựng các bộ chuẩn này được điểm lại trong [Nghiên cứu thí điểm GIAB](/blogs/giab-pilot-study-benchmark-development); logic chung của việc đối chiếu pipeline với bộ chuẩn được trình bày trong [Kiểm chuẩn pipeline](/blogs/benchmarking-pipelines).

### 2.2 PRJNA1506792 / SRP723789: HG001 độ sâu cao trên Illumina, MGI và GeneMind

**Những gì hồ sơ công khai báo cáo.** Dự án NCBI SRA này gồm ba lượt chạy HG001 được chuẩn bị bằng Agilent SureSelect V6 và giải trình tự PE150: Illumina NovaSeq 6000 (SRR39986369, 110,4 Gb), MGI DNBSEQ-T7 (SRR39986368, 121,8 Gb) và GeneMind SURFSeq 5000 (SRR39986367, 127,3 Gb). Phần tóm tắt nghiên cứu báo cáo độ sâu trung bình trên vùng đích là 627–742× cho ba lượt chạy, tổng cộng 359,5 Gb, và ba lượt chạy dùng chung một BioSample (SAMN62149305). Một bản phát hành kiểm chuẩn công khai đi kèm trên GitHub và Zenodo (v1.1.0, DOI 10.5281/zenodo.23984550) đánh giá 450 lượt chạy theo độ sâu, bộ gọi biến thể, cài đặt CPU/GPU và bản dựng hệ gen tham chiếu so với GIAB v4.2.1. Theo những gì chúng tôi tìm được tại thời điểm viết bài, bản phát hành này chưa đi kèm một bài báo khoa học đã bình duyệt; mã truy cập và bản phát hành nên được trích dẫn theo đúng tính chất của chúng.

**Loạt bài này sẽ tái lập và mở rộng những gì.** Đây là bộ dữ liệu được dùng đầu tiên để kiểm chuẩn trong loạt bài, và là nguồn dữ liệu MGI duy nhất. Vì các lượt chạy có độ sâu rất cao, loạt bài sẽ trích xuất tập con ở các mức độ sâu mục tiêu — khoảng **100× và 200× cho kiểm chuẩn dòng mầm, khảo sát độ sâu và vị trí khó** — trước khi so sánh giữa các nền tảng. Vì HG001 là mẫu tham chiếu dòng mầm bình thường, phần kiểm chuẩn dòng mầm dùng GIAB v4.2.1; đánh giá biến thể tần suất allele thấp/soma sẽ nằm ở bộ HD832 FFPE (hoặc thí nghiệm spike-in có kiểm soát), không suy ra từ dữ liệu HG001 thuần. Dữ liệu ở độ sâu đầy đủ sẽ được giữ lại để khảo sát theo dải độ sâu và kiểm tra mức đồng thuận tại các vị trí khó. Omicslab sẽ chạy `nf-variants` trên cả ba lượt chạy và báo cáo cả mức đồng thuận với GIAB lẫn mức đồng thuận giữa các nền tảng. Các phần sau sẽ kiểm tra xem hành vi quan sát được trên các tập con này có giữ nguyên trên các bộ dữ liệu thực, không quá sâu hay không.

**Giới hạn.** Ba thư viện được chuẩn bị riêng từ cùng một nguồn DNA, vào các thời điểm khác nhau, bởi Novogene, với kích thước đoạn chèn trung bình 240–255 bp được ghi trong metadata SRA. Khác biệt giữa các nền tảng trong bộ dữ liệu này do đó bao gồm cả ảnh hưởng của bước chuẩn bị thư viện và lịch sử lưu trữ, và không thể được đọc như khác biệt thuần túy của nền tảng. Mỗi nền tảng chỉ có một lượt chạy và không có thư viện lặp.

### 2.3 CNP0005581: HG001 trên năm nền tảng từ một thư viện

**Những gì Sun et al. đã báo cáo.** Sun et al. (2024, *Frontiers in Genetics*) tạo một thư viện Agilent SureSelect V6 từ HG001 rồi chia sang năm nền tảng: GeneMind GenoLab M, SURFSeq 5000 và FASTASeq 300, cùng Illumina NovaSeq 6000 và NextSeq 550. Mã truy cập CNP0005581 gồm mười tệp FASTQ (khoảng 30,58 GB), với độ sâu trung bình được báo cáo khoảng 115–118×. Nhóm tác giả gióng hàng các đoạn đọc lên hg19 và đánh giá năm bộ gọi biến thể so với GIAB v4.2.1 bằng hap.py. Họ báo cáo rằng pipeline phân tích ảnh hưởng đến kết quả nhiều hơn nền tảng giải trình tự; F-score của SNP giữa các nền tảng khá gần nhau (bcftools-mpileup từ 0,8738 đến 0,8856), trong khi F-score của indel thay đổi theo bộ gọi biến thể nhiều hơn (trung bình khoảng 40% với SNVer so với khoảng 76% với Strelka2).

**Loạt bài này sẽ tái lập và mở rộng những gì.** Đây là bộ dữ liệu thực ở độ sâu lâm sàng (không quá sâu) được dùng để kiểm chứng hành vi nền tảng quan sát được trên tập con của bộ dữ liệu độ sâu cao. Đây cũng là so sánh nền tảng sạch nhất trong loạt bài, vì cùng một thư viện được chia sang các thiết bị. Omicslab sẽ xử lý dữ liệu đọc công khai qua `nf-variants` trên hg19/GRCh37 như bài báo gốc và đối chiếu lệnh gọi biến thể với GIAB v4.2.1 (GRCh37), thay vì chỉ dùng các lệnh gọi đã công bố. Loạt bài sẽ báo cáo độ chính xác theo từng nền tảng và mức đồng thuận giữa các nền tảng cho `nf-variants`, đồng thời bổ sung bước chú giải ACMG/AMP và đầu ra báo cáo đầu-cuối mà phân tích gốc chưa đánh giá.

**Giới hạn.** Bộ dữ liệu chỉ có một thư viện, không có lặp sinh học hay lặp kỹ thuật, và không có dữ liệu MGI.

## 3. HD832: mẫu chuẩn u FFPE nằm ngoài GIAB

### 3.1 Những gì Sun et al. đã báo cáo

Mã truy cập thứ hai của Sun et al., CNP0003701, chứa chín lượt chạy WES từ vật liệu tham chiếu HD832 Horizon OncoSpan, một mẫu chuẩn có nguồn gốc từ khối u đã cố định trong formalin và vùi trong paraffin (FFPE), được chuẩn bị bằng Agilent SureSelect V8. Các lượt chạy gồm GeneMind GenoLab M ×4, Illumina NovaSeq 6000 ×4 và Illumina NextSeq 550 ×1, bao gồm hai lần lặp sinh học và các lần lặp kỹ thuật của một thư viện (R2 được giải trình tự lại ba lần trên GenoLab M và NovaSeq 6000). Nhóm tác giả gióng hàng dữ liệu lên hg19 và áp dụng bảy pipeline gọi biến thể. Họ báo cáo rằng SNVer và VarScan2 phát hiện được nhiều biến thể độ tin cậy cao nhất, rằng các lần lặp kỹ thuật đồng thuận tốt hơn các lần lặp sinh học, và rằng nền tảng ảnh hưởng ít hơn pipeline. Bộ chuẩn sẵn có cho HD832 chỉ là một phần: 234 SNP và 23 indel trong vùng đích V8, cộng thêm 24 biến thể được xác nhận bằng ddPCR, với tần suất allele trải từ 1% đến 100%.

### 3.2 Loạt bài này sẽ tái lập và mở rộng những gì

HD832 là phần mở rộng nằm ngoài GIAB chứ không phải một bộ chuẩn dòng mầm thứ hai. Đây cũng là bộ dữ liệu FFPE thực ở độ sâu lâm sàng, không phải bộ dữ liệu quá sâu: phần kiểm chuẩn trên tập con của HG001 độ sâu cao được thực hiện trước, sau đó HD832 kiểm chứng cách pipeline hoạt động trên vật liệu FFPE thực. Omicslab sẽ chạy nhánh FFPE/tumour-only của `nf-variants` trên dữ liệu đọc công khai với tham chiếu hg19/GRCh37 và vùng đích SureSelect V8 hg19 như bài báo gốc, đối chiếu lệnh gọi biến thể với bộ chuẩn Horizon và ddPCR, và lặp lại phép so sánh giữa lặp sinh học với lặp kỹ thuật trên các lượt chạy GeneMind và Illumina. Tần suất allele thấp và bối cảnh FFPE là lý do đưa bộ dữ liệu này vào: nó đưa pipeline vào các điều kiện gần với xét nghiệm khối u lâm sàng hơn HG001.

**Giới hạn.** HD832 là mẫu chuẩn u FFPE, không phải mẫu dòng mầm, và bộ chuẩn của nó chỉ phủ một phần nhỏ của exome. Kết quả từ bộ dữ liệu này không được gộp chung với kết quả GIAB. Thiết kế nền tảng cũng không cân bằng, khi chỉ có một lượt chạy NextSeq 550.

## 4. Từ các phân tích đã công bố đến kiểm chứng nf-variants

### 4.1 Các bộ dữ liệu trong một bảng

| Bộ dữ liệu | Mẫu và thiết kế | Nền tảng | Tham chiếu | Độ sâu | Bộ chuẩn và vai trò | Giới hạn chính |
|---|---|---|---|---|---|---|
| [PRJNA1506792 / SRP723789](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792) | HG001/NA12878; ba thư viện riêng từ một nguồn DNA | Illumina NovaSeq 6000; MGI DNBSEQ-T7; GeneMind SURFSeq 5000 | GRCh38 | 627–742× trung bình trên vùng đích | GIAB v4.2.1 (GRCh38); kiểm chuẩn trước — trích tập con 100×/200× trên ba nền tảng | Thư viện chuẩn bị ở các thời điểm khác nhau; không lặp |
| [CNP0005581](https://db.cngb.org/search/project/CNP0005581/) | HG001/NA12878; một thư viện SureSelect V6 chia sang các nền tảng | GeneMind GenoLab M, SURFSeq 5000, FASTASeq 300; Illumina NovaSeq 6000, NextSeq 550 | hg19/GRCh37 | ~115–118× | GIAB v4.2.1 (GRCh37); kiểm chứng thực ở độ sâu lâm sàng (cùng thư viện, GeneMind vs Illumina) | Một thư viện; không lặp; không có MGI |
| [CNP0003701](https://db.cngb.org/search/project/CNP0003701/) | HD832 OncoSpan FFPE; một thư viện với lặp sinh học và lặp kỹ thuật | GeneMind GenoLab M ×4; Illumina NovaSeq 6000 ×4; Illumina NextSeq 550 ×1 | hg19/GRCh37 | ~118–143× | Horizon OncoSpan + ddPCR (một phần); kiểm chứng FFPE/tumour-only thực và đồng thuận giữa lần lặp | U FFPE; bộ chuẩn một phần; không có MGI |

*Bảng 1 — Tóm tắt ba bộ dữ liệu được dùng trong loạt bài kiểm chứng.*

Trên cả ba dự án, loạt bài bao gồm hai mẫu tham chiếu, ba mã truy cập công khai, 17 lượt chạy, sáu thiết bị và ba hãng nền tảng. Các bộ dữ liệu không gồm dữ liệu đọc dài, và loạt bài này không phải một phép kiểm chuẩn biến thể cấu trúc hay biến thể số bản sao.

### 4.2 Những gì các bài báo đã xác lập — và những gì còn bỏ ngỏ

Các phân tích đã công bố gợi ra ba quan sát làm khung cho công việc này:

- **Tầm ảnh hưởng của pipeline lớn hơn nền tảng:** Sun et al. báo cáo rằng lựa chọn bộ gọi biến thể ảnh hưởng đến kết quả WES nhiều hơn nền tảng giải trình tự đối với các bộ gọi biến thể họ thử; **F-score của SNP gần nhau giữa các nền tảng**, trong khi **F-score của indel nhạy hơn với pipeline**.
- **Đồng thuận giữa các lần lặp:** trong HD832, **các lần lặp kỹ thuật đồng thuận tốt hơn các lần lặp sinh học**.
- **Độ sâu, bộ gọi biến thể và cài đặt:** bản phát hành kiểm chuẩn HG001 độ sâu cao cho thấy **độ sâu, lựa chọn bộ gọi biến thể và cài đặt CPU/GPU ảnh hưởng đến kết quả khi đối chiếu với GIAB v4.2.1**, đồng thời ghi nhận **lưu ý về chuẩn bị thư viện và lưu trữ** đối với so sánh giữa các nền tảng.

| Khía cạnh | Kết quả đã được báo cáo | Điều loạt bài kiểm chứng |
|---|---|---|
| Pipeline so với nền tảng (Sun et al.) | **Pipeline ảnh hưởng nhiều hơn nền tảng**; SNP F-score gần nhau, indel nhạy hơn với bộ gọi biến thể | Một quy trình `nf-variants` thống nhất (với tham chiếu theo bộ dữ liệu gốc) có cho mức đồng thuận tương tự giữa GeneMind, Illumina và MGI? |
| Lặp lại (HD832) | **Lặp kỹ thuật đồng thuận tốt hơn lặp sinh học** | `nf-variants` có giữ được thứ tự này trên nhánh FFPE/tumour-only? |
| Độ sâu và cài đặt (bản kiểm chuẩn HG001) | **Độ sâu, bộ gọi biến thể và CPU/GPU ảnh hưởng đến kết quả** so với GIAB v4.2.1; có **lưu ý về thư viện và lưu trữ** | Ở độ sâu tương đương (100×/200×), `nf-variants` cho kết quả ra sao khi có thêm chú giải và báo cáo? |
| Đầu ra cuối cùng | Các nghiên cứu dừng ở danh sách biến thể và F-score | `nf-variants` bổ sung ACMG/AMP và báo cáo kết quả trong cùng một quy trình |

*Bảng 2 — Tóm tắt các phát hiện đã công bố và khoảng trống mà loạt bài hướng tới.*

Điều còn bỏ ngỏ là `nf-variants` hoạt động thế nào trên các dữ liệu gốc này trong cùng một quy trình thống nhất, với bản dựng tham chiếu phù hợp cho từng bộ dữ liệu (GRCh38 cho PRJNA1506792; hg19/GRCh37 cho CNP0005581 và HD832), giữa cả ba hãng nền tảng bao gồm MGI, ở các độ sâu lâm sàng tương đương, và có cả bước chú giải cùng báo cáo khi phù hợp. Các phần sau của loạt bài sẽ báo cáo những kết quả đó.

### 4.3 Cách Omicslab sẽ tái lập và mở rộng công việc

- **Đầu vào:** xử lý dữ liệu đọc công khai bằng `nf-variants`; với CNP0005581 và HD832 giữ thiết kế hg19/GRCh37 của bài báo gốc, với PRJNA1506792 dùng GRCh38 theo bản kiểm chuẩn công khai.
- **Bản dựng tham chiếu:** dùng bản dựng phù hợp với từng bộ dữ liệu gốc — GRCh38 cho PRJNA1506792; hg19/GRCh37 cho CNP0005581 và HD832 — thay vì áp đặt một bản dựng duy nhất; đối chiếu với GIAB v4.2.1 tương ứng (GRCh38 hoặc GRCh37) và bộ chuẩn Horizon cho HD832.
- **Pipeline:** một quy trình `nf-variants` từ gióng hàng đến chú giải và báo cáo, thay cho nhiều bộ gọi biến thể độc lập trong mỗi nghiên cứu.
- **Giữa các nền tảng:** bổ sung nhánh MGI DNBSEQ-T7 và so sánh ở các độ sâu tương đương — 100× và 200× cho kiểm chuẩn dòng mầm, khảo sát độ sâu và vị trí khó; kiểm chuẩn biến thể tần suất allele thấp/soma thực hiện trên HD832 FFPE (hoặc thí nghiệm spike-in có kiểm soát).
- **Lặp lại:** lặp lại phép so sánh giữa lặp sinh học và lặp kỹ thuật trên HD832 với `nf-variants`.
- **Đầu ra:** bổ sung phân loại ACMG/AMP và báo cáo kết quả khi phù hợp, bên cạnh độ chính xác lệnh gọi biến thể và F-score.

### 4.4 Giới hạn và lộ trình

Loạt bài này giới hạn ở phân tích biến thể nhỏ trên WES đọc ngắn. Loạt bài không tạo dữ liệu ướt mới, và các đoạn đọc gốc do các nhóm khác tạo ra. Mọi so sánh nền tảng từ các bộ dữ liệu CNP đều chịu ảnh hưởng của các giới hạn thiết kế nêu trên, còn bộ dữ liệu độ sâu cao có nền tảng đi liền với bước chuẩn bị thư viện và lịch sử lưu trữ. Kết quả sẽ được báo cáo kèm theo các giới hạn đó.

Các phần tiếp theo theo trình tự: **Phần 2** kiểm chuẩn tập con của HG001 độ sâu cao trên GRCh38 ở 100×/200× trên Illumina, MGI và GeneMind; **Phần 3** kiểm chứng bộ HG001 cùng thư viện trên hg19/GRCh37, chia giữa GeneMind và Illumina, ở độ sâu lâm sàng thực; và **Phần 4** kiểm chứng trên bộ HD832 FFPE hg19/GRCh37 thực cùng mức đồng thuận giữa các lần lặp.

:::info
**Đánh giá nf-variants trên panel của bạn.** `nf-variants` đã sẵn sàng để đánh giá và triển khai. [Liên hệ](/contact) để trao đổi về vùng đích của panel, bộ gen tham chiếu và bộ kiểm chứng. Về tổng quan pipeline, xem [nf-variants](/blogs/nf-variants).
:::

## Tài liệu tham khảo

- Sun Y, Zhao X, Fan X, Wang M, Li C, Liu Y, Wu P, Yan Q, Sun L. Assessing the impact of sequencing platforms and analytical pipelines on whole-exome sequencing. *Frontiers in Genetics.* 2024;15:1334075. [doi:10.3389/fgene.2024.1334075](https://doi.org/10.3389/fgene.2024.1334075)
- China National GeneBank DataBase (CNGBdb). Các dự án WES CNP0005581 và CNP0003701. [CNP0005581](https://db.cngb.org/search/project/CNP0005581/), [CNP0003701](https://db.cngb.org/search/project/CNP0003701/)
- NCBI. BioProject PRJNA1506792 và nghiên cứu SRA SRP723789: giải trình tự toàn exome độ sâu cao của NA12878 (HG001) trên ba nền tảng giải trình tự. [BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1506792), [SRA](https://www.ncbi.nlm.nih.gov/sra/?term=SRP723789)
- na12878-wes-benchmark (v1.1.0). Reproducible germline variant-calling benchmark: deep WES of NA12878 (HG001) on three platforms from one DNA aliquot. Zenodo. [doi:10.5281/zenodo.23984550](https://doi.org/10.5281/zenodo.23984550)
- Kho mã GitHub cho bản kiểm chuẩn WES NA12878: mã phân tích và kết quả đã xử lý. [github.com/felixfan/na12878-wes-benchmark](https://github.com/felixfan/na12878-wes-benchmark)
- National Institute of Standards and Technology. Genome in a Bottle. [nist.gov/programs-projects/genome-bottle](https://www.nist.gov/programs-projects/genome-bottle)
