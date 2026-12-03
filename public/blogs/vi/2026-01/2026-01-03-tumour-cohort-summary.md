---
slug: tumour-cohort-summary
title: "Tổng hợp một cohort khối u: từ bảng biến thể đến biểu đồ"
description: "Các VCF từng mẫu trở thành góc nhìn cohort — tệp MAF, bảng tần suất, oncoplot và phổ đột biến — như thế nào, và những lựa chọn khi tổng hợp định hình điều gì biểu đồ tổng hợp cho thấy."
authors: [vieomics]
tags: [cancer-genomics, cohort-analysis, article]
image: ./imgs/tumour-cohort-summary-cover.jpg
---

:::info
Một dự án giải trình tự cho ra một tệp biến thể cho mỗi mẫu, và những câu hỏi đáng quan tâm thường nằm ở cấp cohort: gene nào bị biến đổi thường nhất, những biến đổi nào loại trừ nhau, gánh đột biến phân bố ra sao. Tổng hợp cohort là bước biến các lệnh gọi từng mẫu thành các bảng và biểu đồ đó. Bài viết này mô tả con đường chuẩn — gộp về một định dạng chung, bảng tổng hợp, và các biểu đồ cohort tiêu chuẩn — cùng những lựa chọn trong bước này âm thầm thay đổi điều biểu đồ cho thấy.
:::

## Từ tệp từng mẫu đến một bảng

VCF của mỗi mẫu ghi biến thể so với trình tự tham chiếu; tệp không nói gì về những gì các mẫu khác mang. Tổng hợp tổ chức lại các lệnh gọi này thành một cấu trúc duy nhất — thường mỗi biến thể mỗi mẫu một dòng, với gene, hệ quả, tỷ lệ allele và độ phủ — và đồng bộ chúng giữa các mẫu. Việc đồng bộ này quan trọng: nếu các mẫu được gọi bằng công cụ khác nhau hoặc chú giải vào những thời điểm khác nhau, bảng gộp sẽ chứa sự dị biến mang tính artefact trước khi bất kỳ sinh học nào được đếm.

## MAF như định dạng trao đổi chung

| Kết quả đầu ra | Nội dung điển hình | Công cụ điển hình | Lưu ý chính |
|---|---|---|---|
| Bảng biến thể gộp | Mỗi biến thể mỗi mẫu một dòng, đã chú giải | Chuyển sang MAF, maftools | Nhất quán phiên bản chú giải |
| Tổng hợp cấp gene | Tần suất biến đổi, phân rã theo loại cho từng gene | Các hàm tổng hợp của maftools | Quy tắc lọc định hình tần suất |
| Biểu đồ cohort | Oncoplot, tần suất, đồng xuất hiện, TMB, phổ đột biến | maftools, cBioPortal | Cohort nhỏ, cấu trúc batch |

*Bảng 1 — Các kết quả của một bản tổng hợp cohort khối u, từ bảng biến thể trở lên.*

Mutation Annotation Format (MAF) đã trở thành định dạng trao đổi chung cho bước này: mỗi biến thể một dòng, kèm chú giải gene và hệ quả. Gói maftools đọc MAF và cung cấp các mô-đun tổng hợp và trực quan hóa thường dùng trong nghiên cứu ung thư; cBioPortal đưa ra một đường khác, lưu nghiên cứu trong một cổng thông tin nơi oncoprint và góc nhìn tần suất được tạo tương tác.

## Các biểu đồ cohort tiêu chuẩn

Bốn dạng biểu đồ phủ hầu hết nhu cầu tổng hợp. Oncoplot đặt mẫu thành cột và các gene bị biến đổi nhiều nhất thành dòng, với ký hiệu cho loại biến đổi — góc nhìn đầu tiên mà phần lớn người đọc hỏi đến. Cột tần suất cho tần suất biến đổi theo gene hoặc con đường. Kiểm tra đồng xuất hiện và loại trừ tương hỗ hỏi các cặp biến đổi xuất hiện cùng nhau nhiều hơn hay ít hơn dự kiến. Biểu đồ gánh đột biến và phổ đột biến tóm tắt chính các biến thể. Mỗi biểu đồ trả lời một câu hỏi cụ thể, và một báo cáo cohort nêu rõ câu hỏi của mình ngay từ đầu thường ngắn hơn một báo cáo gôm tất cả.

## Những lựa chọn thay đổi bức tranh

Bản tổng hợp nhạy với vài quyết định dễ làm một lần rồi quên. Ngưỡng lọc — tỷ lệ allele tối thiểu, độ đọc, loại bỏ bằng panel-of-normals — quyết định biến thể nào vào bảng từ đầu. Quy tắc phân loại biến thể quyết định biến thể vùng splice có được đếm là vùng mã hóa hay không. Bệnh nhân nhiều mẫu phải được gộp về một dòng mỗi bệnh nhân, nếu không kích thước cohort thay đổi tùy theo mỗi bệnh nhân có bao nhiêu mẫu sinh thiết. Và phiên bản cơ sở dữ liệu chú giải làm dịch chuyển số đếm cấp gene khi các transcript được định nghĩa lại. Không quyết định nào trong số đó sai; mỗi quyết định thay đổi bản tổng hợp, nên việc ghi lại chúng cùng kết quả là điều làm cho bản tổng hợp tái lập được. Theo kinh nghiệm của chúng tôi, kích thước cohort là ràng buộc trội: với vài chục mẫu, hầu hết tần suất cấp gene không đủ chính xác để hỗ trợ nhiều hơn các phát biểu mô tả.

## Trên nền tảng

Tổng hợp cohort nằm phía trên gọi biến thể. `nf-core/sarek` tạo ra các VCF từng mẫu — somatic, germline, cấu trúc và số bản sao tùy cấu hình — mà bản tổng hợp gộp lại; pipeline và tham số được mô tả tại [nf-co.re/sarek](https://nf-co.re/sarek). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job), và các bảng cùng biểu đồ gộp được tạo ở hạ lưu từ kết quả của nó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích cancer genomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Mayakonda và cộng sự (2018), *Genome Research* — [doi:10.1101/gr.239244.118](https://doi.org/10.1101/gr.239244.118)
- Cerami và cộng sự (2012), *Cancer Discovery* — [doi:10.1158/2159-8290.CD-12-0095](https://doi.org/10.1158/2159-8290.CD-12-0095)
- Gao và cộng sự (2013), *Science Signaling* — [doi:10.1126/scisignal.2004088](https://doi.org/10.1126/scisignal.2004088)
- Vogelstein và cộng sự (2013), *Cell* — [doi:10.1016/j.cell.2013.09.011](https://doi.org/10.1016/j.cell.2013.09.011)
