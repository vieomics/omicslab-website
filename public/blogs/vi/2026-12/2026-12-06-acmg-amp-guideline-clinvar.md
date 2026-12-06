---
slug: acmg-amp-guideline-clinvar
title: "ACMG/AMP là hướng dẫn, không phải khuôn cứng: đọc ClinVar trong thực hành lâm sàng"
description: "ACMG/AMP đưa ra 28 tiêu chí và năm mức phân loại, nhưng không phải một thuật toán cố định. Bài viết xem lại cách hướng dẫn này hỗ trợ bác sĩ, những giới hạn khi đọc ClinVar, và dữ liệu bản gửi của Gene Solutions trên ClinVar."
tags: [clinical-genomics, variant-calling, article]
authors: [vieomics]
image: ./imgs/acmg-amp-guideline-cover.png
citations:
  - https://doi.org/10.1038/gim.2015.30
  - https://doi.org/10.1016/j.ajhg.2016.03.024
  - https://doi.org/10.1038/gim.2017.14
  - https://doi.org/10.1002/humu.23645
  - https://doi.org/10.1002/humu.24152
  - https://doi.org/10.1155/2024/3043736
  - https://doi.org/10.1016/j.ajhg.2024.07.013
  - https://doi.org/10.1002/humu.23626
  - https://doi.org/10.1038/s10038-022-01112-2
  - https://www.ncbi.nlm.nih.gov/clinvar/variation/193371/
  - https://www.ncbi.nlm.nih.gov/clinvar/docs/review_status/
  - https://www.ncbi.nlm.nih.gov/clinvar/docs/review_guidelines/
  - https://www.ncbi.nlm.nih.gov/clinvar/submitters/508641
  - https://www.clinicalgenome.org/curation-activities/clingen-curation-of-clinvar
  - https://www.clinicalgenome.org/site/assets/files/3635/clingen_vcep_protocol_v12.pdf
  - https://www.clinicalgenome.org/tools/clingen-variant-classification-guidance
  - https://ftp.ncbi.nlm.nih.gov/pub/clinvar/tab_delimited/submission_summary.txt.gz
---

:::info
Một báo cáo gen cho thấy bệnh nhân có một biến thể — một điểm khác với bộ gen tham chiếu. Có biến thể không có nghĩa là biến thể đó gây bệnh. Để quyết định biến thể có thể giải thích tình trạng của bệnh nhân hay không, báo cáo đối chiếu với các cơ sở dữ liệu (ClinVar và các nguồn khác), tích hợp công cụ dự đoán và cân nhắc bằng chứng theo một hướng dẫn chung. Bài viết này xem lại hai đầu vào thường bị đọc quá mức trong quá trình đó: hướng dẫn ACMG/AMP và bản ghi ClinVar.
:::

Một bác sĩ nhận báo cáo của một trẻ động kinh khởi phát sớm. Dòng kết luận ghi: `KCNQ2 c.1741C>T (p.Arg581Ter)`, phân loại *variant of uncertain significance* (VUS), áp dụng ACMG/AMP. Bác sĩ mở ClinVar và thấy cùng biến thể đó có tám bản gửi gọi *pathogenic*, hai bản gửi để trống, và một bản gửi gọi VUS — bản gửi VUS chính là của phòng xét nghiệm đã báo cáo.

Vậy phòng xét nghiệm sai, hay ClinVar đúng? Câu trả lời ngắn là: không đủ dữ kiện để kết luận như vậy. Cả hai đều đang diễn giải bằng chứng theo cùng một hướng dẫn, nhưng với mức độ bằng chứng và cách quy trọng số khác nhau. Hiểu vì sao điều đó xảy ra quan trọng hơn việc chọn một bên.

## 1. ACMG/AMP là gì — và không phải là gì

### 1.1 Một văn bản đồng thuận, không phải một bộ luật

Năm 2015, American College of Medical Genetics and Genomics (ACMG) và Association for Molecular Pathology (AMP) công bố khuyến nghị đồng thuận về phân loại biến thể dòng sinh mầm [Richards và cộng sự, 2015](https://doi.org/10.1038/gim.2015.30).

ACMG và AMP là hai **hiệp hội nghề nghiệp** (professional societies), không phải trường cao đẳng hay cơ sở đào tạo: "College" trong tên ACMG được dùng theo nghĩa một hội học thuật, tương đương "hiệp hội". Trong tiếng Việt, có thể gọi ACMG là Hiệp hội Di truyền Y học và Genomics Hoa Kỳ, và AMP là Hiệp hội Bệnh học Phân tử.

Văn bản này đưa ra năm mức phân loại, 28 tiêu chí bằng chứng và các quy tắc tổ hợp tiêu chí. Đây là nền tảng được dùng rộng rãi nhất hiện nay, nhưng bản chất của nó là một **hướng dẫn đồng thuận**, không phải một tiêu chuẩn pháp lý hay một thuật toán cho ra cùng một kết quả ở mọi phòng xét nghiệm.

Năm mức phân loại:

| Mức | Ý nghĩa thực hành |
| --- | --- |
| Pathogenic (P) | Có bằng chứng mạnh cho vai trò gây bệnh |
| Likely pathogenic (LP) | Bằng chứng nghiêng mạnh về gây bệnh, chưa đủ để gọi P |
| Uncertain significance (VUS) | Bằng chứng chưa đủ hoặc mâu thuẫn |
| Likely benign (LB) | Bằng chứng nghiêng về lành tính |
| Benign (B) | Có bằng chứng mạnh cho vai trò lành tính |

![Thang năm mức phân loại ACMG/AMP: từ lành tính (xanh) đến gây bệnh (đỏ)](./imgs/acmg-five-tier-bar.png)

*Hình 2 — Năm mức phân loại ACMG/AMP là một trục liên tục từ lành tính (xanh) đến gây bệnh (đỏ). VUS nằm ở giữa vì bằng chứng chưa đủ hoặc còn mâu thuẫn; đây là một trục phân loại bằng chứng, không phải thang đo mức độ bệnh của bệnh nhân.*

28 tiêu chí được chia thành bốn nhóm cho hướng gây bệnh — PVS1 (very strong), PS1–PS4 (strong), PM1–PM6 (moderate), PP1–PP5 (supporting) — và ba nhóm cho hướng lành tính: BA1 (stand-alone), BS1–BS4 (strong), BP1–BP7 (supporting). Mỗi tiêu chí mô tả một loại bằng chứng, ví dụ: biến thể vô nghĩa ở gen mà mất chức năng là cơ chế bệnh (PVS1), bằng chứng phân ly trong gia đình (PP1), tần suất quần thể (BA1/BS1/PM2), hoặc dự đoán in silico (PP3/BP4).

Các quy tắc tổ hợp trong bài báo gốc được tóm tắt như sau:

- **Pathogenic**: một PVS cộng ít nhất một PS; hoặc ít nhất hai PS; hoặc một PS cộng ít nhất ba PM; hoặc một PS cộng hai PM cộng ít nhất hai PP; hoặc một PS cộng ít nhất bốn PP.
- **Likely pathogenic**: một PVS cộng một PM; hoặc một PS cộng một đến hai PM; hoặc một PS cộng ít nhất hai PP; hoặc ít nhất ba PM; hoặc hai PM cộng ít nhất hai PP; hoặc một PM cộng ít nhất bốn PP.
- **Benign**: BA1 đứng một mình, hoặc ít nhất hai BS.
- **Likely benign**: một BS cộng một BP, hoặc ít nhất hai BP.

Bảng tổ hợp này là phần bị hiểu cứng nhất. Nó là một khung để cân bằng bằng chứng, không phải một công thức bảo đảm tính đúng. Cùng một tiêu chí có thể được áp dụng với mức độ chắc chắn khác nhau tùy gen, bệnh, quần thể và dữ liệu sẵn có.

### 1.2 Vì sao nó cần được "đặc tả" cho từng gen

Hướng dẫn 2015 được viết để dùng chung cho mọi gen, nên các tiêu chí phải giữ ở mức tổng quát. Chính vì vậy, ClinGen — chương trình do Viện Y tế Quốc gia Hoa Kỳ (NIH) tài trợ — đã xây dựng các nhóm chuyên gia gọi là Variant Curation Expert Panel (VCEP) để viết đặc tả cho từng gen hoặc nhóm bệnh.

Mức độ điều chỉnh không nhỏ:

- Với gen **TP53**, VCEP loại bỏ 9 trong 28 tiêu chí vì không phù hợp hoặc trùng lặp, và sửa 19 tiêu chí còn lại. Trong giai đoạn thử nghiệm, tỷ lệ VUS giảm từ 28% xuống 12% [Fortuno và cộng sự, 2021](https://doi.org/10.1002/humu.24152).
- Với hai gen **ENG** và **ACVRL1** (bệnh telangiectasia xuất huyết di truyền), VCEP xác định 8 tiêu chí không áp dụng hoặc đã bị ClinGen khuyến nghị bỏ, giữ nguyên 2 tiêu chí, sửa 18 tiêu chí và thêm hai quy tắc tổ hợp mới [DeMille và cộng sự, 2024](https://doi.org/10.1155/2024/3043736).
- Với **BRCA1/BRCA2**, nhóm ENIGMA xác định 13 tiêu chí không áp dụng hoặc chồng lấn, mở rộng hoặc định nghĩa lại 8 tiêu chí, và hiệu chỉnh trọng số cho toàn bộ các mã còn lại. Trong thử nghiệm, cách làm này phân loại lại được 11/13 biến thể VUS hoặc có kết luận mâu thuẫn [ENIGMA VCEP, 2024](https://doi.org/10.1016/j.ajhg.2024.07.013).

Ở cấp độ chung hơn, ClinGen cũng đã điều chỉnh các khuyến nghị: PM2 được hạ xuống mức *supporting* (PM2_Supporting) thay vì *moderate*, còn PP5 và BP6 — hai tiêu chí dựa vào "nguồn uy tín" — được khuyến nghị không sử dụng. Các tiêu chí về splicing, PS3/BS3 và PP3/BP4 cũng có hướng dẫn hiệu chỉnh riêng. Một bản cập nhật cho hướng dẫn 2015 đang được một nhóm công tác chung của ACMG/AMP/CAP/ClinGen thực hiện, theo ghi chú trong quy trình VCEP phiên bản 12 [ClinGen, 2025](https://www.clinicalgenome.org/site/assets/files/3635/clingen_vcep_protocol_v12.pdf).

Những con số này cho thấy một điều đơn giản: nếu hướng dẫn 2015 là một khuôn cứng, sẽ không cần hàng chục VCEP sửa lại hàng chục tiêu chí cho từng gen. Việc "đặc tả" là một phần bình thường của phương pháp, không phải một ngoại lệ.

:::info
Với Việt Nam, việc xây dựng các đặc tả riêng cho từng cặp gen–bệnh, dựa trên dữ liệu quần thể Việt Nam và thực hành lâm sàng tại đây, là một hướng đáng cân nhắc. Hướng dẫn quốc tế như ACMG/AMP được thiết kế để dùng chung; khi áp dụng nguyên bản cho một quần thể có cấu trúc di truyền, phổ bệnh và nguồn dữ liệu khác, một số tiêu chí có thể cần điều chỉnh. Việc này không làm giảm giá trị của hướng dẫn gốc, nhưng có thể giúp báo cáo phù hợp hơn với bệnh nhân Việt Nam, giảm số VUS và hỗ trợ quyết định lâm sàng tốt hơn. Đây là một đề xuất về phương pháp, không phải kết luận rằng hướng dẫn hiện tại không dùng được.
:::

### 1.3 "Ai cũng có thể định nghĩa" — nhưng niềm tin đến từ đâu?

Bất kỳ phòng xét nghiệm nào cũng có thể xây dựng quy trình chuẩn (SOP) của mình dựa trên ACMG/AMP, chọn cách áp dụng tiêu chí, và gửi kết quả lên ClinVar. Đó là cách hệ thống được thiết kế để hoạt động: một ngôn ngữ chung, nhiều người sử dụng, dữ liệu được chia sẻ.

Nhưng "cùng dùng ACMG/AMP" không đồng nghĩa với "cùng độ tin cậy". Cộng đồng có hai cơ chế để phân biệt:

1. **Trạng thái xét duyệt (review status)** của ClinVar, gắn sao cho từng bản gửi và cho bản tổng hợp.
2. **Hội đồng chuyên gia** (expert panel) và **hướng dẫn thực hành** (practice guideline), có quyền ưu tiên cao hơn bản gửi đơn lẻ.

Nói cách khác, ACMG/AMP cung cấp từ vựng và khung bằng chứng; nó không cấp chứng nhận cho người sử dụng. Việc một bản gửi có đáng tin hay không phụ thuộc vào bằng chứng, mức xét duyệt và sự đồng thuận của cộng đồng, không phụ thuộc vào việc bản gửi có nhắc đến ACMG/AMP hay không.

### 1.4 Cùng một biến thể, cùng một hướng dẫn, các kết luận khác nhau

Đây không phải giả thuyết. Trong một nghiên cứu với chín phòng xét nghiệm trong liên minh CSER, các nhà nghiên cứu đưa cùng một bộ biến thể cho từng phòng xét nghiệm phân loại. Mức đồng thuận giữa các phòng xét nghiệm ban đầu chỉ khoảng 34%; sau khi thảo luận và rà soát chi tiết các tiêu chí ACMG/AMP, mức đồng thuận tăng lên khoảng 71% [Amendola và cộng sự, 2016](https://doi.org/10.1016/j.ajhg.2016.03.024). Đáng chú ý, bản thân việc áp dụng hướng dẫn không tự động tạo ra đồng thuận; chính việc so sánh khác biệt và có một khung chung để thảo luận mới giúp cải thiện.

Một nghiên cứu khác của bốn phòng xét nghiệm lớn phân tích 6.169 biến thể có ít nhất hai bản gửi trên ClinVar: 88,3% ban đầu đồng thuận. Trong số 724 biến thể bất đồng, 242 biến thể được đánh giá lại; 87,2% trong số này được giải quyết sau khi chia sẻ dữ liệu nội bộ và áp dụng lại tiêu chí. Khoảng 12,8% vẫn bất đồng, và nguyên nhân được ghi nhận là khác nhau trong cách áp dụng chính hướng dẫn ACMG/AMP [Harrison và cộng sự, 2017](https://doi.org/10.1038/gim.2017.14).

Hai nghiên cứu này không chứng minh rằng ACMG/AMP "kém". Chúng cho thấy một điều khác: hướng dẫn là một ngôn ngữ để giải quyết bất đồng, không phải một cỗ máy loại bỏ bất đồng. Khi bằng chứng chưa đủ hoặc cách quy trọng số khác nhau, kết luận khác nhau là kết quả có thể dự đoán được.

![ACMG/AMP là hướng dẫn, ClinVar là kho bản gửi có gắn mức tin cậy](./imgs/acmg-amp-guideline-cover.png)

*Hình 1 — ACMG/AMP cung cấp khung bằng chứng và năm mức phân loại; ClinVar gắn thêm trạng thái xét duyệt cho từng bản gửi. Hai thứ này bổ sung cho nhau, nhưng không thay thế đánh giá lâm sàng.*

## 2. Nó hỗ trợ bác sĩ lâm sàng như thế nào — và dừng ở đâu

### 2.1 Giá trị thực tế: một ngôn ngữ chung cho báo cáo

Trong thực hành, giá trị lớn nhất của ACMG/AMP không nằm ở việc cho ra nhãn P/LP/VUS, mà ở chỗ buộc báo cáo phải trả lời những câu hỏi cụ thể:

- Biến thể nào, trên transcript nào, thay đổi ở cấp nucleotide và protein ra sao?
- Kiểu hợp tử (heterozygous, homozygous, compound heterozygous) là gì?
- Gen và bệnh liên quan có phù hợp với kiểu hình của bệnh nhân không?
- Phân loại dựa trên những tiêu chí nào, với bằng chứng nào?
- Những dữ kiện nào còn thiếu, và kết luận có thể thay đổi khi có thêm dữ liệu không?
- Khuyến nghị tiếp theo là gì: xét nghiệm bổ sung, sàng lọc người thân, theo dõi, hay không cần hành động?

Một báo cáo trả lời được sáu câu hỏi này hữu ích hơn một báo cáo chỉ ghi "Pathogenic" hoặc "VUS". Hướng dẫn ACMG/AMP cung cấp bộ từ vựng để các bác sĩ, phòng xét nghiệm và hội đồng chuyên môn nói cùng một ngôn ngữ khi thảo luận về bằng chứng.

### 2.2 Phân loại biến thể không phải chẩn đoán bệnh nhân

Đây là điểm dừng quan trọng nhất. ACMG/AMP phân loại **biến thể**, không phân loại **người bệnh**. Nhiều yếu tố ảnh hưởng đến quyết định lâm sàng nằm ngoài 28 tiêu chí:

- Độ thấm (penetrance) và mức độ biểu hiện (expressivity) của bệnh.
- Tuổi khởi phát và kiểu hình chi tiết của bệnh nhân.
- Tiền sử gia đình và sự phân ly trong gia đình.
- Các biến thể khác cùng gen, biến thể ở gen khác, hoặc biến thể số bản sao (CNV).
- Yếu tố đa gen, môi trường và lối sống.
- Khả năng can thiệp, theo dõi và điều trị.

Vì vậy:

- **VUS không có nghĩa là không có biến thể gây bệnh.** Nó có nghĩa là bằng chứng hiện tại chưa đủ để xếp vào P/LP hoặc B/LB.
- **P/LP không có nghĩa là bệnh nhân chắc chắn mắc bệnh.** Nó là một kết luận về vai trò của biến thể trong bối cảnh gen-bệnh, cần được đặt cạnh kiểu hình và tiền sử.
- **B/LB không có nghĩa là không có nguy cơ.** Nó là một kết luận về bằng chứng lành tính cho biến thể đó, trong một bối cảnh bệnh cụ thể.

Một điểm dễ nhầm: danh sách "secondary findings" của ACMG (ví dụ các bản cập nhật SF v3.x) là một tài liệu riêng về những gen nên báo cáo tình cờ khi giải trình tự, không phải hướng dẫn phân loại biến thể 2015. Hai tài liệu trả lời hai câu hỏi khác nhau.

### 2.3 Đọc ClinVar đúng cách: kho lưu trữ, không phải nhà tiên tri

:::info
**NIH và NCBI là ai?** NIH (National Institutes of Health) là cơ quan nghiên cứu y sinh trực thuộc chính phủ Hoa Kỳ; ClinGen là một chương trình do NIH tài trợ. NCBI (National Center for Biotechnology Information) là một đơn vị của Thư viện Y học Quốc gia Hoa Kỳ (NLM), thuộc NIH; NCBI xây dựng và vận hành các cơ sở dữ liệu công khai như ClinVar, PubMed và GenBank. Đây là hạ tầng dữ liệu công, không phải cơ quan ra phán quyết lâm sàng: một bản ghi nằm trong ClinVar không có nghĩa là NIH hay NCBI xác nhận kết luận của bản ghi đó.
:::

ClinVar là một kho lưu trữ công khai các bản gửi về mối liên hệ giữa biến thể và bệnh. NCBI không tự đọc toàn bộ y văn để xây dựng nội dung, và không đưa ra kết luận lâm sàng thay cho bác sĩ. Mỗi bản ghi là một ý kiến có bằng chứng đi kèm, do một đơn vị gửi lên.

ClinVar gắn **trạng thái xét duyệt** cho từng bản gửi và cho bản tổng hợp:

| Sao | Trạng thái | Ý nghĩa thực tế |
| --- | --- | --- |
| ★★★★ | Practice guideline | Có bản gửi từ một hướng dẫn thực hành |
| ★★★ | Reviewed by expert panel | Có bản gửi từ hội đồng chuyên gia |
| ★★ | Multiple submitters, no conflicts | Nhiều bản gửi có tiêu chí và đồng thuận (chỉ ở bản tổng hợp) |
| ★ | Single submitter, criteria provided | Một bản gửi có tiêu chí, hoặc bản tổng hợp có mâu thuẫn |
| ☆ | No assertion criteria provided | Có phân loại nhưng không kèm tiêu chí |
| ☆ | Flagged submission | Bản gửi bị gắn cờ, không góp vào bản tổng hợp |

Một bản ghi một sao "criteria provided, single submitter" không tương đương với một bản ghi ba sao từ hội đồng chuyên gia, dù cả hai đều có thể hiển thị chữ "Pathogenic". Khi bản gửi bị **gắn cờ** (flagged), nó vẫn hiển thị để người đọc thấy bằng chứng, nhưng không được tính vào phân loại tổng hợp. ClinGen nêu các lý do thường gặp: bản gửi cũ thiếu bằng chứng mới, kết luận lệch khỏi đa số mà không có bằng chứng, bản gửi trùng lặp, hoặc phân loại cho một bệnh không phải bệnh chính của gen [ClinGen](https://www.clinicalgenome.org/curation-activities/clingen-curation-of-clinvar).

Vì vậy, khi đọc một bản ghi ClinVar trong thực hành, có thể kiểm tra theo thứ tự:

1. **Trạng thái xét duyệt** và số bản gửi độc lập.
2. **Điều kiện (condition)** được phân loại có đúng với bệnh nhân không.
3. **Ngày đánh giá gần nhất** và lịch sử thay đổi phân loại.
4. **Tiêu chí và bằng chứng** đi kèm, nếu có.
5. **Có hội đồng chuyên gia hoặc hướng dẫn thực hành** cho gen-bệnh này không.
6. **Các bản gửi mâu thuẫn** được nêu bên dưới, và lý do mâu thuẫn.

Sáu bước này không thay thế phán đoán chuyên môn, nhưng giúp tránh việc biến một bản ghi đơn lẻ thành một kết luận chắc chắn.

### 2.4 Một lưu ý cho bối cảnh Việt Nam

Các yếu tố như hôn nhân cận huyết, biến thể nền (founder variant) trong một số quần thể, và sự phù hợp kiểu hình có thể làm thay đổi cách diễn giải bằng chứng. Tuy nhiên, không nên suy rộng từ một vài quan sát địa phương sang toàn bộ quần thể nếu chưa có dữ liệu tần suất đủ lớn. Với các biến thể hiếm, việc thiếu dữ liệu quần thể Việt Nam có thể làm tăng số VUS; đó là một hạn chế của dữ liệu, không phải bằng chứng rằng biến thể lành tính.

## 3. Gene Solutions trên ClinVar — một case study

### 3.1 Đơn vị gửi và phạm vi dữ liệu

Trong ClinVar, tên người gửi **"Genesolutions, Medical Genetics Institutes, Ho Chi Minh City, Vietnam"** (viết tắt GS-MGI, mã tổ chức 508641) là một trong những đơn vị Việt Nam có số bản gửi lớn nhất trong nhóm quan sát được. Trang người gửi ghi nhận tiêu chí là "ACMG Guidelines, 2015" và phương thức thu thập là xét nghiệm lâm sàng [ClinVar submitter 508641](https://www.ncbi.nlm.nih.gov/clinvar/submitters/508641).

Chúng tôi tổng hợp từ file `submission_summary.txt` của ClinVar (bản cập nhật ngày 29/11/2026) và đối chiếu với bản tổng hợp VCV. Tại thời điểm này, GS-MGI có **437 bản gửi**, tương ứng 437 bản ghi biến thể:

| Nhóm | Số lượng |
| --- | --- |
| Tổng bản gửi | 437 |
| Pathogenic | 168 |
| Likely pathogenic | 113 |
| Uncertain significance | 155 |
| Drug response | 1 |
| Có tiêu chí, một người gửi | 428 |
| Bị gắn cờ (flagged) | 6 |
| Không kèm tiêu chí | 3 |
| Không góp vào phân loại tổng hợp | 17 |
| Nằm trong bản ghi có kết luận mâu thuẫn | 86 |

Việc không có bản gửi Benign/Likely benign có thể phản ánh bối cảnh xét nghiệm lâm sàng: phòng xét nghiệm thường báo cáo các biến thể được quan sát ở người bệnh, nên tỷ lệ biến thể gây bệnh hoặc chưa rõ cao hơn so với một nghiên cứu sàng lọc quần thể. Đây là một giả thuyết hợp lý, không phải kết luận về chất lượng.

Để so sánh tương đối: khi lọc các tên người gửi có chứa "Vietnam", "Việt Nam" hoặc tên một số đơn vị Việt Nam trong cùng file, con số lớn nhất là 437 của GS-MGI; các đơn vị còn lại trong mẫu lọc có 17, 1 và 1 bản gửi. Cách lọc này không bao quát hết mọi phòng xét nghiệm Việt Nam, vì tên người gửi không phải lúc nào cũng chứa địa danh, nên đây chỉ là một chỉ dấu về mức độ hiện diện — không phải bảng xếp hạng.

### 3.2 Đa số đồng thuận, một thiểu số mâu thuẫn

Khi so sánh phân loại của GS-MGI với phân loại tổng hợp của ClinVar, phần lớn bản gửi khớp với tổng hợp: 92 bản gửi P khớp P, 55 LP khớp LP, 115 VUS khớp VUS; thêm 53 P và 25 LP nằm trong nhóm tổng hợp P/LP. Đây là mức đồng thuận đáng kể.

Điểm đáng chú ý là nhóm mâu thuẫn: **86 biến thể** (khoảng 20% số bản gửi) nằm trong các bản ghi mà ClinVar tổng hợp thành "Conflicting classifications of pathogenicity". Trong đó có 33 bản gửi LP, 30 VUS, 19 P và 4 trường hợp hỗn hợp. Nói cách khác, một phần không nhỏ các bản gửi của một đơn vị có số lượng lớn vẫn rơi vào vùng tranh luận của cộng đồng.

Trong 11 bản ghi có hội đồng chuyên gia, 8 bản gửi của GS-MGI cùng hướng với kết luận của hội đồng (P hoặc LP); ba trường hợp còn lại khác hướng.

### 3.3 Một ví dụ: SLC25A13 c.2T>C (p.Met1Thr)

Có những trường hợp kết luận nội bộ của một phòng xét nghiệm khác với tổng hợp của ClinVar. Một ví dụ là `SLC25A13 c.2T>C (p.Met1Thr)`, biến thể ở codon khởi đầu của gen gây bệnh thiếu hụt citrin (di truyền lặn).

| Biến thể | Gen | GS-MGI | Các bản gửi khác | Tổng hợp ClinVar |
| --- | --- | --- | --- | --- |
| `c.2T>C (p.Met1Thr)` | SLC25A13 | Pathogenic (flagged, `SCV002546531.3`) | 16 bản gửi VUS (15 có tiêu chí) | VUS |

GS-MGI gọi biến thể này là **Pathogenic** trong bản gửi `SCV002546531.3`, có thêm sự tham gia của Khoa Tiêu hóa, Bệnh viện Nhi Trung ương. Kết luận dẫn một nghiên cứu đoàn hệ trẻ em Việt Nam, trong đó c.2T>C (p.M1T) được tìm thấy ở 4/292 bệnh nhân vàng da ứ mật sơ sinh, tất cả đều dị hợp tử kép với đột biến phổ biến c.851_854del; bài báo xếp biến thể vào nhóm 12 đột biến SLC25A13 gây bệnh, dựa trên các báo cáo trước đó [Nguyen và cộng sự, 2023](https://doi.org/10.1038/s10038-022-01112-2). Bài báo không nêu mã tiêu chí ACMG riêng cho c.2T>C và không có thí nghiệm chức năng hoặc RNA cho biến thể này. Cách lập luận có thể hiểu được: đây là biến thể ở codon khởi đầu (start-loss), và mất chức năng là cơ chế của bệnh thiếu hụt citrin, nên PVS1 là tiêu chí được nghĩ đến đầu tiên. Thêm vào đó, biến thể hiếm trong quần thể (PM2), có thể nằm in trans với một biến thể SLC25A13 khác (PM3), và các công cụ dự đoán có thể ủng hộ tác động có hại (PP3). Tùy bằng chứng đi kèm, một phòng xét nghiệm có thể đi đến P hoặc LP.

Nhưng 16 bản gửi còn lại — trong đó 15 bản gửi có tiêu chí từ các phòng xét nghiệm lớn — đều gọi **VUS**. Điểm còn thiếu có thể là bằng chứng chức năng: bài báo cho thấy biến thể nằm in trans với một đột biến gây bệnh và phù hợp kiểu hình, nhưng không chứng minh start-loss thực sự làm mất chức năng citrin. Vì sao? PVS1 cho biến thể start-loss không phải là một quy tắc tự động [Abou Tayoun và cộng sự, 2018](https://doi.org/10.1002/humu.23626). Cần kiểm tra liệu có codon khởi đầu thay thế ở phía sau, khung đọc của protein có được giữ không, và protein rút ngắn có còn chức năng không. Nếu transcript vẫn tạo được một protein bán phần, hoặc nếu không có bằng chứng về pha (in trans với một biến thể gây bệnh), bằng chứng có thể không đủ để vượt qua VUS. Đây là điểm mà hướng dẫn chung cần được đặc tả cho gen-bệnh, và là lý do các phòng xét nghiệm có thể đi đến kết luận khác nhau từ cùng một bộ tiêu chí.

Trong ClinVar, bản gửi `SCV002546531.3` đang ở trạng thái **flagged** và không góp vào phân loại tổng hợp. Lý do được ClinGen ghi trên bản ghi là **"Outlier claim with insufficient supporting evidence"**. Trên trang VCV, bản gửi bị gắn cờ thường nằm ngoài bảng chính, ở phần "not contributing to aggregate classification" (hoặc dưới bộ lọc "Show all submissions"); có thể tìm bằng mã `SCV002546531.3`. Vì vậy, kết luận tổng hợp là VUS — không phải vì 15 phòng xét nghiệm kia chắc chắn đúng, mà vì đó là mức bằng chứng mà cộng đồng chấp nhận được ở thời điểm này.

Điều này minh họa trực tiếp luận điểm của bài: một kết luận Pathogenic trong báo cáo nội bộ có thể có lý do kỹ thuật, nhưng không tự động trở thành kết luận được cộng đồng chấp nhận. Khi đọc ClinVar, cần xem trạng thái xét duyệt, số bản gửi độc lập và bản chất bằng chứng, không chỉ nhãn phân loại. Chiều ngược lại cũng tồn tại: có biến thể GS-MGI gọi VUS trong khi hội đồng chuyên gia gọi Pathogenic; điểm chung vẫn là kết luận phụ thuộc vào bằng chứng và mức xét duyệt, không chỉ vào việc có áp dụng ACMG/AMP hay không.

### 3.4 Bài học: số lượng không thay thế mức tin cậy

Con số 437 bản gửi cho thấy một mức độ đầu tư và hiện diện đáng kể trong cơ sở dữ liệu công cộng. Nhưng số lượng bản gửi không phải là thước đo độ đúng. Trong ClinVar, thước đo gần nhất với độ tin cậy là **trạng thái xét duyệt**: một bản gửi đơn lẻ có tiêu chí nhận một sao; nhiều bản gửi đồng thuận nhận hai sao; hội đồng chuyên gia ba sao; hướng dẫn thực hành bốn sao.

Điều này không riêng Gene Solutions. Nhiều phòng xét nghiệm trên thế giới cũng gửi các bản ghi một sao; mâu thuẫn là đặc điểm cấu trúc của một lĩnh vực mà bằng chứng còn thiếu và cách diễn giải còn khác nhau. Bài viết dùng dữ liệu của GS-MGI vì đây là một trong những đơn vị Việt Nam có nhiều bản gửi nhất, và vì dữ liệu công khai đủ để minh họa cơ chế — không phải để đánh giá riêng một công ty.

Nếu muốn giảm số VUS và mâu thuẫn, hướng đi đã được cộng đồng áp dụng gồm: đặc tả tiêu chí theo gen-bệnh, chia sẻ bằng chứng nội bộ giữa các phòng xét nghiệm, đưa các gen quan trọng vào hội đồng chuyên gia, cập nhật bản gửi khi có dữ liệu mới, và — phía người đọc — luôn kiểm tra trạng thái xét duyệt thay vì chỉ đọc nhãn phân loại.

## Kết luận ngắn

ACMG/AMP là một hướng dẫn đồng thuận, không phải một khuôn cứng. Nó cung cấp năm mức phân loại, 28 tiêu chí và một ngôn ngữ chung để thảo luận bằng chứng; nó không bảo đảm rằng hai phòng xét nghiệm sẽ đi đến cùng một kết luận, và không thay thế đánh giá lâm sàng.

ClinVar là một kho lưu trữ các bản gửi, có gắn mức tin cậy, không phải một cơ quan ra phán quyết. Một bản ghi "Pathogenic" một sao và một bản ghi "Pathogenic" ba sao không giống nhau về mức độ chắc chắn. Đọc ClinVar mà bỏ qua trạng thái xét duyệt, điều kiện bệnh và các bản gửi mâu thuẫn là đọc thiếu một nửa thông tin.

Với bác sĩ lâm sàng, câu hỏi hữu ích không phải "ClinVar ghi gì?" mà là "bản ghi này dựa trên bằng chứng nào, ai xét duyệt, có phù hợp với bệnh nhân này không, và điều gì có thể thay đổi kết luận?". Với phòng xét nghiệm, câu hỏi tương tự áp dụng cho chính báo cáo của mình. Một phân loại là một lập luận về bằng chứng, không phải một phán quyết về người bệnh.

:::info
**Ghi chú dữ liệu.** Các con số trong bài được tổng hợp từ file `submission_summary.txt` của ClinVar (bản cập nhật 29/11/2026) và trang người gửi 508641. Số liệu có thể thay đổi theo từng bản phát hành. Việc lọc người gửi theo tên chỉ mang tính minh họa, không phải một bảng xếp hạng đầy đủ. Bài viết không phải tư vấn y khoa.
:::
