---
slug: alphafold-protein-structure
title: "AlphaFold: cấu trúc dự đoán chống đỡ được điều gì và không chống đỡ được điều gì"
description: "AlphaFold dự đoán một cấu trúc tĩnh kèm điểm tin cậy cho từng residue. Nó hữu ích cho nhiều câu hỏi và gây hiểu nhầm cho những câu hỏi khác — nhất là biến thể, động học và phức hợp."
tags: [genomics, article, AI]
authors: [vieomics]
image: ./imgs/alphafold-protein-structure-cover.jpg
citations:
  - "https://doi.org/10.1038/s41586-021-03819-2"
  - "https://doi.org/10.1038/s41586-021-03828-1"
  - "https://doi.org/10.1093/nar/gkab1061"
---

:::info
AlphaFold dự đoán cấu trúc protein từ trình tự và báo điểm tin cậy cho từng residue. Nó trả lời "hình dạng khả dĩ là gì" một cách nhanh và tái lập. Nó không đo động học, liên kết, hay ảnh hưởng của mọi đột biến, và không phải cấu trúc thực nghiệm.
:::

## Mô hình cho ra gì

Đầu ra là bộ toạ độ cùng pLDDT — ước lượng tin cậy theo residue — và với phức hợp là ma trận PAE mô tả độ tin cậy về vị trí tương đối [1, 2]. Vùng pLDDT cao thường đáng tin; loop và linker điểm thấp nên được coi là chưa phân giải, không phải dự đoán.

Cơ sở dữ liệu AlphaFold Protein Structure Database phân phối mô hình tính sẵn cho phần lớn protein đã biết [3], nên lần xem đầu tiên gần như miễn phí: không cần GPU, không cần chạy.

## Chỗ hữu ích

- **Kiến trúc domain.** Vùng nào gấp, vùng nào rối.
- **Cấu trúc còn thiếu.** Khuôn cho protein chưa có cấu trúc thực nghiệm.
- **Sinh giả thuyết.** Bề mặt nào có thể tương tác, cụm residue nào đáng chú ý.

## Chỗ dễ gây nhầm

- **Một trạng thái tĩnh.** Protein thật chuyển động; mô hình là một ảnh chụp, không phải tập hợp.
- **Ảnh hưởng của biến thể.** Cấu trúc cho biết vị trí thay thế, không cho biết nó có làm mất ổn định. Muốn vậy cần tính năng lượng hoặc thực nghiệm.
- **Phức hợp và ligand.** Trạng thái nhiều chuỗi và có ligand khó hơn, độ tin cậy giảm ở bề mặt tiếp xúc.
- **Vùng tin cậy thấp.** Residue pLDDT thấp không phải "đã giải", mà là chưa chắc.

## Một nguyên tắc thực dụng

Dùng cấu trúc để đặt câu hỏi tốt hơn, rồi trả lời bằng dữ liệu: bảo tồn, cơ sở dữ liệu domain, cấu trúc thực nghiệm nếu có, và — với biến thể — các nhóm bằng chứng ACMG/AMP thay vì một bức hình.

Điểm tin cậy là một phần của kết quả. Báo cáo cấu trúc mà không kèm pLDDT giống như báo biến thể mà không kèm chất lượng.

## Trên nền tảng

Dự đoán cấu trúc được đóng gói trong `nf-core/proteinfold`, bao AlphaFold và các mô hình liên quan, ghi lại tham số theo từng lượt chạy ([nf-co.re/proteinfold](https://nf-co.re/proteinfold)).

:::info
**Đang làm việc với protein hoặc biến thể?** Omicslab xây các phân tích chú giải và cấu trúc trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

1. Jumper J, Evans R, Pritzel A, et al. (2021). Highly accurate protein structure prediction with AlphaFold. *Nature* 596:583–589. [doi:10.1038/s41586-021-03819-2](https://doi.org/10.1038/s41586-021-03819-2)
2. Tunyasuvunakool K, Adler J, Wu Z, et al. (2021). Highly accurate protein structure prediction for the human proteome. *Nature* 596:590–596. [doi:10.1038/s41586-021-03828-1](https://doi.org/10.1038/s41586-021-03828-1)
3. Varadi M, Anyango S, Deshpande M, et al. (2022). AlphaFold Protein Structure Database. *Nucleic Acids Research* 50:D439–D444. [doi:10.1093/nar/gkab1061](https://doi.org/10.1093/nar/gkab1061)
