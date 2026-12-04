---
slug: metagenome-binning
title: "Phân nhóm bộ lắp ráp metagenome thành MAG"
description: "Phân nhóm bin dùng thành phần trình tự và độ phủ để gom contig thành genome quần thể. Bài viết mô tả các tín hiệu, công cụ, bước tinh chỉnh và những quần thể mà cách làm này thường bỏ sót."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenome-binning-cover.jpg
---

:::info
Bộ lắp ráp metagenome là hỗn hợp contig từ nhiều sinh vật, và phân nhóm bin là bước gom chúng thành genome nháp, thường gọi là metagenome-assembled genome hay MAG. Việc gom dựa trên hai tín hiệu: thành phần trình tự và độ phủ của trình tự qua các mẫu. Một bin là giả thuyết về một quần thể, không phải genome hoàn chỉnh, và chất lượng của nó cần được đánh giá trước khi sử dụng.
:::

## Lắp ráp trước khi phân nhóm

Phân nhóm chỉ có thể làm việc với những gì bộ lắp ráp tạo ra. metaSPAdes là lựa chọn phổ biến cho short read; MEGAHIT nhanh hơn trên bộ dữ liệu lớn hoặc phức tạp. Read có thể được lắp ráp riêng từng mẫu hoặc lắp ráp chung qua nhiều mẫu, và lựa chọn này thay đổi những gì phân nhóm có thể thấy. Lắp ráp chung có thể cải thiện việc tách quần thể dựa trên độ phủ và nối các quần thể có độ phong phú thấp giữa các mẫu, nhưng cũng làm tăng độ phức tạp và nhu cầu bộ nhớ. Long read, khi có, cho contig dài hơn và phân giải vùng lặp tốt hơn, với chi phí cao hơn trên mỗi base.

## Các tín hiệu phân nhóm dùng

Hai thuộc tính phân biệt contig từ các genome khác nhau. Thứ nhất là thành phần, thường tóm tắt bằng tần suất k-mer, phản ánh hàm lượng G+C và cách dùng codon của genome. Thứ hai là độ phủ: một genome thường có độ phủ tương tự nhau trên các contig, và độ phủ đó thay đổi có quy luật giữa các mẫu.

![Khái niệm phân nhóm bin: contig từ bộ lắp ráp metagenome được tách theo giới, giảm chiều bằng phân tích tần suất k-mer thành các điểm gom theo thành phần, rồi phân cụm lặp thành các bin genome, với phân công cuối cùng của từng contig được kiểm tra theo thành phần, độ phủ và tương đồng trình tự](./imgs/binning-signals-autometa.jpg)

*Hình 1 — Phân nhóm bin theo thành phần trong một bức tranh: contig được giảm chiều bằng phân tích tần suất k-mer và phân cụm, và phân công của từng contig cuối cùng được đánh giá theo thành phần, độ phủ và tương đồng trình tự. Từ Miller IJ, Rees ER, Ross J và cộng sự, "Autometa: automated extraction of microbial genomes from individual shotgun metagenomes", *Nucleic Acids Research* 47(10):e57 (2019), Hình 1, CC BY 4.0, [PMC6547426](https://pmc.ncbi.nlm.nih.gov/articles/PMC6547426/figure/F1/); không chỉnh sửa.*

MetaBAT2 kết hợp thành phần và độ phủ trong một mô hình xác suất và chạy nhanh trên bộ lắp ráp lớn. CONCOCT gom contig theo thành phần và độ phủ bằng mô hình hỗn hợp Gauss. MaxBin2 thêm thông tin gene chỉ thị vào thành phần và độ phủ. Vì các phương pháp có giả định khác nhau, một cách tiếp cận tổ hợp như DAS Tool thường được dùng để chọn và hợp nhất các bin tốt nhất từ nhiều lần chạy.

## Từ bin đến genome

Bin được tinh chỉnh trước khi báo cáo. Contig có độ phủ hoặc thành phần bất thường được loại bỏ, và các bin chồng lấn được kiểm tra gene chỉ thị dùng chung. Bin trùng lặp giữa các mẫu được loại trùng, thường bằng dRep, để một đại diện thay cho một nhóm genome gần giống nhau. Phân loại được gán bằng GTDB-Tk, và độ phong phú được ước tính bằng cách ánh xạ read trở lại từng MAG.

![Quy trình metaWRAP: kiểm soát chất lượng read, lắp ráp, phân nhóm bin bằng ba công cụ, tinh chỉnh bin, lắp ráp lại, và các bước phân loại, độ phong phú và chú thích chức năng](./imgs/binning-refinement-metawrap.jpg)

*Hình 2 — Bước tinh chỉnh nằm ở đâu trong quy trình: bin từ nhiều công cụ phân nhóm được hợp nhất, tinh chỉnh và lắp ráp lại trước khi ước tính phân loại, độ phong phú và chú thích. Từ Uritskiy GV, DiRuggiero J và Taylor J, "MetaWRAP—a flexible pipeline for genome-resolved metagenomic data analysis", *Microbiome* 6 (2018), Hình 1, CC BY 4.0, [PMC6138922](https://pmc.ncbi.nlm.nih.gov/articles/PMC6138922/figure/Fig1/); không chỉnh sửa.*

## Điều phân nhóm không tách được

Phân nhóm thu hồi chủng ưu thế của một quần thể, không phải mọi chủng. Đa dạng vi mô trong một bin bị gộp lại, và hai sinh vật gần nhau có thành phần và độ phủ tương tự có thể nằm chung một bin. Quần thể dưới khoảng một phần trăm của quần xã khó lắp ráp và phân nhóm bằng short read. Vùng lặp, yếu tố di động và vùng chuyển gene ngang có thể kéo contig vào sai bin, còn genome sinh vật nhân thực và virus cần cách xử lý khác. Đây là giới hạn của dữ liệu, không chỉ của phần mềm.

| Tín hiệu | Phương pháp ví dụ | Giả định và giới hạn |
|---|---|---|
| Thành phần k-mer | MetaBAT2, CONCOCT | Ổn định trong một genome; yếu giữa các chủng gần nhau |
| Độ phủ qua các mẫu | MetaBAT2, CONCOCT | Genome có độ phủ có quy luật; thất bại với một mẫu |
| Gene chỉ thị | MaxBin2, DAS Tool | Gene bảo tồn có một bản sao; thiếu ở dòng mới |
| Chọn tổ hợp | DAS Tool | Phụ thuộc chất lượng các bin đầu vào |

*Bảng 1 — Các tín hiệu dùng để phân nhóm bin và giả định phía sau mỗi tín hiệu.*

## Thực hành

Phân nhóm bin là thành phần cộng với độ phủ, và mười sáu contig mô hình là đủ để xem cả hai tín hiệu hoạt động. Ví dụ giảm mỗi contig về GC, ba tần suất tetranucleotide và độ phủ trên ba mẫu, rồi gộp contig dưới một ngưỡng khoảng cách.

![Quy trình: contig qua tính đặc trưng, phân nhóm bin và đánh giá chất lượng MAG tới genome quần thể nháp](./imgs/metagenome-binning-workflow.svg)

*Hình — Bước mà ví dụ bỏ qua là lắp ráp; mọi thứ từ tính đặc trưng trở đi là những gì đoạn mã cho thấy.*

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-16s-mag
pixi install
pixi run binning
```

Kết quả dự kiến:

```text
bin	n_contigs	total_length	mean_gc	cov_s1/s2/s3	contigs
bin_1	6	215500	0.350	9.2/9.3/9.2	B1,B2,B3,B4,B5,X1
bin_2	5	153000	0.644	20.4/20.6/20.2	A1,A2,A3,A4,A5
bin_3	4	145000	0.501	3.0/3.0/3.0	C1,C2,C3,C4

unassigned	M1	no contig within cutoff	2.2
```

- Mỗi bin có độ phủ đồng nhất qua ba mẫu — dấu hiệu mà bài viết mô tả cho một quần thể thật, và là điều đầu tiên nên kiểm tra để công nhận một bin.
- X1 có thành phần giống bin 1 nhưng độ phủ gần gấp đôi (15,1–15,8 so với ~8): thành phần kéo nó vào, và chính contig đó là thứ mà bước kiểm tra độ phủ cần gắn cờ trước khi dùng bin.
- M1 không khớp bin nào. Plasmid và yếu tố di động thường kết thúc không gán được hoặc vào sai bin, và danh sách contig không gán là một phần của kết quả, không phải lỗi.
- Bin 3 nằm ở ~3× độ phủ và 145 kb: bin nhỏ, quần thể ít phong phú là chỗ phân nhóm short-read mất quần thể, và là chỗ độ đầy đủ lẫn nhiễm tạp trở nên bất ổn.

Ví dụ đầy đủ: [metagenomics-16s-mag](https://github.com/vieomics/solutions/tree/main/metagenomics-16s-mag).

## Trên nền tảng

Lắp ráp, phân nhóm, tinh chỉnh và đánh giá chất lượng chạy cùng nhau trong [nf-core/mag](https://nf-co.re/mag), gồm metaSPAdes, MEGAHIT, MetaBAT2, DAS Tool, CheckM và GTDB-Tk. Trên Omicslab, quy trình chạy như một tác vụ phân tích, và bin, báo cáo chất lượng cùng tham số được lưu với lần chạy để một MAG có thể truy ngược về mẫu và thiết lập đã tạo ra nó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích metagenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Parks DH và cộng sự (2017), *Nature Microbiology* 2(11):1533–1542 — [doi:10.1038/s41564-017-0012-7](https://doi.org/10.1038/s41564-017-0012-7)
- Kang DD và cộng sự (2019), *PeerJ* 7:e7359 — [doi:10.7717/peerj.7359](https://doi.org/10.7717/peerj.7359)
- Alneberg J và cộng sự (2014), *Nature Methods* 11(11):1144–1146 — [doi:10.1038/nmeth.3103](https://doi.org/10.1038/nmeth.3103)
- Sieber CMK và cộng sự (2018), *Nature Microbiology* 3(7):836–843 — [doi:10.1038/s41564-018-0171-1](https://doi.org/10.1038/s41564-018-0171-1)
- Nurk S và cộng sự (2017), *Genome Research* 27(5):824–834 — [doi:10.1101/gr.213959.116](https://doi.org/10.1101/gr.213959.116)
