---
slug: atac-seq-basics
title: "ATAC-seq: chromatin mở và các thiên lệch của nó"
description: "ATAC-seq dùng transposase đọc độ tiếp cận chromatin như thế nào, các chỉ số chất lượng nào mô tả một lượt chạy, và thiên lệch riêng của assay cần lưu ý ở đâu."
authors: [vieomics]
tags: [genomics, article]
image: ./imgs/atac-seq-basics-cover.jpg
---

:::info
ATAC-seq đọc độ tiếp cận chromatin bằng một bước enzyme duy nhất: transposase Tn5 cắt DNA lộ ra và đồng thời gắn adapter giải trình tự vào vết cắt. Ở nơi genome mở — promoter của gene đang biểu hiện, enhancer hoạt động, chromatin nói chung được nới lỏng — transposition diễn ra nhiều và thư viện sâu; ở nơi nucleosome và các protein đè lên DNA, ít chèn xảy ra. Sự đơn giản của quy trình là thứ làm cho assay lan rộng, và chính sự đơn giản đó dồn nén các thiên lệch của nó: enzyme có sở thích trình tự, read từ ti thể có thể chiếm phần lớn một lượt chạy, và tín hiệu tiếp cận là tín hiệu gián tiếp.
:::

## Assay trong một bước

Nhân tế bào được tách ra và ủ với transposome đã nạp. Tn5 chèn adapter cùng lúc với cắt, nên một phản ứng thực hiện đồng thời cắt nhỏ, gắn tag và nối adapter, và PCR dựng thư viện. Kích thước fragment mang cấu trúc: chèn giữa các nucleosome cho fragment dưới cấp nucleosome, chèn giữa hai nucleosome cho đỉnh cỡ một và nhiều nucleosome, và histogram kích thước insert thường là điều đầu tiên cần xem ở một lượt chạy. Hình 1 đối chiếu chromatin đóng và mở, đồng thời cho thấy vị trí transposome cắt (Sun và cộng sự, 2019).

![Chromatin đóng và mở, transposase Tn5 cắt phần DNA lộ ra và gắn adapter](./imgs/atac-seq-tn5-schematic.png)

*Hình 1 — Transposome cắt ở đâu. Chromatin đóng (a) cuộn DNA quanh những nucleosome xếp sát nhau; chromatin mở để lộ những đoạn DNA trần. Tn5 cắt đoạn DNA lộ ra và gắn adapter ngay tại vết cắt (b), nên chèn tích tụ ở nơi DNA tiếp cận được và thưa ở nơi nucleosome xếp chặt, và sản phẩm mang adapter dùng cho giải trình tự. Hình vẽ trình bày nguyên lý của assay chứ không phải một biểu đồ từ dữ liệu đo, và không thể hiện sở thích trình tự của Tn5 hay các read ti thể được bàn ở dưới. Từ Hình 1 của [Sun, Miao & Sun (2019), *Hereditas* 156:29](https://doi.org/10.1186/s41065-019-0105-9), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); không thay đổi.*

Vì chỉ cần số tế bào ít hơn nhiều so với các assay chromatin khác, phương pháp được áp dụng cho quần thể tế bào đã sắp và cho tế bào đơn, nơi nó tách biệt được khác biệt về độ tiếp cận giữa các trạng thái tế bào.

## Tín hiệu theo dõi điều gì

Tín hiệu trội là độ tiếp cận. Các peak xếp hàng với promoter và enhancer hoạt động, và cường độ của chúng tương quan — không hoàn hảo — với mức hoạt động của phần tử tương ứng. Các diễn giải mịn hơn khó hơn: footprinting của transcription factor đọc một vùng thưa chèn nơi một protein đang gắn, nhưng suy luận đó gắn footprint với mô hình cắt của enzyme, với vị trí nucleosome và với trình tự cục bộ, nên footprint tốt nhất được coi là bằng chứng hỗ trợ chứ không phải độ chiếm chỗ được đo trực tiếp.

Bậc thang nucleosome trong histogram fragment có thể hỗ trợ nhận định về vị trí nucleosome, dù việc chuyển từ chồng fragment sang nucleosome định vị là phụ thuộc mô hình, và các công cụ khác nhau cho bản đồ nucleosome khác nhau từ cùng một dữ liệu.

## Những thiên lệch đáng biết

Tn5 không trung lập về trình tự. Sở thích chèn của nó cho các ngữ cảnh trình tự cụ thể đã được đặc trưng từ sớm, và thiên lệch đủ lớn để tạo các mô hình vết cắt nhất quán trên toàn bộ genome, kể cả ở những vị trí không có khác biệt về độ tiếp cận. Hiệu chỉnh thiên lệch có sẵn trong các công cụ footprinting, và mức cần thiết phụ thuộc câu hỏi: gọi peak ít nhạy với thiên lệch này, còn footprinting thì nhạy.

Một thiên lệch thứ hai là về thành phần. DNA ti thể trần và dồi dào nên transpose hiệu quả, và tỉ lệ read map vào chrM thường chạm một phần ba hoặc hơn của một lượt chạy tùy quy trình — hầu hết pipeline loại bỏ những read đó sau khi dùng tỉ lệ này làm con số QC. Khuếch đại quá mức làm phình duplicate như các loại thư viện khác, và vì peak tiếp cận mạnh và hẹp, tỉ lệ duplicate mà WGS chấp nhận được có thể chiếm ưu thế ở đây.

| Chỉ số | Mô tả điều gì | Thất bại thường gặp khi thấp |
|---|---|---|
| TSS enrichment | Chất lượng tín hiệu tại vị trí khởi động phiên mã | Tagmentation yếu hoặc nhân bị phân hủy |
| Tỉ lệ read ti thể | Hiệu quả chọn nhân của quy trình | Độ phức tạp thư viện giảm sau khi loại bỏ |
| FRiP | Phần read nằm trong peak | Chạy nhiễu hoặc bộ peak bị gọi thừa |
| Chu kỳ kích thước insert | Cấu trúc nucleosome còn nguyên | Sonication hoặc tagmentation quá tay |
| Tỉ lệ duplicate | Độ phức tạp thư viện | Khuếch đại PCR quá mức |

*Bảng 1 — Các chỉ số chất lượng ATAC-seq thường gặp, với lưu ý rằng ngưỡng thay đổi theo quy trình, loại mô và phiên bản pipeline.*

## Đọc kết quả

Hai thói quen đọc giảm sai sót. Thứ nhất, so sánh độ tiếp cận giữa các điều kiện ghép cặp với nhau thay vì diễn giải tín hiệu tuyệt đối: hiệu suất transposition thay đổi theo chuẩn bị mẫu, nên khác biệt gấp đôi giữa các mẫu không nhất thiết là khác biệt sinh học gấp đôi. Thứ hai, nhớ giới hạn độ phân giải — một peak đánh dấu một vùng mở rộng, và nhận định về từng vị trí gắn protein bên trong cần footprinting, phân tích motif hoặc bằng chứng ChIP trực giao. Các chuẩn công bố, kể cả tài liệu pipeline của ENCODE, đưa ra cả phân phối chỉ số lẫn ngưỡng của riêng họ, một điểm tham chiếu tốt hơn là áp một ngưỡng không biết nguồn gốc.

## Trên nền tảng

`nf-core/atacseq` chạy cắt adapter, alignment, xử lý duplicate, gọi peak và đánh giá chất lượng từ một samplesheet, với chế độ peak-caller cấu hình được cho từng lượt chạy. Pipeline, tham số và container được mô tả tại [nf-co.re/atacseq](https://nf-co.re/atacseq). Trên Omicslab, pipeline chạy như một tác vụ phân tích (Analysis job).

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy phân tích epigenomics trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Buenrostro và cộng sự (2013), *Nature Methods* — [doi:10.1038/nmeth.2688](https://doi.org/10.1038/nmeth.2688)
- Buenrostro và cộng sự (2015), *Current Protocols in Molecular Biology* — [doi:10.1002/0471142727.mb2129s109](https://doi.org/10.1002/0471142727.mb2129s109)
- Schep và cộng sự (2015), *Genome Research* — [doi:10.1101/gr.192294.115](https://doi.org/10.1101/gr.192294.115)
- Sun, Miao & Sun (2019), *Hereditas* — [doi:10.1186/s41065-019-0105-9](https://doi.org/10.1186/s41065-019-0105-9)
- Wang & Zhang (2021), *bioRxiv* — [doi:10.1101/2021.07.09.451758](https://doi.org/10.1101/2021.07.09.451758)
