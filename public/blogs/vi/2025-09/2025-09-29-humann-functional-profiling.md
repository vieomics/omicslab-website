---
slug: humann-functional-profiling
title: "Phân tích chức năng bằng HUMAnN: con đường chuyển hóa từ read"
description: "HUMAnN ánh xạ read metagenome vào pangenome loài và họ gene, rồi tổng hợp thành con đường chuyển hóa. Bài viết mô tả đầu ra gồm những gì, cách đọc bảng phân tầng và nơi suy luận dừng lại."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/humann-functional-profiling-cover.jpg
---

:::info
HUMAnN trả lời một câu hỏi khác với công cụ định danh phân loại. Nó ước tính quần xã có thể mang những họ gene và con đường chuyển hóa nào, dùng chính các read đã qua kiểm soát chất lượng. Đầu ra là tập độ phong phú, phân tầng theo loài, và mô tả tiềm năng di truyền chứ không phải hoạt động. Đọc tốt kết quả này đòi hỏi biết phần nào của hồ sơ đến từ tham chiếu và phần nào đến từ một tìm kiếm ít chắc chắn hơn.
:::

## Hai lần ánh xạ, một hồ sơ

Quy trình bắt đầu bằng hồ sơ phân loại, thường từ MetaPhlAn. Các loài được phát hiện xác định một tập pangenome, và read được ánh xạ vào đó. Những read không ánh xạ được dịch và tìm trong cơ sở dữ liệu protein, thường là UniRef90. Hai hướng được hợp nhất thành độ phong phú họ gene, rồi ánh xạ vào các nhóm trực hệ như KEGG Orthologs.

![Quy trình bioBakery 3: raw read của mẫu metagenomic được đưa vào cả định danh phân loại mức loài bằng MetaPhlAn 3 và phân tích chức năng bằng HUMAnN 3](./imgs/humann-biobakery-workflow.png)

*Hình 1 — Nơi hồ sơ phân loại và hồ sơ chức năng gặp nhau: trong quy trình bioBakery 3, HUMAnN 3 báo cáo gene và con đường chuyển hóa từ chính các raw read mà MetaPhlAn 3 dùng để định danh mức loài. Từ Beghini F, McIver LJ, Blanco-Míguez A và cộng sự, "Integrating taxonomic, functional, and strain-level profiling of diverse microbial communities with bioBakery 3", *eLife* 10:e65088 (2021), Hình 1, CC BY 4.0, [PMC8096432](https://pmc.ncbi.nlm.nih.gov/articles/PMC8096432/figure/fig1/); cắt lấy phần A, ngoài ra không chỉnh sửa.*

Cách thiết kế này có hệ quả thực tế: hồ sơ là hỗn hợp bằng chứng. Read ánh xạ được hỗ trợ bởi một họ hàng gần trong tập pangenome. Read chưa phân loại được hỗ trợ bởi một khớp protein có thể cách xa. HUMAnN báo cáo riêng hai phần đóng góp, và tỉ lệ read không ánh xạ được là một chỉ dấu cho biết bao nhiêu phần của quần xã không có trong cơ sở dữ liệu.

## Từ họ gene đến con đường chuyển hóa

Độ phong phú con đường được suy ra từ các họ gene được gán cho mỗi con đường. HUMAnN dùng cách tiếp cận con đường tối thiểu, nên một con đường được báo cáo khi đủ các bước của nó được phát hiện, và độ phong phú phản ánh bước có độ bao phủ thấp nhất thay vì tổng tất cả gene. Độ bao phủ con đường được báo cáo riêng, là tỉ lệ bước có ít nhất một họ gene được phát hiện.

![Thuật toán HUMAnN: short read đã lọc chất lượng được dịch và tìm trong cơ sở dữ liệu orthology chức năng, các khớp được tính trọng số thành họ gene, MinPath ánh xạ gene vào con đường, và độ bao phủ cùng độ phong phú con đường được báo cáo riêng](./imgs/humann-algorithm-2012.jpg)

*Hình 2 — Từ read đến độ bao phủ và độ phong phú con đường: thuật toán HUMAnN gốc, trong đó MinPath rút các gene phát hiện được về tập con đường tối thiểu phù hợp với chúng, và độ bao phủ (có hoặc không, từ 0 đến 1) được báo cáo riêng với độ phong phú (giá trị liên tục). Từ Abubucker S, Segata N, Goll J và cộng sự, "Metabolic reconstruction for metagenomic data and its application to the human microbiome", *PLoS Computational Biology* 8(6):e1002358 (2012), Hình 1, CC BY 3.0, [PMC3374609](https://pmc.ncbi.nlm.nih.gov/articles/PMC3374609/figure/pcbi-1002358-g001/); không chỉnh sửa. Bước ánh xạ pangenome của HUMAnN 3 mới hơn, nhưng sự phân biệt độ bao phủ với độ phong phú vẫn được giữ lại.*

Đây là suy luận về năng lực. Một con đường có độ bao phủ và độ phong phú cao được dữ liệu ủng hộ tốt như một tập gene. Nó không cho thấy con đường đang hoạt động, các gene đang được biểu hiện, hay dòng chuyển hóa lớn. Một con đường đầy đủ cũng có thể bị chia giữa các sinh vật, mỗi bước do một quần thể khác nhau đảm nhận.

## Đọc đầu ra phân tầng

HUMAnN báo cáo mỗi đặc điểm ở mức quần xã và, khi có thể, phân tầng theo loài. Các dòng phân tầng thường cho nhiều thông tin hơn tổng. Một con đường có tổng độ phong phú ổn định có thể đang dịch chuyển giữa các nguồn đóng góp, và một dòng theo loài có thể cho thấy khác biệt chức năng do một sinh vật mang.

Đơn vị cần được đọc cẩn thận. Độ phong phú họ gene được báo cáo theo read trên kilobase và theo độ phong phú tương đối; độ phong phú con đường thường tính bằng bản sao trên một triệu. Chuẩn hóa về một tổng cố định làm các mẫu so sánh được, nhưng cũng làm mọi giá trị phụ thuộc vào phần còn lại của quần xã. Với dữ liệu thành phần, cảnh báo thông thường vẫn đúng: một con đường tăng có thể phản ánh con đường khác giảm chứ không phải tăng thật.

## Điều đầu ra không thể hiện

| Đầu ra | Đại diện cho | Cách hiểu sai thường gặp |
|---|---|---|
| Độ phong phú họ gene | Gene phát hiện được cho một chức năng | Biểu hiện gene hoặc hoạt tính enzyme |
| Độ phong phú con đường | Năng lực suy ra, từ bước có độ bao phủ thấp nhất | Dòng chuyển hóa |
| Độ bao phủ con đường | Tỉ lệ bước được phát hiện | Chắc chắn con đường hoàn chỉnh |
| Dòng phân tầng | Đóng góp theo loài | Gán ở mức chủng |
| UNMAPPED | Read không khớp cơ sở dữ liệu | Sự vắng mặt của chức năng |

*Bảng 1 — Các lớp đầu ra của HUMAnN và cách hiểu mà mỗi lớp không ủng hộ.*

## Giới hạn và cách kết hợp hữu ích

Thiên lệch cơ sở dữ liệu chạy xuyên suốt hồ sơ. Những chức năng được đại diện tốt trong UniRef90 dễ phát hiện hơn chức năng đặc thù của dòng ít được nghiên cứu, còn gene của sinh vật nhân thực và virus được bao phủ không đều. Biến thiên mức chủng trong pangenome của một loài bị gộp, nên một allele quan trọng có thể bị bỏ sót. Phương pháp cũng không cho biết gì về phiên mã, dịch mã hay nồng độ chất chuyển hóa.

Khi câu hỏi là về hoạt động thay vì tiềm năng, HUMAnN nên được ghép với metatranscriptomics, metaproteomics hoặc đo chất chuyển hóa có mục tiêu. Ngay cả khi đó, so sánh là giữa các lớp bằng chứng, không phải chuyển đổi trực tiếp từ gene sang dòng chuyển hóa.

## Thực hành

Các họ gene của ba con đường và hai loài được tổng hợp theo cách HUMAnN báo cáo một con đường, để độ bao phủ và độ phong phú đọc tách nhau.

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/metagenomics-functional
pixi install
pixi run humann
```

Đầu ra dự kiến:

```text
pathway           steps  coverage  min_step  sum
----------------  -----  --------  --------  ---
glycolysis        5/6    0.83      120       905
TCA cycle         4/8    0.50      55        368
LPS biosynthesis  3/4    0.75      25        103

pathway           species      abundance  share_%
----------------  -----------  ---------  -------
glycolysis        Bacteroides  695        76.8
glycolysis        Escherichia  210        23.2
TCA cycle         Bacteroides  238        64.7
TCA cycle         Escherichia  130        35.3
LPS biosynthesis  Bacteroides  78         75.7
LPS biosynthesis  Escherichia  25         24.3
```

- Độ bao phủ đếm bước còn độ phong phú đếm read: LPS biosynthesis phủ 3/4 bước nhưng tổng nhỏ nhất, trong khi TCA cycle phủ 4/8 với tổng lớn hơn.
- `min_step` là bước có độ bao phủ thấp nhất — 120 với glycolysis — chính là giá trị mà quy tắc con đường tối thiểu báo cáo; cột `sum` không phải độ phong phú con đường.
- Bảng phân tầng cho thấy glycolysis dựa 76,8% vào *Bacteroides*, nên một dịch chuyển của một loài cũng làm tổng con đường đổi, dù không gene nào được thêm hay mất.
- Độ bao phủ 0,83 nghĩa là một bước chưa được phát hiện: một chỗ thiếu trong bảng gene, không phải bằng chứng con đường không hoàn chỉnh hay không hoạt động.

Ví dụ đầy đủ: [metagenomics-functional](https://github.com/vieomics/solutions/tree/main/metagenomics-functional).

## Trên nền tảng

HUMAnN không nằm trong các quy trình metagenomics chuẩn của nf-core, nên trên Omicslab nó chạy như một tác vụ phân tích riêng từ cùng các read đã qua kiểm soát chất lượng. Bước phân loại theo [nf-core/taxprofiler](https://nf-co.re/taxprofiler), và phiên bản cơ sở dữ liệu HUMAnN được ghi với lần chạy. Giữ hai tác vụ cạnh nhau giúp kết quả chức năng được đọc cùng phân loại đã tạo đầu vào pangenome cho nó.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích metagenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Abubucker S và cộng sự (2012), *PLoS Computational Biology* 8(6):e1002358 — [doi:10.1371/journal.pcbi.1002358](https://doi.org/10.1371/journal.pcbi.1002358)
- Franzosa EA và cộng sự (2018), *Nature Methods* 15(11):962–968 — [doi:10.1038/s41592-018-0176-y](https://doi.org/10.1038/s41592-018-0176-y)
- Beghini F và cộng sự (2021), *eLife* 10:e65088 — [doi:10.7554/eLife.65088](https://doi.org/10.7554/eLife.65088)
- Blanco-Míguez A và cộng sự (2023), *Nature Biotechnology* 41(11):1633–1644 — [doi:10.1038/s41587-023-01688-w](https://doi.org/10.1038/s41587-023-01688-w)
- Suzek BE và cộng sự (2015), *Bioinformatics* 31(6):926–932 — [doi:10.1093/bioinformatics/btu739](https://doi.org/10.1093/bioinformatics/btu739)
