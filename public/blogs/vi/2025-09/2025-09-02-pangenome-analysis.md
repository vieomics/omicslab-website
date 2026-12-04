---
slug: pangenome-analysis
title: "Gene lõi và gene phụ trong pangenome vi khuẩn"
description: "Pangenome tách các gene có ở mọi thành viên của một nhóm khỏi những gene chỉ có ở một số. Bài viết mô tả định nghĩa, các công cụ xây dựng tập gene và những so sánh cần tránh."
tags: [genomics, article]
authors: [vieomics]
image: ./imgs/pangenome-analysis-cover.jpg
---

:::info
Pangenome là tập gene của một nhóm bộ genome, thường chia thành phần lõi có ở mọi thành viên và phần phụ thay đổi. Kích thước hai phần phụ thuộc vào bộ genome được chọn, cách chú giải và cách nhóm gene. Bài viết tập trung vào định nghĩa, công cụ và những so sánh cần tránh.
:::

## Gene lõi, gene phụ và gene riêng

Thuật ngữ ra đời với *Streptococcus agalactiae*, khi nhiều chủng mang tập gene lớn hơn hẳn một bộ genome. Gene lõi có ở mọi bộ genome, gene bán lõi ở phần lớn, gene phụ ở một số; gene chỉ có ở một bộ genome gọi là gene riêng. Phần lõi thường mang chức năng duy trì tế bào, phần phụ giàu yếu tố di động, hệ phòng vệ và biến thể chuyển hóa.

## Cách xây dựng tập gene

Roary nhóm protein từ GFF đã chú giải theo tương đồng trình tự. Panaroo dựng đồ thị, gộp ortholog bị chia nhỏ quá mức và sửa một phần lỗi dịch khung. PPanGGOLiN chia gene thành persistent, shell và cloud, có thể tính cả plasmid. Tất cả phụ thuộc chú giải nhất quán; trộn quy trình hoặc phiên bản cơ sở dữ liệu tạo khác biệt như sinh học.

Đồ thị cũng chính là đối tượng mà PPanGGOLiN phân hoạch: mỗi gene family là một node, quan hệ lân cận genome chung là cạnh, và nhãn persistent, shell, cloud được ước lượng từ kiểu hiện diện kết hợp với cấu trúc đồ thị, dùng mô hình hỗn hợp làm mịn dọc theo các cạnh (Gautreau và cộng sự, 2020).

![Bốn bộ genome của cùng một loài được nhóm thành các gene family, nối thành đồ thị pangenome với cạnh ghi quan hệ lân cận genome, rồi phân hoạch thành persistent, shell và cloud, kèm ma trận hiện diện/vắng mặt, đường cong rarefaction và phân bố tần suất](./imgs/pangenome-graph-ppangolin.jpg)

*Hình 1 — Cách một pangenome cấp gene family thành đồ thị và cách đồ thị đó được phân hoạch. Các gene tương đồng từ bốn bộ genome được nhóm thành gene family; mỗi family thành một node, quan hệ lân cận genome chung thành một cạnh với độ dày ghi số bộ genome mang liên kết đó, và một hidden Markov random field gán mỗi family vào persistent, shell hoặc cloud. Đầu ra kèm theo là ma trận hiện diện/vắng mặt, đường cong rarefaction, phân bố tần suất và đồ thị đã phân hoạch. Hình 1 từ [Gautreau và cộng sự (2020), *PLOS Computational Biology* 16(3):e1007732](https://doi.org/10.1371/journal.pcbi.1007732), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); ảnh qua [PMC7108747](https://pmc.ncbi.nlm.nih.gov/articles/PMC7108747/figure/pcbi.1007732.g001/), thu nhỏ còn 1300 px chiều rộng, không cắt.*

## Kết quả phụ thuộc vào mẫu

Thêm bộ genome sẽ thêm gene và thu nhỏ phần lõi. Pangenome mở hay đóng là ngoại suy từ bộ genome đang có, không phải thuộc tính của loài; cần báo số bộ genome và mức đa dạng. Tập lõi từ năm chủng trong một ổ dịch không phải phần lõi loài, kể cả khi quy trình báo cáo như vậy.

| Thuật ngữ | Định nghĩa đang dùng | Lỗi thường gặp |
|---|---|---|
| Lõi | Có ở mọi bộ genome | Đọc như tập gene thiết yếu |
| Bán lõi | Có ở ≥95% bộ genome | Không báo ngưỡng |
| Phụ | Có ở một số bộ genome | Xem như một phạm trù sinh học |

*Bảng 1 — Các định nghĩa và cách hiểu tương ứng.*

Đồ thị pangenome ở quy mô quần thể cũng nêu cùng điểm đó, ngoài phạm vi genomics vi sinh vật. VN1K trình bày một nguồn tài nguyên đa omics và phenomics dựa trên pangenome cho 1.011 cá thể không quan hệ họ hàng tại Việt Nam, được xây dựng vì quần thể này vẫn thiếu đại diện trong các cơ sở dữ liệu hệ gen toàn cầu; quy trình phát hiện biến thể của nghiên cứu có dùng một hệ tham chiếu dạng đồ thị pangenome, và nghiên cứu báo cáo khoảng 42 triệu biến thể, gồm chừng 7 triệu indel ngắn và khoảng 90.000 biến thể cấu trúc (Tran và cộng sự, 2026). Một đồ thị mô tả đúng các bộ genome được đưa vào nó, bất kể thuộc nhóm nào.

## Những chỗ con số dễ sai

Gene phân mảnh ở đầu contig thường tách thành hai cụm; nhiễm tạp thêm gene từ sinh vật khác. Các họ paralog có thể bị gộp hoặc tách. Trước khi phân tích, độ đầy đủ và nhiễm tạp được kiểm tra bằng CheckM2, một quy trình chú giải được dùng cho toàn tập, và ma trận hiện diện gene được giữ để xem lại kết quả.

## Thực hành

Ma trận hiện diện/vắng mặt gồm 20 gene trên 20 bộ genome được chia thành gene lõi, bán lõi, shell và cloud theo các ngưỡng dùng ở trên.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run pangenome
```

Đầu ra dự kiến:

```text
category   genes  share_%
---------  -----  -------
core       10     50.0
soft-core  2      10.0
shell      4      20.0
cloud      4      20.0
pangenome  20     100.0

genomes: 20 | genes: 20 | unique to one genome: 2
example genes: core dnaA, gyrB, recA; shell cap5A, hld, blaZ, phiR27
soft-core: >= 95% of 20 genomes = 19 genomes -> murA, engA (murA 19/20, engA 19/20)
```

- Lõi nghĩa là cả 20 bộ genome; bán lõi là hai gene ở 19/20, đúng bằng ngưỡng 95% — với 10 bộ genome ngưỡng đó sẽ làm tròn lên thành lõi và danh mục biến mất.
- Shell và cloud chiếm nửa pangenome, và hai gene cloud chỉ nằm trong một bộ genome, nơi nhiễm tạp hay một chú giải bị tách giống gene riêng biệt.
- Những con số này là thuộc tính của 20 bộ genome này: thêm một bộ genome là đẩy gene ra khỏi lõi, đó là lý do số bộ genome và mức đa dạng phải nằm trong báo cáo.
- Ma trận được giữ lại để mọi lời gọi hiện diện riêng lẻ có thể kiểm tra, nhờ đó các danh mục có thể soát xét thay vì là kết luận của quy trình.

Ví dụ đầy đủ: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## Trên nền tảng

Có thể dựng đồ thị pangenome bằng [nf-core/pangenome](https://nf-co.re/pangenome), quy trình mở rộng việc dựng đồ thị trên cụm tính toán. Với bảng hiện diện gene, Panaroo hoặc PPanGGOLiN được dùng. Cả hai chạy như tác vụ phân tích trên Omicslab, cạnh bộ lắp ráp đầu vào.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy các phân tích này trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Tettelin H và cộng sự (2005), *Proceedings of the National Academy of Sciences* 102(39):13950–13955 — [doi:10.1073/pnas.0506758102](https://doi.org/10.1073/pnas.0506758102)
- Page AJ và cộng sự (2015), *Bioinformatics* 31(22):3691–3693 — [doi:10.1093/bioinformatics/btv421](https://doi.org/10.1093/bioinformatics/btv421)
- Tonkin-Hill G và cộng sự (2020), *Genome Biology* 21(1):180 — [doi:10.1186/s13059-020-02090-4](https://doi.org/10.1186/s13059-020-02090-4)
- Heumos S và cộng sự (2024), *Bioinformatics* 40(11):btae609 — [doi:10.1093/bioinformatics/btae609](https://doi.org/10.1093/bioinformatics/btae609)
- Gautreau G và cộng sự (2020), *PLOS Computational Biology* 16(3):e1007732 — [doi:10.1371/journal.pcbi.1007732](https://doi.org/10.1371/journal.pcbi.1007732)
- Tran TTH và cộng sự (2026), *Nature Communications* 17(1):6679 — [doi:10.1038/s41467-026-75375-0](https://doi.org/10.1038/s41467-026-75375-0)
