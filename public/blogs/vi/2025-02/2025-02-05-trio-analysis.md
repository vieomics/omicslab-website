---
slug: trio-analysis
title: "Phân tích trio: các bộ lọc kiểu di truyền giúp thu hẹp tìm kiếm"
description: "Giải trình tự một trẻ cùng cả hai cha mẹ biến danh sách biến thể thành danh sách mô hình truyền. Bài viết mô tả các kiểu di truyền mà dữ liệu trio kiểm chứng được, những bộ lọc mang trọng số lớn nhất, và các cách chúng có thể dẫn sai."
tags: [clinical-genomics, article]
authors: [vieomics]
image: ./imgs/trio-analysis-cover.jpg
---

:::info
Một bộ ba (trio) — trẻ bị bệnh được giải trình tự cùng cả hai cha mẹ sinh học — biến danh sách biến thể thành các phát biểu về truyền: biến thể nào là mới, biến thể nào được di truyền, và ở trạng thái nào. Phát hiện biến thể mới (de novo) là ứng dụng nổi tiếng nhất, nhưng cùng cấu trúc đó cũng giải quyết các cặp compound-heterozygous lặn và mô hình liên kết X mà một mẫu đơn lẻ không thể. Các bộ lọc mang tính xác suất chứ không chắc chắn, và mỗi bộ lọc đều có những cách dẫn sai đã được ghi nhận.
:::

## Trio bổ sung gì so với một mẫu đơn lẻ

Chỉ với exome của trẻ, mọi biến thể hiếm đều không được giải thích như nhau: không gì phân biệt một biến thể trẻ là người đầu tiên mang trong gia đình với một biến thể di truyền từ một cha hoặc mẹ khỏe mạnh. Thêm kiểu gen của cha mẹ thay đổi điều này. Một biến thể không có ở cả hai cha mẹ là ứng viên de novo; một biến thể ở cha và ở con trai bị bệnh không nhất quán với di truyền trội liên kết X nghiêm ngặt; hai biến thể hiếm trong cùng một gene, mỗi biến thể từ một bên cha mẹ, có thể được xác định pha thành giải thích lặn compound-heterozygous.

Ý tưởng này có trước thời exome giá rẻ: nghiên cứu giải trình tự toàn bộ đầu tiên trên một bộ bốn ước lượng tỉ lệ đột biến de novo và kiểu di truyền trực tiếp từ toàn hệ gen (Roach và cộng sự, 2010). Chỉ một năm sau, trio exome được dùng để xác định đột biến de novo trong một nhóm đáng kể người khuyết tật trí tuệ (de Ligt và cộng sự, 2012).

## Các bộ lọc mang trọng số lớn nhất

Lọc de novo là bộ lọc mạnh nhất và cũng dễ tổn thương nhất. Nó mạnh vì một biến thể gây hại mới xuất hiện trong một gene thần kinh-neurodevelopment đã biết là, trong phần lớn trường hợp, ứng viên mạnh cho nguyên nhân của kiểu hình. Nó dễ tổn thương vì các kết quả de novo tích tụ cả lỗi: artefact căn chỉnh, độ phủ thấp và bất thường tỉ lệ allele đều mô phỏng hiện tượng không di truyền. Các công cụ hiện đại mô hình hóa điều này một cách tường minh, nhưng mọi danh sách ngắn de novo vẫn cần xem thủ công bằng chứng read trước khi được báo cáo.

![Một biến thể de novo trong trio: phả hệ và trace Sanger](./imgs/trio-de-novo-pedigree.jpg)

*Hình 1 — Một biến thể de novo trong trio: trẻ bị bệnh mang biến thể trong khi cả cha mẹ và các anh chị em không bị bệnh đều không có, thể hiện qua phả hệ và trace Sanger. Ảnh: [Matthis Synofzik](https://commons.wikimedia.org/wiki/File:Pedigree-and-electropherogram-of-de-novo-KCND3-mutation-Pedigree-of-the-Belgian-family.jpg), Wikimedia Commons, CC BY 4.0.*

Các bộ lọc theo mô hình di truyền cho bệnh lặn phụ thuộc pha và tính đầy đủ. Một giải thích compound-heterozygous đòi hỏi hai biến thể nằm trên hai bản sao khác nhau của nhiễm sắc thể, điều dữ liệu trio cung cấp trực tiếp qua kiểu gen của cha mẹ. Nhưng bộ lọc này giả định cha mẹ không cùng huyết thống và cả hai allele đều được truyền; gần huyết (consanguinity), disomy đơn nguồn cha mẹ (uniparental disomy) và độ thấm giảm ở cha mẹ mang allele đều phá vỡ giả định đó. Các bài tổng quan về đột biến de novo trong bệnh hiếm trình bày có hệ thống những mô hình này và giới hạn của chúng (Veltman và Brunner, 2012).

![Đồng hợp tử thật so với dị hợp tử ghép](./imgs/trio-homozygous-vs-compound-het.png)

*Hình 2 — Hai cấu hình lặn mà trio có thể phân biệt: cùng một biến thể trên cả hai bản sao (đồng hợp tử thật) so với hai biến thể khác nhau trên hai bản sao đối diện (dị hợp tử ghép). Sơ đồ: [Mtomanel](https://commons.wikimedia.org/wiki/File:True_homozygous_versus_compound_heterozygous.png), Wikimedia Commons, CC BY-SA 4.0.*

## Các nhóm trio quy mô lớn cho thấy gì

Dữ liệu trio quy mô quần thể làm sắc các tiên nghiệm (prior) dùng trong lọc. Một nghiên cứu trên 1.548 trio tại Iceland đo mức tăng số đột biến de novo theo tuổi của người cha và mô tả phổ đột biến trên toàn hệ gen (Jónsson và cộng sự, 2017). Trên lâm sàng, các bộ sưu tập trio lớn tiếp tục thiết lập các gene bệnh mới, và gánh nặng de novo quan sát được trên mỗi trẻ đủ ổn định để dùng làm bộ lọc: một biến thể de novo ứng viên trong gene có tỉ lệ de novo quan sát bất thường cao được đọc khác với gene không có.

| Mô hình di truyền | Bộ lọc trio kiểm tra điều gì | Lưu ý đã ghi nhận |
|---|---|---|
| Trội de novo | Biến thể không có ở cả hai cha mẹ | Artefact, thể khảm của cha hoặc mẹ, thể khảm dòng sinh dục, độ thấm giảm |
| Lặn nhiễm sắc thể thường, compound heterozygous | Hai biến thể ở trạng thái trans, mỗi biến thể từ một bên | Gần huyết, haplotype dùng chung, cha mẹ mang allele có biểu hiện nhẹ |
| Lặn nhiễm sắc thể thường, đồng hợp tử | Biến thể di truyền từ cả hai cha mẹ | Phổ biến ở gia đình gần huyết; có thể che giấu thực chất compound-heterozygous |
| Liên kết X | Mô hình truyền theo cha mẹ và giới tính trẻ | Mất cân bằng bất hoạt X; có phụ nữ mang allele bị bệnh |
| Ty thể | Mô hình truyền theo dòng mẹ | Mức heteroplasmy khác nhau giữa các mô |

*Bảng 1 — Các bộ lọc di truyền mà trio cho phép, cùng các lưu ý được báo cáo trong nghiên cứu lâm sàng và quần thể.*

## Những nơi bộ lọc dẫn sai

Mỗi bộ lọc đổi độ nhạy lấy độ đặc hiệu. Lọc chỉ-de novo bỏ sót nguyên nhân di truyền; lọc lặn nghiêm ngặt loại trừ các ca trội; và bộ lọc tần suất không chú ý kiểu hình thì cũng không biết những gì cơ sở dữ liệu chưa biết. Thể khảm của cha mẹ là ngoại lệ lặp lại với quy tắc "không có ở cha mẹ": một biến thể có mặt ở một phần nhỏ tế bào của cha hoặc mẹ có thể được truyền và trông như không có ở độ reads tiêu chuẩn.

Cấu trúc gia đình cũng quan trọng về mặt thực tế. Một trio giả định cả hai cha mẹ là cha mẹ sinh học, và việc trộn nhầm mẫu hoặc không phải cha đẻ thường được phát hiện bởi chính các kiểm tra quan hệ huyết thống xác nhận phả hệ — vì vậy những kiểm tra đó thuộc về việc xác nhận (validation) của mọi quy trình trio lâm sàng, cùng với câu hỏi pháp lý địa phương về những gì được phép báo cáo cho gia đình về kết quả của cha mẹ.

## Thực hành

Ví dụ phân loại tám kiểu gen của trio thành de novo, đồng hợp tử lặn, ghép dị hợp (compound het) và kế thừa, chỉ dùng phép so sánh ba chiều kiểu gen mà bộ lọc lâm sàng thực hiện.

![Quy trình: VCF đầu vào qua lọc và kiểu di truyền tới bảng rút gọn](./imgs/clinical-variant-workflow.svg)

*Hình — Bài đăng trio phủ bước kiểu di truyền: sau khi lọc tần số và hệ quả, kiểu gen ở con và cả hai cha mẹ quyết định mỗi biến thể khớp mô hình nào.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/clinical-variant-examples
pixi install
pixi run trio
```

Dự kiến — mỗi biến thể một dòng, kèm mô hình nó khớp:

| VARIANT | GENE | FATHER | MOTHER | CHILD | CLASSIFICATION |
|---|---|---|---|---|---|
| v1 | GENE_A | 0/0 | 0/0 | 0/1 | de novo |
| v2 | GENE_B | 0/1 | 0/1 | 1/1 | recessive homozygous (both parents carriers) |
| v3 | GENE_C | 0/1 | 0/0 | 0/1 | inherited from father |
| v4 | GENE_D | 0/0 | 0/1 | 0/1 | inherited from mother |
| v5 | GENE_E | 0/1 | 0/0 | 0/1 | compound het (in trans, one per parent) |
| v6 | GENE_E | 0/0 | 0/1 | 0/1 | compound het (in trans, one per parent) |
| v7 | GENE_F | 0/0 | 0/0 | 0/0 | not in child |
| v8 | GENE_G | 0/1 | 0/1 | ./. | uninformative (no call in child) |

*Dự kiến của `pixi run trio` — `8 variants, 1 de novo, 2 compound het`.*

- Kết luận ghép dị hợp cần cả hai biến thể cùng nhau: riêng v5 và v6 đều giống một dị hợp kế thừa bình thường; chỉ khi kết hợp — mỗi biến thể từ một cha mẹ, cùng một gene — chúng mới là in trans.
- De novo (v1) là bộ lọc trọng số cao cho bệnh trội, và cũng là bộ lọc dễ tổn thương nhất trước khả năng khả mã của cha mẹ: một biến thể ở một phần nhỏ tế bào của cha mẹ có thể trông như vắng mặt ở độ sâu đọc tiêu chuẩn.
- Các dòng như v7 và v8 là phần trung thực của đầu ra: một kiểu gọi về trạng thái tham chiếu hay kiểu gen thiếu không phải bằng chứng về sự vắng mặt.
- Tính logic kiểu gen đơn lẻ không quyết định điều gì — khả năng thấu triệt, kiểu hình và sự nhất quán của chính phả hệ được kiểm tra sau bảng này, không phải bằng nó.

Ví dụ đầy đủ: [clinical-variant-examples](https://github.com/vieomics/solutions/tree/main/clinical-variant-examples).

## Trên nền tảng

`nf-core/raredisease` hỗ trợ phân tích dựa trên gia đình với gọi biến thể theo phả hệ và lọc có xét kiểu di truyền cho biến thể nhỏ, biến thể cấu trúc và biến thể ty thể, với tham số được công bố công khai tại [nf-co.re/raredisease](https://nf-co.re/raredisease). Việc xác nhận pipeline đã cấu hình trên các trio tham chiếu của riêng phòng lab vẫn là trách nhiệm của phòng lab trước khi dùng lâm sàng.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích genomics lâm sàng trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Roach và cộng sự (2010), *Science* — [doi:10.1126/science.1186802](https://doi.org/10.1126/science.1186802)
- de Ligt và cộng sự (2012), *Nature* — [doi:10.1038/nature10941](https://doi.org/10.1038/nature10941)
- Veltman và Brunner (2012), *Nature Reviews Genetics* — [doi:10.1038/nrg3294](https://doi.org/10.1038/nrg3294)
- Jónsson và cộng sự (2017), *Nature* — [doi:10.1038/nature24018](https://doi.org/10.1038/nature24018)
