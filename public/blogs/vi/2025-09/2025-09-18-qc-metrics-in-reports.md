---
slug: qc-metrics-in-reports
title: "Chỉ số QC nào thuộc về một báo cáo lâm sàng"
description: "Độ phủ, base quality và các kiểm tra mức mẫu mô tả một kết quả giải trình tự được tạo ra thế nào. Bài viết liệt kê các chỉ số QC thường xuất hiện nhất trong báo cáo lâm sàng, mỗi chỉ số cho biết gì và không cho biết gì, và cách đọc các ngưỡng đi kèm."
tags: [clinical-genomics, sequencing, article]
authors: [vieomics]
image: ./imgs/qc-metrics-in-reports-cover.jpg
---

:::info
Một kết quả giải trình tự chỉ đáng tin như lượt chạy đứng sau nó, và các chỉ số kiểm soát chất lượng là cách lượt chạy đó được làm cho hiện hữu. Các báo cáo khác nhau ở mức công bố QC: một số hiển thị một khối chỉ số gọn, số khác tóm tắt trong một câu. Bài viết liệt kê các chỉ số thường thuộc về một báo cáo lâm sàng, mô tả từng chỉ số có thể và không thể cho người đọc điều gì, và gợi ý cách đọc các ngưỡng đi kèm. Trọng tâm ở đây là các xét nghiệm dòng mầm dựa trên giải trình tự; các dạng khác có bộ chỉ số riêng.
:::

## Độ phủ và base quality

Độ phủ là chỉ số người đọc hỏi đầu tiên, và không phải ngẫu nhiên: gọi variant phụ thuộc vào nó. Báo cáo thường nêu độ sâu trung bình và tỷ lệ base mục tiêu được phủ ở một ngưỡng — thường 10× với panel dòng mầm và 20× hoặc cao hơn nơi validation của phòng xét nghiệm cho phép. Phân phối quan trọng không kém giá trị trung bình: độ phủ đồng đều trên vùng mục tiêu khó đạt hơn một giá trị trung bình cao, và một giá trị trung bình có thể che các exon phủ kém. Base quality thường được tóm tắt bằng tỷ lệ base vượt Q30 ([Q30 nghĩa là gì](/blogs/phred-quality-scores)), mô tả hiệu năng hóa học của giải trình tự chứ không phải độ chính xác của một call cụ thể.

![Phân phối chất lượng theo từng base trên 75 cycle, dạng tóm tắt của một báo cáo FastQC](./imgs/qc-per-base-quality-boxplot.jpg)

*Hình 1 — Dạng thức mà base quality thường đến được với người đọc: tại mỗi trong 75 cycle, hộp tứ phân vị của phân phối chất lượng, râu tới phân vị 10 và 90, đường trung bình, cùng các dải nền mà báo cáo gắn nhãn very good, reasonable và poor. Một tỷ lệ base vượt Q30 trong báo cáo là bản tóm tắt của một biểu đồ như thế này, và nó bỏ đi phần giảm dần ở các cycle cuối mà biểu đồ cho thấy. Biểu đồ: [Mindaugas](https://commons.wikimedia.org/wiki/File:FastQC_graph.jpg), Wikimedia Commons, CC BY-SA 3.0 (tự thực hiện; đầu ra FastQC, giữ nguyên).*

## Các kiểm tra mức mẫu

Ngoài trình tự, một số kiểm tra xác minh mẫu hành xử như kỳ vọng. Ước lượng nhiễm mẫu — thường từ SNP dấu vân tay hoặc cân bằng dị hợp — cho biết DNA của mẫu khác có mặt hay không. Kiểm tra tính nhất quán giới tính so sánh giới tính được báo với dữ liệu trình tự gợi ý. Với xét nghiệm khối u, các chỉ số như kích thước fragment, tỷ lệ trùng lặp và tỷ lệ trúng mục tiêu mô tả chất lượng thư viện. Không kiểm tra nào trong số này tự loại một mẫu; giá trị của chúng nằm ở việc được ghi một cách nhất quán, để một lượt chạy trượt hoặc ở ranh giới có thể lần ngược về các con số đã đánh dấu nó.

## Ngưỡng nghĩa là gì

Các ngưỡng trong báo cáo đến từ validation của phòng xét nghiệm, không phải từ một bảng chung. Một phòng xét nghiệm có thể kiểm định rằng xét nghiệm của mình phát hiện variant dị hợp xuống một mức độ phủ nhất định, và đặt ngưỡng báo cáo ở đó với một biên dự phòng. Nghĩa là hai con số quan trọng với người đọc: chỉ số đạt được cho mẫu, và ngưỡng phòng xét nghiệm cam kết. Một mẫu đạt ngưỡng nằm trong giới hạn hiệu năng đã kiểm định; một mẫu trượt ngưỡng cần được diễn giải về cái gì đã và chưa được phát hiện. Nơi tài liệu kiểm định cho một mức độ phủ cụ thể còn mỏng, ngưỡng đôi khi được kế thừa từ hướng dẫn công bố thay vì chứng minh nội bộ — một thực hành phổ biến nhưng đáng biết khi đọc phần phương pháp.

| Chỉ số | Mô tả điều gì | Nơi có thể gây hiểu nhầm |
|---|---|---|
| Độ sâu trung bình | Độ phủ trung bình trên mục tiêu | Che exon phủ không đều hoặc không phủ |
| Base vượt ngưỡng độ phủ | Tỷ lệ mục tiêu được phủ đủ | Phụ thuộc ngưỡng nào được nêu |
| Base vượt Q30 | Hiệu năng hóa học của giải trình tự | Không phải độ chính xác của một call |
| Ước lượng nhiễm mẫu | Sự hiện diện DNA mẫu khác | Ước lượng thay đổi theo phương pháp |
| Trùng lặp và kích thước fragment | Chất lượng chuẩn bị thư viện | Diễn giải khác nhau giữa các loại xét nghiệm |

*Bảng 1 — Các chỉ số QC báo cáo thường gặp, và điều cẩn trọng đi kèm mỗi chỉ số.*

![Độ phủ dọc một khoảng trình tự quanh exon 1 của NCS1, với vùng gần như bằng 0 nằm trong một khoảng vốn được phủ tốt](./imgs/qc-coverage-depth-profile.jpg)

*Hình 2 — Điều cẩn trọng ở hai dòng đầu của Bảng 1, vẽ từ dữ liệu thật: độ phủ ước tính dọc một khoảng chứa exon 1 và intron 1 của NCS1, lấy từ một nghiên cứu về bias trong dữ liệu giải trình tự. Độ sâu vượt 120× ở cả hai vùng biên, rơi về gần 0 trên một phần của khoảng rồi trở lại không đều; một giá trị trung bình lấy trên khoảng này sẽ không mô tả được cả vùng trống lẫn exon. Hình lấy từ một so sánh các phương pháp bisulfite, nên bản thân dạng đường cong phụ thuộc vào xét nghiệm; điều chuyển sang báo cáo là khoảng cách giữa một giá trị trung bình và phân phối đứng sau nó. Từ [Ross et al. (2013), Genome Biology 14:R51](https://doi.org/10.1186/gb-2013-14-5-r51), CC BY 2.0; tệp ảnh từ [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Coverage_graph.jpg).*

## Giới hạn của các con số

Các chỉ số QC mô tả lượt chạy và xử lý mẫu; chúng tự chúng không xác lập rằng mọi variant call đều đúng, cũng như diễn giải lâm sàng có vững hay không. Một lượt chạy có thể qua mọi chỉ số mà vẫn bỏ sót một kiểu variant mà xét nghiệm không được thiết kế cho, đó là lý do phần giới hạn của báo cáo mang trọng lượng ngang với khối chỉ số. Các chương đánh giá chất lượng ngoài và vật liệu tham chiếu cho phòng xét nghiệm cách đối chiếu cách hiểu chỉ số với các phòng khác, nhưng các giá trị báo cáo vẫn đặc thù theo xét nghiệm. Bài tổng quan này phản ánh thực hành phổ biến chứ không phải yêu cầu, và các phòng xét nghiệm nên ghi ngưỡng của mình trong validation chứ không phải trong một bài viết như bài này.

:::info
**Đang thiết lập quy trình lâm sàng?** Omicslab hỗ trợ validation và báo cáo trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Gargis AS và cộng sự (2012), *Nature Biotechnology* 30(11):1033–1036 — [doi:10.1038/nbt.2403](https://doi.org/10.1038/nbt.2403)
- Rehm HL và cộng sự (2013), *Genetics in Medicine* 15(9):733–747 — [doi:10.1038/gim.2013.92](https://doi.org/10.1038/gim.2013.92)
- Zook JM và cộng sự (2016), *Scientific Data* 3:160025 — [doi:10.1038/sdata.2016.25](https://doi.org/10.1038/sdata.2016.25)
