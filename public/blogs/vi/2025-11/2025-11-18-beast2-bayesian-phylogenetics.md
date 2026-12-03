---
slug: beast2-bayesian-phylogenetics
title: "BEAST 2 và suy luận Bayes trong phát sinh loài: prior, posterior và cây định thời"
description: "Giới thiệu thực hành về BEAST 2 và suy luận Bayes trong phát sinh loài: mô hình đồng hồ, prior trên cây và mốc hiệu chuẩn định hình cây định thời như thế nào, và khi nào posterior đủ đáng để diễn giải."
authors: [vieomics]
tags: [phylogenetics, bayesian-inference, molecular-clock, article]
image: ./imgs/beast2-bayesian-phylogenetics-cover.jpg
---

:::info
Các phương pháp Bayes ước lượng cây cùng với quá trình thay thế, thay vì đi tìm một cây tốt nhất duy nhất. BEAST 2 làm việc này cho cây định thời, và phần khó trong thực hành nằm ở những lựa chọn trước khi lấy mẫu: mô hình đồng hồ, prior trên cây và thông tin hiệu chuẩn. Bài viết mô tả những lựa chọn đó mã hóa điều gì và cách đọc kết quả mà không nói quá phạm vi của nó.
:::

## Posterior chứa những gì

Một phân tích Bayes trả về phân bố posterior trên cây, độ dài nhánh và thời điểm các nút. Mỗi mẫu là một lời giải thích khả dĩ, phù hợp với dữ liệu và các prior; cây maximum clade credibility kèm khoảng 95% là cách nén phân bố đó, không phải bản thân kết quả.

Vì vậy hai lần chạy trên cùng alignment với prior khác nhau có thể cho thời điểm khác nhau. Đó không phải lỗi: prior là một phần của mô hình và cần được ghi trong phần phương pháp.

## Prior và mô hình đồng hồ quyết định phần lớn kết quả

| Thành phần | Mã hóa điều gì | Lựa chọn thường gặp |
|---|---|---|
| Mô hình thay thế | Tốc độ tương đối giữa nucleotide hoặc acid amin | GTR + Γ cho dữ liệu nucleotide |
| Mô hình đồng hồ | Tốc độ thay đổi giữa các nhánh | Đồng hồ chặt, hoặc relaxed lognormal không tương quan |
| Prior trên cây | Hình dạng kỳ vọng của quá trình phân nhánh | Coalescent hoặc birth–death |
| Hiệu chuẩn | Thông tin thời gian tuyệt đối | Hóa thạch, ngày lấy mẫu hoặc ngày của tip |

*Bảng 1 — Các thành phần của một phân tích BEAST 2 và điều mỗi thành phần mã hóa.*

Đồng hồ chặt giả định một tốc độ cho mọi nhánh; đồng hồ relaxed cho phép tốc độ khác nhau, đổi lại mỗi nhánh thêm một tham số. Prior trên cây quan trọng nhất khi alignment ngắn: khi dữ liệu ít, hình dạng prior có thể lấn át posterior.

## Đọc hội tụ trước khi đọc cây

Log MCMC ghi lại từng tham số, và Tracer tính effective sample size (ESS). Giá trị dưới khoảng 200 gợi ý chuỗi Markov chưa khám phá tốt posterior, và trace plot nên là một dải ổn định hơn là một xu hướng. Cách xử lý thường là chạy chuỗi dài hơn, khởi tạo cây tốt hơn hoặc dùng mô hình đơn giản hơn; thêm partition vào một alignment ngắn thường làm hội tụ kém đi.

## Ngày tháng là phát biểu có điều kiện

Cây định thời là phát biểu có điều kiện theo đồng hồ, mốc hiệu chuẩn và prior trên cây. Khi mốc hiệu chuẩn chưa chắc chắn, khoảng quanh thời điểm của nút chỉ phản ánh sự chưa chắc chắn đó ở mức prior diễn đạt được. So sánh thời điểm giữa các nghiên cứu chỉ có ý nghĩa khi mô hình tương đương.

Với nhiều câu hỏi — nhánh này có đơn ngành không, dòng nào là chị em với dòng nào — một topology từ maximum likelihood có độ hỗ trợ tốt là đủ, và BEAST thêm chi phí mà không thêm bằng chứng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Bouckaert và cộng sự (2014), *PLoS Computational Biology* — [doi:10.1371/journal.pcbi.1003537](https://doi.org/10.1371/journal.pcbi.1003537)
- Bouckaert và cộng sự (2019), *PLoS Computational Biology* — [doi:10.1371/journal.pcbi.1006650](https://doi.org/10.1371/journal.pcbi.1006650)
- Drummond & Rambaut (2007), *BMC Evolutionary Biology* — [doi:10.1186/1471-2148-7-214](https://doi.org/10.1186/1471-2148-7-214)
- Drummond và cộng sự (2006), *PLoS Biology* — [doi:10.1371/journal.pbio.0040088](https://doi.org/10.1371/journal.pbio.0040088)
