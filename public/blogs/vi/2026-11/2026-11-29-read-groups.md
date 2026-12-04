---
slug: read-groups
title: "Read group: @RG dùng để làm gì và vì sao công cụ gọi biến thể cần"
description: "Read group ghi lại mẫu, thư viện, nền tảng và đơn vị giải trình tự đã tạo ra một read. Các trường quan trọng, lỗi làm gộp mẫu, và cách thêm hoặc kiểm tra."
authors: [vieomics]
tags: [fundamental, variant-calling]
image: ./imgs/read-groups-cover.jpg
---

:::info
Read group (`@RG`) là nhãn gắn vào mọi alignment trong BAM. Nó ghi mẫu (`SM`), thư viện (`LB`), nền tảng giải trình tự (`PL`) và đơn vị giải trình tự cụ thể (`ID`), để các công cụ hạ nguồn phân biệt được read ngay khi chúng được align chung. Công cụ gọi biến thể dùng các trường này để nhóm mẫu, mô hình hoá lỗi theo thư viện và tránh trộn các lane cần xử lý riêng.
:::

## Dòng header

Read group được khai báo một lần trong header BAM và được tham chiếu từ từng alignment:

```text
@RG	ID:lane1	SM:sampleA	LB:libA	PL:ILLUMINA	PU:unit1
```

Các trường quan trọng nhất:

| Trường | Ý nghĩa | Vì sao quan trọng |
| --- | --- | --- |
| `ID` | Định danh read group | Phải duy nhất; alignment trỏ tới nó |
| `SM` | Tên mẫu | Công cụ gọi biến thể nhóm read theo mẫu |
| `LB` | Thư viện | Lỗi và duplicate được mô hình theo thư viện |
| `PL` | Nền tảng | Chọn mô hình lỗi chất lượng base |
| `PU` | Đơn vị nền tảng | Phân biệt lane hoặc flow cell |

Mỗi alignment sau đó mang `RG:Z:lane1`. Nếu header khai báo nhiều read group, mỗi alignment cho biết nó thuộc nhóm nào.

## Vì sao công cụ gọi biến thể yêu cầu

Pipeline best-practice của GATK cần read group ở vài bước. Hiệu chỉnh chất lượng base học kiểu lỗi theo từng read group, và HaplotypeCaller dùng `SM` để quyết định read nào thuộc cùng một mẫu. Không có read group, công cụ hoặc từ chối chạy, hoặc giả định toàn bộ read đến từ một mẫu và một thư viện — điều hiếm khi đúng (Van der Auwera et al., 2013).

Hệ quả của `SM` sai nghiêm trọng hơn một trường thiếu: hai mẫu khác nhau có thể bị gộp làm một, hoặc một mẫu bị tách làm hai, và kết quả gọi biến thể thay đổi theo. Thiếu `LB` che mất việc read đến từ các thư viện khác nhau, nên lỗi đặc thù thư viện bị gộp chung.

## Lỗi thường gặp

- **Một read group cho tất cả.** Read từ nhiều lane hoặc thư viện nhận cùng nhãn, và hiệu ứng theo lane biến mất.
- **`SM` sai.** Tên mẫu sao từ tên tệp có thể không khớp samplesheet.
- **`ID` không khớp.** Header khai báo `lane1` nhưng alignment ghi `RG:Z:1`.
- **Thiếu `PL`.** Công cụ rơi về mô hình lỗi mặc định có thể không hợp dữ liệu.
- **Nhân đôi nhãn sau khi gộp.** Gộp BAM mà không dán nhãn lại có thể tạo hai read group cùng `ID`.

## Thêm và kiểm tra read group

Aligner có thể gắn read group khi mapping:

```bash
bwa mem -R '@RG\tID:lane1\tSM:sampleA\tLB:libA\tPL:ILLUMINA' ref.fa R1.fq R2.fq
```

Với BAM đã có, `samtools addreplacerg` hoặc `AddOrReplaceReadGroups` của Picard có thể thêm hoặc thay các trường header. Sau bước đó, kiểm tra header và vài alignment:

```bash
samtools view -H reads.bam | grep '^@RG'
samtools view reads.bam | head -1 | cut -f1-12
```

Lệnh đầu hiện các nhóm đã khai báo; lệnh thứ hai hiện tag `RG:Z:` trên một read. Nếu hai bên không khớp, các công cụ hạ nguồn cũng sẽ không khớp.

## Read group không làm gì

Read group là metadata, không phải phép hiệu chỉnh. Nó không loại duplicate, không sửa chất lượng base và không gộp lane. Nó cho công cụ biết dữ liệu là gì để áp đúng mô hình. Thông tin phải đúng thì mới có ích.

## Thực hành

Script parse ba dòng header `@RG` nhúng và liệt kê mẫu, thư viện và platform unit phía sau mỗi group:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/fundamental-metrics
python3 bin/read_groups.py
```

Đầu ra dự kiến:

```text
ID     SM       LB    PL        PU
lane1  sampleA  libA  ILLUMINA  flowcell1.lane1
lane2  sampleA  libA  ILLUMINA  flowcell1.lane2
lane3  sampleB  libB  ILLUMINA  flowcell2.lane1

read groups:     3
samples (SM):    sampleA, sampleB
libraries (LB):  libA, libB
platform units (PU): 3
```

Cần chú ý:

- Hai read group chia sẻ `SM:sampleA`: hai lane gộp vào một mẫu, đúng thứ một caller mong đợi.
- Các `ID` là duy nhất; `ID` trùng sau khi gộp là một trong những lỗi thường gặp.
- Cả hai group sampleA chia sẻ `LB:libA`, nên lỗi và duplicate của chúng được mô hình hoá cùng nhau.
- `PU` vẫn tách các lane, nên hiệu ứng riêng của từng lane vẫn nhìn thấy sau khi gộp.

Ví dụ đầy đủ: [fundamental-metrics](https://github.com/vieomics/solutions/tree/main/fundamental-metrics).

## Tài liệu tham khảo

- Li, H., Handsaker, B., Wysoker, A. et al. (2009). The Sequence Alignment/Map format and SAMtools. *Bioinformatics*, 25, 2078–2079. [doi:10.1093/bioinformatics/btp352](https://doi.org/10.1093/bioinformatics/btp352)
- Van der Auwera, G. A., Carneiro, M. O., Hartl, C. et al. (2013). From FastQ data to high-confidence variant calls: the Genome Analysis Toolkit best practices pipeline. *Current Protocols in Bioinformatics*, 43, 11.10.1–11.10.33. [doi:10.1002/0471250953.bi1110s43](https://doi.org/10.1002/0471250953.bi1110s43)
- Broad Institute (n.d.). GATK documentation: read groups. [gatk.broadinstitute.org](https://gatk.broadinstitute.org/hc/en-us/articles/360035890671-Read-groups)

- Ảnh bìa: [Illumina NovaSeq 6000 flow cell](https://commons.wikimedia.org/wiki/File:Illumina_NovaSeq_6000_flow_cell.jpg) — Cirosantilli2, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0); đã cắt và đổi kích thước
