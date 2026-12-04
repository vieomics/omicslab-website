---
slug: container-registries
title: "Chọn container registry cho bioinformatics"
description: "Container image là một chồng lớp hệ thống tệp, còn registry là nơi lưu và phân phối các lớp đó theo tag hoặc digest. Bài viết đi theo một image từ lúc build đến lúc pull và chạy, cùng những chi tiết quyết định pipeline còn chạy được vào năm sau hay không."
tags: [nextflow, HPC, article]
authors: [vieomics]
image: ./imgs/container-registries-cover.jpg
updated: 2026-12-05
citations:
  - "https://doi.org/10.1371/journal.pone.0177459"
  - "https://doi.org/10.1093/bioinformatics/btx192"
  - "https://doi.org/10.1145/2723872.2723882"
  - "https://doi.org/10.1371/journal.pcbi.1008316"
  - "https://github.com/opencontainers/distribution-spec"
  - "https://github.com/opencontainers/image-spec"
---

:::info
Container image đóng gói ứng dụng và mọi thứ cần để chạy nó vào một tập tệp kín. Registry lưu các tệp đó dưới dạng lớp và phân phối theo tên, tag hoặc digest. Image chỉ hữu ích khi một máy khác còn kéo được nó: một image không kéo được, hoặc một tag đã bị trỏ sang chỗ khác, làm pipeline hỏng ngay cả khi mã workflow không đổi. Việc chọn registry chủ yếu liên quan đến truy cập, truyền dữ liệu và thời hạn lưu, không phải tính năng.
:::

## Container image là một chồng tệp

Container image không phải máy ảo và cũng không phải tiến trình đang chạy. Đó là một tập tệp: ứng dụng, các thư viện mà ứng dụng liên kết, trình thông dịch hoặc runtime thực thi nó, và các công cụ hệ thống mà nó cần. Một bản ghi metadata ngắn ghi lệnh khởi chạy, biến môi trường và thư mục làm việc; phần còn lại do các tệp đảm nhận.

Tập tệp được lưu thành một chồng lớp. Mỗi lớp là một diff của hệ thống tệp — những tệp mà một bước build thêm, sửa hoặc xóa — và mỗi lớp được định danh bằng digest nội dung. Các lớp được chia sẻ giữa các image: khi hai image cùng dựa trên một base, registry chỉ lưu base đó một lần và cả hai manifest cùng trỏ tới. Khi chạy, các lớp được ghép thành một hệ thống tệp chỉ đọc, với một lớp ghi được ở trên cho những gì tiến trình ghi ra.

Vì các lớp được định danh theo nội dung, một image có thể được gọi tên mà không mơ hồ. Một digest trả về đúng các byte đó; tag chỉ là nhãn trỏ tới chúng, và nhãn có thể được gán lại.

## Một image có thể chứa cả một chồng phần mềm

Một image có thể chứa một công cụ nhỏ hoặc cả một môi trường hoàn chỉnh: FastQC, MultiQC, Nextflow, một bản cài R và một môi trường Python với các gói được ghim phiên bản có thể được đóng gói cùng nhau, tất cả ở phiên bản được chọn lúc build. Máy chủ chỉ cung cấp container runtime và CPU hoặc GPU; máy chủ không cài FastQC, R hay Python và không phải giải quyết phụ thuộc của chúng. Nâng cấp gói hệ thống trên máy chủ không làm thay đổi những gì chạy bên trong image.

Đây cũng là lý do kích thước image quan trọng. Các lớp được cache theo digest, nên một node đã có base image chỉ tải những lớp còn thiếu. Lần chạy thứ hai của cùng pipeline trên cùng node thường truyền rất ít dữ liệu, trong khi lần đầu trên một node chưa có cache có thể truyền vài gigabyte.

## Push, pull, run

Registry là dịch vụ lưu image và phân phối theo tên. Tên là đường dẫn repository, có thể kèm tag (`fastqc:0.12.1`) hoặc digest. Máy build push những lớp mà registry chưa có; một máy khác pull manifest rồi pull những lớp còn thiếu. Cả hai chiều dùng cùng một HTTP API, được Open Container Initiative mô tả trong distribution specification.

![Sơ đồ: các lớp của image ở bên trái, registry ở giữa, pull và run trên một node tính toán, cùng làn dưới là bucket S3 công khai của Omicslab](./imgs/container-image-registry-pull.svg)

*Hình 1 — Diagram: Omicslab. Image được push lên registry dưới dạng các lớp, được pull theo digest và chạy mà không cài gì trên máy chủ; các image phổ biến cũng có thể được lấy ẩn danh từ bucket công khai. Sơ đồ gốc.*

Chạy cùng một digest trên máy khác sẽ thực thi đúng các byte đó. Điều này không đồng nghĩa với tái lập: image cố định phần mềm, nhưng dữ liệu đầu vào, tham số và dòng lệnh vẫn phải được ghi lại, và một image không thể làm kết quả trở nên đúng. Điều mà digest loại bỏ là một nguồn trôi lệch phổ biến — một công cụ âm thầm đổi phiên bản giữa hai lần chạy.

## Tag thay đổi, digest thì không

Một tag như `quay.io/biocontainers/fastqc:0.12.1` là nhãn có thể được gán lại. Digest như `sha256:…` định danh manifest theo nội dung, nên cùng digest trả về cùng các lớp. Tag thuận tiện để đọc và tìm phiên bản; digest là thứ nên đưa vào cấu hình production. Khi workflow ghim digest và digest biến mất khỏi registry, lỗi hiện ra ngay thay vì âm thầm đổi sang phiên bản công cụ khác.

## Vì sao pull không phải lúc nào cũng dễ

Registry thường yêu cầu tài khoản hoặc token, kể cả với image cho phép đọc công khai. Lượt pull ẩn danh thường bị giới hạn số lần, băng thông và lưu lượng ra có thể bị tính phí, và registry có thể nằm xa vùng tính toán, làm tăng độ trễ cho mọi node chưa có cache. Tag có thể bị trỏ sang image khác hoặc bị xóa, nên một pipeline đã pull `latest` một năm trước có thể hôm nay pull về image khác, hoặc không pull được gì.

## Registry công khai, riêng tư và nội bộ

Docker Hub là mặc định của nhiều image và áp giới hạn số lần kéo cho người dùng ẩn danh. Quay lưu dự án BioContainers và nhiều image nf-core. GitHub Container Registry và registry của nhà cung cấp cloud thuận tiện khi mã đã nằm trong cùng tài khoản. Registry công khai phù hợp với công cụ mở và dữ liệu mở, nhưng một cụm khởi động hai trăm tác vụ cùng lúc có thể dùng hết hạn mức và làm job lỗi vì lý do không liên quan đến phân tích.

Registry riêng tư thêm xác thực, phân quyền theo dự án, log kiểm toán và quy tắc lưu trữ. Registry nội bộ giữ image gần các node tính toán, giảm lưu lượng ra ngoài và thời gian kéo. Cả hai không thay thế được sao lưu: registry là một dịch vụ, và dự án đôi khi bị xóa hoặc đổi tên. Với một phòng lab, mức tối thiểu là registry có lưu trữ dài hạn, có người chịu trách nhiệm được ghi rõ, và token có thể xoay vòng mà không làm hỏng các workflow.

## Truyền dữ liệu, mirror và tệp SIF

Kích thước image ảnh hưởng thời gian khởi động trên từng node. Một image vài gigabyte được một job array kéo về có thể chiếm phần lớn thời gian chạy. Các lớp dùng chung giúp ích, và mirror hoặc proxy cache nội bộ giảm việc truyền lặp lại. Apptainer và Singularity có thể kéo image Docker rồi chuyển thành một tệp SIF, thuận tiện trên hệ thống tệp dùng chung nhưng thêm một bước chuyển đổi cần được ghi lại. Dịch vụ build theo yêu cầu như Wave bớt được phần bảo trì image, đổi lại phụ thuộc thêm một dịch vụ bên ngoài.

## Nguồn gốc và kiến trúc

Một tag có thể trỏ đến manifest khác nhau cho amd64 và arm64. Nếu cụm trộn kiến trúc, cần ghim cả nền tảng lẫn digest, nếu không cùng một cấu hình có thể kéo về image khác. Chữ ký và software bill of materials ngày càng phổ biến, hữu ích khi cần truy image về kho mã nguồn và bản build. Chúng không thay thế digest, và chữ ký cho biết ai build image, không cho biết công cụ có đúng hay không.

## Một bucket công khai cho các image phổ biến

Omicslab giữ bản sao của những image thường dùng trong một bucket S3 công khai, để workflow có thể lấy đúng các tệp đó mà không cần tài khoản Docker Hub hay phải kéo qua một đường truyền bên ngoài chậm. Bucket cho phép đọc ẩn danh:

```bash
aws s3 ls --no-sign-request s3://omicslab/data/images/ --endpoint-url https://s3-hcm-r2.s3cloud.vn
```

- `--no-sign-request` báo cho AWS CLI không gửi chữ ký nào. Yêu cầu là ẩn danh: không cần tài khoản AWS, không cần access key.
- `s3://omicslab/data/images/` là prefix chứa các tệp image.
- `--endpoint-url https://s3-hcm-r2.s3cloud.vn` trỏ CLI tới endpoint tương thích S3 ở Thành phố Hồ Chí Minh thay vì endpoint mặc định của AWS.

Đây là quyền đọc công khai, không phải registry riêng tư. Bất kỳ ai truy cập được endpoint đều có thể liệt kê prefix đó và tải về những gì có trong đó, và không có bước xác thực nào kiểm tra người hỏi là ai. Bucket được duy trì cho các image thường dùng chứ không phải một registry đa dụng; không có bảo đảm về băng thông hay thời gian một object còn tồn tại, và object có thể được thêm, thay thế hoặc gỡ bỏ. Danh sách liệt kê ở trên là nguồn thông tin đáng tin về những gì đang có tại thời điểm chạy lệnh. Với một workflow phải còn tái lập được sau nhiều năm, digest và vị trí đã kéo image vẫn cần được ghi trong phần phương pháp, bên cạnh phiên bản công cụ.

## Danh sách kiểm tra trước khi chọn

Danh sách kiểm tra hỏi registry có hỗ trợ image OCI không, xác thực trên node tính toán hoạt động thế nào, giới hạn kéo và chi phí lưu lượng ra sao, dữ liệu được lưu ở đâu, image được giữ bao lâu, và có thể xuất image nếu dịch vụ đóng cửa hay không. Với pipeline sẽ được trích dẫn trong bài báo, digest và URL registry cũng được ghi trong phần phương pháp, không chỉ phiên bản công cụ.

| Loại registry | Phù hợp với | Hạn chế chính |
|---|---|---|
| Công khai (Docker Hub, Quay) | Công cụ mở và pipeline dùng chung | Giới hạn số lần kéo, tag có thể đổi |
| Nhà cung cấp cloud | Nhóm đã dùng cloud đó | Chi phí lưu lượng và gắn với tài khoản |
| Nội bộ | Cụm lớn và dữ liệu riêng | Tự bảo trì và sao lưu |
| Mirror nội bộ | Kéo lặp lại trên nhiều node | Dung lượng và đồng bộ |

*Bảng 1 — Các loại registry và ràng buộc quan trọng nhất của mỗi loại.*

## Trên nền tảng

Cấu hình pipeline nf-core gán container cho từng module, và [trang pipeline nf-core](https://nf-co.re/pipelines) cho thấy lượt chạy sẽ kéo những image nào. Omicslab ghim các image đó bằng digest cho từng lượt chạy và ghi digest vào manifest, để lần chạy lại sau này không phụ thuộc vào việc tag còn trỏ đúng chỗ hay không. Các image thường dùng cũng được liệt kê trong bucket mô tả ở trên, nên digest mà workflow cần có thể kiểm tra trước khi lượt chạy bắt đầu.

:::info
**Chạy pipeline ở quy mô lớn?** Omicslab vận hành lượt chạy CPU và GPU với phiên bản và manifest được ghim. [Liên hệ](/contact) để trao đổi.
:::

## Tài liệu tham khảo

- Kurtzer GM, Sochat V, Bauer MW (2017), *PLoS One* 12(5):e0177459 — [doi:10.1371/journal.pone.0177459](https://doi.org/10.1371/journal.pone.0177459)
- da Veiga Leprevost F và cộng sự (2017), *Bioinformatics* 33(16):2580–2582 — [doi:10.1093/bioinformatics/btx192](https://doi.org/10.1093/bioinformatics/btx192)
- Boettiger C (2015), *ACM SIGOPS Operating Systems Review* 49(1):71–79 — [doi:10.1145/2723872.2723882](https://doi.org/10.1145/2723872.2723882)
- Nüst D, Eglen SJ và cộng sự (2020), *PLoS Computational Biology* 16(11):e1008316 — [doi:10.1371/journal.pcbi.1008316](https://doi.org/10.1371/journal.pcbi.1008316)
- Open Container Initiative, Distribution specification — [github.com/opencontainers/distribution-spec](https://github.com/opencontainers/distribution-spec)
- Open Container Initiative, Image specification — [github.com/opencontainers/image-spec](https://github.com/opencontainers/image-spec)
