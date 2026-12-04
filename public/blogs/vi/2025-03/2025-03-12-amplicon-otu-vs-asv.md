---
slug: amplicon-otu-vs-asv
title: "OTU và ASV: khác biệt này có nghĩa gì với một kết quả"
description: "OTU và amplicon sequence variant định nghĩa đơn vị phân tích theo hai cách khác nhau. Bài viết mô tả việc gom nhóm đã loại bỏ gì, ASV giữ lại gì, và vì sao lựa chọn này thay đổi một số kết luận nhưng không thay đổi những kết luận khác."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/amplicon-otu-vs-asv-cover.jpg
---

:::info
Mọi nghiên cứu amplicon đều phải quyết định cái gì được tính là một taxon trong bảng kết quả. Trong thời gian dài, câu trả lời là operational taxonomic unit: các đoạn đọc được gom theo một ngưỡng tương đồng, thường là 97%. Amplicon sequence variant, tạo ra bằng quy trình khử nhiễu thay vì gom nhóm, đã thay thế bước đó trong nhiều quy trình hiện nay. Hai lựa chọn cho ra hai bảng khác nhau từ cùng một tập đoạn đọc, và bài viết này mô tả điều gì thay đổi, điều gì không.
:::

## Hai cách định nghĩa một đơn vị

OTU được định nghĩa bằng một ngưỡng. Các đoạn đọc được so với nhau, gom lại khi đủ giống, và nhóm được đại diện bằng một trình tự đồng thuận hoặc một centroid được chọn. ASV được định nghĩa bằng chính trình tự: bước khử nhiễu ước lượng những trình tự sinh học riêng biệt đang có mặt và loại phần còn lại như lỗi. Cách thứ nhất nén biến thiên một cách có chủ ý; cách thứ hai cố gắng phân giải biến thiên đó.

Không định nghĩa nào là một loài. Cả hai đều là đơn vị vận hành, và từ "taxon" trong một bảng kết quả là cách nói tắt cho một trong hai.

## Việc gom nhóm đã làm gì

Gom ở mức 97% là phản ứng hợp lý trước sai số giải trình tự: khi đó phần lớn khác biệt dưới 3% không phân biệt được với nhiễu, và việc gộp lại làm bảng ổn định. Cái giá là độ phân giải. Hai sinh vật khác nhau ở một hoặc hai nucleotide trong vùng khuếch đại bị gộp làm một, và đơn vị gộp đó thường được gán tên chi mà không chắc sinh vật nào trong hai thuộc về chi ấy. Ngưỡng cũng được áp lên một vùng chứ không lên một genome, nên độ phân giải thực tế thay đổi theo vùng được chọn.

## ASV thay đổi điều gì

Khử nhiễu, như cách hiện thực trong DADA2 hoặc Deblur, mô hình hóa quá trình sinh lỗi và giữ lại những trình tự khó có thể là lỗi. Hệ quả thực tế là ASV so sánh được giữa các lần chạy và các nghiên cứu mà không cần gom lại, bảng không phụ thuộc vào một ngưỡng gom nhóm, và các biến thể hiếm vẫn hiện diện. Cái giá là số đơn vị tăng lên, điều này ảnh hưởng tới ước lượng đa dạng và việc hiệu chỉnh đa kiểm định.

Có một hệ quả ít rõ hơn: biến thiên trong nội bộ genome. Một genome có thể mang các bản sao 16S khác nhau vài nucleotide, và phương pháp phân giải tới từng nucleotide có thể tách một sinh vật thành nhiều ASV. Schloss và cộng sự đã mô tả hiệu ứng này và cho rằng nó làm phóng đại độ giàu ở một số bộ dữ liệu. Việc tách đó không phải lỗi của mô hình khử nhiễu; nó phản ánh biến thiên trình tự thật mà cách gom OTU đã che đi.

## Ngưỡng 97% trong bối cảnh hiện nay

Edgar đã xem lại con số 97% và ước tính ngưỡng tương ứng với một nhóm ở mức loài gần 99% hơn với các vùng thường dùng. Phân tích đó không có nghĩa là gom ở 99% mới đúng; nó cho thấy con số ban đầu là một thỏa hiệp đã được lặp lại lâu sau khi lý do của nó thay đổi. Bài học hữu ích là ngưỡng cần được nêu và biện luận cho đúng vùng và đúng câu hỏi, không phải kế thừa.

| Thuộc tính | OTU ở 97% | ASV |
|---|---|---|
| Đơn vị định nghĩa bằng | Ngưỡng tương đồng | Trình tự quan sát sau khử nhiễu |
| Độ phân giải | Thô hơn; gộp các biến thể gần nhau | Tới từng nucleotide |
| So sánh giữa các nghiên cứu | Phải gom lại | Có thể ghép bảng trực tiếp |
| Ảnh hưởng của sai số giải trình tự | Được hấp thụ vào nhóm | Được loại bỏ bởi mô hình lỗi |
| Artefact đã biết | Gộp các taxon khác nhau | Có thể tách một genome theo các bản sao |

*Bảng 1 — Khác biệt thực tế giữa hai cách định nghĩa đơn vị.*

## Hệ quả cho một phép so sánh

Lựa chọn này thay đổi độ giàu tuyệt đối và thay đổi danh tính của các đơn vị có độ phong phú thấp. Nó thay đổi kết luận ít hơn nhiều khi câu hỏi là về các taxon trội, về cấu trúc quần xã, hoặc về một hiệu ứng điều trị do một chi đã được phân giải rõ mang lại. Nó thay đổi kết luận nhiều hơn khi tín hiệu nằm ở các sinh vật gần nhau, hoặc khi nghiên cứu so bảng của mình với một bảng đã công bố theo quy ước khác.

Một phép so sánh trên quần xã ruột trai nước ngọt, trầm tích và seston ghi nhận rằng lựa chọn quy trình thay đổi đa dạng alpha, đa dạng beta và tín hiệu sinh thái thu được, mạnh nhất ở độ giàu và các chỉ số hiện diện/vắng mặt, và rằng hiếm hóa làm hẹp khoảng cách giữa đầu ra OTU và ASV. Trong bộ dữ liệu đó, ngưỡng OTU (97% so với 99%) và hiếm hóa có ảnh hưởng nhỏ hơn bản thân quy trình (Chiarello và cộng sự, 2022).

![Độ giàu (số đơn vị mỗi mẫu) và đa dạng Shannon của quần xã ruột trai, trầm tích và seston khi phân tích dưới dạng ASV, OTU 97% và OTU 99% ở mức 1.000, 2.000, 3.000 trình tự mỗi mẫu và không hiếm hóa; độ giàu tăng theo ngưỡng gom nhóm, còn đa dạng Shannon khác nhau ít hơn giữa ba cách định nghĩa](./imgs/otu-asv-chiarello2022-fig2.jpg)

*Hình — Số đơn vị thay đổi nhiều hơn mẫu hình đa dạng: boxplot độ giàu và đa dạng Shannon mỗi mẫu cho cùng ba kiểu quần xã, xử lý dưới dạng ASV, OTU 97% và OTU 99%, ở bốn mức hiếm hóa. Trong dữ liệu này, bảng OTU 97% chứa số đơn vị mỗi mẫu lớn hơn nhiều lần so với bảng ASV, và khoảng cách thu hẹp khi hiếm hóa. Từ Chiarello M, McCauley M, Villéger S, Jackson CR, "Ranking the biases: the choice of OTUs vs. ASVs in 16S rRNA amplicon data analysis has stronger effects on diversity measures than rarefaction and OTU identity threshold", _PLoS ONE_ 17(2):e0264443, 2022, Hình 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [PMC8870492](https://pmc.ncbi.nlm.nih.gov/articles/PMC8870492/figure/pone.0264443.g002/); thu nhỏ còn 1.200 px chiều rộng, ngoài ra không thay đổi.*

Với phân tích tổng hợp, ASV dễ kết hợp hơn, nhưng ghép giữa các nghiên cứu vẫn đòi hỏi cùng cặp mồi và cùng vùng. Bảng ASV từ dữ liệu V4 không ghép được với bảng V3–V4, bất kể định nghĩa đơn vị là gì.

## Chọn và báo cáo

ASV được dùng cho công việc mới, vì bảng tái lập được và so sánh được, và vì cách còn lại đòi hỏi một ngưỡng mà sẽ phải biện luận. Tham số khử nhiễu, vùng và cặp mồi, số đoạn đọc giữ lại sau lọc được báo cáo. Khi một kết quả phụ thuộc vào định nghĩa đơn vị, điều đó được nói rõ, và khi dùng lại một bảng OTU đã công bố, đơn vị gốc được giữ nguyên thay vì chuyển đổi.

## Thực hành

Thống kê độ dài là bước kiểm tra đầu tiên trước mọi quyết định phân loại. Ví dụ tạo 50 amplicon toàn chiều dài và hỏi `seqkit stats`, đúng câu lệnh sẽ chạy trên dữ liệu thật.

![Quy trình: amplicon qua seqkit stats tới độ dài và N50](./imgs/16s-workflow.svg)

*Hình — N50 trả lời câu hỏi hẹp hơn bộ phân loại: lượt chạy có tạo ra amplicon toàn chiều dài không?*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/seqkit-16s-stats
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/amplicons.fasta
seqkit stats -a data/amplicons.fasta
```

Tóm tắt dự kiến (bỏ bớt cột):

```text
num_seqs  sum_len  min_len  avg_len  max_len  N50
50        68,408   1,206    1,368.2  1,589    1,347
```

Trình tự tổng hợp là ngẫu nhiên nên GC gần 50% và không có gap; trên dữ liệu thật, cùng câu lệnh phơi ra sự phân mảnh, read ngắn và phân bố độ dài mà bảng phân loại che mất.

Ví dụ đầy đủ: [seqkit-16s-stats](https://github.com/vieomics/solutions/tree/main/seqkit-16s-stats).

## Trên nền tảng

Bước khử nhiễu và bảng feature được tạo bởi [nf-core/ampliseq](https://nf-co.re/ampliseq), quy trình hỗ trợ DADA2 và hiện thực các bước lọc, khử nhiễu và loại chimera thành những giai đoạn có thể cấu hình. Trên Omicslab, tham số và bảng feature kèm theo được lưu cùng lần chạy, để có thể kiểm tra lại định nghĩa đơn vị phía sau một hình.

Tài liệu nền tảng: [Analysis jobs](https://docs.omicslab.io/en/tools/analysis/overview) và [Studio sessions](https://docs.omicslab.io/en/tools/studio/overview).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích microbiome trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Callahan BJ, McMurdie PJ, Holmes SP (2017), *The ISME Journal* 11(12):2639–2643 — [doi:10.1038/ismej.2017.119](https://doi.org/10.1038/ismej.2017.119)
- Callahan BJ và cộng sự (2016), *Nature Methods* 13(7):581–583 — [doi:10.1038/nmeth.3869](https://doi.org/10.1038/nmeth.3869)
- Edgar RC (2018), *Bioinformatics* 34(14):2371–2375 — [doi:10.1093/bioinformatics/bty113](https://doi.org/10.1093/bioinformatics/bty113)
- Schloss PD và cộng sự (2021), *mSphere* 6(4):e00191-21 — [doi:10.1128/mSphere.00191-21](https://doi.org/10.1128/mSphere.00191-21)
- Amir A và cộng sự (2017), *mSystems* 2(2):e00191-16 — [doi:10.1128/mSystems.00191-16](https://doi.org/10.1128/mSystems.00191-16)
- Chiarello M và cộng sự (2022), *PLoS ONE* 17(2):e0264443 — [doi:10.1371/journal.pone.0264443](https://doi.org/10.1371/journal.pone.0264443)
