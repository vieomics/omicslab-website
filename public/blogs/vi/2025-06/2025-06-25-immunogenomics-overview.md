---
slug: immunogenomics-overview
title: "Immunogenomics: những câu hỏi giải trình tự có thể giúp trả lời"
description: "Immunogenomics bao gồm kiểu gen HLA, repertoire miễn dịch, biến thể hạt mầm ở gen miễn dịch và mặt tiếp xúc giữa u và hệ miễn dịch. Bài viết phác họa các loại dữ liệu chính, câu hỏi mà mỗi loại có thể trả lời, và những gì giải trình tự một mình không giải quyết được."
tags: [clinical-genomics, platform, article]
authors: [vieomics]
image: ./imgs/immunogenomics-overview-cover.jpg
---

:::info
Immunogenomics là phần của genomics liên quan đến hệ miễn dịch: các locus HLA đa hình cao, các gen thụ thể tái hợp của tế bào T và B, biến thể hạt mầm ở gen miễn dịch, và sự tương tác giữa đột biến u và nhận biết miễn dịch. Vì những câu hỏi này trải trên nhiều loại dữ liệu, việc nói rõ một tập dữ liệu nào đó có thể và không thể trả lời câu hỏi nào là điều nên làm.
:::

## Lĩnh vực này bao gồm gì

Bốn loại dữ liệu xuất hiện thường nhất. Định kiểu HLA hỏi một cá nhân mang những allele trình diện kháng nguyên nào. Giải trình tự thụ thể miễn dịch phác họa repertoire các bản sao tế bào T và B. Giải trình tự hạt mầm các gen miễn dịch — HLA, KIR, cytokine và locus thụ thể — tìm biến thể gắn với đặc tính miễn dịch. Và trong ung thư, biến thể soma và biểu hiện của u được đọc qua lăng kính nhận biết miễn dịch: peptide nào có thể được trình diện, và tín hiệu đáp ứng miễn dịch có vẻ đang hoạt động mạnh đến đâu. Tần suất allele và haplotype khác nhau giữa các quần thể, nên một kiểu gen được đọc trong bối cảnh quần thể mà nó đến từ: trong một khảo sát 149 đơn vị máu cuống rốn của người Việt, nhóm tác giả báo cáo phân bố allele và haplotype HLA-A, -B, -C, -DRB1 và -DQB1 của mẫu đó (Yang và cộng sự, 2026).

Những dữ liệu này gắn với nhau: kiểu gen HLA quyết định peptide u nào có thể được trình diện, còn repertoire cho thấy có hay không các bản sao phản ứng với peptide đó và chúng có mở rộng không.

![Từ một mẫu đến các đặc tính immunogenomics: giải trình tự, kiểm soát chất lượng và mapping nuôi cả tái dựng thụ thể lẫn đặc tính cấp gene](./imgs/immunogenomics-repertoire-workflow.png)

*Hình — Một lộ trình từ mẫu đến hai loại đặc tính. DNA, RNA và read của thụ thể được giải trình tự bulk hoặc đơn bào, qua kiểm soát chất lượng và mapping, và cùng bước alignment đó cho ra cả tái dựng trình tự TCR/BCR lẫn đặc tính hệ gen hoặc phiên mã; read của thụ thể tiếp tục đi vào tần số clonotype, độ đa dạng clonotype, cách dùng gene và đặc tính CDR3. Hai nhánh có thể được tương quan, và đó là điều cho phép đọc trạng thái repertoire song song với biểu hiện. Nguồn: Seo K, Choi JK (2025), "Comprehensive Analysis of TCR and BCR Repertoires: Insights into Methodologies, Challenges, and Applications", *Genomics & Informatics* 23:6, [Hình 1](https://doi.org/10.1186/s44342-024-00034-z); [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); dùng nguyên bản.*

## Câu hỏi từ dữ liệu u

Dữ liệu u hỗ trợ một nhóm câu hỏi mô tả. Biểu hiện của granzyme A và perforin có thể hợp thành điểm hoạt động tiêu tế bào (cytolytic) — một phân tích pan-cancer liên hệ điểm này với gánh nặng đột biến và kết cục lâm sàng, gợi ý rằng các u khác nhau một cách đo được về tín hiệu tiêu diệt miễn dịch mà chúng mang. Các nghiên cứu multi-omics quy mô lớn đã phân u thành các phân nhóm theo hướng miễn dịch và liên hệ các nhóm đó với kiểu gen và đặc điểm vi môi trường. Trong từng khối u, mất một allele HLA cụ thể có thể thu hẹp cửa sổ trình diện cho những đột biến nhất định — một sự kiện được báo cáo ở nhiều loại ung thư.

Không phép đo nào trong số này tự nó giải quyết một câu hỏi lâm sàng. Chúng mô tả các tín hiệu tương quan với đặc điểm khác, và giá trị của chúng phụ thuộc vào chất lượng của lời gọi biến thể, ước lượng biểu hiện và định kiểu HLA phía dưới.

## Câu hỏi từ dữ liệu repertoire

Dữ liệu repertoire trả lời câu hỏi có hay không những bản sao cụ thể và tần số của chúng thay đổi ra sao: theo dõi một đáp ứng theo thời gian, so sánh các mô, hoặc kiểm tra chữ ký gắn với một phơi nhiễm có hiện diện không. Phát hiện lặp lại là trạng thái repertoire phản ánh cả lịch sử (nhiễm trùng, vắc-xin) lẫn tuyển chọn hiện tại, nhưng tần số tuyệt đối trong máu là một đại diện ồn cho điều xảy ra trong mô. Trong một nghiên cứu trên 28 bệnh nhân ung thư đại trực tràng, việc kết hợp gắn kết peptide–HLA với dữ liệu repertoire TCRβ từ lymphocyte thâm nhiễm u cho kết quả ưu tiên neoantigen có độ đặc hiệu và độ nhạy cao hơn so với chỉ dùng một trong hai đặc tính (Pham và cộng sự, 2024).

## Giải trình tự một mình không giải quyết được gì

Ba điều vẫn ngoài tầm với. Tính đặc hiệu kháng nguyên không được giải trình tự repertoire bulk đo trực tiếp, nên tuyên bố một bản sao phản ứng với kháng nguyên nào cần bằng chứng độc lập — thí nghiệm gắn kết, kích thích, hoặc cơ sở dữ liệu thụ thể đặc hiệu đã tuyển chọn. Chức năng là điều thứ hai: một bản sao mở rộng chưa chắc là một bản sao hiệu quả. Và tính nhân quả nhìn chung vẫn mở: các tương quan giữa kiểu gen, chữ ký và kết cục tốt nhất nên được coi là giả thuyết để kiểm tra thêm chứ không phải cơ chế đã chứng minh.

| Loại dữ liệu | Câu hỏi có thể trả lời | Cách phân tích ban đầu thường dùng |
|---|---|---|
| DNA và RNA của u | Có tín hiệu tiêu diệt miễn dịch không? | Điểm cytolytic từ biểu hiện gen |
| Định kiểu HLA | Peptide nào có thể được trình diện? | Định kiểu bốn chữ số kèm trạng thái mơ hồ |
| Repertoire | Bản sao cụ thể có hiện diện hay mở rộng không? | Số đếm clonotype, theo dõi theo thời gian |
| Locus miễn dịch hạt mầm | Biến thể có gắn với đặc tính miễn dịch không? | Kiểm định tương quan kèm phân đôi haplotype cẩn thận |

*Bảng 1 — Các loại dữ liệu immunogenomics chính, câu hỏi chúng trả lời, và một phân tích đầu tiên thường thấy.*

## Trên nền tảng

Các pipeline immunogenomics được dựng từ những pipeline chuẩn: nf-core/sarek để gọi biến thể, nf-core/rnaseq cho biểu hiện, nf-core/hlatyping cho định kiểu HLA và nf-core/airrflow cho xử lý repertoire. Các bước riêng của immunogenomics nằm trên những đầu ra này chứ không thay thế chúng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích immunogenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Rooney MS, Shukla SA, Wu CJ, Getz G, Hacohen N (2015). Molecular and genetic properties of tumors associated with local immune cytolytic activity. *Cell*, 160, 48–61. [doi:10.1016/j.cell.2014.12.033](https://doi.org/10.1016/j.cell.2014.12.033)
- Thorsson V, Gibbs DL, Brown SD, và cộng sự (2018). The immune landscape of cancer. *Immunity*, 48, 812–830.e14. [doi:10.1016/j.immuni.2018.03.023](https://doi.org/10.1016/j.immuni.2018.03.023)
- Charoentong P, Finotello F, Angelova M, và cộng sự (2017). Pan-cancer immunogenomic analyses reveal genotype–immunophenotype relationships and predictors of response to checkpoint blockade. *Cell Reports*, 18, 248–262. [doi:10.1016/j.celrep.2016.12.019](https://doi.org/10.1016/j.celrep.2016.12.019)
- Robins HS, Campregher PV, Srivastava SK, và cộng sự (2009). Comprehensive assessment of T-cell receptor β-chain diversity in αβ T cells. *Blood*, 114, 4097–4109. [doi:10.1182/blood-2009-04-217604](https://doi.org/10.1182/blood-2009-04-217604)
- Yang KL, Phu CD, Chen SP, Wen SH, Lin PY (2026). Human leukocyte antigen study on a cohort of 149 Vietnamese umbilical cord blood samples. *Tzu Chi Medical Journal*, 38(2), 197–202. [doi:10.4103/tcmj.tcmj-d-25-00100](https://doi.org/10.4103/tcmj.tcmj-d-25-00100)
- Pham TMQ, Nguyen TN, Tran Nguyen BQ, và cộng sự (2024). The T cell receptor β chain repertoire of tumor infiltrating lymphocytes improves neoantigen prediction and prioritization. *eLife*, 13, e94658. [doi:10.7554/eLife.94658](https://doi.org/10.7554/eLife.94658)

- Ảnh bìa: [Thụ thể interleukin-4 phức hợp với interleukin-4, PDB 1IAR](https://commons.wikimedia.org/wiki/File:Interleukin-4_receptor_in_complex_with_interleukin-4_-_1IAR.png) — ảnh dựng cấu trúc, Wikimedia Commons, CC0
