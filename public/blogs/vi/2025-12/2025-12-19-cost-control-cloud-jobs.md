---
slug: cost-control-cloud-jobs
title: "Kiểm soát chi phí cloud cho job phân tích: ngân sách thực sự đi đâu"
description: "Compute hiếm khi là toàn bộ hóa đơn. Nhìn vào các yếu tố chi phí trong genomics trên cloud — orchestration nhàn rỗi, lớp lưu trữ, egress và retry — và những biện pháp đã thay đổi con số trong các lần chạy của chúng tôi."
authors: [vieomics]
tags: [platform, cloud-cost, article]
image: ./imgs/cost-control-cloud-jobs-cover.jpg
---

:::info
Hóa đơn cloud cho job phân tích bị chi phối bởi một vài mục dễ bị bỏ qua khi sự chú ý dồn vào loại instance. Trong các dự án chúng tôi đã chạy, compute thường là mục lớn nhất, nhưng lớp lưu trữ, truyền dữ liệu và orchestration nhàn rỗi cộng lại chiếm một phần đủ lớn để thay đổi quyết định. Ghi chú này mô tả những gì chúng tôi đo và biện pháp nào đã làm thay đổi con số.
:::

## Chi phí đi theo hình dạng của công việc

Một pipeline chạy sáu giờ trên một instance lớn và một pipeline chạy hai giờ trên một instance lớn với hai mươi worker nhỏ có thể có chi phí compute tương đương nhưng chi phí lưu trữ và orchestration rất khác. Trước khi tối ưu bất cứ thứ gì, nên biết hình dạng: bao nhiêu tác vụ, mỗi tác vụ dài bao lâu, mỗi tác vụ ghi bao nhiêu dữ liệu trung gian, và bao nhiêu phần của lần chạy là chờ đợi.

Độ dài tác vụ quan trọng hơn nhiều người nghĩ. Hàng nghìn tác vụ ngắn mang theo chi phí lập lịch cho mỗi tác vụ, và mỗi tác vụ có thể phải kéo ảnh, đưa đầu vào về và ghi đầu ra. Gom cùng khối lượng công việc vào ít tác vụ dài hơn thường rẻ hơn dù thời gian chạy không đổi.

## Những mục chi phí ít được để ý

| Yếu tố chi phí | Cách hoạt động | Biện pháp chúng tôi dùng |
|---|---|---|
| Compute | Tính theo giây hoặc phút trong lúc chạy | Chọn cỡ sau khi đo bộ nhớ đỉnh |
| Orchestration | Node điều phối chạy liên tục | Dừng môi trường giữa các dự án |
| Lưu trữ | Tính theo GB-tháng, theo lớp | Quy tắc vòng đời; xóa dữ liệu trung gian khi xong |
| Egress | Tính phí khi dữ liệu rời region hoặc nhà cung cấp | Giữ phân tích cạnh dữ liệu |
| Retry | Tác vụ thất bại trả tiền hai lần | Sửa bước chập chờn; giới hạn số lần retry |

*Bảng 1 — Năm yếu tố chi phí trong phân tích trên cloud, cách chúng hoạt động và biện pháp áp dụng cho từng mục.*

Lưu trữ là mục tăng lên mà không cần ai quyết định. Dữ liệu trung gian của alignment rất lớn, và một pipeline giữ mọi BAM "để phòng" sẽ trả tiền cho chúng hàng tháng. Chúng tôi đặt quy tắc cho từng pipeline: đầu ra nào là sản phẩm bàn giao, đầu ra nào được cache để resume, và đầu ra nào bị xóa khi lần chạy thành công. Sản phẩm bàn giao được chuyển sang lớp rẻ hơn khi dự án kết thúc.

Egress là mục làm người ta bất ngờ. Đưa một bộ dữ liệu công khai vào một region thường miễn phí hoặc rẻ; kéo kết quả ra ngoài, hoặc chuyển giữa các nhà cung cấp, thì không. Đặt compute cùng region với dữ liệu đầu vào loại bỏ phần lớn chi phí này và phần lớn thời gian truyền.

## Chọn đúng cỡ tốt hơn săn giảm giá

Capacity spot và preemptible rẻ hơn đáng kể so với on-demand, và với công việc theo lô có thể khởi động lại, đây là đòn bẩy đầu tiên mà phần lớn nhóm dùng. Nó hiệu quả khi workflow chịu được gián đoạn: Nextflow có thể retry một tác vụ thất bại, và pipeline với tác vụ ngắn mất rất ít khi một node bị thu hồi.

Mức giảm nhỏ hơn vẻ ngoài nếu instance bị chọn quá cỡ. Một tác vụ cần 8 GB và 4 core trên máy 64 core không phải món hời ở bất kỳ mức giảm giá nào. Chúng tôi chọn cỡ từ mức đỉnh quan sát được, với bộ nhớ đỉnh được ghi cho từng tác vụ, và chấp nhận dư một chút thay vì phải retry.

## Nhìn phần đuôi, không nhìn trung bình

Chi phí trên mỗi mẫu là con số chúng tôi báo cáo, và nó che đi một phân bố. Một vài mẫu có đầu vào lớn bất thường, một tham chiếu khiến phải tải lại, hay một bước thất bại hai lần có thể chi phối cả tháng. Ghi nhận chi phí theo từng tác vụ, chứ không chỉ theo lần chạy, là điều làm các ngoại lệ này hiện ra.

Môi trường nhàn rỗi là phần đuôi còn lại. Một node điều phối để chạy qua cuối tuần tốn hơn một pipeline nhỏ, và không ai để ý vì nó không gắn với job nào.

## Trên nền tảng

Omicslab ước tính chi phí trước khi chạy và báo cáo mức tiêu thụ theo từng job sau đó, dựa trên tài nguyên đỉnh được ghi lại thay vì giới hạn đã yêu cầu. Chu kỳ lưu trữ trả trước và một cửa sổ lưu trữ duy nhất làm phần lưu trữ của hóa đơn dễ dự đoán, đây là phần thường trôi nhất.

:::info
**Đang chạy production?** Omicslab vận hành pipeline GPU và CPU với phiên bản ghim và ước tính chi phí. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Armbrust và cộng sự (2010), *Communications of the ACM* — [doi:10.1145/1721654.1721672](https://doi.org/10.1145/1721654.1721672)
- Di Tommaso và cộng sự (2017), *Nature Biotechnology* — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Tài liệu AWS EC2 Spot Instances — [docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)
- Tài liệu Google Cloud Spot VMs — [cloud.google.com/compute/docs/instances/spot](https://cloud.google.com/compute/docs/instances/spot)
