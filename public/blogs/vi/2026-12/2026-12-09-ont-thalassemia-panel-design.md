---
slug: ont-thalassemia-panel-design
title: "Omicslab cung cấp nf-variants chạy nội bộ trên OMX-1 cho sàng lọc Thalassemia: thiết kế và ứng dụng"
description: "Hai panel thalassemia long read công bố năm 2026 khác nhau ít ở máy giải trình tự mà nhiều ở thiết kế mồi. Một nghiên cứu khả thi 63 mẫu đọc sáu amplicon ngắn nằm trong gen và không báo cáo được mất đoạn α phức hợp ở mẫu No09; một thiết kế indexed 507 mẫu đặt mồi ngoài điểm gãy và gộp tới 1.152 mẫu mỗi flow cell. Panel cho Việt Nam cần gì, và OMX-1 với nf-variants chạy nó từ POD5 đến báo cáo."
tags: [variant, clinical-genomics, sequencing, product]
authors: [vieomics]
image: ./imgs/thalassemia-xiang-2026-fig3.png
updated: 2026-12-09
citations:
  - https://doi.org/10.7717/peerj.21605
  - https://doi.org/10.1186/s40246-026-01019-5
  - https://doi.org/10.1080/03630269.2022.2096461
  - https://doi.org/10.4084/mjhid.2026.002
  - https://doi.org/10.3389/fgene.2026.1960838
---

:::info
Công nghệ giải trình tự đoạn dài (long-read) nay đã đủ chín muồi để khảo sát trọn vẹn *HBA1*, *HBA2* và *HBB* chỉ trong một xét nghiệm: đọc trực tiếp mất đoạn, đột biến điểm và xác định pha ngay trên cùng một phân tử DNA. Máy giải trình tự không còn là điểm nghẽn — bài toán quyết định lúc này nằm ở thiết kế mồi và cách gộp mẫu, bởi chúng chi phối trực tiếp những gì xét nghiệm phát hiện được, số mẫu chạy được trên một flow cell và phạm vi kết luận lâm sàng của báo cáo.

Trong bài viết này, chúng tôi đặt lên bàn cân hai thiết kế tiêu biểu năm 2026 từ Rujirachaivej et al. (PeerJ) và Xiang et al. (Human Genomics) tại locus α-globin và *HBB*, phân tích luồng vận hành từ tệp POD5 đến báo cáo kết quả của OMX-1 và [`nf-variants`](/blogs/nf-variants), và đề xuất cấu hình panel tối ưu cho người Việt.
:::

![Sơ đồ OMX-1: wet lab tạo POD5, nf-variants chạy trong mạng nội bộ, báo cáo mở trên laptop; panel dưới là vùng zoom = báo cáo cuối cùng](./imgs/omx1-nfvariants-flow-report-vi.png)

*Hình 1 — Một job trên OMX-1: wet lab tạo POD5, `nf-variants` chạy trên server trong mạng nội bộ (basecall → align → gọi biến thể → chú giải → ACMG → báo cáo), và báo cáo được mở trên laptop. Panel B là đúng vùng zoom trên màn hình laptop — trang phụ lục của mẫu No09, không phải một báo cáo khác.*

## 1. Thiết kế xây dựng panel tối ưu cho ONT sàng lọc Thalassemia

Một panel ONT sàng lọc thalassemia được quyết định bởi ba lựa chọn thiết kế cốt lõi: cần định kiểu những allele nào, đặt mồi ở đâu để read chứa trọn vẹn allele đó, và gộp bao nhiêu mẫu mỗi flow cell để tối ưu chi phí. Máy giải trình tự chỉ là phần cứng thực thi; chính ba lựa chọn này mới quyết định xét nghiệm phát hiện được gì và báo cáo lâm sàng được phép kết luận tới đâu.

### Nghiên cứu Thái Lan: tốt cho nghiên cứu, chưa phải thiết kế sàng lọc

Rujirachaivej et al. (2026) là một nghiên cứu chứng minh tính khả thi gọn gàng: khảo sát 63 mẫu đã biết kiểu gen bằng multiplex long-amplicon PCR (*HBA1*, *HBA2*, *HBB* và *G6PD*) trên MinION, phân tích qua Clair3, VEP, Franklin; ghi nhận 39 biến thể với độ tương đồng 100% so với gap-PCR, allele-specific PCR và Sanger. Nghiên cứu này đã trả lời được câu hỏi: "Công nghệ long-read có làm được không?".

Tuy nhiên, thiết kế này chưa giải quyết được bài toán: "Có dùng để sàng lọc quy mô lớn được không?". Hệ thống sử dụng 11 mồi tạo ra 6 amplicon ngắn (0,9–2,5 kb), mỗi amplicon đều nằm lọt bên trong một gen. Do đó, mất đoạn chỉ được suy đoán gián tiếp qua độ phủ (coverage) và quan sát thủ công trên IGV mà không có thuật toán gọi biến thể cấu trúc (SV caller) tự động. Đồng thời, việc gắn barcode ở bước chuẩn bị thư viện giới hạn công suất ở mức 24 mẫu/flow cell. Đây là cấu hình của một nghiên cứu thử nghiệm, chưa phải của một xét nghiệm sàng lọc thường quy.

### Xiang et al.: giải bài toán bằng vị trí mồi và index

Xiang et al. (2026) thay đổi hoàn toàn đơn vị thiết kế: thay vì một amplicon đọc một gen, mỗi cặp mồi được thiết kế để đọc một allele. Bộ 13 mồi tạo ra các đoạn khuếch đại dài 1,4–16,8 kb trên *HBA* và 3,1–13,4 kb trên *HBB*, neo ở hai bên điểm gãy (breakpoint). Nhờ đó, khi xảy ra mất đoạn, sản phẩm PCR không bị biến mất mà chỉ rút ngắn chiều dài và đưa trực tiếp điểm nối (junction) vào trong lòng read.

Cụ thể: cặp mồi A-3/A-4 cách nhau 20.727 bp trên hệ gen tham chiếu nhưng chỉ còn 1,4 kb trên allele `--SEA`; cặp A-1/A-2 cho sản phẩm 9,6 kb trên allele bình thường và rút ngắn còn 5,8 kb trên `-α3.7`; cặp A-5/A-4 tạo đoạn 6,0 kb đặc trưng cho `--THAI`. Tương tự tại *HBB*, cặp B-1/B-2 cho amplicon 9,1 kb, B-3/B-4 cho 8,0 kb trên mất đoạn SEA-HPFH, và B-6/B-7 cho 8,2 kb trên Chinese Gγ(Aγδβ)⁰.

Song hành với vị trí mồi là chiến lược gộp mẫu đa tầng. Xiang đưa index trực tiếp vào mồi PCR (48 bộ), gom chung sản phẩm rồi mới gắn 24 barcode thư viện lên các nhóm đã gộp. Dung lượng lý thuyết đạt tới 48 × 24 = 1.152 mẫu/flow cell (trung bình 75 Mb/mẫu, mất khoảng 33 giờ chạy cho 48 mẫu). Chi phí chuẩn bị thư viện được chia nhỏ trên hàng loạt mẫu — đáp ứng điều kiện tiên quyết cho sàng lọc ở quy mô dân số.

### Mẫu No09: long-read không tự giải thích được mất đoạn

Mẫu No09 mang kiểu gen `-α3.7/--SEA` kèm biến thể Hb C (`HBB:c.19G>A`). Trong Bảng 1 của nghiên cứu Thái Lan, mẫu này có đủ kiểu gen α ở cột xét nghiệm thường quy và `HBB:c.19G>A` ở cột ONT, nhưng cột ONT cho *HBA1*/*HBA2* hoàn toàn trống. Khi chạy lại dữ liệu công khai này qua pipeline `nf-variants`, kết quả cho bức tranh tương tự: phát hiện biến thể *HBB* ở tần suất allele (VAF) 42,4%, nhưng không có bất kỳ lệnh gọi CNV nào tại locus α.

Nguyên nhân nằm ở vị trí đặt mồi. Hai điểm gãy của `--SEA` nằm tại tọa độ chr16:165.396 và 184.700, trong khi hai amplicon *HBA* của nhóm Thái Lan chỉ khu trú ở 172.792–173.685 và 176.596–177.719. Vì không có amplicon nào bắc qua điểm nối, các read thu được không mang thông tin điểm gãy. Trên mẫu này, mất đoạn chỉ biểu hiện dưới dạng sự chênh lệch độ phủ cực đoan: *HBA2* đạt 27,5×, *HBA1* vọt lên 5.866,8×, trong khi *HBB* là 485,6×. Độ phủ không đồng nghĩa với kiểu gen; một mất đoạn dài 19,3 kb hoàn toàn có thể bị hiểu nhầm thành hiện tượng khuếch đại gen nếu chỉ nhìn vào bảng số liệu độ phủ.

Điều này chứng minh tư duy thiết kế phải đi trước thiết bị: mồi đặt trong gen chỉ bắt được biến thể điểm; muốn định kiểu trực tiếp mất đoạn, mồi bắt buộc phải nằm ngoài điểm gãy.

| Vùng đích | Độ phủ trung bình | Base ≥ 100× |
| --- | ---: | ---: |
| *HBB* | 485,6× | 1.888 / 2.490 |
| *HBA2* | 27,5× | 0 / 834 |
| *HBA1* | 5.866,8× | 842 / 842 |
| *G6PD* | 636,2× | 5.949 / 16.181 |

*Bảng 1 — Độ phủ theo vùng đích trong lần chạy No09 (`nf-variants`, GRCh38). HBA2 có 834/842 base đạt ≥1× nhưng không có base nào đạt ≥100×; HBA1 đạt ≥100× trên toàn bộ vùng đích.*

![Ảnh IGV locus α-globin: mồi và amplicon của Rujirachaivej (Thái) nằm trong HBA2/HBA1, mồi của Xiang (BGI) nằm ngoài điểm gãy --SEA, kèm track BED mất đoạn](./imgs/thalassemia-alpha-rujirachaivej-thai-vs-xiang-bgi-2026.png)

*Hình 2 — Ảnh IGV locus α-globin (hg38) với các track BED dựng từ mồi trong phần phụ lục của từng bài. **A,** khung 31 kb: mồi của Rujirachaivej (A17F, α-2R, 3.7/20.5R) và sản phẩm 873/1.110 bp nằm trọn trong gen; mồi A-3 và A-4 của Xiang nằm ngoài điểm gãy `--SEA`, cách nhau 20,7 kb trên tham chiếu và rút ngắn còn 1,4 kb trên allele mất đoạn. **B, C,** phóng to hai sản phẩm *HBA* kích thước 1,4–1,8 kb. Khoảng tọa độ `-α3.7` và `-α4.2` mang tính chất gần đúng; `--SEA` sử dụng điểm gãy đã công bố.*

Logic tương tự cũng áp dụng cho locus *HBB*: sản phẩm 2.490 bp của Rujirachaivej chỉ bao phủ nội gen, trong khi amplicon B-1/B-2 của Xiang dài tới 9,1 kb, phủ trọn *HBB*, *HBD* cùng vùng gian gen (Hình 3). Đối với các mất đoạn lớn trên cụm gen β, cặp B-3/B-4 tạo đoạn 8,0 kb cho SEA-HPFH, B-3/B-5 cho 4,9 kb trên Filipino và B-6/B-7 cho 8,2 kb trên Chinese Gγ(Aγδβ)⁰.

![Ảnh IGV locus HBB so sánh sản phẩm 2.490 bp trong gen của Rujirachaivej với sản phẩm 9,1 kb B-1/B-2 của Xiang](./imgs/thalassemia-hbb-rujirachaivej-vs-xiang-bgi-2026.png)

*Hình 3 — Locus *HBB* trên hg38. Sản phẩm F13/L6A của Rujirachaivej (2.490 bp) phủ gen và vùng lân cận; sản phẩm B-1/B-2 của Xiang (9,1 kb) phủ trọn *HBB*, *HBD* và vùng gian gen. Mồi B-3 bên phải được dùng chung với các mồi tầm xa để bắt các mất đoạn lớn của cụm β.*

### Danh mục mồi

| Thiết kế | Locus | Mồi | Vị trí (hg38) | Sản phẩm khuếch đại |
| --- | --- | --- | --- | --- |
| Rujirachaivej | *HBA2* | A17F | 172.792–172.812 | 873 bp (với α-2R) |
| Rujirachaivej | *HBA2* | α-2R | 173.666–173.685 | 873 bp (với A17F) |
| Rujirachaivej | *HBA1* | A17F | 176.596–176.616 | 1.110 bp (với 3.7/20.5R) |
| Rujirachaivej | *HBA1* | 3.7/20.5R | 177.698–177.719 | 1.110 bp (với A17F) |
| Rujirachaivej | *HBB* | F13 | 5.225.401–5.225.421 | 2.490 bp (với L6A) |
| Rujirachaivej | *HBB* | L6A | 5.227.891–5.227.911 | 2.490 bp (với F13) |
| Xiang | *HBA* | A-1 | 169.269–169.291 | 9,6 kb; 5,8 kb trên `-α3.7` (với A-2) |
| Xiang | *HBA* | A-2 | 178.806–178.830 | (với A-1) |
| Xiang | *HBA* | A-3 | 165.245–165.277 | 1,4 kb trên `--SEA` (với A-4) |
| Xiang | *HBA* | A-4 | 185.947–185.972 | (với A-3 hoặc A-5) |
| Xiang | *HBA* | A-5 | 146.487–146.509 | 6,0 kb trên `--THAI` (với A-4) |
| Xiang | *HBB* | B-1 | 5.228.685–5.228.709 | 9,1 kb (với B-2) |
| Xiang | *HBB* | B-2 | 5.237.748–5.237.772 | (với B-1) |
| Xiang | *HBB* | B-3 | 5.236.060–5.236.084 | 8,0 kb trên SEA-HPFH (với B-4) |
| Xiang | *HBB* | B-4 | 5.200.658–5.200.682 | (với B-3) |
| Xiang | *HBB* | B-5 | 5.112.671–5.112.695 | 4,9 kb trên Filipino (với B-3) |
| Xiang | *HBB* | B-6 | 5.255.756–5.255.778 | 8,2 kb (với B-7) |
| Xiang | *HBB* | B-7 | 5.168.742–5.168.766 | (với B-6) |
| Xiang | *HBB* | B-8 | 5.131.111–5.131.135 | 6,7 kb trên Siriraj (với B-6) |

*Bảng 2 — Mồi cho HBA1, HBA2 và HBB. Các mồi G6PD thuộc panel của Rujirachaivej nằm ngoài phạm vi đối chiếu của bài viết này.*

## 2. OMX-1 và nf-variants với dữ liệu ONT

Nếu Phần 1 giải quyết bài toán thiết kế mồi, phần này tối ưu hóa quy trình vận hành. `nf-variants` là pipeline tin sinh học chạy trực tiếp tại chỗ trên hệ thống OMX-1, tiếp nhận dữ liệu ngay từ tệp thô POD5 hoặc FASTQ để thực hiện trọn vẹn các bước: basecalling (Dorado), ánh xạ hệ gen (Minimap2), gọi biến thể SNV/indel (Clair3), gọi biến thể cấu trúc (Sniffles), chú giải biến thể (VEP/FASTVEP), phân loại theo chuẩn ACMG/AMP 2026.1 và xuất báo cáo tiếng Việt hoàn chỉnh.

Với kiến trúc này, ranh giới vận hành tại phòng xét nghiệm được phân tách rành mạch:

- **Phòng ướt (Wet lab):** Tách chiết DNA, chạy multiplex PCR, chuẩn bị thư viện và nạp mẫu lên flow cell.
- **Hệ thống OMX-1:** Tự động xử lý toàn bộ khâu tin sinh học từ tệp POD5 cho đến khi xuất phiếu kết quả.

Toàn bộ dữ liệu giải trình tự lưu chuyển khép kín trong mạng nội bộ: OMX-1 kết nối trực tiếp với máy giải trình tự và hệ thống lưu trữ NAS, xuất báo cáo theo đúng biểu mẫu của từng đơn vị, đồng thời sẵn sàng chia sẻ tài nguyên tính toán cho các xét nghiệm di truyền khác. Ngay khi phòng ướt xuất ra tệp POD5, khâu phân tích không còn là một bài toán rời rạc đòi hỏi hạ tầng máy chủ riêng hay nhân sự tin sinh học vận hành thủ công — nó trở thành một tác vụ (job) tự động hóa ngay tại chỗ.

Bài toán quy mô cũng được tích hợp sẵn trong luồng xử lý. Việc kết hợp 48 bộ index trên mồi cùng 24 barcode thư viện cho phép gộp tối đa 1.152 mẫu trên một flow cell (75 Mb/mẫu, thời gian chạy khoảng 33 giờ cho mẻ 48 mẫu). Nhờ chia sẻ chi phí chuẩn bị thư viện, giá thành trên từng mẫu giảm sâu, tạo tiền đề triển khai sàng lọc trên diện rộng (Hình 4).

![Sơ đồ so sánh 24 barcode ở bước chuẩn bị thư viện với 48 mồi indexed cộng 24 barcode trên thư viện đã gộp](./imgs/thalassemia-indexed-pooling.png)

*Hình 4 — Hai chiến lược gộp mẫu. Gắn barcode ở bước chuẩn bị thư viện giới hạn công suất ở mức 24 mẫu/lần chạy. Việc tích hợp index ngay trong mồi trước khi gắn barcode lên thư viện gộp giúp nhân công suất lên 48 lần và phân bổ lại chi phí chuẩn bị thư viện vào một phản ứng dùng chung.*

Để vận hành ổn định, mỗi panel cần được khai báo bộ cấu hình chuyên biệt gồm: tệp BED vùng đích, danh mục mồi, hệ gen tham chiếu tùy biến (dành riêng cho các allele dung hợp hoặc đa bản sao) và ngưỡng kiểm soát chất lượng (QC) cho từng amplicon. Toàn bộ khung phần mềm này đã sẵn sàng trên `nf-variants`; mảnh ghép còn lại để hoàn thiện quy trình là tối ưu hóa phản ứng wet lab và bộ mẫu kiểm chứng lâm sàng.

## 3. Thách thức cho Việt Nam: phổ allele, dữ liệu quần thể và hệ gen tham chiếu tùy biến

Phổ đột biến thalassemia tại Việt Nam mang những đặc thù riêng, không hoàn toàn trùng khớp với quần thể Thái Lan hay Trung Quốc. Do đó, một panel hiệu quả phải được thiết kế dựa trên dữ liệu dịch tễ bản địa thay vì sao chép nguyên mẫu từ nước ngoài. Các công bố dịch tễ tại Việt Nam chỉ ra ba nhóm biến thể trọng tâm cần kiểm soát:

- **Mất đoạn α-globin:** Trong nghiên cứu trên 5.880 thai phụ, `--SEA` chiếm tới 55,0% số người mang gen α-thalassemia, theo sau là `-α3.7` (14,0%) và `-α4.2` (9,8%) (Lam et al., 2022). Ở nhóm 1.240 trẻ em tại Hà Nội, `--SEA` chiếm 49,83% tổng số allele α⁰, trong khi Hb Constant Spring chiếm 31,53% nhóm biến thể α⁺ (Nguyen et al., 2026).
- **Biến thể β-globin:** Hb E chiếm 67,6% người mang gen β-thalassemia, kế đến là các đột biến tại codon 17, codon 41/42 và codon 71/72 (Lam et al., 2022). Đáng chú ý, hai biến thể vùng không mã hóa có tần suất đủ lớn để bắt buộc phải đưa vào tầm ngắm là `HBB:c.-78A>G` (chiếm 2,56%) và `HBB:c.316-197C>T` (0,81% số allele trong cohort nhi khoa) (Nguyen et al., 2026).
- **Allele dung hợp (Fusion alleles):** Một nghiên cứu sàng lọc long-read tiến cứu ghi nhận allele Hong Kong αα (`HKαα`) xuất hiện ở 15/3.534 người (tỷ lệ 0,42%) (Lin et al., 2026) — biến thể này thường bị các xét nghiệm thường quy nhận diện nhầm thành mất đoạn `-α3.7` đơn thuần. Tần suất thực tế của `HKαα` tại Việt Nam hiện chưa được thống kê đầy đủ trong các bộ dữ liệu hiện có.

Từ thực tế dịch tễ này, việc thiết kế panel cho Việt Nam cần tuân thủ ba nguyên tắc kỹ thuật:

- **Phủ trọn vẹn gen HBB:** Không giới hạn ở các exon mà phải bao phủ toàn bộ vùng promoter và intron để bắt trọn các biến thể điều hòa quan trọng như `c.-78A>G` hay `c.316-197C>T`.
- **Mở rộng vùng bao phủ cụm α:** Mồi phải được đặt bên ngoài các điểm gãy của `--SEA`, `-α3.7`, `-α4.2`, đồng thời bổ sung vùng điều hòa ngược dòng HS-40 (vùng mà thiết kế của Rujirachaivej đã bỏ sót).
- **Định kiểu dựa trên hệ gen tham chiếu tùy biến:** Pipeline phân tích phải có khả năng nhận diện các allele tái sắp xếp cấu trúc phức tạp thay vì chỉ ánh xạ lên hệ gen tuyến tính tiêu chuẩn.

Trường hợp của `HKαα` là một ví dụ điển hình. Đây là allele hình thành do sự dung hợp giữa *HBA2* và *HBA1* mà hệ gen tham chiếu tuyến tính không thể biểu diễn chính xác, đòi hỏi phải xây dựng các chuỗi tham chiếu tùy biến đi kèm thuật toán gọi biến thể tương thích. Hiện tại, chúng tôi đã xây dựng hoàn chỉnh cấu hình tham chiếu tùy biến cho allele `HKαα` trên hệ thống; phương pháp này hoàn toàn có thể nhân rộng cho bất kỳ biến thể cấu trúc đặc thù nào được phát hiện thêm trong quần thể người Việt. Nguyên tắc cốt lõi là danh sách allele mục tiêu phải được xác lập trước từ dữ liệu kiểu gen bản địa, sau đó hệ gen tham chiếu và thuật toán sẽ được tinh chỉnh bám sát theo danh sách đó.

:::info
**Hợp tác xây dựng panel thalassemia cho người Việt.** Nếu phòng xét nghiệm của bạn đã sẵn sàng triển khai quy trình chuẩn bị thư viện long-read và đang tìm kiếm một panel thalassemia được thiết kế chuyên biệt cho phổ đột biến tại Việt Nam, hãy kết nối với chúng tôi. Chúng tôi có thể đồng hành từ khâu rà soát dữ liệu kiểu gen hiện có, tối ưu hóa thiết kế mồi cho đến chạy kiểm chứng toàn diện trên `nf-variants` và OMX-1.
:::

## Tài liệu tham khảo

- Rujirachaivej P, Phermthong P, Rattanakoch P, Treeravatananon L, Saelee N, Chaweewattanaskul S, et al. Simultaneous detection of thalassemia, hemoglobinopathies, and G6PD variants using long-read nanopore sequencing: genetic complexity and heterogeneity in Thailand. *PeerJ.* 2026;14:e21605. [doi:10.7717/peerj.21605](https://doi.org/10.7717/peerj.21605)
- Xiang J, Peng J, Sun X, Jiang C, Zhao H, Guo Y, et al. The comprehensive detection of hemoglobinopathy variants via long-read sequencing. *Human Genomics.* 2026;20:158. [doi:10.1186/s40246-026-01019-5](https://doi.org/10.1186/s40246-026-01019-5)
- Lam TT, Nguyen DT, Le QT, Nguyen DA, Hoang DTT, Nguyen HD, et al. Combined gap-polymerase chain reaction and targeted next-generation sequencing improve α- and β-thalassemia carrier screening in pregnant women in Vietnam. *Hemoglobin.* 2022;46(4):233–239. [doi:10.1080/03630269.2022.2096461](https://doi.org/10.1080/03630269.2022.2096461)
- Nguyen ND, Nguyen HT, Nguyen TC, Phi TNA, Nguyen TTH, Le TTH, et al. Subtype distribution and mutation spectrum of thalassemia in children under 10 years in Northern Vietnam. *Mediterranean Journal of Hematology and Infectious Diseases.* 2026;18(1):e2026002. [doi:10.4084/mjhid.2026.002](https://doi.org/10.4084/mjhid.2026.002)
- Lin R, Yu W, Wu Y, Wu A, Du Q, Lu Y, et al. Accurate genetic diagnosis of HKαα by using long read sequencing facilitates effective thalassemia carrier screening. *Frontiers in Genetics.* 2026;17:1960838. [doi:10.3389/fgene.2026.1960838](https://doi.org/10.3389/fgene.2026.1960838)

Để xem bối cảnh về panel amplicon — gap-PCR, NIPT và giới hạn của short read — xem [Amplicon panel cho thalassemia](/blogs/amplicon-panels). Về pipeline, xem [nf-variants](/blogs/nf-variants).

*Ảnh bìa: Hình 3 từ Xiang et al. (2026), CC BY 4.0.*
