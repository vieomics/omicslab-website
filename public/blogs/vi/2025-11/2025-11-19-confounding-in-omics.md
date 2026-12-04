---
slug: confounding-in-omics
title: "Nhiễu trong nghiên cứu omics: phát hiện và thiết kế"
description: "Biến gây nhiễu đi theo cả nhóm đang so sánh lẫn kết quả. Trong dữ liệu omics, đó có thể là lô, địa điểm, trục tổ tiên hoặc dịch chuyển thành phần tế bào, và hiệu chỉnh chỉ tốt trong chừng mực thiết kế đã ghi lại được biến đó."
authors: [vieomics]
tags: [statistics, article]
image: ./imgs/confounding-in-omics-cover.jpg
---

:::info
Biến gây nhiễu là biến ảnh hưởng đến cả nhóm đang so sánh lẫn kết quả, mà không nằm trên đường nhân quả giữa hai yếu tố đó. Trong nghiên cứu omics, biến gây nhiễu có thể mang tính kỹ thuật (lô, lane giải trình tự, địa điểm) hoặc sinh học (tuổi, giới, tổ tiên, thành phần mô). Một biến gây nhiễu được đo có thể đưa vào mô hình; một biến không được đo chỉ có thể bị chặn trên, không thể loại bỏ, và một biến trùng khít với nhóm thì không thể tách ra.
:::

## Điều gì làm một biến trở thành biến gây nhiễu

Một đồ thị nhân quả có hướng không chu trình (DAG) làm rõ vai trò của từng covariate. Biến gây nhiễu liên quan đến nhóm và liên quan đến kết quả, đồng thời không nằm trên đường từ nhóm đến kết quả. Một biến nằm trên đường đó là biến trung gian, và hiệu chỉnh theo nó sẽ loại bỏ một phần hiệu ứng. Một biến chịu ảnh hưởng của cả nhóm lẫn kết quả là collider, và hiệu chỉnh theo nó có thể tạo ra một liên kết vốn không tồn tại. Cùng một biến được đo có thể giữ vai trò khác nhau trong các câu hỏi khác nhau: thành phần mô có thể gây nhiễu khi so sánh giữa các trạng thái bệnh và là biến trung gian khi một can thiệp làm thay đổi thành phần đó rồi mới ảnh hưởng đến biểu hiện.

## Nhiễu ẩn ở đâu trong omics

Lô, ngày xử lý, lane giải trình tự, người thực hiện và địa điểm là những biến gây nhiễu kỹ thuật quen thuộc. Tổ tiên quần thể là một trục lớn trong genome-wide association, nơi tần số allele và kiểu hình cùng biến thiên theo tổ tiên. Tuổi, giới, thuốc và thành phần mô là những biến gây nhiễu sinh học hoặc lâm sàng trong nghiên cứu biểu hiện và methylation. Độ sâu giải trình tự có thể đóng vai trò biến gây nhiễu kỹ thuật khi khác nhau có hệ thống giữa các nhóm. Một số biến này được ghi trong samplesheet, nhiều biến là ẩn, và một số chỉ được ghi bằng một proxy thô.

## Phát hiện

Bắt đầu bằng việc lập bảng mọi covariate đã ghi theo nhóm. Phân tích thành phần chính tô màu theo nhóm và theo covariate cho thấy một trục kỹ thuật có trùng với so sánh hay không. Kiểm định liên kết giữa covariate và nhóm đánh dấu mất cân bằng, còn tương quan giữa các covariate đánh dấu đa cộng tuyến. Các kết quả hoặc đặc trưng đối chứng âm — những thứ không có quan hệ sinh học hợp lý với nhóm — có thể phơi ra cấu trúc mà mô hình chưa hấp thụ. E-value biểu thị mức độ mạnh cần có của một biến gây nhiễu không được đo để có thể giải thích toàn bộ một liên kết quan sát được (VanderWeele & Ding, 2017). Không kiểm tra nào trong số này chứng minh được rằng nhiễu còn lại không tồn tại.

## Thiết kế trước phân tích

Ngẫu nhiên hoá vẫn là biện pháp bảo vệ trực tiếp nhất, và hiếm khi có trong nghiên cứu omics ở người. Chia khối, bắt cặp, giới hạn đối tượng và phân bổ cân bằng qua các lô có thể giảm nhiễu ngay ở khâu thiết kế. Ghi metadata tại bàn thí nghiệm cũng quan trọng không kém: một biến không được ghi lại thì không thể hiệu chỉnh. Tập biến gây nhiễu nên được chỉ định từ một đồ thị nhân quả trước khi nhìn vào kết quả. Chọn biến từng bước dựa trên dữ liệu có thể hiệu chỉnh theo biến trung gian hoặc collider và không thay thế được đồ thị đó.

## Báo cáo và phân tích độ nhạy

Báo cáo các biến gây nhiễu đã xem xét, lý do đưa từng biến vào và tình trạng dữ liệu thiếu ảnh hưởng đến hiệu chỉnh. Nêu rõ covariate được đo hay được xấp xỉ, và biến nào bị loại vì đa cộng tuyến. Một phân tích độ nhạy có và không có hiệu chỉnh, hoặc một E-value cho ước lượng chính, cho người đọc thấy kết luận phụ thuộc vào mô hình đến mức nào. Với so sánh quan sát, cách diễn đạt nên mô tả liên kết đã hiệu chỉnh theo các covariate được đo, không phải hiệu ứng đã được tách riêng.

| Biến | Vai trò thường gặp | Hiệu chỉnh làm gì |
|---|---|---|
| Lô | Biến gây nhiễu | Loại bỏ dịch chuyển kỹ thuật |
| Tuổi | Thường là biến gây nhiễu | Hiệu chỉnh khác biệt sinh học |
| Thành phần tế bào | Biến gây nhiễu hoặc trung gian | Tuỳ vào câu hỏi |
| Can thiệp sau thời điểm gốc | Biến trung gian | Loại bỏ một phần hiệu ứng |
| Độ sâu giải trình tự | Biến gây nhiễu kỹ thuật | Có thể cải thiện hiệu chuẩn |

*Bảng 1 — Các covariate thường gặp trong nghiên cứu omics, vai trò nhân quả thường có và điều mà hiệu chỉnh nhằm đạt được.*

## Thực hành

Mô phỏng tạo ra một biến gây nhiễu z — lô, tuổi, độ sâu giải trình tự — tác động đến cả việc phân nhóm lẫn kết quả, với hiệu ứng can thiệp thật là 1.0. Những gì phép so sánh thô báo cáo và những gì mô hình có z báo cáo có thể đối chiếu trực tiếp.

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/stats-simulations
pixi install
pixi run confounding   # hoặc: python bin/confounding.py
```

Kết quả dự kiến:

```text
n=400  mean z in treated=+0.41  in control=-0.45
estimate        effect
naive (group only)    2.28
adjusted (+ z)        0.93
true                  1.00
```

- Mẫu nhóm can thiệp mang z trung bình cao hơn (+0.41 so với −0.45): việc phân nhóm đi theo biến gây nhiễu, nên hai nhóm đứng nguyên không thể so sánh trực tiếp.
- Chênh lệch thô (2.28) hơn gấp đôi hiệu ứng thật — phần lớn là hiệu ứng 1.5 đơn vị của z đi kèm với phép so nhóm.
- Phương trình hồi quy y theo can thiệp và z thu được 0.93, trong khoảng nhiễu của 1.0; hiệu chỉnh không cần gì hơn chính covariate đã ghi.
- Nếu z chưa từng được ghi lại, không mô hình nào tách được hai hiệu ứng — lập luận về metadata ghi tại bàn thí nghiệm trong bài, bằng con số.

Ví dụ đầy đủ: [stats-simulations](https://github.com/vieomics/solutions/tree/main/stats-simulations).

## Trên nền tảng

`nf-core/differentialabundance` ([nf-co.re/differentialabundance](https://nf-co.re/differentialabundance)) nhận công thức thiết kế và các cột covariate từ samplesheet, nên một lô hoặc biến lâm sàng đã ghi có thể đi vào mô hình. Việc covariate nào thuộc về công thức đó là quyết định khoa học mà pipeline không thể đưa ra.

:::info
**Đang lên kế hoạch nghiên cứu?** Omicslab hỗ trợ thiết kế, power và phân tích trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Leek, J. T. và cộng sự (2010). Tackling the widespread and critical impact of batch effects in high-throughput data. *Nature Reviews Genetics*, 11, 733–739. https://doi.org/10.1038/nrg2825
2. VanderWeele, T. J. & Ding, P. (2017). Sensitivity analysis in observational research: introducing the E-value. *Annals of Internal Medicine*, 167, 268–274. https://doi.org/10.7326/M16-2607
3. Westreich, D. & Greenland, S. (2013). The table 2 fallacy: presenting and interpreting confounder and modifier coefficients. *American Journal of Epidemiology*, 177, 292–298. https://doi.org/10.1093/aje/kws412
4. Schisterman, E. F., Cole, S. R. & Platt, R. W. (2009). Overadjustment bias and unnecessary adjustment in epidemiologic studies. *Epidemiology*, 20, 488–495. https://doi.org/10.1097/EDE.0b013e3181a819a1

- Ảnh bìa: [Tray with a scene of cutting the Gordian Knot](https://commons.wikimedia.org/wiki/File:Weinold_Cutting_the_Gordian_Knot.jpg) — Marx Weinold, Wikimedia Commons, CC0
