---
slug: hla-typing-basics
title: "Định kiểu HLA từ dữ liệu giải trình tự: phương pháp và tính mơ hồ còn lại"
description: "Các gen HLA thuộc nhóm khó định kiểu nhất khi dùng đọc ngắn. Bài viết trình bày vì sao như vậy, cách các phương pháp dựa trên read và lắp ghép hoạt động, và những điểm mơ hồ vẫn còn ngay cả với dữ liệu giải trình tự khối lượng lớn."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/hla-typing-basics-cover.jpg
---

:::info
Các gen kháng nguyên bạch cầu người (HLA) mã hóa protein trình diện peptide cho tế bào T, và kiểu gen HLA là một phần của nhiều phân tích immunogenomics. Giải trình tự phần lớn đã thay thế định kiểu huyết thanh học, nhưng các locus HLA thuộc nhóm khó định kiểu nhất từ read ngắn. Bài viết này trình bày vì sao như vậy, cách các phương pháp tính toán chính hoạt động, và những điểm mơ hồ nào vẫn còn ngay cả với dữ liệu khối lượng lớn.
:::

## Vì sao định kiểu HLA là một bài toán riêng

Các gen class I cổ điển (HLA-A, -B, -C) và các gen class II là những locus mã hóa đa hình nhất ở người. Cơ sở dữ liệu IPD-IMGT/HLA hiện liệt kê hàng chục nghìn allele, và các allele mới vẫn được mô tả đều đặn. Nhiều allele chỉ khác nhau ở một vài nucleotide, và khác biệt tập trung vào các exon mã hóa miền gắn peptide — exon 2 và 3 với class I.

![Cấu trúc phân tử MHC class I với rãnh gắn peptide](./imgs/hla-mhc-class-i-structure.svg)

*Hình — Protein mà các exon đó mã hóa: hai miền α1 và α2 tạo thành rãnh gắn peptide (magenta), α3 vươn xuống tới đoạn xuyên màng, và β2-microglobulin nằm cạnh chuỗi α. Các allele chỉ khác nhau ở trình tự mã hóa các miền rãnh này chính là những allele mà read ngắn không tách ra được. Nguồn: Wikimedia Commons, [File:MHC Class 1.svg](https://commons.wikimedia.org/wiki/File:MHC_Class_1.svg); tác giả atropos235, giấy phép CC BY 2.5.*

Read ngắn 100–150 baz phủ các exon đó không phải lúc nào cũng gán được cho một allele duy nhất, nhất là khi mẫu mang hai allele khá giống nhau. Read từ các vùng này cũng align kém hoặc align sai khi so với bộ gen tham chiếu chuẩn, vốn chỉ chứa một haplotype chứ không bao gồm toàn bộ các allele. Vì vậy định kiểu phải được coi là một bước riêng với dữ liệu tham chiếu và các giả định riêng.

## Phương pháp dựa trên read và phương pháp lắp ghép

Các phương pháp đã công bố rơi vào hai họ lớn. Phương pháp dựa trên read align read với bộ tham chiếu HLA được tuyển chọn hoặc tóm tắt read thành k-mer, rồi đối chiếu bằng chứng đó với cơ sở dữ liệu allele. Phương pháp lắp ghép trước tiên tạo chuỗi đồng thuận của các exon được định kiểu từ read, sau đó mới tìm trong cơ sở dữ liệu.

![Định kiểu HLA dựa trên read: tách read có thông tin, đối chiếu với cơ sở dữ liệu allele và dựng chuỗi đồng thuận](./imgs/hla-read-based-typing-fufihla.jpg)

*Hình — Một quy trình đọc–đối chiếu được lấy từ một công cụ dùng read dài, vì logic là như nhau: (a) read có thông tin được tách ra và align với mọi allele của sáu gene cổ điển, cặp allele được hỗ trợ tốt nhất cho mỗi gene trở thành template, read được gán cho từng template allele, chuỗi đồng thuận được dựng cho cả hai, và một lần align cuối với cơ sở dữ liệu allele cho ra các lời gọi; (b) khi hai cách align cạnh tranh, các biến thể trong vùng chồng nhau được dùng để ưu tiên allele giải thích được bằng một SNP thật thay vì lỗi giải trình tự. Nguồn: Hu J, Qin Q, Li H, Zhou Y (2026), FuFiHLA: a tool for full-field HLA typing from long-read data, Bioinformatics, [Figure 1](https://doi.org/10.1093/bioinformatics/btag231); giấy phép CC BY 4.0.*

OptiType là ví dụ điển hình của cách liệt kê: nó xét các cặp allele ứng viên cho class I và báo cáo tổ hợp giải thích tốt nhất các read quan sát được, ở độ phân giải bốn chữ số. xHLA đưa dữ liệu whole-genome hoặc whole-exome qua nhiều bước align với bộ tham chiếu HLA đầy đủ và báo cáo cả class I lẫn class II. ATHLATES đi theo hướng ngược lại, lắp ghép allele de novo từ dữ liệu whole-genome. Phương pháp nào phù hợp phụ thuộc vào loại dữ liệu đầu vào: RNA-seq chỉ thấy allele được biểu hiện và chịu ảnh hưởng của mất cân bằng allele, còn dữ liệu whole-genome phủ mọi locus nhưng ở độ sâu tương đương exome cho vùng HLA nếu không làm giàu có chủ đích.

## Tính mơ hồ còn lại ở đâu

Một lời gọi bốn chữ số từ dữ liệu giới hạn trong exon thường mơ hồ theo nghĩa chính thức: vài tổ hợp allele giải thích các read như nhau vì chúng khác nhau ngoài các exon được định kiểu. Cơ sở dữ liệu xử lý việc này bằng cách nhóm các allele giống nhau trên các exon mã hóa miền gắn kháng nguyên (nhóm G), và pipeline có thể báo cáo cả nhóm thay vì một allele duy nhất. Zygosity cũng có thể không rõ vì cùng lý do khi một allele được phiên mã mạnh hơn nhiều so với allele kia.

Trình tự phủ trọn gen giải quyết phần lớn các trường hợp này, và đó là nơi giải trình tự read dài đã được áp dụng. Tuy nhiên, với ngân sách và quy trình phổ biến hiện nay, định kiểu read ngắn ở độ phân giải exon vẫn còn phổ biến, nên việc phân biệt giữa một lời gọi bốn chữ số duy nhất và một nhóm allele là cần thiết khi so sánh kết quả.

## Mức đồng thuận giữa các phương pháp

Các so sánh giữa các công cụ định kiểu báo cáo mức đồng thuận cao ở độ phân giải hai chữ số và thấp hơn ở độ phân giải bốn chữ số, với mức độ phụ thuộc vào loại dữ liệu đầu vào, độ sâu đọc và phiên bản cơ sở dữ liệu. Trong các phân tích của chúng tôi, chúng tôi ghi lại phiên bản công cụ và phiên bản cơ sở dữ liệu cùng mọi lời gọi HLA.

| Loại dữ liệu đầu vào | Độ phân giải đạt được thường thấy | Công cụ ví dụ | Hạn chế chính |
|---|---|---|---|
| RNA-seq | Bốn chữ số cho class I, khi gen được biểu hiện | OptiType | Chỉ thấy allele được biểu hiện; mất cân bằng allele |
| Whole genome hoặc exome | Bốn chữ số class I và II, đôi khi mơ hồ | xHLA, ATHLATES | Chỉ exon; mơ hồ do exon dùng chung |
| Làm giàu HLA mục tiêu | Cao trên nhiều exon hơn | Pipeline theo từng panel | Thiết kế panel quyết định những gì được định kiểu |
| Read dài | Trọn gen, phân đôi haplotype | Lắp ghép + đối chiếu cơ sở dữ liệu | Chi phí và độ sâu đọc |

*Bảng 1 — Các loại dữ liệu đầu vào phổ biến cho định kiểu HLA và những gì chúng có thể cung cấp trong điều kiện thuận lợi.*

## Trên nền tảng

nf-core/hlatyping chạy định kiểu dựa trên OptiType trên dữ liệu RNA-seq và whole-exome, và chúng tôi dùng nó làm điểm khởi đầu chuẩn cho định kiểu class I cùng các pipeline gọi biến thể và biểu hiện. Phiên bản cơ sở dữ liệu và trạng thái mơ hồ là một phần của kết quả chúng tôi trả về, không phải phần thêm.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích immunogenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Robinson J, Mistry K, McWilliam H, và cộng sự (2015). The IPD and IMGT/HLA database: allele variant databases. *Nucleic Acids Research*, 43, D423–D431. [doi:10.1093/nar/gku1161](https://doi.org/10.1093/nar/gku1161)
- Szolek A, Schubert B, Mohr C, và cộng sự (2014). OptiType: precision HLA typing from next-generation sequencing data. *Bioinformatics*, 30, 3310–3317. [doi:10.1093/bioinformatics/btu548](https://doi.org/10.1093/bioinformatics/btu548)
- Xie C, Yeo ZX, Wong M, và cộng sự (2017). Fast and accurate HLA typing from short-read next-generation sequence data with xHLA. *Proceedings of the National Academy of Sciences*, 114, 8059–8064. [doi:10.1073/pnas.1707945114](https://doi.org/10.1073/pnas.1707945114)
- Boegel S, Löwer M, Schäfer M, và cộng sự (2012). HLA typing from RNA-Seq sequence reads. *Genome Medicine*, 4, 102. [doi:10.1186/gm403](https://doi.org/10.1186/gm403)

- Ảnh bìa: [Phân tử MHC class I, PDB 1A1M](https://commons.wikimedia.org/wiki/File:MHC_Class_I_molecule_b5301_complexed_with_peptide_TPYDINQML_from_GAG_protein_of_HIV2_-_1A1M.png) — ảnh dựng cấu trúc, Wikimedia Commons, CC0
