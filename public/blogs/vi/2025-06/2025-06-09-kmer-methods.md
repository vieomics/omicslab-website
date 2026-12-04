---
slug: kmer-methods
title: "K-mer trong phân tích trình tự: được gì và mất gì"
description: "Chỉ mục k-mer giúp định lượng, phân loại và lắp ráp nhanh hơn bằng cách thay alignment bằng tra cứu chuỗi con. Bài viết trình bày chỉ mục lưu gì, cách chọn k, và những câu hỏi mà số đếm k-mer không trả lời được."
tags: [genomics, article, AI]
authors: [vieomics]
image: ./imgs/kmer-methods-cover.jpg
---

:::info
K-mer là một chuỗi con có độ dài cố định k, và mỗi thí nghiệm giải trình tự tạo ra hàng tỉ k-mer. Đếm k-mer rẻ hơn nhiều so với alignment, nên định lượng, phân loại sinh vật, lắp ráp và phác họa hệ gen thường bắt đầu bằng một chỉ mục k-mer thay vì tìm kiếm từng cặp. Tốc độ là thật, và cái giá cũng vậy: một số đếm hay một giá trị hash không ghi lại k-mer xuất hiện ở đâu, đến từ mạch nào, hay có được đọc đúng hay không.
:::

## Chỉ mục lưu những gì

Có ba cách bố trí thường gặp. Suffix array hoặc FM-index lưu trình tự sao cho một mẫu khớp chính xác có thể được tìm trong thời gian tỉ lệ với độ dài mẫu thay vì độ dài văn bản. Bảng hash lưu trực tiếp số đếm, đó là cách các công cụ đếm k-mer như Jellyfish làm. Sketch lưu một bản tóm tắt kích thước cố định — minimizer, chữ ký MinHash — cho phép so sánh gần đúng với một phần nhỏ bộ nhớ.

![Minimizer được chọn từ các cửa sổ trượt trên trình tự](./imgs/minimizer-selection-concept.png)

*Hình — Minimizer: trong mỗi cửa sổ gồm các k-mer liền kề, k-mer nhỏ nhất theo một trật tự đã chọn được giữ lại (mũi tam giác), và tập các k-mer được giữ — một phần nhỏ trong số k-mer — chính là sketch mà chỉ mục lưu. Sơ đồ của MurathanGoktas, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Minimizer_concept.png), giấy phép CC BY-SA 4.0.*

Phần lớn triển khai trên DNA chuẩn hóa k-mer (canonical), để một k-mer và trình tự bổ sung ngược của nó dùng chung khóa. Khi đó một read chỉ đóng góp một số đếm bất kể nó được đọc từ mạch nào. Cách này thuận tiện cho DNA sợi đôi và không phù hợp với các câu hỏi đặc thù mạch, ví dụ hướng của một transcript.

## Nơi k-mer thay thế alignment

Trong định lượng RNA, kallisto và Salmon gán read vào transcript bằng pseudoalignment: k-mer được khớp với chỉ mục transcript và tập tương thích được giải quyết, không cần alignment từng base. Trong metagenomics, Kraken 2 gán mỗi read cho tổ tiên chung gần nhất của các k-mer của nó. Công cụ lắp ráp dựng đồ thị de Bruijn với cạnh là (k−1)-mer, và công cụ lắp ráp long-read dùng số đếm k-mer để tách các đoạn lặp. Mash ước lượng khoảng cách hệ gen từ sketch MinHash, nhờ đó có thể so sánh mà không cần alignment.

![Read được tách thành k-mer, rồi được đặt vị trí qua các k-mer dùng chung](./imgs/kmer-de-bruijn-example.png)

*Hình — Một read được tách thành các k-mer chồng nhau; chính các k-mer dùng chung cho phép pseudoalignment và lắp ráp đồ thị de Bruijn đặt hoặc ghép read mà không cần alignment từng base. Sơ đồ của Jrotten9, qua [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:K-mer-example.png), giấy phép CC BY-SA 3.0.*

Trong mỗi trường hợp, điểm alignment đã được thay bằng một câu hỏi về tư cách thành viên. Đó là một câu hỏi khác, và sai số của nó cũng khác.

## Chọn k

Việc chọn k đánh đổi giữa độ nhạy và độ đặc hiệu. K-mer ngắn xuất hiện ngẫu nhiên thường xuyên hơn, nên các đoạn lặp và trình tự không liên quan dễ trùng nhau; k-mer dài đặc hiệu hơn, nhưng một lỗi giải trình tự sẽ phá hủy mọi k-mer bắc qua vị trí đó. Đây là lý do bước sửa lỗi và bước lắp ráp thường dùng giá trị khác nhau, và một số pipeline chạy nhiều giá trị. KmerGenie chọn k từ phổ k-mer cho lắp ráp, và bản thân phổ này được dùng để ước lượng kích thước hệ gen và mức dị hợp.

Bộ nhớ tăng theo 4^k trong trường hợp xấu nhất, nên k = 31 đã cần một cấu trúc dữ liệu compact thay vì mảng dày.

## Số đếm không nói gì

Số đếm k-mer không phải độ phong phú. Bản sao PCR, lỗi giải trình tự, thiên lệch GC và việc gán không rõ ràng đều làm sai lệch nó, và một k-mer xuất hiện một lần ít nhất cũng có khả năng là lỗi như là trình tự thật. Sự hiện diện của một k-mer không phải sự hiện diện của một gen: một domain dùng chung giữa hai chủng tạo ra các k-mer dùng chung, và bộ phân loại có thể báo sai chủng với độ tin cậy cao.

Chuẩn hóa k-mer loại bỏ thông tin mạch. Downsampling và sketch loại bỏ chi tiết hiếm theo thiết kế. Cả hai không phải khuyết điểm, nhưng một kết quả được báo cáo mà thiếu các lựa chọn đó sẽ dễ bị đọc quá mức.

## Những chi phí cần ghi lại

Các cấu trúc khác nhau ở điều chúng bảo đảm, không chỉ ở tốc độ.

| Cấu trúc | Lưu gì | Ưu điểm | Chi phí chính |
|---|---|---|---|
| Suffix array / FM-index | Toàn bộ thứ tự trình tự | Tra cứu chính xác, không dương tính giả | Chỉ mục lớn, dựng chậm hơn |
| Bảng hash số đếm | k-mer → số đếm | Số đếm chính xác, cập nhật đơn giản | Bộ nhớ tăng nhanh theo k |
| Bloom filter | Bit thành viên | Rất nhỏ, truy vấn nhanh | Có dương tính giả, không có số đếm |
| Sketch MinHash / minimizer | K-mer được lấy mẫu | So sánh quy mô lớn với chi phí thấp | Gần đúng, mất chi tiết hiếm |

*Bảng 1 — Các cấu trúc k-mer thường dùng và điều mỗi cấu trúc phải từ bỏ.*

Dù dùng cấu trúc nào, phần phương pháp cũng nên ghi lại k, việc k-mer có được chuẩn hóa hay không, kích thước downsampling hoặc sketch, công cụ và phiên bản, cùng phiên bản tham chiếu hoặc cơ sở dữ liệu. Những tham số này thay đổi kết quả nhiều hơn phần lớn người đọc kỳ vọng, và nếu thiếu chúng thì kết quả k-mer không thể tái lập hay so sánh với một nghiên cứu khác.

:::info
**Bạn có dữ liệu riêng?** Omicslab chạy chú giải và các phân tích dựa trên mô hình trên dữ liệu riêng. [Liên hệ](/contact) để trao đổi.
:::

## Thực hành

Trình tự chứa motif 16 bp lặp, nên số đếm 15-mer có đáp án rõ: bốn k-mer trội. Đó là tính chất các phương pháp k-mer dựa vào, và cũng là tính chất khiến chi phí bộ nhớ tăng theo số k-mer khác nhau.

![Quy trình: trình tự có motif qua bộ đếm k-mer tới bảng](./imgs/kmer-workflow.svg)

*Hình — Trình tự chung tạo k-mer chung; kích thước bảng chính là chi phí tài nguyên.*

Clone kho mã trước và chạy ví dụ trong thư mục của nó:

```bash
git clone https://github.com/vieomics/solutions.git
cd solutions/kmer-counting
pixi install
pixi run all
```

Các lệnh tương đương bên trong môi trường:

```bash
# tương đương:
python bin/make_example.py --out data/sequence.fa
python bin/count_kmers.py data/sequence.fa --k 15
```

Các dòng đầu dự kiến:

```text
kmer             count
ACGTACGTACGTACG  77
CGTACGTACGTACGT  77
GTACGTACGTACGTA  77
TACGTACGTACGTAC  76
AGCTGATTATGTTCA  1
```

Các số 77 đến từ motif lặp; số 1 từ trình tự ngẫu nhiên. Trên genome thật, cùng bảng đó có hàng triệu dòng, nên công cụ production dùng hash gọn và bộ đếm trên đĩa thay vì `Counter` của Python.

Ví dụ đầy đủ: [kmer-counting](https://github.com/vieomics/solutions/tree/main/kmer-counting).

## Tài liệu tham khảo

- Marçais G, Kingsford C (2011). A fast, lock-free approach for efficient parallel counting of occurrences of k-mers. *Bioinformatics*, 27(6), 764–770. [doi:10.1093/bioinformatics/btr011](https://doi.org/10.1093/bioinformatics/btr011)
- Bray NL, Pimentel H, Melsted P, Pachter L (2016). Near-optimal probabilistic RNA-seq quantification. *Nature Biotechnology*, 34, 525–527. [doi:10.1038/nbt.3519](https://doi.org/10.1038/nbt.3519)
- Wood DE, Lu J, Langmead B (2019). Improved metagenomic analysis with Kraken 2. *Genome Biology*, 20, 257. [doi:10.1186/s13059-019-1891-0](https://doi.org/10.1186/s13059-019-1891-0)
- Chikhi R, Medvedev P (2014). Informed and automated k-mer size selection for genome assembly. *Bioinformatics*, 30(1), 31–37. [doi:10.1093/bioinformatics/btt310](https://doi.org/10.1093/bioinformatics/btt310)
- Ondov BD, Treangen TJ, Melsted P, và cộng sự (2016). Mash: fast genome and metagenome distance estimation using MinHash. *Genome Biology*, 17, 132. [doi:10.1186/s13059-016-0997-x](https://doi.org/10.1186/s13059-016-0997-x)

- Ảnh bìa: [DNA](https://commons.wikimedia.org/wiki/File:Dna-163466.jpg) — PublicDomainPictures, Wikimedia Commons, CC0
