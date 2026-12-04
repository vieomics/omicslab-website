---
slug: compositional-data
title: "Dữ liệu thành phần: vì sao độ phổ biến tương đối cần cẩn trọng"
description: "Số đếm từ giải trình tự cộng lại thành một tổng cố định, nên độ phổ biến tương đối không phải phép đo độc lập. Ràng buộc này tạo tương quan giả và thay đổi ý nghĩa của kiểm định độ phổ biến khác biệt."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/compositional-data-cover.jpg
---

:::info
Dữ liệu độ phổ biến từ giải trình tự là dữ liệu thành phần: số đếm của tất cả đặc trưng trong một mẫu cộng lại thành một tổng cố định, nên độ phổ biến tương đối không phải một phép đo độc lập. Khi một taxon hoặc gene tăng, các đặc trưng khác buộc phải giảm theo tỷ lệ tương đối dù độ phổ biến tuyệt đối của chúng không đổi. Ràng buộc này là thuộc tính của dữ liệu, không phải lỗi của một phương pháp chuẩn hoá, và nó thay đổi những tương quan và khác biệt có thể diễn giải.
:::

## Ràng buộc đơn hình

Độ phổ biến tương đối nằm trên một đơn hình: mỗi giá trị không âm và tổng các giá trị là một hằng số. Chỉ tỷ lệ giữa các đặc trưng được xác định, không phải lượng tuyệt đối của chúng. Vì vậy tương quan giữa hai tỷ lệ có thể âm ngay cả khi độ phổ biến tuyệt đối bên dưới không liên quan, bởi cả hai cùng được chia cho một tổng. Tổng giữa các mẫu càng biến thiên, ràng buộc càng định hình mạnh tương quan quan sát được. Đây là lý do ma trận tương quan tính trực tiếp trên độ phổ biến tương đối có thể gợi ý những quan hệ sinh thái vốn là hệ quả của phép đóng.

![Hai panel cột chồng, mỗi cột chạy từ 0 đến 100 phần trăm: 20 ngành vi khuẩn phong phú nhất trong đất vùng rễ và trong quả cà phê của ba nông trại, nên phần của một ngành tăng là phần của các ngành khác giảm trong cùng một mẫu](./imgs/relative-abundance-coffee-closure.jpg)

*Hình 1 — Phép đóng trong một bảng số liệu thật: 20 ngành vi khuẩn phong phú nhất trong chín mẫu đất vùng rễ và chín mẫu quả cà phê từ ba nông trại *Coffea canephora* ở huyện Đăk Đoa, Gia Lai, Việt Nam (truyền thống InOr, chuyển tiếp TranOr, hữu cơ Or), vẽ theo tỷ lệ của từng mẫu, nên mỗi cột đều bị đóng ở 100% (panels a và b). Trong một cột, phần Proteobacteria (màu vàng) lớn hơn sẽ để lại phần nhỏ hơn cho mọi ngành khác; giữa các cột, các tỷ lệ dịch chuyển, và hình không chứa thông tin về số vi khuẩn thực có trong đất hay trên quả. Panels (a) và (b) của [Figure 3, Le và cộng sự (2026), *Frontiers in Microbiology* 17:1899736](https://doi.org/10.3389/fmicb.2026.1899736), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); ảnh qua [PMC13638532](https://pmc.ncbi.nlm.nih.gov/articles/PMC13638532/figure/fig3/), cắt lấy hai panel độ phổ biến tương đối, thu nhỏ còn 1300 px chiều rộng.*

## Chuẩn hoá không xoá bỏ ràng buộc

Rarefaction, chuẩn hoá theo tổng và median-of-ratios đều thay đổi thang đo của dữ liệu, nhưng không cách nào xoá bỏ việc dữ liệu chỉ chứa thông tin tương đối. Rarefaction cân bằng độ sâu lấy mẫu và loại bỏ read; chuẩn hoá theo tổng để lại tỷ lệ; median-of-ratios ước lượng size factor từ các đặc trưng được giả định gần như không đổi, một giả định có thể thất bại trong một đợt bùng phát hoặc một can thiệp mạnh. Các phép biến đổi log-ratio như log-ratio trung tâm (CLR) và log-ratio đẳng cự (ILR) đưa dữ liệu vào không gian mà các phương pháp đa biến chuẩn hoạt động tốt hơn, nhưng zero cần một mô hình rõ ràng và kết quả phụ thuộc vào lựa chọn đó.

## Tương quan giả và độ phổ biến khác biệt

Tính chất thành phần của dữ liệu là trọng tâm phê bình của Gloor và cộng sự (2017): tương quan giữa các độ phổ biến tương đối bị ràng buộc, và thay đổi ở một đặc trưng lan sang tất cả các đặc trưng khác. Các phương pháp độ phổ biến khác biệt khác nhau ở cách xử lý điều này. ALDEx2 dùng lấy mẫu Monte Carlo Dirichlet và CLR; ANCOM và ANCOM-BC dùng log-ratio, trong đó ANCOM-BC có hiệu chỉnh bias; LinDA mô hình hoá số đếm đã biến đổi log với một tham chiếu. Các phương pháp này dựa trên giả định khác nhau và có thể không đồng ý trên cùng một bảng. Một taxon được một phương pháp gọi và phương pháp khác không gọi là thông tin về độ vững, không phải phiền toái cần lấy trung bình.

Các nghiên cứu amplicon nêu rõ lựa chọn này. Một khảo sát quần xã vi khuẩn ở vùng rễ và trong quả cà phê *Coffea canephora* trên ba nông trại tại huyện Đăk Đoa, Gia Lai, Việt Nam — quản lý truyền thống, chuyển tiếp hữu cơ và hữu cơ, mỗi kiểu ba lặp — đã kiểm định độ phổ biến khác biệt ở cấp species bằng ALDEx2, lựa chọn đúng vì ràng buộc nêu ở trên; do số lặp nhỏ, nghiên cứu báo cáo effect size kèm khoảng tin cậy thay vì chỉ dùng p-value (Le và cộng sự, 2026). Khoảng cách giữa các phương pháp cũng đã được đo: Nearing và cộng sự áp dụng 14 phương pháp độ phổ biến khác biệt trên 38 bộ dữ liệu 16S hai nhóm và ghi nhận rằng các công cụ tìm ra số lượng và tập ASV có ý nghĩa rất khác nhau, kết quả phụ thuộc bước tiền xử lý, còn ALDEx2 và ANCOM-II cho kết quả nhất quán hơn cả, kèm khuyến nghị dùng đồng thuận giữa nhiều phương pháp (Nearing và cộng sự, 2022).

## Một quy trình thực hành

Kiểm tra độ sâu thư viện và phân phối tỷ lệ trước khi chọn phương pháp. Dùng chuẩn hoá dựa trên tỷ lệ thay vì tỷ lệ thô, xử lý zero bằng một cách được nêu rõ, và dùng toạ độ CLR hoặc ILR cho phân tích đa biến như sắp xếp đa biến hoặc phân cụm. Chạy ít nhất hai phương pháp độ phổ biến khác biệt với giả định khác nhau và báo cáo nơi chúng đồng ý. Giữ bảng đặc trưng và mã phân tích, đồng thời mô tả phép biến đổi trong phần phương pháp. Nếu kết luận phụ thuộc vào bước xử lý zero, sự phụ thuộc đó thuộc về phần kết quả.

## Dữ liệu tương đối nói được gì và không nói được gì

Dữ liệu tương đối hỗ trợ các phát biểu về thành phần: taxon này chiếm tỷ lệ lớn hơn trong quần xã ở nhóm này so với nhóm khác. Nếu không có phép đo bổ sung, chúng không hỗ trợ phát biểu về độ phổ biến tuyệt đối. Muốn xác lập thay đổi tuyệt đối có thể cần spike-in, quantitative PCR, đếm tế bào dòng chảy hoặc một phép đo độc lập của sinh khối tổng. Với dữ liệu 16S, biến thiên số bản sao và bias của primer thêm giới hạn. Khi sinh khối tổng khác nhau giữa các nhóm, tỷ lệ có thể dịch chuyển trong khi mọi độ phổ biến tuyệt đối giữ nguyên, hoặc giữ ổn định trong khi lượng tuyệt đối thay đổi song song.

| Cách tiếp cận | Việc nó làm | Hạn chế chính |
|---|---|---|
| Rarefaction | Cân bằng độ sâu lấy mẫu | Loại bỏ read; dữ liệu vẫn mang tính thành phần |
| Chuẩn hoá theo tổng | Chia số đếm cho kích thước thư viện | Tỷ lệ vẫn bị ràng buộc |
| Median-of-ratios | Ước lượng size factor từ các đặc trưng gần như không đổi | Giả định có thể thất bại |
| CLR | Log-ratio so với trung bình nhân | Zero cần một mô hình |
| ILR / ANCOM-BC | Toạ độ log-ratio hoặc hiệu chỉnh bias | Giả định mô hình khác nhau |

*Bảng 1 — Các cách xử lý dữ liệu độ phổ biến từ giải trình tự và hạn chế mà mỗi cách để lại.*

## Thực hành

Mô phỏng giữ toàn bộ độ phổ biến tuyệt đối dưới kiểm soát, nên những gì mỗi phép biến đổi báo cáo có thể đối chiếu với sự thật. Nhóm B tăng gấp đôi taxon 1 về lượng tuyệt đối; nhóm C tăng gấp đôi mọi taxon — sinh khối nhiều hơn, không có sinh học.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run compositional   # hoặc: python bin/compositional.py
```

Kết quả dự kiến:

```text
taxon   prop_A  prop_B  prop_C    clr_A   clr_B   clr_C
t1        0.250   0.401   0.252     0.001  0.522  0.008
t2        0.249   0.201   0.249    -0.002 -0.168 -0.005
t3        0.251   0.199   0.251     0.004 -0.176  0.004
t4        0.249   0.199   0.248    -0.002 -0.178 -0.006

CLR gap A->B, t1-t2: 0.686 (expected ln 2 = 0.693)
CLR gap A->B, t2-t3: 0.014 (expected 0.000, unchanged pair)
prop gap A->B, t2-t3: -0.048 (proportions move although t2 and t3 did not change)
```

- Taxon 1 là đặc trưng duy nhất thay đổi về lượng tuyệt đối trong nhóm B, và cả hai góc nhìn đều đồng ý điều đó: tỷ lệ của nó tăng và CLR của nó tăng.
- Taxon 2–4 không thay đổi chút nào, nhưng tỷ lệ của chúng giảm từ 0.25 xuống 0.20 — phép đóng buộc chúng giảm khi taxon 1 chiếm phần lớn hơn.
- Chênh lệch CLR cho cặp không thay đổi (t2–t3) là 0.014, gần 0: tỷ lệ giữa các taxon không đổi được bảo toàn, còn tỷ lệ phần trăm thì không.
- Nhóm C tăng gấp đôi mọi taxon và không phương pháp nào nhìn thấy: tỷ lệ và CLR đều phẳng từ A đến C. Dữ liệu tương đối không thể báo cáo thay đổi tuyệt đối.

Ví dụ đầy đủ: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## Trên nền tảng

Pipeline `nf-core/ampliseq` ([nf-co.re/ampliseq](https://nf-co.re/ampliseq)) tạo bảng biến thể trình tự amplicon và gán phân loại từ dữ liệu 16S hoặc ITS. Phân tích thành phần tiếp theo là một quyết định riêng: pipeline cung cấp bảng, không cung cấp cách diễn giải.

:::info
**Đang lên kế hoạch nghiên cứu?** Omicslab hỗ trợ thiết kế, power và phân tích trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Aitchison, J. (1982). The statistical analysis of compositional data. *Journal of the Royal Statistical Society: Series B*, 44, 139–177. https://doi.org/10.1111/j.2517-6161.1982.tb01195.x
2. Gloor, G. B., Macklaim, J. M., Pawlowsky-Glahn, V. & Egozcue, J. J. (2017). Microbiome datasets are compositional: and this is not optional. *Frontiers in Microbiology*, 8, 2224. https://doi.org/10.3389/fmicb.2017.02224
3. Fernandes, A. D. và cộng sự (2014). Unifying the analysis of high-throughput sequencing datasets: characterizing RNA-seq, 16S rRNA gene sequencing and selective growth experiments by compositional data analysis. *Microbiome*, 2, 15. https://doi.org/10.1186/2049-2618-2-15
4. Lin, H. & Peddada, S. D. (2020). Analysis of compositions of microbiomes with bias correction. *Nature Communications*, 11, 3514. https://doi.org/10.1038/s41467-020-17041-7
5. Quinn, T. P., Erb, I., Gloor, G. & Notredame, C. (2019). A field guide for the compositional analysis of any-omics data. *GigaScience*, 8, giz107. https://doi.org/10.1093/gigascience/giz107
6. Nearing, J. T. và cộng sự (2022). Microbiome differential abundance methods produce different results across 38 datasets. *Nature Communications*, 13, 342. https://doi.org/10.1038/s41467-022-28034-z
7. Le, C. T.-M. và cộng sự (2026). Rhizosphere and fruit microbiome variation across Coffea canephora farms representing conventional, transitional, and organic management. *Frontiers in Microbiology*, 17, 1899736. https://doi.org/10.3389/fmicb.2026.1899736

- Ảnh bìa: [Box of Marbles](https://commons.wikimedia.org/wiki/File:Box_of_Marbles.jpg) — Saral Shots, Wikimedia Commons, CC0
