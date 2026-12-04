---
slug: gene-fusion-detection
title: "Fusion gene từ RNA-seq và giải trình tự DNA"
description: "RNA-seq và giải trình tự DNA mỗi loại đóng góp gì cho phát hiện fusion gene, các bộ gọi dựa trên căn chỉnh read như STAR-Fusion và Arriba hoạt động ra sao, và vì sao bước lọc quyết định phần lớn chất lượng kết quả."
authors: [vieomics]
tags: [cancer-genomics, article]
image: ./imgs/gene-fusion-detection-cover.jpg
---

:::info
Fusion gene — gene sản phẩm lai do tái cấu trúc nhiễm sắc thể tạo ra — thuộc nhóm driver được mô tả kỹ nhất trong ung thư, từ BCR::ABL1 trong bệnh bạch cầu mãn tính dòng tủy đến các fusion kinase lặp lại trên nhiều khối u đặc. Chúng có thể được phát hiện từ RNA-seq, từ giải trình tự DNA, hoặc từ cả hai cùng lúc. Bài viết này mô tả hai loại dữ liệu "nhìn" một fusion khác nhau ra sao, các bộ gọi căn chỉnh read hoạt động thế nào, và vì sao bước lọc chi phối phần lớn chất lượng kết quả.
:::

## Fusion trong genome ung thư

Một fusion gene hình thành khi một tái cấu trúc nối các phần của hai gene với nhau, thường là sản phẩm phụ của chuyển đoạn, đảo đoạn hoặc mất đoạn. Fusion kinase là lớp được nghiên cứu nhiều nhất vì miền kinase hợp nhất có thể trở nên hoạt động thường trực, và các khảo sát trên nhiều loại khối u đặc đã báo cáo fusion kinase lặp lại ở một tỷ lệ đáng kể mẫu, nhiều trong số đó thuộc các gene có thuốc đã được chấp thuận hoặc đang thử nghiệm. Phân tích pan-cancer trên dữ liệu TCGA tiếp tục lập danh mục các fusion driver và tần suất của chúng theo từng loại ung thư. Điều các khảo sát đó cho thấy là phát hiện fusion không phải một phần bổ trợ xa lạ mà là một phần thường lệ trong việc mô tả khối u.

![Bốn tái cấu trúc nhiễm sắc thể tạo ra fusion gene](./imgs/fusion-gene-formation-mechanisms.svg)

*Hình — Bốn tái cấu trúc nối một phần của hai gene: mất đoạn, chuyển đoạn, nhân bản đoạn liền kề và đảo đoạn. Ở mỗi loại, bố cục ban đầu được vẽ ở trên và bố cục sau tái cấu trúc ở dưới, với kéo chỉ cắt tại điểm gãy. Nguồn: Wikimedia Commons, [File:Fusion gene formation mechanisms.svg](https://commons.wikimedia.org/wiki/File:Fusion_gene_formation_mechanisms.svg); tác giả KaterynaVa, giấy phép CC0 (trang mô tả cho biết đã chỉnh sửa từ Annala và cộng sự 2013).*

## Phát hiện fusion trong RNA-seq

| Tín hiệu | Phát hiện gì | Bộ gọi điển hình | Lưu ý chính |
|---|---|---|---|
| Read lai RNA-seq | Transcript fusion đang được biểu đạt, tại điểm nối | STAR-Fusion, Arriba, FusionCatcher | Artefact read-through và căn chỉnh sai |
| Giải trình tự toàn genome (DNA) | Điểm gãy cấu trúc, biểu đạt hay không | Manta, GRIDSS, Delly | Không tự xác định fusion; cần chú giải và biểu đạt |
| Panel đích | Fusion nằm trong thiết kế panel | Bộ gọi theo từng xét nghiệm | Bỏ sót mọi thứ ngoài panel |

*Bảng 1 — Ba nguồn dữ liệu cho phát hiện fusion và điều mỗi nguồn nhìn thấy.*

RNA-seq phát hiện transcript: các read căn chỉnh qua điểm nối fusion, chia giữa hai gene hợp nhất, cùng các cặp read trải qua điểm nối với khoảng cách lớn. Điều này có hai hệ quả. Một fusion im lặng ở mức RNA sẽ không được tìm thấy từ RNA-seq, và ngược lại, tìm thấy một transcript chưa tự chứng minh có tái cấu trúc genome nằm dưới nó.

## Bộ gọi và các benchmark cho thấy gì

Các bộ gọi căn chỉnh read căn chỉnh read bằng một bộ căn chỉnh nhận biết splice hoặc nhận biết lai, thu các ứng cử viên được điểm nối chống đi, rồi lọc chúng. Hai công cụ được dùng rộng rãi là STAR-Fusion, xử lý kết quả của bộ căn chỉnh STAR, và Arriba, cũng xây dựng trên STAR và được thiết kế cho thời gian chạy ngắn. Trong một benchmark 23 phương pháp phát hiện fusion trên dữ liệu RNA-seq ung thư mô phỏng và thực, nhóm phát triển STAR-Fusion báo cáo STAR-Fusion, Arriba và STAR-SEQR là chính xác và nhanh nhất cho transcriptome ung thư. Đánh giá độc lập không thay thế kiểm chứng trên dữ liệu của chính mình, nhưng nó cho biết những bộ thực thi nào đã được thử thách kỹ.

![Hai paradigm phát hiện fusion từ RNA-seq và cách các phương pháp được chấm điểm](./imgs/fusion-detection-methods-haas2019.png)

*Hình — (a) Hai paradigm tìm fusion transcript từ RNA-seq cặp hai đầu: căn chỉnh read vào genome rồi thu các cặp không tương thích (discordant) cùng read chia đoạn (split/junction), hoặc lắp ghép transcript trước rồi mới căn chỉnh các chuỗi lắp được; A là mảnh nối (junction fragment) và B là mảnh trải (spanning fragment) — hai tín hiệu lấy từ cặp read. (b) Cách các phương pháp được chấm điểm: số đúng và số giả so với ngưỡng hỗ trợ read tối thiểu, F1 với cùng ngưỡng, và đường cong precision–recall, diện tích của nó là độ chính xác tổng thể (AUC). Nguồn: Haas và cộng sự (2019), Genome Biology, [Figure 1](https://doi.org/10.1186/s13059-019-1842-9) — benchmark được trích ở trên; các tác giả Brian J. Haas và cộng sự, giấy phép CC BY 4.0.*

## Vì sao bước lọc quyết định kết quả

Phần lớn ứng cử viên thô là artefact. Sao chép xuyên gen (read-through) giữa các gene liền kề tạo ra read trông lai trong mô bình thường; gene paralog và trình tự lặp tạo ra read căn chỉnh sai; gene biểu đạt rất mạnh tạo ra tín hiệu điểm nối giả. Vì vậy các bộ gọi fusion đều kèm bộ lọc chú giải mở rộng — các cặp read-through đã biết, fusion ở mô bình thường, paralog — và các nghiên cứu công bố dành phần lớn công sức cho các heuristics tách sự kiện thật khỏi các lớp này. Thành phần của danh sách lọc là một phần lớn lý do hai bộ gọi bất đồng, và cũng là lý do một fusion được báo cáo mà không kèm read chống đi và điểm gãy rất khó đánh giá. Khi kết quả quan trọng, tín hiệu trải qua điểm nối hoặc một xác nhận song lập đáng được thu thập.

## Bằng chứng DNA bổ trợ RNA

Hai loại dữ liệu trả lời những câu hỏi khác nhau. Giải trình tự DNA định vị điểm gãy chính xác và tìm thấy tái cấu trúc dù được biểu đạt hay không; RNA-seq cho biết fusion nào đang được phiên mã, cùng isoform, và transcript kết quả trông như thế nào. Fusion phát hiện trong RNA-seq mà tương ứng với một sự kiện số bản sao hoặc tái cấu trúc thấy trong dữ liệu DNA của khối u là dễ diễn giải nhất. Thói quen thường gặp là báo cáo kết quả RNA-seq cùng bất kỳ bằng chứng DNA nào khớp, thay vì chỉ chọn một nguồn.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích cancer genomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Haas và cộng sự (2019), *Genome Biology* — [doi:10.1186/s13059-019-1842-9](https://doi.org/10.1186/s13059-019-1842-9)
- Uhrig và cộng sự (2021), *Genome Research* — [doi:10.1101/gr.257246.119](https://doi.org/10.1101/gr.257246.119)
- Stransky và cộng sự (2014), *Nature Communications* — [doi:10.1038/ncomms5846](https://doi.org/10.1038/ncomms5846)
- Gao và cộng sự (2018), *Cell Reports* — [doi:10.1016/j.celrep.2018.03.050](https://doi.org/10.1016/j.celrep.2018.03.050)
