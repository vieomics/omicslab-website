---
slug: amplicon-panels
title: "Panel amplicon đích: thiết kế và giới hạn"
description: "Panel amplicon khuếch đại một tập vị trí được chọn bằng PCR và chỉ giải trình tự những vùng đó. Chi phí trên mỗi mẫu thấp và kết quả dễ đọc, nhưng phần thiết kế quyết định phần lớn những gì panel thấy được và không thấy được."
authors: [vieomics]
tags: [sequencing, amplicon-sequencing, article]
image: ./imgs/amplicon-panels-cover.jpg
---

:::info
Panel amplicon đích khuếch đại một danh sách vùng genome xác định bằng các cặp primer, rồi giải trình tự trực tiếp các sản phẩm PCR đó. So với phương pháp bắt bắt (capture), cách này cần ít mẫu nhập, cho rất ít dữ liệu ngoài mục tiêu, và demultiplex đơn giản. Cái giá là tính cấu trúc: những gì panel bao phủ, cách xử lý indel và vùng lặp, và nơi PCR thất bại đều được quyết định ở khâu thiết kế. Bài viết mô tả các lựa chọn thiết kế chúng tôi cân nhắc và các giới hạn chúng tôi kiểm tra trước khi đọc kết quả panel.
:::

## Panel amplicon là gì

Mỗi vùng mục tiêu được khuếch đại bằng một hoặc hai cặp primer, sản phẩm được gộp thành một thư viện duy nhất, và lần chạy chỉ báo cáo read từ các vùng được khuếch đại. Độ phủ vì thế mang tính tập trung: do khuếch đại không đồng đều, thiết kế và điều kiện khuếch đại — chứ không phải độ sâu lần chạy — quyết định base nào nhận đủ dữ liệu. Panel có quy mô từ vài gene đến vài trăm kilobase, và cùng một panel có thể áp cho số lượng mẫu lớn, là nơi cách tiếp cận này tạo ra lợi thế chi phí so với phương pháp phủ toàn genome.

## Các lựa chọn thiết kế

Độ dài amplicon là sự đánh đổi đầu tiên. Amplicon ngắn (100–200 bp) chịu được mẫu nhập phân mảnh như mô cố định formalin, nhưng làm đứt gãy khả năng đọc các biến thể dài. Amplicon dài giữ được pha cục bộ — vài biến thể trên cùng một phân tử được đọc cùng nhau — nhưng đòi hỏi mẫu nhập chất lượng cao hơn. Amplicon chồng mép cho phép một biến thể nằm sát vị trí primer được xác nhận bằng sản phẩm thứ hai, vì đầu và cuối sản phẩm PCR thường ít được ghi nhận hơn. Vùng lặp hoặc paralog cần kiểm tra vị trí primer so với tham chiếu, vì sản phẩm ngoài mục tiêu cũng được giải trình tự tự tin như sản phẩm đúng mục tiêu (Harismendy và cộng sự 2009).

| Tham số thiết kế | Hậu quả khi chọn ngắn | Hậu quả khi chọn dài |
|---|---|---|
| Kích thước amplicon | chịu được mẫu phân hủy; mất pha | giữ pha; cần DNA nguyên vẹn |
| Mức chồng mép giữa amplicon | nhiều primer hơn, rủi ro dimer cao hơn | ít primer hơn; biến thể ở vị trí primer ít được xác nhận hơn |
| Lựa chọn mục tiêu | tránh vùng lặp | bao gồm cả lặp và paralog nhưng khó xác minh hơn |

*Bảng 1 — Ba tham số thiết kế của panel amplicon và hướng của mỗi sự đánh đổi.*

## Những gì panel đọc kém

Indel, insertion và biến thể cấu trúc là điểm yếu của hầu hết thiết kế amplicon. Một deletion dài hơn amplicon làm gãy sản phẩm, và điểm đứt gãy giữa các vùng lặp khó xác định bằng read ngắn. Lỗi liên quan đến homopolymer khác nhau theo từng nền tảng và nên được kiểm tra trên dữ liệu thô thay vì chỉ trên bản đồng thuận (Quail và cộng sự 2012). Thể khảm do PCR — lỗi được sao chép vào các vòng khuếch đại sớm — hiện lên như một bằng chứng biến thể nhất quán trong một mẫu; việc tái tổ hợp khuôn mẫu khi khuếch đại cũng tạo ra sản phẩm thể khảm, đã được định lượng trong các quy trình phụ thuộc PCR nhiều (Kebschull và Zador 2015). Mất allele (allele dropout), khi chính vị trí primer mang biến thể, có thể khiến người thật sự mang dị hợp xuất hiện như đồng hợp tử hoặc âm tính tùy thiết kế.

## Các giới hạn chúng tôi kiểm tra

Chúng tôi đối chiếu danh sách mục tiêu với các vùng thực sự được bao phủ: tỉ lệ base đạt độ sâu tối thiểu, và phân bố độ sâu giữa các amplicon thay vì lấy trung bình. Read vượt ranh giới amplicon, primer dimer, và độ sâu không nhất quán giữa các mẫu trên từng amplicon được ghi lại, vì chúng thay đổi ý nghĩa của một giá trị thấp sau này. Kết quả panel mạnh nhất với các loại biến thể mà thiết kế hướng tới — thường là SNV và indel ngắn trong dãy duy nhất — và chúng tôi nêu rõ phạm vi đó trong báo cáo thay vì trình bày danh sách gene của panel như một kiểm tra đầy đủ.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích giải trình tự trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Harismendy O, Ng PC, Strausberg RL, và cộng sự. Evaluation of next generation sequencing platforms for population targeted sequencing studies. *Genome Biology.* 2009;10(3):R32. [doi:10.1186/gb-2009-10-3-r32](https://doi.org/10.1186/gb-2009-10-3-r32)
- Quail MA, Smith M, Coupland P, và cộng sự. A tale of three next generation sequencing platforms: comparison of Ion Torrent, Pacific Biosciences and Illumina MiSeq sequencers. *BMC Genomics.* 2012;13:341. [doi:10.1186/1471-2164-13-341](https://doi.org/10.1186/1471-2164-13-341)
- Kebschull JM, Zador AM. Sources of PCR-induced distortions in high-throughput sequencing data sets. *Nucleic Acids Research.* 2015;43(24):e143. [doi:10.1093/nar/gkv717](https://doi.org/10.1093/nar/gkv717)
