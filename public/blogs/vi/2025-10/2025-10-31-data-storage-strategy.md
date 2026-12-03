---
slug: data-storage-strategy
title: "Các tầng lưu trữ và chi phí cho dữ liệu giải trình tự"
description: "Dự án giải trình tự tích luỹ read thô, alignment và tệp trung gian với tốc độ khác nhau. Một chính sách theo tầng quyết định dữ liệu nào giữ nhanh, dữ liệu nào sang object storage và dữ liệu nào vào băng từ, kèm cả chi phí truy xuất."
authors: [vieomics]
tags: [data-management, storage, article]
image: ./imgs/data-storage-strategy-cover.jpg
---

:::info
Dữ liệu giải trình tự tăng theo từng bước: một lần chạy tạo ra tệp, một phân tích tạo ra nhiều hơn, và cả hai thường tồn tại lâu hơn dự án đã tạo ra chúng. Chi phí lưu trữ vì thế là một lựa chọn thiết kế: bản sao nào nằm trên phương tiện nào và trong bao lâu. Tầng rẻ nhất không phải hệ thống rẻ nhất khi đã tính truy xuất, egress và thời gian nhân sự.
:::

## Tầng và kích thước

Hot storage là NVMe cục bộ, SSD hoặc file system song song: mili giây đến byte đầu tiên và chi phí trên mỗi terabyte cao nhất. Warm storage là object storage hoặc file system chia sẻ: vài phút, chi phí vừa phải, dành cho dữ liệu được đọc không thường xuyên. Cold storage là băng từ hoặc một lớp object storage lưu trữ: vài giờ đến vài ngày, chi phí lưu trữ thấp, có phí truy xuất và thường có thời gian lưu tối thiểu. Bản sao offline trên phương tiện tháo rời phụ thuộc vào việc có người xử lý và kiểm tra chúng.

Kích thước cần tính tuỳ assay. Một lần giải trình tự toàn hệ gene người ở 30× tạo khoảng 80–100 GB FASTQ nén. Một trăm mẫu như vậy là khoảng 10 TB trước khi alignment. BAM có kích thước tương đương FASTQ; CRAM thường nhỏ hơn 30–60% vì lưu read dựa trên genome tham chiếu. Một dự án RNA-seq nhỏ có thể 20–50 GB, còn metagenome sâu có thể vượt một terabyte. Đây là số liệu để lập kế hoạch: hãy đo đầu ra thực tế của assay và thiết bị, rồi nhân với số bản sao định giữ. Bản đang dùng, bản backup và bản offsite nhân yêu cầu lên ba lần.

## Dữ liệu nào nằm ở tầng nào

FASTQ thô là bằng chứng gốc và tốn kém để tạo lại. Giữ nó trên warm storage khi dự án đang hoạt động, chuyển sang cold sau QC, và nộp một bản vào kho nếu dữ liệu có thể công bố. Alignment CRAM lớn nhưng tái tạo được; giữ warm trong quá trình phân tích và archive sau đó. VCF, bảng count và báo cáo QC đủ nhỏ để ở hot hoặc warm. Tệp trung gian — BAM đã sắp xếp, tệp tách tạm, log của lần chạy lỗi — nên được xoá sau một lần chạy thành công, kèm ghi chép. Genome tham chiếu, index và container image thuộc tầng hot.

## Nén và định dạng

CRAM, nén dựa trên tham chiếu và FASTQ nén làm giảm hoá đơn nhưng thay đổi hồ sơ tính toán: giải mã CRAM tốn CPU, và một archive nén mạnh có thể chậm khi quét. Giữ checksum cho mọi đối tượng đã archive và thử khôi phục trước khi tin vào archive. Giải nén rồi nén lại nhiều lần thêm rủi ro mà không tiết kiệm đáng kể; chọn định dạng một lần và ghi lại công cụ cùng phiên bản.

## Mô hình chi phí

Giá lưu trữ chỉ là một dòng. Một ước tính hữu ích cộng thêm truy xuất, egress, phí request, thời gian lưu tối thiểu và thời gian nhân sự. Ví dụ, giá niêm yết từ một nhà cung cấp lớn tại thời điểm viết bài khoảng 23 USD mỗi TB-tháng cho object storage tiêu chuẩn, khoảng 4 USD mỗi TB-tháng cho lớp archive truy xuất tức thời, và khoảng 1 USD mỗi TB-tháng cho lớp deep archive. Truyền dữ liệu ra ngoài 90 USD mỗi TB sau hạn mức miễn phí. Deep archive còn có mức tối thiểu 180 ngày và phí truy xuất, nên khôi phục 30 TB có thể tốn vài trăm USD và mất nhiều giờ, tuỳ phương án truy xuất.

Cold storage phù hợp với dữ liệu không dự kiến đọc, không phải bản làm việc thứ hai.

## Chính sách vòng đời

Viết chính sách thành văn: khi nào dự án chuyển từ hot sang warm, khi nào read thô sang cold, tệp trung gian nào bị xoá, ai duyệt ngoại lệ và cách kiểm tra khôi phục. Giữ chính sách trong kiểm soát phiên bản. Xem lại khi giá lưu trữ thay đổi hoặc dự án được gia hạn. Không có người phụ trách và ngày xem lại, việc phân tầng trở thành một lần dọn dẹp bị lần chạy lớn tiếp theo xoá bỏ.

| Tầng | Phương tiện điển hình | Thời gian đến byte đầu | Dùng cho | Chi phí chính |
|---|---|---|---|---|
| Hot | NVMe, SSD, file system song song | Mili giây | Lần chạy đang hoạt động, tham chiếu, index | Dung lượng |
| Warm | Object storage, file system chia sẻ | Vài phút | Dự án đang làm, CRAM | Lưu trữ và request |
| Cold | Băng từ, object storage lưu trữ | Vài giờ | Read thô, dự án đã xong | Truy xuất và thời gian lưu tối thiểu |
| Offline | Phương tiện tháo rời | Vài ngày | Khôi phục thảm hoạ, bản sao pháp lý | Xử lý và kiểm tra |

*Bảng 1 — Các tầng, độ trễ và chi phí chi phối mỗi tầng.*

## Trên nền tảng

Trên Omicslab, dung lượng workspace gắn với chu kỳ trả trước. Khi chu kỳ kết thúc, quyền truy cập bị chặn và dữ liệu được giữ bảy ngày trước khi archive để purge; workspace do chủ sở hữu xoá có thể khôi phục trong cùng khoảng thời gian. Vì vậy nên lập kế hoạch cho lần chạy lớn theo chu kỳ sẽ chứa đầu ra, và xuất hoặc archive dữ liệu cần tồn tại lâu hơn dự án trước khi chu kỳ kết thúc. Bản ghi audit được giữ riêng khỏi dữ liệu.

:::info
**Bạn có dữ liệu riêng?** Omicslab hỗ trợ tổ chức, lưu trữ và archive dữ liệu genomics. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Stephens, Z. D., Lee, S. Y., Faghri, F. và cộng sự (2015). Big data: astronomical or genomical? *PLOS Biology*, 13(7), e1002195. https://doi.org/10.1371/journal.pbio.1002195
2. Muir, P., Li, S., Lou, S. và cộng sự (2016). The real cost of sequencing: scaling computation to keep pace with data generation. *Genome Biology*, 17, 53. https://doi.org/10.1186/s13059-016-0917-0
3. Yuan, D., Ahamed, A., Burgin, J. và cộng sự (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
4. Katz, K., Shutov, O., Lapoint, R. và cộng sự (2022). The Sequence Read Archive: a decade more of explosive growth. *Nucleic Acids Research*, 50(D1), D387–D390. https://doi.org/10.1093/nar/gkab1053

- Ảnh bìa: [Front of server racks at NERSC](https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg) — Derrick Coetzee, Wikimedia Commons, CC0
