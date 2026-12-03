---
slug: data-archiving-policy
title: "Lưu trữ dữ liệu giải trình tự: giữ gì và trong bao lâu"
description: "Archive giữ một tập dữ liệu xác định ở trạng thái đọc và diễn giải được trong một khoảng thời gian xác định. Chính sách cần nêu tệp nào mang bằng chứng, thời hạn lưu và ai duyệt việc xoá."
authors: [vieomics]
tags: [data-management, archiving, article]
image: ./imgs/data-archiving-policy-cover.jpg
---

:::info
Archive không phải backup. Backup khôi phục hệ thống sau sự cố; archive giữ một tập dữ liệu xác định ở trạng thái đọc và diễn giải được trong một khoảng thời gian xác định. Với dự án giải trình tự, câu hỏi là tệp nào mang bằng chứng, tệp nào tái tạo được, và đồng thuận, nhà tài trợ cùng tổ chức yêu cầu gì. Câu trả lời là một chính sách, không phải một thư mục.
:::

## Giữ gì

Bộ tối thiểu để tái lập gồm read thô, metadata mẫu và thư viện, phiên bản mã và container đã dùng, bản dựng genome tham chiếu và các bảng kết quả cuối. Thêm hồ sơ đồng thuận và đạo đức, vì chúng quyết định dữ liệu có được giữ và tái sử dụng hay không. Báo cáo QC và manifest kèm checksum làm archive kiểm chứng được. Alignment CRAM đáng giữ khi khả năng phân tích lại cao, nhưng có thể tái tạo từ FASTQ với một chi phí. Dữ liệu được archive và chia sẻ có thể được tái sử dụng; một phân tích về các bộ dữ liệu chia sẻ công khai cho thấy lợi thế trích dẫn có liên hệ với việc tái sử dụng (Piwowar & Vision, 2013). BAM trung gian, tệp tách tạm và log của lần chạy lỗi không phải tư liệu archive; hãy ghi lại rằng chúng từng tồn tại và đã bị xoá.

## Trong bao lâu

Thời hạn lưu do đồng thuận, phê duyệt đạo đức, điều khoản tài trợ, chính sách tổ chức và tuyên bố sẵn có dữ liệu của tạp chí quyết định, và các nguồn này không phải lúc nào cũng khớp nhau. Một số nhà tài trợ quy định dữ liệu còn sẵn có năm đến mười năm sau khi kết thúc grant, nhưng hợp đồng tài trợ cụ thể và phê duyệt đạo đức có ưu thế; hãy kiểm tra chúng thay vì giả định một mặc định (Michener, 2015). Dữ liệu người có thể cần thời hạn ngắn hơn nếu đồng thuận có giới hạn thời gian, hoặc dài hơn nếu có thoả thuận biobank. Ghi rõ thời hạn, người phụ trách và ngày xem lại. "Mãi mãi" không phải một chính sách trừ khi có người được cấp kinh phí để duy trì.

## Định dạng và tài liệu

Archive bằng định dạng mở, có tài liệu: FASTQ, CRAM, VCF, CSV hoặc TSV, văn bản thuần cho README và manifest. Tránh nén độc quyền và phần mềm cần giấy phép để đọc. Kèm README ở cấp cao nhất, manifest có checksum, bản dựng tham chiếu, phiên bản mã và container, tham số và giấy phép. Một người chưa từng thấy dự án phải có thể tìm read thô, xác định tham chiếu và lặp lại phân tích chính chỉ từ archive. Lên lịch chuyển định dạng và kiểm tra checksum sau mỗi lần chuyển.

## Ở đâu

Read thô và metadata thường thuộc một kho chuyên ngành như ENA hoặc SRA, nơi cung cấp accession và hồ sơ công khai (Yuan và cộng sự, 2023; Katz và cộng sự, 2022). Kết quả đã xử lý có thể phù hợp với kho của tổ chức hoặc một archive đa mục đích. Một biobank giữ vật liệu và dữ liệu liên quan có thể được công nhận theo ISO 20387, tiêu chuẩn quy định yêu cầu về năng lực và vận hành nhất quán (ISO, 2018). Dù chọn đâu, hãy kiểm tra cam kết lưu giữ và kế hoạch khi kho đóng cửa. Bản sao ở kho không thay thế bản sao cục bộ trong thời gian dự án hoạt động.

## Xoá dữ liệu

Việc xoá nên có kế hoạch, được ghi lại và kiểm toán được. Xoá tệp phái sinh trước dữ liệu gốc, ghi ai duyệt và khi nào, và giữ audit log tách khỏi dữ liệu mà nó mô tả. Với dữ liệu người, dùng cách xoá an toàn khi thoả thuận yêu cầu, và kiểm tra cả backup lẫn bản sao. Xoá nhầm không phải chính sách lưu giữ, và một thư mục không ai đọc được cũng không phải archive.

| Loại dữ liệu | Giữ? | Kỳ vọng thường gặp | Ghi chú |
|---|---|---|---|
| FASTQ thô | Có, nếu đồng thuận cho phép | 5–10 năm hoặc theo điều khoản tài trợ | Bản ở kho và bản cục bộ |
| CRAM | Thường có | Dự án cộng 5 năm | Tái tạo từ FASTQ với chi phí |
| VCF, bảng count | Có | 5–10 năm | Nhỏ; kèm bản dựng tham chiếu |
| Tệp trung gian | Không | Xoá sau lần chạy thành công | Ghi lại những gì đã xoá |
| Metadata và đồng thuận | Có | Bằng thời hạn của dữ liệu | Quyết định tái sử dụng và xoá |
| Mã và container | Có | Bằng thời hạn của dữ liệu | Cần để diễn giải kết quả |

*Bảng 1 — Ma trận lưu giữ chúng tôi dùng làm điểm xuất phát, không phải quy tắc pháp lý.*

## Trên nền tảng

Omicslab giữ dữ liệu workspace bảy ngày sau khi chu kỳ trả trước kết thúc, rồi archive để purge; bản ghi audit được giữ riêng. Vì vậy archive phải được lên kế hoạch trước khi hết hạn, không phải sau khi quyền truy cập bị chặn. Xuất metadata, bảng kết quả cuối và manifest khi kết thúc dự án là một phần của phân tích, không phải việc hành chính làm sau.

:::info
**Bạn có dữ liệu riêng?** Omicslab hỗ trợ tổ chức, lưu trữ và archive dữ liệu genomics. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. ISO. (2018). *ISO 20387:2018 Biotechnology — Biobanking — General requirements for biobanking*. https://www.iso.org/standard/67888.html
2. Yuan, D., Ahamed, A., Burgin, J. và cộng sự (2023). The European Nucleotide Archive in 2023. *Nucleic Acids Research*, 52(D1), D92–D97. https://doi.org/10.1093/nar/gkad1067
3. Katz, K., Shutov, O., Lapoint, R. và cộng sự (2022). The Sequence Read Archive: a decade more of explosive growth. *Nucleic Acids Research*, 50(D1), D387–D390. https://doi.org/10.1093/nar/gkab1053
4. Piwowar, H. A. & Vision, T. J. (2013). Data reuse and the open data citation advantage. *PeerJ*, 1, e175. https://doi.org/10.7717/peerj.175
5. Michener, W. K. (2015). Ten simple rules for creating a good data management plan. *PLOS Computational Biology*, 11(10), e1004525. https://doi.org/10.1371/journal.pcbi.1004525

- Ảnh bìa: [Archive storage](https://commons.wikimedia.org/wiki/File:Archive_storage_(Unsplash).jpg) — Samuel Zeller, Wikimedia Commons, CC0
