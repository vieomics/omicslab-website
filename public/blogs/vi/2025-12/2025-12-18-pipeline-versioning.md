---
slug: pipeline-versioning
title: "Quản lý phiên bản pipeline phân tích trong production: ghim gì và để mở gì"
description: "Ghi chép thực hành về ba thứ thay đổi bên dưới một pipeline đang chạy — mã workflow, ảnh container và dữ liệu tham chiếu — và cách ghim từng thứ mà không làm đóng băng cải tiến."
authors: [vieomics]
tags: [platform, reproducibility, article]
image: ./imgs/pipeline-versioning-cover.jpg
---

:::info
Một pipeline không phải là một artefact duy nhất. Nó gồm mã workflow, một tập ảnh container, dữ liệu tham chiếu, thiết lập tài nguyên và tham số, và bất kỳ thứ nào trong số đó đều có thể thay đổi giữa hai lần chạy trông giống hệt nhau từ bên ngoài. Phần lớn lỗi tái lập chúng tôi gặp đến từ khoảng trống này chứ không phải từ một script bị thiếu. Ghi chú này mô tả những gì chúng tôi ghim, ở đâu chấp nhận trôi, và làm sao một lần chạy từ năm ngoái vẫn tái lập được hôm nay.
:::

## Ba thứ thay đổi bên dưới một pipeline

Mã workflow là lớp nhìn thấy được: một định nghĩa Nextflow hoặc Snakemake, các module và cấu hình của nó. Ảnh container là môi trường phần mềm, và chúng thay đổi mỗi khi người bảo trì thượng nguồn build lại một tag. Dữ liệu tham chiếu và tài nguyên chú giải nằm bên dưới cả hai, và đây là lớp thường bị bỏ trống phiên bản nhất vì chúng lớn và ít khi được sửa.

Một lần chạy ghi lại cả ba, hoặc không ghi lại được thứ nào một cách hữu ích. Một commit hash cho workflow cộng với một tag ảnh có thể thay đổi vẫn để phân tích ở trạng thái không xác định, vì cùng một tag có thể trỏ tới binary khác vào tháng sau.

## Ghim những gì quyết định kết quả

| Artefact | Cần ghi lại | Điều gì trôi nếu để mở |
|---|---|---|
| Mã workflow | Tag phát hành và commit hash | Module và giá trị mặc định đi theo nhánh |
| Ảnh container | Digest (`@sha256:…`), không phải tag | Tag bị build lại tại chỗ |
| Genome tham chiếu | Bản build, nguồn và checksum | Cập nhật chú giải làm thay đổi kết quả gọi |
| Tham số | Toàn bộ file cấu hình, không chỉ diff CLI | Giá trị mặc định đổi giữa các bản phát hành |
| Phiên bản công cụ | Phiên bản bên trong ảnh | Được ghi trong methods nhưng không được thực thi |

*Bảng 1 — Các artefact mà một lần chạy production nên định danh, và lỗi mà mỗi mục ngăn được.*

Digest là thói quen quan trọng. `nf-core/sarek:3.4.0` là một nhãn; `nf-core/sarek@sha256:…` là một đối tượng cố định. Ghim bằng digest không tốn gì lúc chạy và loại bỏ hẳn một nhóm trao đổi kiểu "tháng Ba nó vẫn chạy được".

## Dữ liệu tham chiếu cũng là một phụ thuộc

Các bản build genome và bộ chú giải được sửa đổi. Mô hình gen có thêm transcript, bộ lọc nhiễm được cập nhật, và một biến thể từng được báo là liên gen có thể nằm trong một transcript sau khi phát hành chú giải mới. Không điều nào trong số này hiện ra trong diff của workflow.

Chúng tôi coi bộ tham chiếu là đầu vào có phiên bản kèm checksum, lưu cùng bản ghi của lần chạy. Khi pipeline hỗ trợ một genome có tên từ một bộ như iGenomes, tên bộ chỉ là điểm bắt đầu; checksum của các file thực sự được dùng mới là thứ chúng tôi lưu trữ.

## Kiểm soát thay đổi mà không đóng băng tiến độ

Ghim mọi thứ vĩnh viễn là kiểu thất bại ngược lại: nhóm ngừng nâng cấp và thừa hưởng một container build từ ba năm trước. Cách đã hiệu quả với chúng tôi là một số nhỏ phiên bản được thăng cấp. Bản phát hành thượng nguồn được kiểm thử trên bộ dữ liệu tham chiếu, bản đạt được thăng làm mặc định hiện hành và được ghi lại, còn bản trước vẫn sẵn có để các dự án đang chạy kết thúc trên phiên bản chúng đã bắt đầu.

Cờ revision và cache resume của Nextflow làm việc này khả thi. `-r 3.4.0` chọn một bản phát hành workflow, `-resume` dùng lại các tác vụ đã xong từ cùng đầu vào, và khóa cache gồm cả container lẫn tham số, nên khi ảnh đổi thì đúng các bước bị ảnh hưởng bị vô hiệu hóa thay vì toàn bộ lần chạy.

## Rollback phải được thực hành

Một cơ chế phiên bản chỉ có thật nếu đã có ít nhất một lần rollback được thực hiện. Chúng tôi giữ một mẫu lưu trữ cho mỗi pipeline và chạy lại nó trên phiên bản trước như một phần của mỗi lần nâng cấp, qua đó biết được dữ liệu tham chiếu và ảnh cũ còn lấy được hay không. Registry dọn bớt; chính sách lưu trữ hết hạn. Một số phiên bản trỏ tới ảnh đã bị xóa chỉ là một tuyên bố, không phải một năng lực.

## Trên nền tảng

Các lần chạy trên Omicslab ghi lại bản phát hành workflow, digest của ảnh và checksum của tham chiếu cho từng job, và danh mục pipeline công bố phiên bản đã thăng cấp thay vì một nhánh đang chuyển động. Chạy lại một phân tích đã lưu trữ dùng đúng các định danh đó, và đây là điều làm cho một mục methods còn kiểm tra được sau nhiều tháng.

:::info
**Đang chạy production?** Omicslab vận hành pipeline GPU và CPU với phiên bản ghim và ước tính chi phí. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Sandve và cộng sự (2013), *PLOS Computational Biology* — [doi:10.1371/journal.pcbi.1003285](https://doi.org/10.1371/journal.pcbi.1003285)
- Kurtzer và cộng sự (2017), *PLOS ONE* — [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
- da Veiga Leprevost và cộng sự (2017), *Bioinformatics* — [doi:10.1093/bioinformatics/btx192](https://doi.org/10.1093/bioinformatics/btx192)
- Di Tommaso và cộng sự (2017), *Nature Biotechnology* — [doi:10.1038/nbt.3820](https://doi.org/10.1038/nbt.3820)
- Ewels và cộng sự (2020), *Nature Biotechnology* — [doi:10.1038/s41587-020-0439-x](https://doi.org/10.1038/s41587-020-0439-x)
