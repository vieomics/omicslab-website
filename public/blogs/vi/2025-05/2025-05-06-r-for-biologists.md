---
slug: r-for-biologists
title: "R cho nhà sinh học: data frame và mô hình"
description: "R vẫn là môi trường quen thuộc của thống kê genome, và phần lớn việc dùng hằng ngày quy về hai ý tưởng: data frame và công thức mô hình. Bài viết mô tả hai thứ này gắn với nhau thế nào, và chỗ ép kiểu âm thầm cùng trạng thái môi trường hay gây sự cố."
tags: [genomics, reproducibility, article]
authors: [vieomics]
image: ./imgs/r-for-biologists-cover.jpg
---

:::info
R giữ vị trí của nó trong genomics không phải vì là ngôn ngữ script tiện dụng — theo vài khía cạnh thì không — mà vì các phương pháp thống kê nhà sinh học cần được công bố trước trong các gói R: Bioconductor, edgeR, DESeq2, limma. Làm việc tốt với R vì vậy nghĩa là quen với hai cấu trúc: data frame giữ mẫu và phép đo, và công thức nêu mô hình. Theo trải nghiệm của chúng tôi, phần lớn sự cố lặp lại nằm ở rìa của hai ý tưởng đó — bảng chưa gọn gàng và ép kiểu âm thầm.
:::

## Data frame là đơn vị công việc

Data frame là một bảng mà các cột có thể chứa số, chuỗi hoặc factor, và là cấu trúc mà hầu như mọi hàm thống kê của R đều nhận. Mẫu làm hàng, phép đo và metadata làm cột là cách bố trí khớp với cách các hàm mô hình hóa mong đợi đầu vào. Hai thói quen giữ data frame dễ làm việc: mỗi khái niệm một bảng thay vì nhiều bản sao dở dang, và không bao giờ dựa vào thứ tự hàng để khớp hai bảng — join theo cột khóa an toàn hơn giả định rằng hai bảng đã được sắp cùng kiểu.

## Giữ bảng gọn gàng trước khi mô hình hóa

Theo thử nghiệm của chúng tôi, phân tích chạy suôn sẻ hơn khi dữ liệu đến với mô hình ở dạng tidy: mỗi quan sát một hàng, mỗi biến một cột, các cột đặt tên theo điều nó đo. Ma trận số đếm của RNA-seq là ngoại lệ về cách lưu trữ, nhưng bảng metadata mẫu và các bảng kết quả hưởng lợi từ dạng này. Bước sắp xếp hay tổng hợp làm trong bảng tính trước khi import là bước bị mất lịch sử; làm trong code R giữ phép biến đổi hiện ra rõ và lặp lại được — phần quan trọng nhất khi người phản biện hỏi một con số được suy ra thế nào.

## Công thức chính là đặc tả mô hình

Biểu thức như `counts ~ batch + condition` không phải tài liệu — nó chính là mô hình. Ma trận thiết kế mà R dựng từ công thức quyết định hệ số nghĩa là gì, và một số hạng bị bỏ ra hay thêm vào sẽ thay đổi phép so sánh đang được kiểm định. Tương tác (`condition:batch`) và hiệu ứng ngẫu nhiên (trong mô hình hỗn hợp) được khai báo bằng cùng cú pháp, nên đọc to công thức là một bước phản biện hợp lý cho bất kỳ script mô hình hóa nào. Các chương hồi quy trong tài liệu R và vignette của từng gói nêu chính xác cách ma trận thiết kế được dựng, và việc kiểm tra đã tránh được hơn một phép so sánh đặt sai mô hình.

## Chú ý các phép ép kiểu âm thầm

R chuyển đổi giữa các kiểu một cách lặng lẽ, và theo trải nghiệm của chúng tôi, đó là nơi phần lớn hành vi khó hiểu xuất phát. Từ R 4.0, `stringsAsFactors` mặc định là false, nên script và lời giải viết trước thay đổi đó hoạt động khác trên cùng dữ liệu. Đọc một bảng có cột chứa giá trị lẫn lộn có thể biến số thành văn bản một cách âm thầm; một factor có thứ tự level không khớp nhóm tham chiếu dự định sẽ thay đổi điểm chặn mà hệ số đo so với đó. Kiểm tra kiểu cột bằng `str()` sau mỗi lần import là bước nhỏ nhưng lời lãi tốt.

## Ghi lại phiên làm việc, không chỉ script

Cùng một script với phiên bản gói khác nhau có thể cho số khác nhau, nên phiên làm việc tạo ra một hình thuộc về kết quả: đầu ra `sessionInfo()`, seed đặt bằng `set.seed()` cho mọi thứ ngẫu nhiên, và phiên bản các gói đã dùng. Các công cụ ghim phiên bản gói theo dự án sinh ra đúng cho việc này. Trong tài liệu thống kê và trong thực tế, một hình không có bản ghi phiên làm việc khó bảo vệ hơn sau vài tháng.

| Tác vụ | Base R | Tương đương tidyverse |
|---|---|---|
| Đọc bảng | `read.csv()` | `read_csv()` |
| Lọc hàng | `df[df$x > 5, ]` | `filter(df, x > 5)` |
| Tổng hợp theo nhóm | `aggregate()` | `group_by()` + `summarise()` |
| Ghép hai bảng | `merge()` | `left_join()` |
| Vẽ hình | `plot()` | `ggplot()` |

*Bảng 1 — Các tác vụ phổ biến viết bằng base R và bằng tidyverse; cả hai đều được chấp nhận, nhưng một dự án dùng một phong cách thống nhất sẽ dễ đọc hơn.*

:::info
**Đang xây quy trình cho nhóm?** Omicslab vận hành và tài liệu hóa pipeline cho dự án riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- R Core Team (2025), *R: A Language and Environment for Statistical Computing*, R Foundation for Statistical Computing, Vienna — [cran.r-project.org](https://cran.r-project.org)
- Wickham H (2014), *Journal of Statistical Software* 59(10):1–23 — [doi:10.18637/jss.v059.i10](https://doi.org/10.18637/jss.v059.i10)
- Wickham H và cộng sự (2019), *Journal of Open Source Software* 4(43):1686 — [doi:10.21105/joss.01686](https://doi.org/10.21105/joss.01686)
- Sandve GK và cộng sự (2013), *PLoS Computational Biology* 9(10):e1003285 — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
