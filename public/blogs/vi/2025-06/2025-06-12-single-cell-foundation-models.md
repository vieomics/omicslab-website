---
slug: single-cell-foundation-models
title: "Mô hình nền tảng single-cell: hứa hẹn và đánh giá"
description: "Các mô hình huấn luyện trước trên hàng chục triệu tế bào hứa hẹn chuyển giao giữa mô, người hiến và bài toán. Bài viết trình bày chúng học gì, được đánh giá ra sao, và vì sao các baseline đơn giản vẫn khó bị vượt qua."
tags: [single-cell, foundation-models, machine-learning, article]
authors: [vieomics]
image: ./imgs/single-cell-foundation-models-cover.jpg
---

:::info
Mô hình nền tảng single-cell là các transformer được huấn luyện trước trên những bộ sưu tập lớn hồ sơ biểu hiện, rồi tái sử dụng cho chú giải, tích hợp, dự đoán nhiễu loạn hoặc tạo embedding. Tiền đề là một mô hình đã thấy hàng chục triệu tế bào đã học được điều gì đó tổng quát về các chương trình phiên mã. Bằng chứng cho tiền đề đó không đồng nhất như cái tên gợi ý, và các benchmark dùng để kiểm tra nó vẫn đang được tranh luận.
:::

## Điều gì được huấn luyện trước

Đầu vào là ma trận tế bào × gen, và quyết định thiết kế đầu tiên là cách biến một tế bào thành chuỗi token. Geneformer xếp hạng gen theo mức biểu hiện trong từng tế bào và mã hóa thứ hạng, qua đó bỏ mất mức tuyệt đối. scGPT chia giá trị biểu hiện theo gen thành các khoảng và mô hình hóa chuỗi gen cùng khoảng, giữ lại phần nào độ lớn. scFoundation mô hình hóa biểu hiện gen trực tiếp với mục tiêu nhận biết độ sâu đọc. Cả ba đều được huấn luyện với mục tiêu dự đoán token bị che, theo cách của mô hình ngôn ngữ có mặt nạ.

Kho dữ liệu huấn luyện được lắp từ các atlas công khai và được tính bằng hàng chục triệu tế bào. Thành phần của chúng — mô nào, assay nào, người hiến nào — quyết định mô hình có thể chuyển giao được gì.

## Bài toán và tuyên bố

Các ứng dụng đã công bố rơi vào vài nhóm: chú giải loại tế bào từ embedding, tích hợp lô, dự đoán biểu hiện gen dưới nhiễu loạn, và suy luận quan hệ điều hòa gen. Một số bài báo cho rằng mô hình tinh chỉnh vượt qua phương pháp chuyên biệt; số khác chỉ báo cải thiện trong những bối cảnh cụ thể.

Phân biệt giữa dùng zero-shot và tinh chỉnh là quan trọng. Một mô hình cần tinh chỉnh trên tế bào đã gán nhãn từ mô đích là bộ học biểu diễn, không phải bộ dự đoán tổng quát, và lợi thế của nó so với một baseline được chọn kỹ phải được đo trên chính mô đó.

## Đánh giá có thể sai ở đâu

Ba vấn đề lặp lại. Thứ nhất, rò rỉ dữ liệu: nếu tập benchmark hoặc một bản gần trùng từng nằm trong dữ liệu huấn luyện trước, bài kiểm tra đo khả năng ghi nhớ. Các atlas công khai được dùng lại rộng rãi, nên rất khó loại trừ chồng lấn và việc này hiếm khi được báo cáo chi tiết.

Thứ hai, baseline không phù hợp. So với một baseline yếu — số đếm thô với k-means, hay một autoencoder chưa tinh chỉnh — thì bất kỳ embedding nào cũng trông hữu ích. PCA trên các gen biến thiên mạnh và Harmony là baseline mạnh, rẻ cho phân cụm và tích hợp, và đó là những thứ một phương pháp mới cần vượt qua.

Thứ ba, cách chia sai. Giữ lại tế bào từ cùng người hiến và cùng lô đo khả năng nội suy. Giữ lại người hiến, mô hoặc lô đo khả năng chuyển giao, mà đó thường mới là điều tuyên bố nói tới.

## Các benchmark đã cho thấy gì

Các đánh giá zero-shot không mấy thuận lợi. Một nghiên cứu năm 2025 trên nhiều mô hình nền tảng single-cell cho thấy embedding của chúng không vượt qua các baseline đơn giản như PCA hay Harmony trên phân cụm, tích hợp lô và phân loại loại tế bào khi dùng mà không tinh chỉnh. Một phân tích khác năm 2025 về dự đoán nhiễu loạn báo cáo rằng các mô hình sâu, kể cả mô hình nền tảng, không vượt qua baseline tuyến tính trong dự đoán thay đổi biểu hiện gen.

Kết quả sau tinh chỉnh cạnh tranh hơn, và các bài báo gốc báo cải thiện trên bài toán họ chọn. Cách đọc hợp lý là những mô hình này hữu ích như bộ trích đặc trưng trong một số bối cảnh, và các tuyên bố về năng lực tổng quát chưa được chứng minh trên nhiều bài toán.

## Một quy trình thực hành

Chúng tôi coi mô hình nền tảng là một ứng viên biểu diễn trong số nhiều ứng viên. Phép so sánh gồm PCA trên các gen biến thiên mạnh, một phương pháp chuyên biệt cho bài toán, và mô hình ở cả hai chế độ có và không tinh chỉnh. Tập kiểm tra được chia theo người hiến và theo lô. Chồng lấn với dữ liệu huấn luyện trước được kiểm tra dựa trên kho dữ liệu đã công bố của mô hình, và phiên bản mô hình cùng checkpoint được ghi lại.

Khi một quyết định hạ nguồn phụ thuộc vào embedding — ví dụ nhãn loại tế bào dùng trong báo cáo lâm sàng hoặc thương mại — nhãn đó được xác nhận bằng biểu hiện marker thay vì chấp nhận từ mô hình.

| Mô hình | Quy mô huấn luyện trước, theo công bố | Cách mã hóa đầu vào | Ứng dụng thường gặp |
|---|---|---|---|
| Geneformer | Khoảng 30 triệu tế bào người | Token gen theo thứ hạng | Sinh học mạng, nhiễu loạn in silico |
| scGPT | Hàng chục triệu tế bào người | Token gen kèm khoảng biểu hiện | Chú giải, tích hợp, nhiễu loạn |
| scFoundation | Hơn 50 triệu tế bào người | Biểu hiện gen nhận biết độ sâu đọc | Tăng cường biểu hiện, đáp ứng thuốc |

*Bảng 1 — Ba mô hình nền tảng single-cell tiêu biểu và các lựa chọn thiết kế được công bố.*

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy chú giải và các phân tích dựa trên mô hình trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Theodoris CV, Xiao L, Chopra A, và cộng sự (2023). Transfer learning enables predictions in network biology. *Nature*, 618, 616–624. [doi:10.1038/s41586-023-06139-9](https://doi.org/10.1038/s41586-023-06139-9)
- Cui H, Wang C, Maan H, và cộng sự (2024). scGPT: toward building a foundation model for single-cell multi-omics using generative AI. *Nature Methods*, 21, 1470–1480. [doi:10.1038/s41592-024-02201-0](https://doi.org/10.1038/s41592-024-02201-0)
- Hao M, Gong J, Zeng X, và cộng sự (2024). Large-scale foundation model on single-cell transcriptomics. *Nature Methods*, 21, 1481–1491. [doi:10.1038/s41592-024-02305-7](https://doi.org/10.1038/s41592-024-02305-7)
- Kedzierska KZ, Crawford L, Amini AP, và cộng sự (2025). Zero-shot evaluation reveals limitations of single-cell foundation models. *Genome Biology*, 26, 101. [doi:10.1186/s13059-025-03574-x](https://doi.org/10.1186/s13059-025-03574-x)
- Ahlmann-Eltze C, Huber W, Anders S (2025). Deep-learning-based gene perturbation effect prediction does not yet outperform simple linear baselines. *Nature Methods*, 22, 1657–1661. [doi:10.1038/s41592-025-02772-6](https://doi.org/10.1038/s41592-025-02772-6)

- Ảnh bìa: [HeLa cells](https://commons.wikimedia.org/wiki/File:HeLa-II.jpg) — National Institutes of Health, Wikimedia Commons, Public domain
