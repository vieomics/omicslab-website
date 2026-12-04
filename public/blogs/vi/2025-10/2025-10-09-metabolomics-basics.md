---
slug: metabolomics-basics
title: "Metabolomics: độ tin cậy nhận diện và giới hạn"
description: "Metabolomics suy ra danh tính và lượng của các phân tử nhỏ từ đặc trưng phổ. Bài ngắn về các mức độ tin cậy xếp bậc đằng sau mỗi lần nhận diện, và vì sao nhiều đặc trưng vẫn không có tên."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/metabolomics-basics-cover.jpg
---

:::info
Metabolomics hướng tới việc đo các phân tử nhỏ — metabolite — trong mẫu, thường bằng khối phổ ghép với sắc ký hoặc bằng cộng hưởng từ hạt nhân. Đầu ra thô là một tập đặc trưng: các giá trị m/z phát hiện được kèm thời gian lưu và cường độ tín hiệu. Một đặc trưng tương ứng với metabolite nào đó hay không là câu hỏi riêng, và câu trả lời được xếp bậc chứ không phải hai trị. Bài này mô tả đặc trưng là gì, độ tin cậy nhận diện thường được báo cáo thế nào, và vì sao phần lớn đặc trưng trong lượt untargeted vẫn không được chú giải.
:::

## Phép đo đo được điều gì

Hai công nghệ chi phối. Phép đo khối phổ ghi, với mỗi hợp chất ion hoá được, tín hiệu tại một hoặc vài giá trị m/z, thường sau khi tách bằng sắc ký; phép đo NMR ghi cộng hưởng của hạt nhân trong từ trường và phát hiện hợp chất với ít bước chuẩn bị mẫu hơn nhưng độ nhạy thấp hơn. Trong cả hai trường hợp, lượng đo được là cường độ tín hiệu, và thường là tương đối: nó tỉ lệ với nồng độ nhưng còn phụ thuộc hiệu suất ion hoá hoặc điều kiện cộng hưởng, nên so cường độ trực tiếp giữa các hợp chất khác nhau sẽ thổi phồng khác biệt về hàm lượng. Phép đo targeted định lượng một bảng hợp chất định trước với chuẩn hiệu chuẩn; phép đo untargeted ghi mọi thứ phát hiện được và báo cáo phần lớn giá trị tương đối.

![Quy trình metabolomics: thiết kế nghiên cứu, thu nhận và chuẩn bị mẫu, thu nhận dữ liệu sắc ký–khối phổ, phân tích thống kê, nhận diện biomarker, phân tích pathway và diễn giải sinh học](./imgs/metabolomics-workflow-fig1.jpg)

*Hình 1 — Các bước một đặc trưng đi qua. Thiết kế nghiên cứu, thu nhận và chuẩn bị mẫu dẫn tới sắc ký–khối phổ, vốn ghi các đặc trưng — m/z, thời gian lưu và cường độ tín hiệu; thống kê kiểm tra đặc trưng nào phân biệt các nhóm, và các ứng viên còn sót lại được đối chiếu với phổ, chuẩn và sơ đồ pathway trước khi diễn giải sinh học. Hình được vẽ cho một nghiên cứu bệnh võng mạc do đái tháo đường, nhưng trình tự các bước là quy trình untargeted chung, và độ tin cậy nhận diện xếp bậc được bàn dưới đây đi vào ở bước nhận diện biomarker. Hình 1 của Du và cộng sự (2022), [Frontiers in Endocrinology 13:1037164](https://doi.org/10.3389/fendo.2022.1037164), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Metabolomic_workflow.jpg); thu nhỏ về 1.600 px ngang từ bản gốc 3.937 px, ngoài ra giữ nguyên.*

## Các mức độ tin cậy nhận diện

Vì nhiều đặc trưng trông giống nhau về khối lượng, nhận diện được xử lý như một bài toán bằng chứng xếp bậc. Sáng kiến chuẩn báo cáo Metabolomics Standards Initiative đề xuất các mức báo cáo, phân biệt trên cùng là hợp chất xác nhận bằng chuẩn thương mại đo trong cùng điều kiện, với các hợp chất chỉ được chú giải tạm (Sumner và cộng sự, 2007). Schymanski và cộng sự sau đó phát triển lại thang đo cho dữ liệu độ phân giải cao: mức 1 là khớp với chuẩn về thời gian lưu và phổ, mức 2 là cấu trúc khả dĩ dựa trên phổ thư viện, mức 3 là lớp hợp chất, mức 4 là chất chưa biết chỉ có khối lượng chính xác, và mức 5 là tín hiệu không gán được cả công thức (Schymanski và cộng sự, 2014).

| Bằng chứng cho một đặc trưng | Diễn giải hợp lý | Điều nó không cho biết |
|---|---|---|
| Chỉ khối lượng chính xác | Các công thức nguyên tố ứng viên | Isomer hay cấu trúc nào trong số đó |
| Khối lượng chính xác và thời gian lưu | Tách isomer tốt hơn | Danh tính, nếu không đo chuẩn đối chiếu |
| Phổ MS/MS khớp thư viện công cộng | Cấu trúc khả dĩ, chú giải tạm | Danh tính xác nhận |
| Khớp chuẩn thương mại (thời gian lưu và MS/MS) | Nhận diện xác nhận | Lượng tuyệt đối, nếu không hiệu chuẩn |

*Bảng 1 — Mỗi mức bằng chứng cho phép điều gì, và điều gì vẫn còn mở.*

## Giới hạn đến từ đâu

Một hợp chất hiếm khi tạo ra một đặc trưng duy nhất. Ion hoá sinh ra adduct, đồng vị và mảnh vỡ ngay trong nguồn ion, nên một metabolite có thể xuất hiện dưới nhiều đặc trưng, và các đặc trưng của hợp chất khác nhau lại có thể trùng m/z. Khối lượng chính xác thu hẹp không gian công thức nhưng không phân giải isomer, vốn có khối lượng giống nhau và thường mảnh vỡ gần như nhau; thời gian lưu sắc ký tăng sức phân biệt, nhưng chỉ khi đối chiếu với mẫu chuẩn đo trên cùng hệ thống (Kind và Fiehn, 2007). Độ phủ thư viện là giới hạn kia: các thư viện phổ công cộng như GNPS tiếp tục mở rộng và hỗ trợ tìm kiếm tương đồng cùng mạng lưới phân tử, nhờ đó chú giải được lan truyền trong các họ phổ liên quan (Wang và cộng sự, 2016), song phần lớn không gian hoá học của phân tử nhỏ vẫn chưa có phổ tham chiếu trong các cơ sở dữ liệu được tìm ở đây.

Hệ quả thực dụng là một lượt untargeted có thể trả về hàng trăm đặc trưng với tín hiệu ổn định, lặp lại được mà không có tên. Coi "chưa biết nhưng nhất quán" là một kết quả là hợp lý — đặc trưng không chú giải nào phân biệt được hai nhóm vẫn là bằng chứng của một khác biệt — còn coi chú giải mức 2 như nhận diện mức 1 là lỗi cần tránh, và hai điều này dễ bị trộn lẫn khi bảng kết quả gộp các mức độ tin cậy vào một cột tên hợp chất duy nhất.

:::info
**Đang lên kế hoạch multi-omics?** Omicslab chạy và tích hợp các lớp omics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Sumner, L. W. và cộng sự (2007). Proposed minimum reporting standards for chemical analysis. *Nature Biotechnology*, 25, 846–848. https://doi.org/10.1038/nbt1060
2. Kind, T. & Fiehn, O. (2007). Metabolomic database annotations via query of elemental compositions: mass accuracy is insufficient even at less than 1 ppm. *BMC Bioinformatics*, 8, 105. https://doi.org/10.1186/1471-2105-8-105
3. Schymanski, E. L. và cộng sự (2014). Identifying small molecules via high resolution mass spectrometry: communicating confidence. *Environmental Science & Technology*, 48, 2097–2098. https://doi.org/10.1021/es5002105
4. Wang, M. và cộng sự (2016). Sharing and community curation of mass spectrometry data with Global Natural Products Social Molecular Networking. *Nature Biotechnology*, 34, 828–837. https://doi.org/10.1038/nbt.3597
5. Du, X. và cộng sự (2022). Metabolomics of various samples advancing biomarker discovery and pathogenesis elucidation for diabetic retinopathy. *Frontiers in Endocrinology*, 13, 1037164. https://doi.org/10.3389/fendo.2022.1037164

- Ảnh bìa: [Bendix Gas Chromatograph and Mass Spectrometer — DPLA](https://commons.wikimedia.org/wiki/File:Bendix_Gas_Chromatograph_and_Mass_Spectrometer_-_DPLA_-_8e6bc200668f7d8c0a18e89af1cb3b4c_(page_1).jpg) — Bendix Corporation, Wikimedia Commons, No known copyright restrictions
