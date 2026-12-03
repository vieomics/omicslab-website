---
slug: dna-quantification
title: "Định lượng DNA: fluorometry và spectrophotometry"
description: "Ước lượng nồng độ DNA dựa trên độ hấp thụ và dựa trên chất nhuộm huỳnh quang hiếm khi trùng khớp hoàn toàn. Bài viết mô tả mỗi phương pháp đo gì, hai kết quả lệch nhau ở đâu và cách lựa chọn ảnh hưởng đến chuẩn bị thư viện."
tags: [sample-quality, nucleic-acid-quantification, article]
authors: [vieomics]
image: ./imgs/dna-quantification-cover.jpg
---

:::info
Mọi quy trình giải trình tự đều bắt đầu từ một con số nồng độ, nhưng hai nhóm thiết bị dùng để thu được con số đó không đo cùng một thứ. Spectrophotometry báo độ hấp thụ ánh sáng tử ngoại của dung dịch; fluorometry báo cường độ huỳnh quang của chất nhuộm sau khi gắn vào đích. Vì không thiết bị nào đọc trực tiếp "dsDNA genome còn nguyên vẹn", hai giá trị sẽ lệch nhau mỗi khi dịch chiết chứa thứ gì khác.
:::

## Mỗi phương pháp đo gì

Độ hấp thụ tại 260 nm tỉ lệ với toàn bộ acid nucleic: dsDNA, ssDNA, RNA và nucleotide tự do đều góp phần, còn các tỉ số 260/280 và 260/230 là nơi kiểm tra phổ biến sự dính protein và thuốc thử. Tỉ số này còn phụ thuộc vào chính phép đo: nghiên cứu của Wilfinger, Mackey và Chomczynski cho thấy pH và lực ion của dung dịch tự làm thay đổi tỉ số 260/280, trong đó tỉ số RNA tăng khi đo ở pH 8,0–8,5 thay vì trong nước có tính acid. Phép fluorometry gắn một chất nhuộm — PicoGreen và các thuốc thử Qubit là ví dụ phổ biến — vào một đích xác định như dsDNA và báo tín hiệu tỉ lệ với riêng phân tử đó. Trong nghiên cứu đặc trưng PicoGreen, đáp ứng tuyến tính trong bốn bậc độ lớn, với ngưỡng phát hiện được báo là 25 pg/mL dsDNA.

## Hai kết quả lệch nhau ở đâu

Hai ước lượng lệch nhau nhiều nhất trên dịch chiết không sạch hoặc lẫn tạp. RNA còn sót trong chế phẩm "DNA" làm chỉ số hấp thụ tăng cao; DNA phân mảnh và nucleotide tự do làm tăng thêm; protein hoặc phenol dính lại có thể đẩy chỉ số theo hai hướng. Chất nhuộm đặc hiệu với dsDNA hầu như không bị các tạp này ảnh hưởng. Trong so sánh trên mẫu FFPE của Simbolo và cộng sự, kết quả fluorometric là những giá trị vẫn tái lập được và nhất quán với phép đo qPCR, trong khi phổ UV chủ yếu được dùng để đánh dấu mẫu nhiễm. Điều này gợi ý gán cho mỗi phương pháp vai trò nó phù hợp: độ hấp thụ để sàng lọc độ sạch, huỳnh quang cho con số đưa vào chuẩn bị thư viện.

## Con số nào đưa vào quy trình

Các giao thức chuẩn bị thư viện và bước chuẩn hóa tiêu thụ một khối lượng dsDNA xác định, nên giá trị fluorometric thường là số đầu vào. Độ hấp thụ vẫn có chỗ đứng: nhanh, không cần thuốc thử, và các tỉ số bắt được những vấn đề fluorometer không nhìn thấy. Nhiều phòng thí nghiệm báo cả hai — nồng độ bằng fluorometry, tỉ số bằng spectrophotometry — và đối chiếu trước khi đưa mẫu vào chuẩn bị thư viện.

| Khía cạnh | Spectrophotometry | Fluorometry |
|---|---|---|
| Tín hiệu | Độ hấp thụ tại 260 nm | Huỳnh quang của chất nhuộm sau khi gắn |
| Tính đặc hiệu | Toàn bộ acid nucleic và nhiều tạp | Chỉ đích gắn với chất nhuộm |
| Bị ảnh hưởng bởi | pH, lực ion, RNA còn sót | Chất nhuộm và chuẩn hiệu chuẩn |
| Vai trò thường gặp | Kiểm tra độ sạch, ước lượng nhanh | Định lượng đầu vào cho chuẩn bị thư viện |
| Chi phí mẫu | Tối thiểu, thu hồi được mẫu | Tiêu tốn một phần nhỏ mẫu |

*Bảng 1 — Sự khác biệt giữa hai phương pháp định lượng trong thực hành thường ngày.*

## Báo cáo cách đo

Hướng dẫn MIQE yêu cầu nêu rõ cách định lượng acid nucleic và báo các tỉ số độ sạch cùng nồng độ — một mức tối thiểu hợp lý cho bất kỳ dự án giải trình tự nào. Khi hai phương pháp lệch nhau hơn khoảng hai lần, nguyên nhân thường nằm ở mẫu chứ không ở thiết bị, và phép đo lại trên một dung dịch pha mới thường hữu ích hơn là lấy trung bình hai kết quả.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Singer VL, Jones LJ, Yue ST, Haugland RP (1997), *Analytical Biochemistry* 249(2):228–238 — [doi:10.1006/abio.1997.2177](https://doi.org/10.1006/abio.1997.2177)
- Wilfinger WW, Mackey K, Chomczynski P (1997), *BioTechniques* 22(3):474–481 — [doi:10.2144/97223st01](https://doi.org/10.2144/97223st01)
- Simbolo M và cộng sự (2013), *PLoS One* 8(6):e62692 — [doi:10.1371/journal.pone.0062692](https://doi.org/10.1371/journal.pone.0062692)
- Bustin SA và cộng sự (2009), *Clinical Chemistry* 55(4):611–622 — [doi:10.1373/clinchem.2008.112797](https://doi.org/10.1373/clinchem.2008.112797)
