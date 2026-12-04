---
slug: metagenomics-la-gi
title: "Metagenomics là gì, và nó thực sự trả lời được điều gì"
description: "Metagenomics giải trình tự DNA của cả một quần xã thay vì một sinh vật. Bài ngắn về những gì phương pháp này trả lời được, khác gì so với amplicon 16S, và những giới hạn cần biết trước khi lên kế hoạch."
tags: [metagenomics, article]
authors: [vieomics]
image: ./imgs/metagenomics-la-gi-cover.jpg
citations:
  - "https://doi.org/10.1128/mSystems.00055-18"
  - "https://doi.org/10.1038/nbt.3935"
  - "https://doi.org/10.1186/s13059-019-1891-0"
  - "https://doi.org/10.1038/s41564-017-0012-7"
---

![Metagenomics giải trình tự cả quần xã, không phải một chủng phân lập](./imgs/metagenomics-la-gi-cover.jpg)

:::info
Metagenomics là giải trình tự và phân tích DNA lấy trực tiếp từ môi trường — đất, phân, nước, tăm bông — mà không phân lập hay nuôi cấy sinh vật trước. Phương pháp trả lời "có những ai ở đó" và, nếu đầu tư thêm, "chúng có thể làm gì". Nó không trả lời "chúng đang làm gì", và khác biệt này quan trọng hơn định nghĩa.
:::

## Vì sao có giải trình tự không cần nuôi cấy

Phần lớn taxon vi sinh chưa từng được nuôi trong phòng thí nghiệm. Ước lượng tỉ lệ chưa nuôi cấy thay đổi theo môi trường và phương pháp, nhưng xu hướng thì nhất quán: một tỉ lệ lớn những gì có trong mẫu sẽ không mọc trên đĩa [1]. Một phương pháp phụ thuộc vào nuôi cấy vì thế chỉ lấy được một tập con thiên lệch, và thiên lệch đó không ngẫu nhiên — nó ưu tiên các sinh vật mọc nhanh, chịu được môi trường chuẩn.

Metagenomics thay phân lập bằng lấy mẫu: tách DNA từ cả quần xã, giải trình tự, rồi tách tín hiệu bằng tính toán. Cái mất là mối liên hệ sạch "một sinh vật — một hệ gen" mà nuôi cấy mang lại; cái được là một hỗn hợp cần được phân giải bằng độ phủ, thành phần và cơ sở dữ liệu tham chiếu.

## Hai thiết kế thường gặp

| | Amplicon (16S/ITS) | Shotgun metagenomics |
|---|---|---|
| Trình tự | Một gene đánh dấu, khuếch đại | Toàn bộ DNA trong mẫu |
| Độ phân giải | Thực tế đến chi, loài nếu cẩn thận | Loài và chủng, tùy độ sâu và cơ sở dữ liệu |
| Suy luận chức năng | Dự đoán, không quan sát trực tiếp | Gene và pathway đọc được trực tiếp |
| Chi phí và phân tích | Thấp hơn; pipeline đã chín | Cao hơn; lắp ráp và binning là phần khó |
| Câu hỏi điển hình | "Thành phần quần xã thay đổi thế nào?" | "Có gene, pathway hay hệ gen nào?" |

Không có phương pháp nào tốt hơn tuyệt đối. Nếu câu hỏi là thành phần — ảnh hưởng của một can thiệp lên cấu trúc quần xã — amplicon với mồi tốt và đủ lặp lại thường trả lời được. Nếu câu hỏi cần gene, yếu tố kháng thuốc hay hệ gen nháp, shotgun là con đường duy nhất, và cần độ sâu lớn hơn.

![Hồ sơ phân loại ở cấp ngành của các quần xã vi sinh](./imgs/taxonomic-profile-phyla.jpg)

*Hình — Loại kết quả cả hai thiết kế đều cho ra: độ phong phú tương đối của các ngành vi khuẩn chính trong quần xã vi sinh từ 81 loài bọt biển, nước biển và trầm tích biển; thang màu là độ phong phú tương đối trong từng mẫu, các ngành trội ở vài môi trường sống lại vắng ở nơi khác. Từ Thomas và cộng sự (2016), *Nature Communications* 7:11870, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Taxonnomic_profile_of_microbial_communities.jpg) — tác giả Thomas, Moitinho-Silva, Lurgi và cộng sự, giấy phép CC BY 4.0.*

## Từ mẫu đến kết quả

1. **Lấy mẫu và tách chiết.** Đây là nguồn thiên lệch lớn nhất, trước cả khi giải trình tự. Hiệu quả ly giải khác nhau giữa Gram dương và Gram âm, và mẫu ít sinh khối dễ bị DNA từ kit lấn át.
2. **Chuẩn bị thư viện và giải trình tự.** Đọc ngắn cho độ sâu rẻ; đọc dài (Nanopore) giúp với vùng lặp và phân giải hệ gen trong hỗn hợp.
3. **Định danh phân loại.** Bộ phân loại theo k-mer hoặc gene đánh dấu gán read vào taxon [3, 5]. Nhanh và tái lập, nhưng độ chính xác bị chặn bởi cơ sở dữ liệu.
4. **Lắp ráp và binning.** Contig được lắp ráp rồi nhóm thành hệ gen nháp (MAG) theo độ phủ và thành phần [4]. MAG là bản nháp: phải báo cáo độ hoàn chỉnh và nhiễm.
5. **Chú giải chức năng.** Gene được ánh xạ vào KEGG, eggNOG, CAZy. Kết quả là một danh mục tiềm năng, không phải phép đo hoạt động.

![Quy trình shotgun metagenomics: lấy mẫu, tách DNA, giải trình tự, lắp ráp, binning](./imgs/shotgun-metagenomics-workflow.jpg)

*Hình — Một lượt shotgun metagenomics khi thực hiện thật: tách DNA tổng thể từ ba lớp mẫu môi trường, giải trình tự metagenome, lắp ráp chung, rồi binning thành hệ gen nháp với các mức chất lượng. Cắt lấy đúng nửa metagenomics của Hình 1d trong Jarett và cộng sự (2020), *The ISME Journal* 14:2527–2541, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:41396_2020_705_fig1_%28cropped%29.jpg) — tác giả Jessica K. Jarett và cộng sự, giấy phép CC BY 4.0.*

## Những gì nó không nói được

- **DNA không phải hoạt động.** Gene có trong quần xã có thể không được biểu hiện; muốn khẳng định phải có RNA hoặc protein.
- **Lỗ hổng cơ sở dữ liệu là thật.** Read từ taxon chưa được mô tả sẽ bị bỏ hoặc gán sai; "không có hit" không phải bằng chứng vắng mặt.
- **Dữ liệu thành phần cần cẩn thận.** Độ sâu giải trình tự không phải số lượng tuyệt đối, và các phương pháp so sánh khác nhau cho kết quả khác nhau trên cùng một bảng.
- **Mẫu ít sinh khối rất mong manh.** Nếu tín hiệu nhỏ, mẫu đối chứng âm và spike-in không phải tùy chọn.
- **Lặp lại quan trọng hơn độ sâu.** Hai mẫu độc lập nông thường cho biết nhiều hơn về hiệu ứng so với một thư viện rất sâu.

## Khi nào nên dùng

Metagenomics là điểm bắt đầu hợp lý khi câu hỏi mang tính thăm dò: môi trường này có gì, có những gene nào, và quần xã khác nhau giữa các điều kiện ra sao. Nó là lựa chọn tồi khi cần một câu trả lời pháp lý từ một mẫu duy nhất, hoặc khi câu hỏi là về biểu hiện gene.

Trên nền tảng, các lượt shotgun thường đi qua `nf-core/taxprofiler` để định danh và lập hồ sơ, sau đó mới sang lắp ráp và binning nếu câu hỏi cần hệ gen. Bài đồng hành về metagenomics phân người đi vào phần thực hành, gồm samplesheet và lựa chọn cơ sở dữ liệu.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy lập hồ sơ metagenomics và các phân tích tùy chỉnh trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi thiết kế trước khi giải trình tự.
:::

## Tài liệu tham khảo

1. Lloyd KG, Steen AD, Ladau J, Yin J, Crosby L (2018). Phylogenetically novel uncultured microbial cells dominate Earth microbiomes. *mSystems* 3:e00055-18. [doi:10.1128/mSystems.00055-18](https://doi.org/10.1128/mSystems.00055-18)
2. Quince C, Walker AW, Simpson JT, Loman NJ, Segata N (2017). Shotgun metagenomics, from sampling to analysis. *Nature Biotechnology* 35:833–844. [doi:10.1038/nbt.3935](https://doi.org/10.1038/nbt.3935)
3. Wood DE, Lu J, Langmead B (2019). Improved metagenomic analysis with Kraken 2. *Genome Biology* 20:257. [doi:10.1186/s13059-019-1891-0](https://doi.org/10.1186/s13059-019-1891-0)
4. Parks DH, Rinke C, Chuvochina M, et al. (2017). Recovery of nearly 8,000 metagenome-assembled genomes substantially expands the tree of life. *Nature Microbiology* 2:1533–1542. [doi:10.1038/s41564-017-0012-7](https://doi.org/10.1038/s41564-017-0012-7)
5. Truong DT, Franzosa EA, Tickle TL, et al. (2015). MetaPhlAn2 for enhanced metagenomic taxonomic profiling. *Nature Methods* 12:902–903. [doi:10.1038/nmeth.3589](https://doi.org/10.1038/nmeth.3589)
