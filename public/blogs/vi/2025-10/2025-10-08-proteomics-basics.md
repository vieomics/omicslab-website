---
slug: proteomics-basics
title: "Proteomics bằng khối phổ: dữ liệu là gì"
description: "Phần lớn dữ liệu proteomics đến từ khối phổ đo peptide chứ không đo protein trực tiếp. Bài ngắn về các mức dữ liệu, lý do nhận diện mang tính thống kê, và cường độ protein thực chất đại diện cho điều gì."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/proteomics-basics-cover.jpg
---

:::info
Proteomics bằng khối phổ đo các ion peptide, không đo protein trực tiếp. Mẫu được tiêu hoá bằng enzyme, các peptide thu được tách bằng sắc ký lỏng rồi ion hoá, và máy ghi các tỷ lệ khối-điện tích cùng cường độ của ion. Mọi thứ ở phía sau — nhận diện protein, định lượng, các kết luận về pathway — đều là suy luận từ những phép đo đó, và suy luận có các kiểu thất bại đã biết. Bài này mô tả các mức dữ liệu của một thí nghiệm shotgun điển hình và điểm bất định đi vào từ đâu.
:::

## Từ protein đến phổ

Trong quy trình bottom-up chuẩn, protein được chiết, khử, alkyl hoá và cắt thành peptide, thường bằng trypsin. Cột sắc ký lỏng tách hỗn hợp peptide, phần lớn theo độ kị nước, và peptide thoát ra đi vào máy khối phổ (Aebersold và Mann, 2003). Hai mức đo diễn ra tiếp theo. Phổ khảo sát (MS1) ghi các ion peptide nguyên vẹn; máy chọn một số ion trong số đó, cắt mảnh trong buồng va chạm, và ghi phổ ion sản phẩm (MS2). Ở chế độ data-dependent acquisition (DDA) việc chọn dựa trên cường độ tín hiệu, còn ở data-independent acquisition (DIA) các cửa sổ cách ly rộng quét qua vùng m/z, nhờ đó phổ mảnh được ghi ổn định hơn nhưng các phổ cũng rối hơn (Ludwig và cộng sự, 2018).

![Thu nhận SWATH-MS: một lượt quét khảo sát MS1, rồi 32 lượt quét MS2 qua các cửa sổ cách ly tiền chất 25 m/z tăng dần, kèm phổ MS1 và MS2 đo được](./imgs/lcms-swath-acquisition-fig1.jpg)

*Hình 1 — Một chu kỳ DIA ghi được những gì. Lượt quét khảo sát (MS1) đo các ion peptide nguyên vẹn; bầu tứ cực sau đó bước qua 32 cửa sổ rộng 25 m/z, và mọi ion trong một cửa sổ được cắt mảnh rồi ghi chung thành một phổ MS2, từ đó truy vết ion mảnh theo từng peptide trên trục thời gian sắc ký (XIC). Hai panel dưới cho thấy một phổ MS1 đo được và các phổ MS2 của ba tiền chất được cách ly cùng lúc. Hình minh hoạ biến thể SWATH-MS mà tài liệu hướng dẫn trình bày; cấu trúc MS1 → chọn → cắt mảnh là chung cho một lượt chạy DDA, với việc chọn theo cường độ tín hiệu thay vì lịch cửa sổ cố định. Từ Hình 1 của Ludwig và cộng sự (2018), [Molecular Systems Biology 14:e8126](https://doi.org/10.15252/msb.20178126), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); tệp hình qua [PMC6088389](https://pmc.ncbi.nlm.nih.gov/articles/PMC6088389/figure/Fig1/); giữ nguyên.*

## Tệp đầu ra chứa những gì

Tệp raw riêng biệt theo từng hãng sản xuất, và việc trao đổi giữa các công cụ thường đi qua định dạng mzML, vốn lưu phổ và siêu dữ liệu theo một schema chung (Deutsch, 2008). Sau khi tìm kiếm với cơ sở dữ liệu trình tự protein, các đối tượng làm việc là: peptide-spectrum match (PSM) kèm điểm số và ước lượng tỉ lệ phát hiện giả, cường độ peptide, và cuối cùng là các nhóm protein với lượng suy ra. Một bảng kết quả điển hình từ một lượt DDA label-free chứa hàng nghìn nhóm protein, mỗi nhóm có cột cường độ theo mẫu và nhiều giá trị khuyết.

## Nhận diện vì sao mang tính thống kê

Máy không bao giờ đọc được trình tự. Một phổ được tính điểm so với các phổ lý thuyết sinh từ cơ sở dữ liệu, và các khớp tốt được chấp nhận theo một tỉ lệ lỗi mục tiêu. Bộ kiểm soát chủ đạo là chiến lược target-decoy: một cơ sở dữ liệu đảo chiều hoặc xáo trộn được tìm song song, tỉ lệ trúng ở đó ước lượng tỉ lệ phát hiện giả trong các trúng mục tiêu (Elias và Gygi, 2007). Hai hệ quả theo sau. Thứ nhất, q-value là thuộc tính của cả tập nhận diện, không phải một chứng nhận cho từng peptide. Thứ hai, chuyển từ PSM sang protein là một bài toán suy luận riêng, vì peptide dùng chung giữa các protein liên quan không thể phân biệt chúng, nên báo cáo thường gộp thành "nhóm protein".

| Mức dữ liệu | Đại diện cho điều gì | Lưu ý thường gặp |
|---|---|---|
| Phổ MS1 và MS2 | m/z và cường độ đo được của peptide ion hoá | Định dạng khác nhau theo hãng; chuyển sang mzML là bản dịch, không phải bản sao không mất dữ liệu |
| Peptide-spectrum match | Một phổ được gán cho trình tự peptide, kèm điểm và q-value | Việc gán mang tính thống kê; q-value nhỏ mô tả cả tập, không phải từng khớp |
| Cường độ nhóm protein | Gộp từ peptide, thường bằng tổng hoặc trung vị | Peptide dùng chung khiến một số protein không thể phân biệt với nhau |

*Bảng 1 — Ba mức dữ liệu của một lượt proteomics shotgun, và điều mỗi mức có thể che giấu.*

Định lượng có những giới hạn riêng. Cường độ thường là tương đối và chịu tác động của hiệu suất ion hoá, vốn khác nhau giữa các peptide hàng bậc độ lớn; so sánh chỉ đáng tin khi giữa các điều kiện đo cùng cách, cho cùng peptide hoặc protein. Các phương pháp gán nhãn (TMT, SILAC) và DIA làm giảm một số nguồn biến thiên nhưng lại tạo ra nguồn khác, nên không phương pháp nào thay thế được lặp sinh học.

## Trên nền tảng

`nf-core/quantms` phụ trách nửa đầu của quy trình proteomics: siêu dữ liệu theo chuẩn SDRF, chuyển sang mzML, tìm kiếm cơ sở dữ liệu, kiểm soát FDR ở mức PSM, và định lượng cho các thiết kế label-free DDA, DIA và TMT ([nf-co.re/quantms](https://nf-co.re/quantms)). Pipeline trả về bảng bằng chứng — PSM, peptide, nhóm protein — và để phần diễn giải sinh học cho một bước riêng.

:::info
**Đang lên kế hoạch multi-omics?** Omicslab chạy và tích hợp các lớp omics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Aebersold, R. & Mann, M. (2003). Mass spectrometry-based proteomics. *Nature*, 422, 198–207. https://doi.org/10.1038/nature02011
2. Deutsch, E. W. (2008). mzML: a single, unifying data format for mass spectrometer output. *Proteomics*, 8, 2776–2777. https://doi.org/10.1002/pmic.200890049
3. Elias, J. E. & Gygi, S. P. (2007). Target-decoy search strategy for increased confidence in large-scale protein identifications by mass spectrometry. *Nature Methods*, 4, 207–214. https://doi.org/10.1038/nmeth988
4. Ludwig, C. và cộng sự (2018). Data-independent acquisition-based SWATH-MS for quantitative proteomics: a tutorial. *Molecular Systems Biology*, 14, e8126. https://doi.org/10.15252/msb.20178126

- Ảnh bìa: [Model 21-103 Mass Spectrometer in use at Exxon analytical research laboratory 1974](https://commons.wikimedia.org/wiki/File:Model_21-103_Mass_Spectrometer_in_use_at_Exxon_analytical_research_laboratory_1974.jpeg) — Science History Institute, Wikimedia Commons, Public domain
