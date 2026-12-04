---
slug: bisulfite-vs-emseq
title: "Bisulfite sequencing và EM-seq: dữ liệu thay đổi ở đâu"
description: "Bisulfite toàn bộ genome và enzymatic methyl sequencing chuyển methylation thành khác biệt trình tự như thế nào, và hai cách chuẩn bị thư viện khác nhau ở độ bao phủ, mức phân hủy DNA và thiên lệch nào."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/bisulfite-vs-emseq-cover.jpg
---

:::info
Bisulfite sequencing và enzymatic methyl sequencing (EM-seq) đều chuyển một khác biệt hóa học — nhóm methyl trên cytosine — thành một khác biệt trình tự mà một lượt giải trình tự thông thường có thể đếm được. Sau chuyển hóa, vị trí từng mang 5-methylcytosine được kỳ vọng xuất hiện dưới dạng C trong read, còn cytosine không methyl hóa xuất hiện dưới dạng T, và mức methylation của một CpG được ước lượng từ tỉ lệ read còn giữ C. Hóa học thực hiện bước này khác nhau, và khác biệt đó lan xuống kích thước fragment, mức cân bằng của độ bao phủ, lượng DNA đầu vào và một nhóm artefact đặc trưng. Trong hầu hết các so sánh công bố, ước lượng methylation của hai cách chuẩn bị khớp nhau ở đa số CpG, nhưng những vị trí không khớp thường dự đoán được từ bản chất hóa học chứ không phải ngẫu nhiên.
:::

## Một câu hỏi, hai hóa học

Xử lý bisulfite khử amin cytosine không biến đổi thành uracil ở nhiệt độ và nồng độ muối được kiểm soát, trong khi 5-methylcytosine và 5-hydroxymethylcytosine kháng lại phản ứng. Sau PCR, uracil được đọc thành T, nên trạng thái methylation gốc còn lại dưới dạng cặp so sánh C–T. Phản ứng là hóa học và tương đối khắc nghiệt: cần nhiệt và điều kiện acid, và DNA bị phân hủy đáng kể trong quá trình đó.

EM-seq thay hóa học bằng enzyme. Trong quy trình của NEB, TET2 oxy hóa 5mC và 5hmC để chúng không còn được đọc thành C, sau đó APOBEC khử amin các cytosine chưa biến đổi còn lại. Bước chuyển hóa diễn ra ở nhiệt độ dịu, không có acid và nhiệt của xử lý bisulfite — lý do chính khiến thư viện ít mang tổn thương hơn (Vaisvila và cộng sự, 2021).

![Sơ đồ so sánh chuyển hóa bisulfite và EM-seq: cytosine không methyl hóa thành uracil và được đọc là T, còn cytosine methyl hóa và hydroxymethyl hóa giữ nguyên C](./imgs/bisulfite-emseq-conversion.png)

*Hình — Hai cách chuyển hóa đặt cạnh nhau. Ở nhánh bisulfite (trái), cytosine không methyl hóa bị khử amin thành uracil trong bước chuyển hóa và xuất hiện dưới dạng T trong read, còn 5mC và 5hmC (m, hm) kháng phản ứng và giữ nguyên C. Ở nhánh EM-seq (phải), TET2 oxy hóa 5mC và 5hmC thành sản phẩm (ca/g) không còn được đọc là C, sau đó APOBEC khử amin các cytosine chưa biến đổi còn lại. Cả hai nhánh kết thúc ở cùng một cách đọc: vị trí đã methyl hóa giữ C và vị trí chưa methyl hóa thành T. Sơ đồ của Vivek Rai, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:EM-seq.png), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), phỏng theo tài liệu do NEB công bố; giữ nguyên.*

Một tính chất mà hai phương pháp cùng có đáng được nói rõ: không phương pháp nào phân biệt được 5mC với 5hmC khi dùng riêng lẻ. Cả hai đều báo cáo tổng số cytosine đã biến đổi. Muốn tách hai dạng này cần một bước bổ sung, chẳng hạn oxidative bisulfite hoặc chuyển hóa TET-assisted, trong cả hai quy trình.

## Hóa học khắc nghiệt lấy đi những gì

Sự phân mảnh do bisulfite làm ngắn các phân tử sống sót vào thư viện. Trong các chuẩn bị bisulfite toàn bộ genome, kích thước insert thường được báo cáo thấp hơn rõ rệt so với thư viện DNA-seq thông thường, khoảng 100–200 bp, còn thư viện EM-seq chuẩn bị từ cùng lượng đầu vào có thể giữ được insert dài hơn đáng kể. Fragment ngắn đồng nghĩa với ít thông tin pha, tín hiệu yếu hơn cho các phân tích dựa trên kích thước fragment, và gặp khó khăn hơn ở vùng lặp.

Tổn thương cũng làm giảm độ phức tạp của thư viện. Template phân hủy kết thúc ở các vị trí ngẫu nhiên, các vị trí khởi đầu trùng nhau tích tụ trong PCR, và tỷ lệ read mất đi do duplicate có thể tăng ngay cả khi độ sâu giải trình tự cao. Yêu cầu DNA đầu vào cũng khác nhau giữa các báo cáo: quy trình bisulfite toàn bộ genome thường cần vài chục đến vài trăm nanogram, trong khi EM-seq đã được báo cáo cho thư viện dùng được ở mức nanogram thấp. Các con số này phụ thuộc phiên bản kit và loại mô, nên hướng dẫn đi kèm kit vẫn là nguồn chính xác cho một lần chuẩn bị cụ thể.

Hiệu suất chuyển hóa phải được theo dõi ở cả hai phương pháp. Cytosine chưa chuyển hóa làm methylation biểu kiến tăng lên, và cả hai quy trình đều ước lượng hiệu suất từ mẫu đối chứng spike-in hoặc từ cytosine ngoài CpG, vốn được kỳ vọng phần lớn không methyl hóa ở DNA động vật có vú.

## Thiên lệch sống sót qua cả hai phương pháp

Một số artefact thuộc về thiết kế của toàn bộ assay chứ không phải của riêng hóa học nào. Đầu nối (adapter) được nối vào cuối fragment bằng bước end-repair mang cytosine không chuyển hóa được, và read bắt đầu trong những vùng đó cho methylation nhân tạo cao ở vài chu kỳ đầu — đây là mô hình M-bias đã được mô tả cho dữ liệu bisulfite. Việc cắt hoặc che các vị trí chu kỳ đó là biện pháp phòng ngừa tiêu chuẩn.

Mỗi hóa học lại thêm sở thích riêng của nó. Độ bao phủ bisulfite bị lệch theo thành phần trình tự cục bộ, với vùng giàu GC được báo cáo có độ bao phủ thấp hơn, còn EM-seq phụ thuộc vào sở thích trình tự của TET2 và APOBEC, các enzyme tác động lên các base xung quanh vị trí đích. Không thiên lệch nào đồng đều trên toàn bộ genome, điều này quan trọng khi so sánh độ bao phủ giữa các mẫu hay gọi vùng methylation khác biệt.

| Thuộc tính | Bisulfite | EM-seq |
|---|---|---|
| Hóa học chuyển hóa | Khử amin hóa học (nhiệt, muối) | Oxy hóa TET2 rồi APOBEC |
| Tổn thương DNA khi chuyển hóa | Phân mảnh đáng kể | Thấp hơn, các bước enzyme ở nhiệt độ dịu |
| Kích thước insert thường thấy | Ngắn hơn, khoảng 100–200 bp | Dài hơn, gần với thư viện DNA-seq thông thường |
| DNA đầu vào được báo cáo | Vài chục đến vài trăm ng | Nấp nanogram thấp trong các quy trình đã công bố |
| Phân biệt 5mC với 5hmC | Không | Không |
| Thiên lệch đặc trưng | Độ bao phủ lệch theo GC, chuyển hóa không hoàn toàn | Sở thích trình tự của enzyme quanh vị trí đích |

*Bảng 1 — Khác biệt giữa hai cách chuẩn bị thư viện theo những gì các so sánh song song thường báo cáo.*

## Đọc kết quả

Với cả hai phương pháp, ước lượng methylation từng CpG là tỉ lệ C trên tổng C và T tại vị trí đó, và độ chính xác bị giới hạn bởi độ bao phủ. Ướ lượng từng vị trí ở 10–20× đủ nhiễu để các phân tích thường gộp CpG thành vùng, cách làm cũng làm dịu các thiên lệch độ bao phủ đã nêu. Khi hai cách chuẩn bị không khớp nhau ở một tập con CpG, những vị trí đó tập trung ở vùng có độ bao phủ thấp, độ phức tạp thấp hoặc hiệu ứng ngữ cảnh trình tự mạnh — những bước kiểm tra nên chạy trước khi quy việc không khớp cho yếu tố sinh học.

## Trên nền tảng

`nf-core/methylseq` chạy alignment có tính đến chuyển hóa và bước trích xuất methylation cho dữ liệu bisulfite (Bismark và bwa-meth) cũng như thư viện EM-seq, từ một samplesheet. Pipeline, tham số và container được mô tả tại [nf-co.re/methylseq](https://nf-co.re/methylseq). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và aligner cùng chế độ chuyển hóa được quyết định bởi cột chuẩn bị thư viện trong samplesheet.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích epigenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Lister và cộng sự (2009), *Nature* — [doi:10.1038/nature08514](https://doi.org/10.1038/nature08514)
- Hansen và cộng sự (2012), *Genome Biology* — [doi:10.1186/gb-2012-13-10-r83](https://doi.org/10.1186/gb-2012-13-10-r83)
- Olova và cộng sự (2018), *Genome Biology* — [doi:10.1186/s13059-018-1408-2](https://doi.org/10.1186/s13059-018-1408-2)
- Vaisvila và cộng sự (2021), *Genome Research* — [doi:10.1101/gr.266551.120](https://doi.org/10.1101/gr.266551.120)
