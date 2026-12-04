---
slug: rare-disease-exome
title: "Giải trình tự exome cho bệnh hiếm: từ dữ liệu đọc đến danh sách rút gọn các biến thể"
description: "Giải trình tự toàn bộ vùng mã hóa là xét nghiệm bậc đầu thường gặp cho bệnh di truyền hiếm nghi ngờ. Bài viết theo các bước từ dữ liệu giải trình tự tới danh sách rút gọn biến thể nghi ngờ, tổng hợp hiệu năng chẩn đoán được công bố và ghi nhận những nơi exome vẫn mù."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/rare-disease-exome-cover.jpg
---

:::info
Với một bệnh nhân nghi ngờ bệnh di truyền hiếm, giải trình tự toàn bộ vùng mã hóa (exome) tập trung reads vào các vùng mã hóa protein, nơi phần lớn biến thể bệnh đã biết của các bệnh Mendel được tìm thấy. Các nhóm lâm sàng đầu tiên báo cáo chẩn đoán được cho khoảng một phần tư đến một phần ba số bệnh nhân được giới thiệu, và hiệu năng đã tăng lên khi pipeline, tri thức gene–bệnh và quy mô nhóm nghiên cứu lớn dần. Exome không phủ mọi lớp biến thể, nên kết quả âm tính không khép lại ca bệnh.
:::

## Vì sao exome là điểm khởi đầu

Exome — trình tự mã hóa của các gene mã hóa protein cùng một số vùng nối và vùng không dịch mã được chọn — thường được ước tính chiếm 1–2% hệ gen. Phần lớn gene bệnh đã được thiết lập cho các rối loạn Mendel mang biến thể gây bệnh ở các vùng mã hóa này, nên exome bắt lấy lớp biến thể nhiều khả năng giải thích một kiểu hình Mendel, với chi phí giải trình tự thấp hơn nhiều so với giải trình tự toàn hệ gen.

Sự ưu tiên này là kinh nghiệm hơn là nguyên tắc: biến thể mã hóa dễ diễn giải hơn vì tác động lên protein thường dự đoán được, trong khi diễn giải biến thể không mã hóa vẫn dựa trên bằng chứng yếu hơn. Khi câu hỏi lâm sàng chỉ về nguyên nhân không mã hóa, cấu trúc hoặc liên quan lặp lại, giải trình tự toàn hệ gen có thể là xét nghiệm đầu tiên phù hợp hơn.

## Từ reads đến danh sách rút gọn

Một phân tích exome cho bệnh hiếm đi theo chuỗi bước thông thường. Reads được căn chỉnh với hệ gen tham chiếu; biến thể được gọi và gọi đồng bộ giữa các thành viên gia đình khi có sẵn; công cụ gọi số bản sao từ độ sâu đôi khi được chạy song song với gọi biến thể nhỏ; và kết quả được chú giải với mô hình gene, cơ sở dữ liệu tần suất quần thể và các bảng xếp hạng gene theo kiểu hình. Từ đó, các bộ lọc thu hẹp danh sách: hiếm trong quần thể, dự đoán gây hại, nằm trong gene có thể liên quan tới kiểu hình, và nhất quán với kiểu di truyền của bệnh nhân.

Mỗi biến thể nghi ngờ sau đó được đánh giá theo tiêu chí công bố như hướng dẫn ACMG/AMP cho biến thể trình tự (Richards và cộng sự, 2015). Báo cáo cuối thường mô tả một số nhỏ kết quả nghi ngờ, cùng các phát hiện thứ phát được phòng lab đưa vào chính sách công bố của mình.

Pipeline `nf-variants` của Omicslab (kho `vieomics/nf-variants`) đóng gói chuỗi này thành một quy trình all-in-one: gọi biến thể cho mẫu normal, tumour, tumour-only và FFPE; dữ liệu Illumina, Oxford Nanopore và MGI; cùng chú giải và phân loại ACMG/AMP trong cùng một lần chạy. Đây là bản production tương ứng với các pipeline mã nguồn mở và chưa công khai — [trang nf-variants](/blogs/nf-variants) mô tả phạm vi, còn [liên hệ](/contact) là đường đánh giá sớm.

## Các nhóm nghiên cứu đầu tiên báo cáo gì

Hiệu năng chẩn đoán là con số được trích nhiều nhất, và các con số đầu tiên nhất quán với nhau. Chuỗi lâm sàng đầu tiên tại Baylor báo cáo chẩn đoán cho khoảng một phần tư bệnh nhân được giới thiệu với rối loạn Mendel nghi ngờ (Yang và cộng sự, 2013). Chương trình exome lâm sàng tại UCLA báo cáo tỉ lệ chẩn đoán tương tự trong một chuỗi liên tiếp lớn (Lee và cộng sự, 2014). Việc triển khai lâm sàng rộng hơn trên các nhóm theo pha báo cáo các con số tương đương với biến động lớn theo kiểu hình (Retterer và cộng sự, 2016). Các hiệu năng này đạt được trên quần thể đã được giới thiệu, thường đã đi chẩn đoán nhiều năm; không nên đọc chúng như một lời hứa cho mọi bệnh nhân, vì lựa chọn kiểu hình, cấu trúc gia đình và phiên bản pipeline đều làm dịch các con số.

## Exome không thấy gì

Điểm mù của exome theo từ thiết kế. Biến thể sâu trong intron và vùng điều hòa phần lớn không có, nên biến thể intron phá vùng nối và biến đổi vùng promoter không được nhận ra trừ khi được tìm kiếm chủ đích. Biến thể cấu trúc chỉ suy ra một phần từ độ sâu thu giữ, còn tái sắp xếp cân bằng, giãn nở trình tự lặp lại và dấu epigenetic không được phủ. Độ phủ ở mức exon không đồng đều, và các exon phủ thấp là nơi các biến cố đơn exon dễ bị bỏ sót nhất.

Vì tri thức gene–bệnh liên tục tăng, thực hành chuẩn là phân tích lại exome âm tính sau vài năm; chẩn đoán mới thường xuyên được tìm thấy trong các ca trước đó âm tính, đặc biệt với gene bệnh mới được thiết lập. Phân tích lại từ dữ liệu lưu là một trong những lợi thế thực tế của xét nghiệm dựa trên giải trình tự so với xét nghiệm đơn gene.

| Giai đoạn | Mục đích | Lỗi thường gặp |
|---|---|---|
| Căn chỉnh | Đặt reads lên hệ gen tham chiếu | Ánh xạ kém ở vùng lặp lại và vùng tương đồng |
| Gọi biến thể | Phát hiện SNV và indel nhỏ | Khoảng trống phủ ở exon giàu GC; các công cụ không thống nhất |
| Gọi số bản sao | Phát hiện mất đoạn và nhân đoạn mức exon | Điểm gãy không chính xác; biến cố đơn exon không đáng tin |
| Chú giải và lọc | Xếp hạng biến thể theo tần suất và kiểu hình | Lọc quá hẹp có thể bỏ các kết quả thật |
| Diễn giải | Phân loại ứng viên theo ACMG/AMP | Tỉ lệ VUS vẫn cao; tri thức thay đổi theo thời gian |

*Bảng 1 — Các giai đoạn của phân tích exome bệnh hiếm, cùng những lỗi thường gây bỏ sót hoặc kết quả mơ hồ.*

## Một ví dụ Việt Nam: thalassemia

Thalassemia phổ biến ở Việt Nam: một tổng quan quốc gia ước tính tỉ lệ mang gene trung bình 13,8%, với khác biệt lớn giữa các nhóm dân tộc (Bach và cộng sự, 2022). Các biến thể thường gặp là một tập nhỏ — mất đoạn α-thalassemia như `--SEA`, `-α3.7` và `-α4.2`; đột biến điểm β-thalassemia như Hb E, CD41/42, IVS1-5, IVS2-654 và -28; và Hb Constant Spring. Vì vậy panel gap-PCR hoặc ARMS kết hợp giải trình tự đọc ngắn là bậc đầu tiên hiệu quả cho phần lớn bệnh nhân.

![Hai cụm gene globin α và β](./imgs/rare-disease-globin-clusters.png)

*Hình 1 — Cụm α-globin trên nhiễm sắc thể 16 và cụm β-globin trên nhiễm sắc thể 11. Các mất đoạn thalassemia thường gặp loại bỏ một hoặc nhiều gene α-globin hoặc một phần cụm β-globin, còn đột biến điểm nằm rải rác trong các gene. Sơ đồ: [Yuhrt](https://commons.wikimedia.org/wiki/File:Globin_Gene_Cluster.png), Wikimedia Commons, CC BY-SA 3.0.*

Hạn chế nằm ngay trong panel. Xét nghiệm PCR chỉ tìm các biến thể mà nó được thiết kế để tìm; một mất đoạn hiếm, điểm gãy mới, tái sắp xếp phức tạp hoặc biến thể nằm ngoài panel sẽ không được phát hiện, và WES cũng có thể bỏ sót vì độ phủ capture không đều trên các cụm globin và mất đoạn là biến cố số bản sao chứ không phải biến thể nhỏ. Vì thế một kết quả bậc đầu âm tính không loại trừ thalassemia khi kiểu hình và tiền sử gia đình vẫn gợi ý.

Đọc dài thay đổi đơn vị quan sát. Một read nanopore có thể bao trọn cụm α- hoặc β-globin, nên mất đoạn được đo trực tiếp và điểm gãy, phạm vi cùng pha đều nhìn thấy. Trong một nghiên cứu Thái Lan năm 2026, giải trình tự nanopore đọc dài phát hiện biến thể thalassemia mất đoạn và không mất đoạn với độ đồng thuận 100% so với chẩn đoán phân tử trước đó, đồng thời xử lý các ca phức tạp trong cùng lần chạy (Rujirachaivej và cộng sự, 2026). Với chẩn đoán trước sinh, khi câu hỏi thường là các biến thể nằm cùng pha hay đối pha, đó là khác biệt giữa một panel cho ca thường gặp và một ca cần xét nghiệm khác.

![Các read nanopore dài băng qua cụm α-globin](./imgs/rare-disease-thal-longreads.png)

*Hình 2 — Các read nanopore dài băng qua cụm α-globin. Mỗi thanh xám ngang là một read; mất đoạn như `--SEA`, `--THAI` và `-α3.7`, cùng đột biến điểm, hiện ra trong một read, nên điểm gãy và pha không phải suy ra từ độ sâu hay panel PCR. Từ [Rujirachaivej và cộng sự (2026)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475388/), PeerJ, CC BY 4.0; đã cắt lấy panel A.*

Đọc dài không phải xét nghiệm đầu tiên cho mọi người: panel biến thể thường gặp rẻ và nhanh hơn. Giá trị của đọc dài là bậc thứ hai khi bậc đầu âm tính hoặc không nhất quán, hoặc khi cần điểm gãy chính xác để diễn giải trước sinh.

## Thực hành

Ví dụ áp dụng hai bộ lọc chiếm phần lớn của danh sách rút gọn bệnh hiếm — tần số trong dân số và hệ quả dự đoán — lên một VCF mười biến thể, chỉ dùng thư viện chuẩn của Python.

![Quy trình: VCF đầu vào qua lọc và kiểu di truyền tới bảng rút gọn](./imgs/clinical-variant-workflow.svg)

*Hình — Chuỗi danh sách rút gọn: một VCF đã chú giải đi qua lọc tần số và hệ quả, rồi qua logic kiểu di truyền của trio, và ra một bảng xếp hạng để xem lại.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run filter
```

Dự kiến — mỗi biến thể một dòng, kèm lý do bị loại:

| CHROM | POS | REF>ALT | GENE | AF | CONSEQUENCE | DECISION |
|---|---|---|---|---|---|---|
| chr1 | 100124 | A>G | GENE1 | 0.42 | missense_variant | DROP: AF 0.42 > 0.01 |
| chr1 | 124500 | AT>A | GENE2 | 2e-05 | frameshift_variant | KEEP |
| chr2 | 305112 | T>C | GENE3 | 0.003 | synonymous_variant | DROP: synonymous_variant not damaging |
| chr2 | 411800 | G>T | GENE4 | 1e-05 | splice_donor_variant | KEEP |
| chr3 | 512344 | G>T | GENE5 | 0.011 | missense_variant | DROP: AF 0.011 > 0.01 |
| chr3 | 620099 | A>G | GENE6 | 5e-05 | intron_variant | DROP: intron_variant not damaging |
| chr4 | 701233 | C>T | GENE7 | 8e-06 | stop_gained | KEEP |
| chr4 | 812456 | T>A | GENE8 | 0.0002 | missense_variant | KEEP |
| chr5 | 903777 | A>T | GENE9 | 0.004 | 5_prime_UTR_variant | DROP: 5_prime_UTR_variant not damaging |
| chr5 | 950102 | G>C | GENE10 | 3e-05 | missense_variant | KEEP |

*Dự kiến của `pixi run filter` — `kept 5 of 10 variants (AF <= 0.01, damaging consequence)`.*

- Cả hai bộ lọc đều có việc: ngưỡng tần số loại biến thể phổ biến (AF 0.42 và 0.011), tập hệ quả loại biến thể đồng nghĩa, nội nội tử và UTR bất kể hiếm đến đâu.
- `chr3:512344` nằm ở AF 0.011, vừa trên ngưỡng 0.01 — ngưỡng là một lựa chọn, nên ngưỡng đã dùng phải đi cùng với danh sách nó tạo ra.
- Những gì sống sót là danh sách rút gọn, không phải chẩn đoán: mỗi dòng KEEP vẫn cần chú giải, khớp kiểu hình và đánh giá ACMG/AMP.
- Mọi thứ chạy ngoại tuyến trên Python chuẩn, nên mọi con số trong bảng đều kiểm tra được bằng tay.

Ví dụ đầy đủ: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## Trên nền tảng

`nf-core/raredisease` triển khai chuỗi trên — căn chỉnh, gọi biến thể nhỏ và biến thể cấu trúc, chú giải và ưu tiên theo kiểu hình — thành một quy trình có tài liệu, có phiên bản cho dữ liệu giải trình tự bệnh hiếm. Pipeline và tham số được mô tả tại [nf-co.re/raredisease](https://nf-co.re/raredisease). Cũng như mọi pipeline, phòng lab vẫn cần xác nhận (validation) trên dữ liệu và yêu cầu báo cáo của mình trước khi dùng lâm sàng.

`nf-variants` là lựa chọn production all-in-one cho cùng phân tích: loại mẫu và nền tảng là đầu vào của một quy trình, còn chú giải ACMG/AMP nằm trong đầu ra thay vì là bước hạ nguồn riêng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Yang và cộng sự (2013), *New England Journal of Medicine* — [doi:10.1056/NEJMoa1306555](https://doi.org/10.1056/NEJMoa1306555)
- Lee và cộng sự (2014), *JAMA* — [doi:10.1001/jama.2014.14604](https://doi.org/10.1001/jama.2014.14604)
- Richards và cộng sự (2015), *Genetics in Medicine* — [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
- Retterer và cộng sự (2016), *Genetics in Medicine* — [doi:10.1038/gim.2015.148](https://doi.org/10.1038/gim.2015.148)
- Bach, K. Q., Nguyen, H. T. T., Nguyen, T. H., Nguyen, M. B. & Nguyen, T. A. (2022). Thalassemia in Viet Nam. *Hemoglobin*, 62–65. [doi:10.1080/03630269.2022.2069032](https://doi.org/10.1080/03630269.2022.2069032)
- Rujirachaivej, P., Phermthong, G., Rattanakoch, P. và cộng sự (2026). Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing. *PeerJ*, 14, e21605. [PMC13475388](https://pmc.ncbi.nlm.nih.gov/articles/PMC13475388/)
