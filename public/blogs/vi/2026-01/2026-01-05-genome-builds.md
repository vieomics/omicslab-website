---
slug: genome-builds
title: "Các phiên bản genome: GRCh37 so với GRCh38 và vì sao tọa độ bị lệch"
description: "Genome build là gì, GRCh37 và GRCh38 khác nhau ở đâu, và vì sao một tệp BED hay một vị trí biến thể có thể chỉ vào chỗ khác sau khi đổi build."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/genome-builds-cover.jpg
---

:::info
Một assembly tham chiếu không chỉ là trình tự — nó là một hệ tọa độ. Mọi vị trí, mọi khoảng BED và mọi dòng VCF đều được định nghĩa theo một build cụ thể, và hai build có thể cùng gọi "chr1:1.000.000" mà chỉ vào hai base khác nhau. Khi tệp GRCh37 được phân tích trên GRCh38, hoặc ngược lại, phân tích thường không báo lỗi lớn; nó âm thầm trả về các vị trí bị lệch hoặc bị bỏ sót. Bài viết này tóm tắt hai build chứa gì và sự lệch nhau đến từ đâu.
:::

<!--truncate-->

## Build là gì

Một genome build cố định trình tự của từng chromosome và hệ tọa độ đặt trên đó. Các build của người được Genome Reference Consortium (GRC) tạo ra; GRCh37 phát hành năm 2009 và GRCh38 năm 2013, và mỗi build tiếp tục có các bản patch bổ sung trình tự mà không thay đổi tọa độ chromosome chính. Nhưng giữa hai build, tọa độ không được bảo toàn: trình tự được thêm, thay thế hoặc đổi chiều, nên cùng một vị trí số có thể chỉ đến các base khác nhau ở mỗi build.

## GRCh38 thay đổi những gì

GRCh38 bổ sung một lượng trình tự đáng kể so với GRCh37, gồm các alternate locus cho vùng có đa dạng cấu trúc cao, biểu diễn centromere cập nhật, và trình tự mới cho những vùng trước đây còn là khoảng trống. Nghiên cứu của Schneider và cộng sự so sánh hai build và ghi lại những thay đổi này cùng tác động của chúng lên quy trình phân tích. Nhiều nghiên cứu báo cáo biểu diễn biến thể tốt hơn trên GRCh38 ở những vùng trước đây bị gộp hoặc thiếu, đồng thời cũng chỉ ra cái giá: các contig alternate và cách đặt tên chromosome dài hơn làm tăng khối lượng sổ sách mà pipeline phải theo.

## Vì sao tọa độ bị lệch

Chế độ lỗi rất trực tiếp: một tệp BED hay vị trí biến thể viết theo build này được áp lên build khác. Vì tên chromosome giống hệt nhau (`chr1` ở cả hai build), sự lệch không lộ ra — khoảng chỉ đơn giản rơi vào trình tự khác. Chuyển đổi qua build cần các tệp chain (do cơ sở dữ liệu UCSC Genome Browser duy trì) và các công cụ như CrossMap hay UCSC liftOver, và ngay cả khi đó một số vị trí không chuyển được trơn tru, chẳng hạn khi vùng đã dịch chuyển hoặc đổi chiều giữa hai build.

![Cùng một locus trên chr10 được vẽ ở cả hai build: ở hg19 là chr10:47,000,004, ở hg38 là chr10:46,549,613, với transcript ở hai chiều ngược nhau, kèm quan hệ tọa độ một-nhiều và nhiều-một giữa hai assembly](./imgs/genome-builds-liftover-hg19-hg38.png)

*Hình 1 — Cùng một locus dưới hai hệ tọa độ, và những trường hợp không có vị trí tương ứng duy nhất. (A) Một biến thể trong vùng GPRIN2 trên nhiễm sắc thể 10: ở chr10:47,000,004 trong hg19 và chr10:46,549,613 trong hg38 (hg19 và hg38 là tên UCSC của GRCh37 và GRCh38), nằm trên hai chiều transcript ngược nhau, nên cách ghi REF/ALT đảo chiều trong khi codon vẫn là V375. (B) Không phải locus nào cũng là một-với-một: một vị trí hg19 ứng với hai vị trí hg38 (one-to-many) và một vị trí hg38 ứng với hai vị trí hg19 (many-to-one), các mũi tên chỉ hướng của từng phép chuyển đổi — trường hợp mà phép chuyển đổi giữa hai build có nhiều hơn một ứng viên đích thay vì chỉ một. Hình 5 từ [Moon và cộng sự (2026), *International Journal of Molecular Sciences* 27(22):10305](https://doi.org/10.3390/ijms272210305), CC BY 4.0; tệp hình qua [PMC13803902](https://pmc.ncbi.nlm.nih.gov/articles/PMC13803902/), giữ nguyên không thay đổi.*

| | GRCh37 | GRCh38 |
|---|---|---|
| Phát hành | 2009 | 2013 |
| Alternate locus | Ít | Nhiều hơn nhiều, gồm trình tự mới |
| Centromere | Phần lớn là khoảng trống | Biểu diễn cập nhật |
| Sử dụng phổ biến | Bộ dữ liệu cũ, nhiều VCF lưu trữ | Mặc định hiện tại cho pipeline mới |

*Bảng 1 — Khác biệt thực tế giữa hai build người mà phần lớn dự án vẫn phải đối chiếu.*

## Giữ build nhất quán

Các biện pháp thực dụng không mấy hấp dẫn. Ghi lại build (và bản phát hành chú giải) cùng mọi tệp kết quả, trong tên tệp hoặc metadata thay vì chỉ trong sổ ghi chép. Chuyển đổi một lần, tại ranh giới của dự án, và kiểm tra lại một mẫu vị trí sau đó thay vì tin conversion một cách âm thầm. Và coi bộ dữ liệu lẫn build là vấn đề chất lượng dữ liệu: gộp các VCF viết theo build khác nhau cho ra callset trông đầy đủ mà thực ra không. Trong thực tế, phần lớn nhầm lẫn tọa độ khi phản biện đều quay về một build không được ghi ở đâu cả.

## Trên nền tảng

`nf-core/sarek` chọn tham chiếu bằng `--genome`, với cả GRCh37 lẫn GRCh38 sẵn có dưới dạng tham chiếu đã chuẩn bị, nên mapping, recalibration và gọi biến thể chạy trên cùng một build xuyên suốt quy trình. Pipeline, tham số và container được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, tham chiếu đã chọn hiển thị trong tham số của lần chạy, nên build của mọi kết quả đều truy ngược về cấu hình lần chạy được.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Schneider và cộng sự (2017), *BMC Genomics* — [doi:10.1186/s12864-017-3787-7](https://doi.org/10.1186/s12864-017-3787-7)
- Church và cộng sự (2011), *PLoS Biology* — [doi:10.1371/journal.pbio.1001091](https://doi.org/10.1371/journal.pbio.1001091)
- Zerbino và cộng sự (2018), *Nucleic Acids Research* — [doi:10.1093/nar/gkx1098](https://doi.org/10.1093/nar/gkx1098)
- Haeussler và cộng sự (2019), *Nucleic Acids Research* — [doi:10.1093/nar/gky1084](https://doi.org/10.1093/nar/gky1084)
- Moon và cộng sự (2026), *International Journal of Molecular Sciences* — [doi:10.3390/ijms272210305](https://doi.org/10.3390/ijms272210305)
- `nf-core/sarek` — [nf-co.re/sarek](https://nf-co.re/sarek)
