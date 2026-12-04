---
slug: clinical-variant-databases
title: "ClinVar, dbSNP, COSMIC, gnomAD: cơ sở dữ liệu nào trả lời câu hỏi nào"
description: "Bốn cơ sở dữ liệu, bốn câu hỏi khác nhau: khẳng định lâm sàng, sự tồn tại của biến thể, quan sát somatic và tần suất quần thể. Dùng nhầm là nguồn giải thích sai phổ biến."
tags: [variant-calling, article]
authors: [vieomics]
image: ./imgs/clinical-variant-databases-cover.jpg
citations:
  - "https://doi.org/10.1093/nar/gkx1153"
  - "https://doi.org/10.1093/nar/gkaa1043"
  - "https://doi.org/10.1038/s41586-020-2308-7"
  - "https://doi.org/10.1038/gim.2015.30"
---

:::info
Cơ sở dữ liệu biến thể không phải phán quyết. ClinVar tập hợp khẳng định lâm sàng, dbSNP ghi nhận biến thể tồn tại, COSMIC ghi quan sát somatic và gnomAD đo tần suất quần thể. Mỗi cái trả lời một câu hỏi khác nhau, và trộn chúng là cách một đa hình lành tính trở thành sự cố.
:::

## Bốn câu hỏi

| Cơ sở dữ liệu | Câu hỏi | Điều không nói |
|---|---|---|
| dbSNP | Biến thể này đã từng được ghi nhận và có ID chưa? | Có gây bệnh hay không |
| ClinVar | Đã có phòng xét nghiệm gửi khẳng định lâm sàng? | Khẳng định đó đúng hay còn phù hợp với bệnh nhân của bạn |
| gnomAD | Allele này phổ biến đến đâu trong quần thể lớn? | Có gây bệnh trong bối cảnh bệnh hiếm hay không |
| COSMIC | Đã thấy trong khối u nào? | Là driver hay passenger trong mẫu của bạn |

*Bảng 1 — Mỗi cơ sở dữ liệu trả lời câu hỏi nào, và không trả lời điều gì.*

## Cách đọc cùng nhau

Giải thích germline thường bắt đầu bằng tần suất: một allele phổ biến khó giải thích bệnh Mendelian hiếm. Sau đó kết hợp hậu quả, phân ly và khẳng định lâm sàng. ACMG/AMP định nghĩa các nhóm bằng chứng và quy tắc kết hợp [4]; cơ sở dữ liệu cung cấp bằng chứng cho một vài nhóm, không phải phân loại cuối cùng.

Với somatic, thứ tự khác. Dữ liệu tumor-only không phân biệt germline với somatic nếu không có normal tương ứng, và COSMIC cho bối cảnh chứ không phải bằng chứng. Một biến thể vắng mặt trong cơ sở dữ liệu quần thể không tự động là somatic.

## Nguyên tắc thực hành

- **Ghim phiên bản.** "ClinVar nói rằng" mà không có ngày phát hành là không tái lập được.
- **Giữ cả khẳng định và mức review.** Một sao và đánh giá của hội đồng chuyên gia không tương đương.
- **Không biến vắng mặt thành bằng chứng.** Không có bản ghi thường nghĩa là "chưa được báo cáo".
- **Tách chú giải khỏi quyết định.** Chú giải bằng pipeline, phân loại bằng quy trình có người review.
- **Báo cáo bản dựng tham chiếu.** Toạ độ không có genome build là mơ hồ.

Cơ sở dữ liệu thay đổi hàng tuần. Pipeline chú giải một lần rồi không chú giải lại sẽ lệch khỏi bằng chứng hiện hành, nên chú giải thường được chạy lại khi phát hành báo cáo mới.

## Trên nền tảng

Chú giải với các cơ sở dữ liệu này thường chạy qua `nf-core/sarek` cùng VEP hoặc snpEff, giữ phiên bản cơ sở dữ liệu trong manifest ([nf-co.re/sarek](https://nf-co.re/sarek)).

:::info
**Đang xây quy trình luận giải?** Omicslab chạy chú giải và báo cáo sẵn sàng review trên cohort riêng. [Liên hệ](/contact) để trao đổi.
:::

`nf-variants` là pipeline production của Omicslab kết hợp gọi biến thể với chú giải và phân loại ACMG/AMP, trên mẫu normal, tumour, tumour-only và FFPE. Pipeline chưa công khai — xem [nf-variants](/blogs/nf-variants) hoặc [liên hệ](/contact).

## Tài liệu tham khảo

1. Landrum MJ, Lee JM, Benson M, et al. (2018). ClinVar: improving access to variant interpretations and supporting evidence. *Nucleic Acids Research* 46:D1062–D1067. [doi:10.1093/nar/gkx1153](https://doi.org/10.1093/nar/gkx1153)
2. Tate JG, Bamford S, Jubb HC, et al. (2019). COSMIC: the Catalogue Of Somatic Mutations In Cancer. *Nucleic Acids Research* 47:D941–D947. [doi:10.1093/nar/gky1015](https://doi.org/10.1093/nar/gky1015)
3. Karczewski KJ, Francioli LC, Tiao G, et al. (2020). The mutational constraint spectrum quantified from variation in 141,456 humans. *Nature* 581:434–443. [doi:10.1038/s41586-020-2308-7](https://doi.org/10.1038/s41586-020-2308-7)
4. Richards S, Aziz N, Bale S, et al. (2015). Standards and guidelines for the interpretation of sequence variants. *Genetics in Medicine* 17:405–424. [doi:10.1038/gim.2015.30](https://doi.org/10.1038/gim.2015.30)
