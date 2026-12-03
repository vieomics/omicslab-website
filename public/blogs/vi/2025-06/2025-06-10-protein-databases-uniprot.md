---
slug: protein-databases-uniprot
title: "UniProt và InterPro: xác định một protein là gì"
description: "Bản ghi UniProt và các signature của InterPro biến một trình tự thành một protein được mô tả. Bài viết trình bày mỗi nguồn chứa gì, chú giải đến từ đâu, và vì sao một domain hit là suy luận chứ không phải đo lường."
tags: [protein-annotation, uniprot, interpro, article]
authors: [vieomics]
image: ./imgs/protein-databases-uniprot-cover.jpg
---

:::info
Một protein mới được giải trình tự đến dưới dạng một chuỗi acid amin và gần như không gì khác. UniProt cung cấp bản ghi được tuyển chọn — tên, chức năng, phân loại, biến thể và tham chiếu chéo — còn InterPro cung cấp kiến trúc domain, thứ thường giải thích protein làm gì. Cả hai đều được xây từ tương đồng và duyệt thủ công thay vì đo trực tiếp, nên câu hỏi hữu ích không chỉ là bản ghi nói gì mà còn là nó đi đến kết luận đó bằng cách nào.
:::

## UniProt chứa những gì

UniProtKB chia thành hai phần với nguồn gốc khác nhau. Swiss-Prot chứa các bản ghi được duyệt thủ công, với chú giải gắn với tài liệu và mã bằng chứng; TrEMBL chứa các bản dịch được chú giải tự động từ bản ghi nucleotide. Ở thời điểm viết bài, phần đã duyệt có khoảng 570.000 bản ghi và phần chưa duyệt hơn 250 triệu, nên một truy vấn gần như luôn trả về kết quả và phần việc đáng làm là xác định kết quả đó đáng tin đến đâu.

Xung quanh UniProtKB là kho lưu trữ UniParc cho các trình tự duy nhất và các cụm UniRef ở mức tương đồng 100, 90 và 50 phần trăm. Bản ghi mang tên, isoform, biến đổi sau dịch mã, biến thể tự nhiên, phân loại và tham chiếu chéo tới PDB, AlphaFold DB, Pfam và Gene Ontology.

Mã định danh cần được lưu tâm. Accession được thiết kế để ổn định trong khi tên bản ghi có thể thay đổi, bản ghi có thể được tách, và accession cũ được giữ lại như mã thứ cấp. Một pipeline chỉ lưu tên bản ghi sẽ có ngày không phân giải được nó nữa.

## InterPro và các cơ sở dữ liệu thành viên

InterPro không dự đoán domain từ nguyên lý đầu tiên. Nó tích hợp signature từ hơn một chục cơ sở dữ liệu thành viên — Pfam, PANTHER, PROSITE, PRINTS, SMART, CDD và các nguồn khác — rồi nhóm chúng thành họ, domain, đoạn lặp và siêu họ tương đồng. InterProScan chạy các signature đó trên một truy vấn và trả về kết quả khớp kèm vị trí, điểm số và nguồn gốc cơ sở dữ liệu.

Một kết quả khớp là phát biểu về một signature, không phải về chức năng. Kiến trúc domain thường cho nhiều thông tin hơn bất kỳ hit đơn lẻ nào: hai protein có thể cùng có một domain xúc tác và khác hoàn toàn ở phần điều hòa.

## Từ signature đến chức năng

Bằng chứng thường dùng là E-value, bit score và độ phủ của profile. Một domain bị cắt cụt ở đầu contig là hiện tượng thường gặp của lắp ráp, còn một kết quả khớp toàn chiều dài với độ tương đồng cao là cơ sở vững hơn để chuyển tên gọi. Cả hai đều không chứng minh được hoạt tính.

Chú giải tự động chuyển nhãn theo tương đồng, và sai số lan truyền theo đó: một bản ghi bị chú giải sai trở thành mẫu cho các protein tương đồng của nó. "Hypothetical protein" thường có nghĩa là chưa được mô tả chứ không phải không có chức năng, và một phần đáng kể protein trong bất kỳ hệ gen mới nào không có domain được gán một cách chắc chắn.

## Đọc bằng chứng

UniProt đánh dấu chú giải là thủ công hay tự động, và gắn mã bằng chứng từ Evidence and Conclusion Ontology. Đã duyệt không có nghĩa là không thể sai: khi một khẳng định quan trọng, nên kiểm tra các bài báo được trích.

Hai bản ghi trong cùng một họ có thể mâu thuẫn vì được duyệt ở thời điểm khác nhau hoặc từ chủng khác nhau. Chú giải cũng thay đổi giữa các phiên bản khi các họ được gộp và signature bị ngừng, nên một kết quả không tái lập được sau sáu tháng thường là vấn đề phiên bản chứ không phải vấn đề sinh học.

## Giữ kết quả có thể tái lập

Ghi lại phiên bản UniProt, phiên bản InterPro và InterProScan, phiên bản các cơ sở dữ liệu thành viên và ngưỡng đã áp dụng. Lưu accession thay vì tên, và giữ lại ánh xạ đã dùng, vì ranh giới domain dịch chuyển giữa các phiên bản. Khi một protein không có bản ghi đã duyệt, hãy nói rõ, và coi chú giải TrEMBL như một giả thuyết.

## Trên nền tảng

`nf-core/proteinfold` chạy AlphaFold2, ColabFold và ESMFold từ đầu vào FASTA, nhờ đó một trình tự không có cấu trúc thực nghiệm có thể được mô hình hóa trong cùng workflow lấy chú giải. Các bản ghi UniProt ngày càng liên kết tới mô hình AlphaFold DB, nên hai góc nhìn có thể được so sánh trực tiếp. Pipeline được mô tả tại [nf-co.re/proteinfold](https://nf-co.re/proteinfold).

| Nguồn | Nội dung | Cách tuyển chọn | Lưu ý chính |
|---|---|---|---|
| UniProtKB/Swiss-Prot | Bản ghi protein đã duyệt | Thủ công, gắn với tài liệu | Ít so với số trình tự đã biết |
| UniProtKB/TrEMBL | Bản dịch tự động | Tự động | Chú giải lan truyền theo tương đồng |
| UniRef90 | Trình tự được cụm ở mức 90% | Cụm tự động | Đại diện có thể chưa được duyệt |
| InterPro | Tích hợp signature domain | Cơ sở dữ liệu thành viên và tích hợp | Kết quả khớp không phải chức năng |

*Bảng 1 — Bốn nguồn thường bị nhầm lẫn khi mô tả một protein.*

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy chú giải và các phân tích dựa trên mô hình trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- UniProt Consortium (2025). UniProt: the Universal Protein Knowledgebase in 2025. *Nucleic Acids Research*, 53(D1), D609–D617. [doi:10.1093/nar/gkae1010](https://doi.org/10.1093/nar/gkae1010)
- Paysan-Lafosse T, Blum M, Chuguransky S, và cộng sự (2023). InterPro in 2022. *Nucleic Acids Research*, 51(D1), D418–D427. [doi:10.1093/nar/gkac993](https://doi.org/10.1093/nar/gkac993)
- Blum M, Chang HY, Chuguransky S, và cộng sự (2021). The InterPro protein families and domains database: 20 years on. *Nucleic Acids Research*, 49(D1), D344–D354. [doi:10.1093/nar/gkaa977](https://doi.org/10.1093/nar/gkaa977)
- Gene Ontology Consortium (2023). The Gene Ontology knowledgebase in 2023. *Genetics*, 224(1), iyad031. [doi:10.1093/genetics/iyad031](https://doi.org/10.1093/genetics/iyad031)

- Ảnh bìa: [P04971 homology model of thrombin-like enzyme batroxobin](https://commons.wikimedia.org/wiki/File:P04971_homology_model_thrombin-like_enzyme_batroxobin.png) — Fvasconcellos, Wikimedia Commons, Public domain
