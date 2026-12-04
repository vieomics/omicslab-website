---
slug: read-quality-control-fastqc
title: "Kiểm soát chất lượng ở mức đọc với FastQC: cần xem gì trước khi căn chỉnh"
description: "Chất lượng theo từng base, hàm lượng adapter, mức trùng lặp và các trình tự xuất hiện quá mức mô tả chính các đọc. Cách đọc báo cáo FastQC trước khi căn chỉnh, và khi nào một cảnh báo không phải là vấn đề."
authors: [vieomics]
tags: [sequencing, article]
image: ./imgs/read-quality-control-fastqc-cover.jpg
---

:::info
Kiểm soát chất lượng ở mức đọc đặt một câu hỏi hẹp: các đọc này có giống với thứ mà thư viện và lần chạy được kỳ vọng tạo ra hay không? FastQC trả lời bằng một tập tóm tắt — chất lượng theo từng base, phân bố GC, mức trùng lặp, hàm lượng adapter, các trình tự xuất hiện quá mức — và để việc diễn giải cho người phân tích. Chạy bước này trước căn chỉnh rẻ hơn chẩn đoán một lần căn chỉnh thất bại về sau, và nó tách được vấn đề đến từ mẫu, từ thư viện và từ thiết bị.
:::

## Vì sao kiểm soát ở mức đọc đi trước

Adapter, đuôi chất lượng thấp, nhiễm và thư viện lệch đều lan vào căn chỉnh, lắp ráp và gọi biến thể. Một số sửa được bằng cắt tỉa; số khác nghĩa là phải làm lại thư viện, và không bước nào phía sau cứu được. Kiểm tra ở mức đọc trước khi căn chỉnh phân tách hai trường hợp này khi vẫn còn khả năng chạy lại.

## Những module thay đổi quyết định

Chất lượng theo từng base cho thấy độ chính xác thay đổi thế nào dọc theo đọc ([điểm chất lượng Phred nghĩa là gì](/blogs/phred-quality-scores)). Giảm nhẹ về phía đầu 3′ là bình thường ([vì sao chất lượng giảm ở đầu 3′](/blogs/three-prime-quality-drop)); giảm mạnh ngay từ đầu đọc thường chỉ ra việc đọc xuyên qua adapter hoặc thư viện đã thoái hóa. Chất lượng theo từng đọc tóm tắt phân bố giữa các đọc, và một đuôi nhỏ chất lượng thấp có thể chấp nhận được trong khi cả phân bố bị dịch thì không.

Phân bố GC ([hàm lượng GC và thiên lệch PCR](/blogs/gc-content-pcr-bias)) là module bị đọc sai nhiều nhất. Một đỉnh khác với hệ tham chiếu có thể gợi ý nhiễm, nhưng cũng có thể phản ánh một hệ gene giàu AT, một panel amplicon hay một mẫu metagenome. Hàm lượng N và phân bố độ dài mang tính cơ học hơn: N bất thường hoặc độ dài không khớp quy trình gợi ý vấn đề ở bước gọi base hay cắt đoạn hơn là vấn đề sinh học.

Trùng lặp, trình tự xuất hiện quá mức và hàm lượng adapter mô tả thư viện. Tỉ lệ trùng lặp cao có thể do quá nhiều chu kỳ PCR hoặc quá ít mẫu đầu vào, nhưng cũng là điều được kỳ vọng ở thư viện amplicon và thư viện chọn lọc. Một trình tự duy nhất chiếm ưu thế thường là dimer adapter, rRNA hoặc phiX thêm vào, còn hàm lượng adapter tăng dần theo vị trí là dấu hiệu của đoạn chèn ngắn hơn độ dài đọc.

## Đọc báo cáo mà không suy diễn quá mức

FastQC gắn cảnh báo cho một module khi chỉ số lệch khỏi khoảng tham chiếu xây từ nhiều thư viện, không phải từ chính thí nghiệm đang xét. Điểm chất lượng là ước lượng của bộ gọi base, và thiết bị cũ báo giá trị đã chia khoảng, nên khác biệt nhỏ không phải là hiệu ứng đo được. Mức trùng lặp được ước lượng từ một tập con đọc, nên chỉ mang tính chỉ báo chứ không chính xác tuyệt đối (Andrews, không ngày tháng).

Phép so sánh hữu ích nằm trong cùng lần chạy: một mẫu lệch GC giữa hai mươi thư viện nhất quán là tín hiệu khác với cả một plate cùng lệch. Đối chứng âm và quy trình thư viện cung cấp ngữ cảnh mà bản thân báo cáo không có.

## Cắt tỉa không miễn phí

Cắt adapter thường là chỉnh sửa an toàn nhất, vì trình tự adapter không thuộc về mẫu. Cắt theo chất lượng thì ít trung tính hơn: cắt đuôi chất lượng thấp làm đọc ngắn lại, có thể xóa biến thể thật gần hai đầu, và thay đổi phân bố độ dài mà trình lắp ráp và trình định lượng nhìn thấy. Trong một đánh giá có hệ thống, ảnh hưởng của cắt tỉa lên phân tích phía sau thay đổi theo bộ dữ liệu và pipeline, và lợi ích thu được thường khiêm tốn (Del Fabbro và cộng sự, 2013).

Một quy trình có thể bảo vệ gồm: cắt adapter, chỉ cắt theo chất lượng ở mức nhẹ, và so sánh các chỉ số trước và sau. Nếu báo cáo trước khi cắt đã chấp nhận được, cắt mạnh chủ yếu là loại bỏ dữ liệu.

## Từ từng mẫu đến toàn lần chạy

MultiQC tổng hợp đầu ra FastQC qua nhiều mẫu và nhiều công cụ, làm các mẫu hình ở mức lần chạy hiện ra: một nhóm mẫu cùng có đỉnh adapter, một lane có chất lượng thấp hơn, hay một thư viện đã hỏng trước khi giải trình tự (Ewels và cộng sự, 2016). Ngưỡng nên được đặt theo từng dự án và ghi lại, vì metagenome và exome không chia sẻ cùng khoảng GC hay trùng lặp chấp nhận được. Các công cụ như fastp gộp cắt tỉa và báo cáo trong một lượt, tiện lợi nhưng vẫn cần cùng cách diễn giải (Chen và cộng sự, 2018).

| Module | Dấu hiệu cảnh báo | Nguyên nhân thường gặp | Cách xử lý hợp lý |
|---|---|---|---|
| Chất lượng theo base | Giảm mạnh ở đầu đọc | Đọc xuyên qua adapter, thư viện thoái hóa | Cắt adapter và đuôi chất lượng thấp, rồi kiểm tra lại |
| Phân bố GC | Đỉnh dịch khỏi kỳ vọng | Nhiễm, amplicon, hoặc hệ gene thực sự lệch | So sánh với tham chiếu và đối chứng âm |
| Trùng lặp | Tỉ lệ trùng lặp rất cao | Độ phức tạp thư viện thấp hoặc thiết kế amplicon | Xem lại lượng mẫu và số chu kỳ trước khi kết luận lỗi |
| Trình tự quá mức | Một trình tự chiếm ưu thế | Dimer adapter, rRNA, phiX thêm vào | Nhận diện trình tự, rồi cắt tỉa hoặc làm lại thư viện |
| Hàm lượng adapter | Tăng dần dọc theo đọc | Đoạn chèn ngắn hơn độ dài đọc | Cắt adapter |

*Bảng 1 — Các module của FastQC, những mẫu hình đáng xử lý và cách phản hồi tương ứng với nguyên nhân.*

## Thực hành

Ví dụ trong kho solutions tự tạo read, nên không cần tải dữ liệu và có thể kiểm tra số liệu bằng tay. `bin/make_example.py` ghi 400 read dài 75 bp; cứ mười read thì một read mang adapter TruSeq của Illumina, và chất lượng base giảm sau vị trí 20. FastQC đo từng thuộc tính riêng, MultiQC thu các báo cáo lại.

![Quy trình: tạo FASTQ tổng hợp, đo bằng FastQC, tổng hợp bằng MultiQC](./imgs/read-qc-workflow.svg)

*Hình — Ba bước của ví dụ. FASTQ được tạo chứ không tải về, nên báo cáo tái lập được và các con số kiểm tra được bằng tay.*

Các bản ghi đầu của tệp tạo ra trông như sau — chú ý adapter trong `example_0` và chuỗi chất lượng bắt đầu cao rồi giảm:

```text
@example_0
GCTAAAGACAATTACATAACATACACGTCAGCACGAAAGATCGGAAGAGCACACGTCTGAACTCCAGTCA
+
GGGGGGGGGGGGGGGGGGGGGFEDCBA@?>=<;:9876543210/.-,+*)('&%$##############
```

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/read-qc-fastqc
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
python bin/make_example.py --out data/example.fastq
fastqc --outdir results/fastqc data/example.fastq
multiqc results --outdir results/multiqc --force
```

Đầu ra dự kiến:

```text
results/fastqc/example_fastqc.html
results/fastqc/example_fastqc.zip
results/multiqc/multiqc_report.html
```

![Báo cáo MultiQC của lượt chạy: thống kê chung và số read](./imgs/read-qc-multiqc.png)

*Hình — Báo cáo MultiQC của lượt chạy ví dụ: một mẫu, 400 read, GC 50%, không có duplicate.*

![Chất lượng theo từng base của FastQC: cao ở đầu, giảm sau base 20](./imgs/read-qc-fastqc.png)

*Hình — Chất lượng theo từng base của cùng tệp. Phần giảm là đuôi chất lượng đã cài; cột summary cho biết module nào không đạt.*

Trong báo cáo FastQC, xem ba module: **Per base sequence quality** (cao ở đầu, giảm về cuối 3'), **Adapter content** (phần adapter thấy được từ các read đã cài) và **Sequence duplication** (thấp, vì đoạn chèn là ngẫu nhiên). MultiQC hiển thị đúng các module đó cho cùng mẫu; khác biệt là nó sẽ hiển thị mọi mẫu trong một lượt chạy.

Ví dụ đầy đủ, gồm generator và định nghĩa task, nằm tại [read-qc-fastqc](https://github.com/vieomics/solutions/tree/main/read-qc-fastqc).

## Trên nền tảng

`nf-core/rnaseq` chạy FastQC trên đọc thô và đọc đã cắt tỉa, thực hiện cắt adapter và cắt theo chất lượng, rồi tập hợp kết quả trong báo cáo MultiQC; quy trình và tham số được mô tả tại [nf-co.re/rnaseq](https://nf-co.re/rnaseq). `nf-core/sarek` áp dụng cùng các kiểm tra mức đọc trước căn chỉnh cho DNA. Trên Omicslab, báo cáo được tạo như một phần của tác vụ phân tích, nên hai góc nhìn trước và sau cắt tỉa luôn có cùng nhau.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Andrews, S. FastQC: a quality control tool for high throughput sequence data. [bioinformatics.babraham.ac.uk/projects/fastqc](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/)
- Ewels, P., Magnusson, M., Lundin, S. & Käller, M. (2016). MultiQC: summarize analysis results for multiple tools and samples in a single report. *Bioinformatics*, 32, 3047–3048. [doi:10.1093/bioinformatics/btw354](https://doi.org/10.1093/bioinformatics/btw354)
- Chen, S., Zhou, Y., Chen, Y. & Gu, J. (2018). fastp: an ultra-fast all-in-one FASTQ preprocessor. *Bioinformatics*, 34, i884–i890. [doi:10.1093/bioinformatics/bty560](https://doi.org/10.1093/bioinformatics/bty560)
- Del Fabbro, C., Scalabrin, S., Morgante, M. & Giorgi, F. M. (2013). An extensive evaluation of read trimming effects on Illumina NGS data analysis. *PLOS ONE*, 8, e85024. [doi:10.1371/journal.pone.0085024](https://doi.org/10.1371/journal.pone.0085024)

- Ảnh bìa: [Agarose gel electrophoresis of DNA](https://commons.wikimedia.org/wiki/File:Agarose_gel_electrophoresis_of_DNA.png) — Ultrabem, Wikimedia Commons, CC0
