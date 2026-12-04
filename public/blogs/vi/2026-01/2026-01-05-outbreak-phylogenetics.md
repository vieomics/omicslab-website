---
slug: outbreak-phylogenetics
title: "Phylogenetics trong điều tra dịch: từ trình tự đến giả thuyết lan truyền"
description: "Genome lấy mẫu trong một đợt dịch giới hạn cách các ca có thể liên quan với nhau, nhưng tự nó không xác định ai lây cho ai. Bài viết mô tả cách xây cây trong điều tra dịch, topology hỗ trợ điều gì, và nơi suy luận cần dữ liệu dịch tễ học."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/outbreak-phylogenetics-cover.jpg
---

:::info
Khi tác nhân gây bệnh được sequencing trong một đợt dịch, các genome có thể được đặt vào một phylogeny và cây được đối chiếu với bức tranh dịch tễ học. Trình tự thu hẹp không gian các lịch sử lan truyền khả dĩ — nhưng tự chúng không trả lời được ai lây cho ai. Bài viết mô tả cách xây phylogeny trong điều tra dịch và suy luận từ đó đi được xa đến đâu một cách hợp lý.
:::

## Trình tự đóng góp gì

Genome tác nhân gây bệnh đột biến trên thang thời gian đủ nhanh cho tốc độ của một đợt dịch. Trong dịch Ebola Tây Phi 2014–2016, các genome được sequencing trong vài ngày tại phòng thí nghiệm hiện trường giúp theo dõi virus di chuyển giữa các huyện và quốc gia [1], và các tập dữ liệu genome lớn được dùng để kiểm tra yếu tố nào duy trì lây truyền [2]. Genome cho bạn vị trí của một mẫu trong cấu trúc tương quan giữa các ca đã lấy mẫu. Đó là một dòng bằng chứng đứng cạnh phỏng vấn ca, truy vết tiếp xúc và ngày phơi nhiễm, không thay thế bất kỳ dòng nào trong số đó.

## Xây cây

Các bước thực hành quen thuộc: align trình tự với tham chiếu, bỏ các vị trí không đáng tin với nền tảng hoặc giao thức đang dùng, rồi suy ra cây hoặc mạng trên alignment. Các hệ thống phylogenetic thời gian thực như Nextstrain làm cho việc tái tạo cây khi trình tự mới đến trở thành thường quy, và gắn metadata — ngày lấy mẫu, địa điểm, clade — lên các lá [3]. Bias lấy mẫu cần được nêu rõ: chỉ các ca đã lấy mẫu xuất hiện trên cây, và lấy mẫu không đều giữa các nơi hoặc các thời điểm có thể khiến một vùng trông giống như nguồn chỉ vì nó được sequencing nhiều hơn.

![Các subtree có thang thời gian cho ba lần đưa vào trong đợt dịch dại ở Romblon, mỗi cây trên một trục lịch, mỗi dải màu bên cạnh là lineage và tỉnh của ca đã giải trình tự, kèm bản đồ vị trí lấy mẫu và bản đồ các tỉnh được tô màu theo vị trí tổ tiên suy diễn](./imgs/outbreak-time-scaled-phylogeny.png)

*Hình 1 — Đối tượng mà các bước nói trên tạo ra: các subtree có mốc thời gian cho ba lần đưa vào được suy diễn trong một đợt dịch dại ở Romblon Province, Philippines, mỗi panel cho một lần đưa vào trên một trục lịch, mỗi tip kèm dải màu cho lineage và tỉnh của ca đã giải trình tự, các node trong đánh dấu tMRCA của từng cụm cùng tỉnh tổ tiên được suy diễn, các bản đồ bên cạnh định vị chính các trình tự đó trên đảo Tablas, và panel D cho thấy các tỉnh Philippines được tô màu theo vị trí suy diễn đó. Đây là một cây có mốc thời gian kèm ngày và địa điểm lấy mẫu — mức liên quan giữa các ca đã lấy mẫu, thứ giới hạn các chuỗi nhất quán với dữ liệu mà không gọi tên ai lây cho ai. Hình 3 từ [Yuson và cộng sự (2024), *Nature Communications* 15:10753](https://doi.org/10.1038/s41467-024-54255-5), CC BY 4.0; tệp hình qua [PMC11685615](https://pmc.ncbi.nlm.nih.gov/articles/PMC11685615/), giữ nguyên không thay đổi.*

## Từ cây đến giả thuyết

Topology giới hạn lây truyền nhưng không xác định nó. Nếu hai ca nằm trên cùng một clade nhỏ, lây truyền trực tiếp hoặc gián tiếp giữa chúng là nhất quán với dữ liệu; cùng topology đó thường được giải thích bởi vài chuỗi lây truyền khác nhau, và hướng đi hiếm khi khôi phục được chỉ từ cây. Khoảng cách trên cây cũng không phải thước đo xác suất lây truyền, vì thời điểm lấy mẫu, các trung gian chưa lấy mẫu và đa dạng trong ký chủ đều dịch chuyển độ dài nhánh. Kết quả có thể bảo vệ của phylogenetics trong điều tra dịch là một tập giả thuyết — cụm này nhất quán với một lần đưa vào duy nhất, lineage này đã lưu hành trước khi được phát hiện — mỗi giả thuyết sau đó nên được đối chiếu với hồ sơ dịch tễ.

| Quan sát trên cây | Hỗ trợ | Không hỗ trợ |
|---|---|---|
| Các ca trong một clade nhỏ, hỗ trợ tốt | Nguồn gốc chung giữa các ca đã lấy mẫu | Chuỗi cụ thể ai lây cho ai |
| Một lineage xuất hiện ở hai khu vực | Mức liên quan trình tự giữa hai nơi | Hướng di chuyển |
| Nhánh dài trước một cụm | Lưu hành chưa được lấy mẫu trước khi phát hiện | Địa điểm hoặc đường đưa vào |

*Bảng 1 — Các quan sát phổ biến trên cây hàm ý và không hàm ý điều gì về lây truyền.*

## Kết hợp phylogeny với dịch tễ học

Các phân tích hữu ích nhất đưa ngày lấy mẫu và nỗ lực lấy mẫu vào mô hình thay vì bỏ chúng ra ngoài: tín hiệu thời gian, cây có mốc thời gian và, khi bối cảnh cần, mô hình phylodynamic có cấu trúc. Các tổng quan về giám sát dựa trên genomics nhấn mạnh cùng một cách ghép — dữ liệu trình tự được đọc cùng dịch tễ học, bởi những người biết cả hai [4]. Trong thực tế, cây, metadata gắn với cây và các giả thuyết topology cho phép được báo cáo, và phần kết luận cuối cùng về lây truyền được để cho cuộc điều tra đang nắm phỏng vấn và tiền sử phơi nhiễm.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy genomics tác nhân gây bệnh trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Quick J và cộng sự (2016), *Nature* 530(7589):228–232 — [doi:10.1038/nature16996](https://doi.org/10.1038/nature16996)
- Dudas G và cộng sự (2017), *Nature* 544(7650):309–315 — [doi:10.1038/nature22040](https://doi.org/10.1038/nature22040)
- Hadfield J và cộng sự (2018), *Bioinformatics* 34(23):4121–4123 — [doi:10.1093/bioinformatics/bty407](https://doi.org/10.1093/bioinformatics/bty407)
- Gardy JL, Loman NJ (2018), *Nature Reviews Genetics* 19(1):9–20 — [doi:10.1038/nrg.2017.88](https://doi.org/10.1038/nrg.2017.88)
- Yuson M và cộng sự (2024), *Nature Communications* 15(1):10753 — [doi:10.1038/s41467-024-54255-5](https://doi.org/10.1038/s41467-024-54255-5)
