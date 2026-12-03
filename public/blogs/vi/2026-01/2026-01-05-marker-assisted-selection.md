---
slug: marker-assisted-selection
title: "Chọn giống hỗ trợ marker: khi marker là đủ"
description: "Chọn giống hỗ trợ marker (MAS) phát huy tác dụng khi một số ít locus mang phần lớn tín hiệu di truyền; bài viết về các trường hợp đó, các sơ đồ backcross, và vì sao tính trạng lượng rộng chuyển sang dự đoán hệ gen."
authors: [vieomics]
tags: [plant-genomics, marker-assisted-selection, article]
image: ./imgs/marker-assisted-selection-cover.jpg
---

:::info
Chọn giống hỗ trợ marker (marker-assisted selection, MAS) dùng kiểu gene tại các marker đã biết để chọn allele gắn với gene quan tâm, thay vì chờ đo tính trạng trên cây. Phương pháp này có trước thời đại marker mật độ cao hàng chục năm, và giới hạn của nó đã được ghi nhận rõ: khi một tính trạng do một số ít locus có hiệu ứng nhận được kiểm soát, marker giúp trực tiếp; khi tín hiệu dàn mỏng trên nhiều locus, chọn theo marker thêm rất ít so với đo kiểu hình, và công cụ phù hợp lúc đó là dự đoán hệ gen. Bài viết điểm qua những trường hợp marker là đủ.
:::

## Những nơi marker mang phần lớn tín hiệu

Trường hợp rõ nhất là kháng mầm bệnh khi một hoặc vài gene định danh chiếm phần lớn biến dị và kiểu hình chậm, phá hủy mẫu, hoặc phụ thuộc môi trường — nhiều gene R kháng bệnh thuộc nhóm này. Với marker, chương trình có thể mang allele qua các thế hệ mà không phải nhiễm bệnh từng cây con. Trường hợp thứ hai là tính trạng chất lượng hoặc hình thái có thành phần gene đơn mạnh, như màu quả hay độ cứng hạt. Trong cả hai trường hợp, marker phải giải thích đủ phần tính trạng để việc chọn theo marker có lợi hơn là đo trực tiếp tính trạng đó.

## Chọn foreground và chọn background

| Sơ đồ | Đẩy nhanh điều gì | Giới hạn đã biết |
|---|---|---|
| Chọn foreground | Giữ allele đích trong các thế hệ sớm | Linkage drag quanh vùng đích |
| Chọn background | Phục hồi hệ gen của parent tái diễn trong backcross | Tái tổ hợp khác nhau giữa các nhiễm sắc thể |
| Xếp tầng gene hỗ trợ marker | Kết hợp nhiều gene kháng | Hiệu ứng của từng gene khó tách khi đã xếp chồng |

*Bảng 1 — Các sơ đồ dựa trên marker, và điều mỗi sơ đồ xử lý được và không xử lý được.*

Chọn foreground hỏi allele đích có mặt hay không; chọn background hỏi phần còn lại của hệ gen đã trở lại giống parent tái diễn đến đâu. Collard và Mackill mô tả cả hai là các ứng dụng cốt lõi trong chọn giống chính xác, và phiên bản backcross là nơi marker tiết kiệm được nhiều vụ nhất: số thế hệ phục hồi vốn cần sáu thế hệ trở lên khi chỉ đo kiểu hình thường cắt được đáng kể. Những gì các sơ đồ này không xử lý được là phần còn lại của tính trạng — mọi thứ ngoài cửa sổ marker vẫn cần một kiểu hình, và một chương trình dừng đo sau backcross chỉ chuyển chi phí, không bỏ được chi phí.

## Một marker dùng được trong bao lâu

Một liên kết marker–tính trạng dựng trong một phép lai chỉ có giá trị trong nền di truyền của phép lai đó. Liên kết giữa marker và gene nhân quả yếu đi khi tái tổ hợp tích lũy qua các thế hệ, và marker có thể trôi xa gene trong khi vẫn nhìn có vẻ có thông tin. Các mô phỏng sơ đồ MAS của Hospital cho thấy hiệu quả phụ thuộc vào khoảng cách marker–gene, kích thước quần thể và số thế hệ trước khi quay lại đánh giá kiểu hình — và việc kiểm chứng kiểu hình lặp lại mới là điều giữ marker đáng tin, chứ không phải một nghiên cứu liên kết duy nhất.

## Điều gì đã chuyển sang dự đoán hệ gen

Với các tính trạng năng suất do nhiều locus hiệu ứng nhỏ kiểm soát, MAS trên một số ít marker có ý nghĩa thống kê thường để nguyên phần lớn biến dị di truyền chưa khai thác, như Xu và Crouch ghi nhận trong tổng quan thực hành. Chọn trên vài locus đã phát hiện giữ được một phần nhỏ tín hiệu; dự đoán trên toàn bộ tập marker giữ được nhiều hơn. Đây là bối cảnh mà chọn giống bằng hệ gen thay thế việc chọn từng marker, và sự phân biệt giữa hai cách này đáng được giữ rõ trong thiết kế chương trình thay vì coi hai thuật ngữ là thay thế được cho nhau.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics thực vật và nông nghiệp trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Collard & Mackill (2008), *Philosophical Transactions of the Royal Society B* — [doi:10.1098/rstb.2007.2170](https://doi.org/10.1098/rstb.2007.2170)
- Xu & Crouch (2008), *Crop Science* — [doi:10.2135/cropsci2007.04.0191](https://doi.org/10.2135/cropsci2007.04.0191)
- Hospital (2009), *Genetica* — [doi:10.1007/s10709-008-9307-1](https://doi.org/10.1007/s10709-008-9307-1)
- Tester & Langridge (2010), *Science* — [doi:10.1126/science.1190169](https://doi.org/10.1126/science.1190169)
