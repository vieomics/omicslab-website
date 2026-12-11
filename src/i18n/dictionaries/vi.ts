import { TextSegment } from "../types";
import type { Dictionary } from "./en";
import { policiesVi } from "./policies/vi";
import { guideVi } from "./guides/vi";

const subscription = {
  subtitle: "Gói sử dụng",
  title: "Bốn gói, từ cá nhân đến doanh nghiệp",
  paragraph:
    "Giới hạn — workspace, thành viên và số job chạy đồng thời — tăng theo gói, trong khi tính toán và lưu trữ vẫn tính theo mức sử dụng.",
  tiers: [
    {
      name: "Individual",
      highlight: "Cá nhân & người tự học",
      price: "100.000 VND",
      period: "/tháng",
      features: [
        "1 workspace",
        "1 thành viên tổ chức, 1 thành viên mỗi workspace",
        "1 job Studio và 1 job phân tích chạy đồng thời",
        "SLA hỗ trợ: phản hồi trong 7 ngày làm việc",
        "Lưu trữ tính theo dung lượng dùng",
        "Đầy đủ tính năng của nền tảng",
      ],
      cta: "Đăng ký gói Individual",
      ctaHref: "https://platform.omicslab.io",
    },
    {
      name: "Lite",
      highlight: "Cá nhân & nhóm nhỏ",
      price: "1.000.000 VND",
      period: "/tháng",
      features: [
        "Tối đa 2 workspace",
        "1 thành viên tổ chức, 3 thành viên mỗi workspace",
        "5 job Studio và 5 job phân tích chạy đồng thời",
        "LIMS đi kèm theo mặc định",
        "SLA hỗ trợ: phản hồi trong 24 giờ ngày làm việc",
        "Lưu trữ tính theo dung lượng dùng",
        "Đầy đủ tính năng của nền tảng",
      ],
      cta: "Đăng ký gói Lite",
      ctaHref: "https://platform.omicslab.io",
    },
    {
      name: "Pro",
      highlight: "Phổ biến nhất",
      price: "10.000.000 VND",
      period: "/tháng",
      features: [
        "Tối đa 20 workspace",
        "10 thành viên tổ chức, 30 thành viên mỗi workspace",
        "50 job Studio và 50 job phân tích chạy đồng thời",
        "LIMS đi kèm theo mặc định",
        "SLA hỗ trợ: phản hồi trong 24 giờ ngày làm việc",
        "Lưu trữ tính theo dung lượng dùng",
        "Đầy đủ tính năng của nền tảng",
      ],
      cta: "Đăng ký gói Pro",
      ctaHref: "https://platform.omicslab.io",
    },
    {
      name: "Business",
      highlight: "Tùy biến theo yêu cầu",
      price: "Tùy chỉnh",
      period: "theo yêu cầu",
      features: [
        "Giới hạn tùy chỉnh theo quy mô doanh nghiệp",
        "Triển khai tại chỗ hoặc môi trường riêng (air-gapped)",
        "Tích hợp LIMS và plugin theo yêu cầu",
        "Hỗ trợ ưu tiên — hợp đồng và SLA thương lượng riêng",
        "Báo giá riêng cho từng dự án",
      ],
      cta: "Liên hệ tư vấn",
      ctaHref: "/contact",
    },
  ],
};

const topup = {
  subtitle: "Nạp tiền (top-up)",
  title: "Trả phí cho những gì bạn dùng",
  paragraph:
    "Nạp vào ví của tổ chức và dùng cho tính toán, lưu trữ cùng phí nền tảng khi áp dụng. Phí nền tảng hiện là 0 VND/giờ đến hết ngày 31/12/2026.",
  lines: [
    [
      { strong: "Nạp tiền:" },
      {
        text: " Nạp vào ví tổ chức qua SePay/VietQR. Số dư dùng cho tính toán, lưu trữ và phí nền tảng — hóa đơn nạp tiền chịu VAT 10%, gói sử dụng 0%.",
      },
    ],
    [
      { strong: "Lưu trữ:" },
      { text: " 500 VND/GB mỗi tháng, trừ hàng tháng vào số dư tổ chức." },
    ],
    [
      { strong: "Điện toán:" },
      {
        text: " 8.868 VND/giờ cho cấu hình 16 CPU / 32 GB RAM trên GreenNode.",
      },
    ],
    [
      { strong: "Phí nền tảng:" },
      {
        text: " 0 VND/giờ đến hết ngày 31/12/2026 (thông thường 1.000 VND/giờ) trong lúc job chạy — áp dụng cả với hạ tầng của riêng bạn, chỉ dùng để vận hành và bảo trì nền tảng.",
      },
    ],
    [
      { strong: "Quy trình:" },
      {
        text: " Quy trình cộng đồng như nf-core và bacass miễn phí — bạn chỉ trả chi phí tính toán và lưu trữ. Quy trình OmicsLab tùy chỉnh được xây theo yêu cầu và tính theo mẫu, từ 100.000 VND/mẫu.",
      },
    ],
  ] as TextSegment[][],
  storage: {
    title: "Lưu trữ đối tượng (Marketplace)",
    specs: [
      { label: "Dung lượng lưu trữ", value: "Không giới hạn" },
      { label: "Tốc độ tải xuống", value: "10 Gbps" },
      { label: "HTTP GET/HEAD", value: "5000 req/s" },
      { label: "Chuyển dữ liệu", value: "Không giới hạn" },
      { label: "Cách tính phí", value: "Pay as you go" },
      { label: "Giá lưu trữ", value: "500 VND/GB mỗi tháng" },
    ],
  },
};

const usageCosts = {
  title: "Chi phí sử dụng nền tảng",
  items: [
    [
      { strong: "Phí nền tảng:" },
      {
        text: " 0 VND/giờ đến hết ngày 31/12/2026 (thông thường 1.000 VND/giờ) trong lúc job chạy.",
      },
    ],
    [
      { strong: "Chi phí compute:" },
      {
        text: " Tùy thuộc vào phân tích và nhà cung cấp hạ tầng. Chi phí được xác định theo bảng giá công khai của nhà cung cấp tương ứng.",
      },
    ],
    [
      { strong: "Chi phí lưu trữ (S3):" },
      {
        text: " Tính theo bảng giá của nhà cung cấp lưu trữ được khách hàng lựa chọn, căn cứ vào dung lượng, thời gian lưu trữ và các khoản phí liên quan (nếu có).",
      },
    ],
  ] as TextSegment[][],
  note: "Chi phí compute và lưu trữ tách biệt với phí nền tảng. Phí nền tảng là 0 VND/giờ đến hết ngày 31/12/2026; mức thông thường là 1.000 VND/giờ. Khách hàng có thể xem bảng giá của nhà cung cấp tương ứng trước khi sử dụng. Giá áp dụng và tổng chi phí dự kiến sẽ được xác định theo cấu hình và dịch vụ thực tế được lựa chọn.",
};

export const vi: Dictionary = {
  site: {
    name: "Omicslab",
    tagline: "OMICS x AI",
    legalName: "CÔNG TY TNHH VIEOMICS",
    address:
      "Số 10 Sông Thao, Phường Tân Sơn Hòa, Thành phố Hồ Chí Minh, Việt Nam",
    taxLabel: "Mã số thuế",
    taxId: "0319713358",
    phoneLabel: "Điện thoại",
    phone: "(+84) 364002059",
    zalo: "0364 002 059",
    zaloHref: "https://zalo.me/0364002059",
  },
  nav: {
    home: "Trang chủ",
    about: "Giới thiệu",
    contact: "Liên hệ",
    guide: "Hướng dẫn",
    guideWritten: "Tài liệu hướng dẫn",
    guideVideos: "Video hướng dẫn",
    solutions: "Giải pháp",
    bioinformaticsServices: "Dịch vụ tin sinh học",
    bioinformaticsGuide: "Tin sinh học là gì?",
    dataPlatform: "Nền tảng Omicslab",
    metagenomics: "Metagenomics",
    methylation: "DNA methylation",
    variants: "Biến thể",
    blog: "Blog",
    blogHowTos: "Hướng dẫn",
    blogArticles: "Bài viết",
    blogFundamentals: "Fundamentals",
    blogProducts: "Sản phẩm",
    docs: "Tài liệu",
    mobileMenu: "Menu di động",
    languageSwitcher: "Chuyển ngôn ngữ",
    switchTo: "English",
  },
  footer: {
    copyright: "© 2026 Omicslab. Bảo lưu mọi quyền.",
    platform: "Nền tảng Omicslab",
    productOf: "Sản phẩm của",
    legalLabel: "Pháp lý",
    privacy: "Chính sách bảo mật",
    terms: "Điều khoản Dịch vụ",
  },
  policies: policiesVi,
  guide: guideVi,
  cookieConsent: {
    title: "Phân tích lưu lượng truy cập",
    message:
      "Trang web này dùng cookie của Google Analytics để hiểu khách truy cập sử dụng trang như thế nào. Cookie chỉ được bật sau khi bạn bấm Chấp nhận; nếu bạn từ chối, Google Analytics sẽ không được tải và không cookie nào được tạo. Việc từ chối không ảnh hưởng đến khả năng xem trang của bạn.",
    accept: "Chấp nhận",
    decline: "Từ chối",
  },
  common: {
    comingSoon: "Sắp ra mắt",
    clear: "Xóa",
    tags: "Thẻ",
    share: "Chia sẻ",
    shareFacebook: "Chia sẻ lên Facebook",
    shareLinkedIn: "Chia sẻ lên LinkedIn",
    home: "Trang chủ",
    all: "Tất cả",
    noPosts: "Không tìm thấy bài viết phù hợp với tiêu chí của bạn.",
    noBlogs: "Không tìm thấy bài viết nào.",
    readMore: "Đọc thêm",
    recentArticles: "Bài viết gần đây",
    relatedArticles: "Bài viết liên quan",
    browseAllArticles: "Xem tất cả bài viết",
    breadcrumb: "Đường dẫn",
    aboutAuthor: "Về tác giả",
    googleScholar: "Google Scholar",
    linkedin: "LinkedIn",
    github: "GitHub",
    tableOfContents: "Mục lục",
    copy: "Sao chép",
    copied: "Đã sao chép!",
    noDate: "Không có ngày",
    anonymous: "Ẩn danh",
    scrollToTop: "cuộn lên đầu trang",
    zaloLabel: "Nhắn Zalo",
    zaloAria: "Nhắn tin với Omicslab qua Zalo",
    viewOnGitHub: "Xem trên GitHub",
    contactUs: "Liên hệ với chúng tôi",
    readInOtherLanguage: "Đọc bằng tiếng Anh",
  },
  authors: {
    vieomics: { title: "Founder @ Vieomics" },
  },
  home: {
    hero: {
      title: "Dịch vụ tin sinh học dry-lab toàn diện",
      paragraph:
        "Một nền tảng cho toàn bộ dry-lab của bạn: quản lý người dùng, dữ liệu, công cụ và hạ tầng tính toán trong cùng một nơi. Omicslab chạy trên mọi cloud, tối ưu cho các nhà cung cấp Việt Nam đã được tích hợp sẵn như CloudFly và GreenNode với dịch vụ PAYG. Đồng thời hỗ trợ các cụm máy tính hiệu năng cao SLURM của bạn. Đã có hệ thống sẵn, chúng tôi hỗ trợ tích hợp thay vì thay thế hoàn toàn hệ thống hiện có, giúp mở rộng khả năng tính toán của bạn khi cần.",
      primaryCta: "Bắt đầu trên Omicslab",
      secondaryCta: "Đọc tài liệu",
    },
    services: {
      subtitle: "Nền tảng & Dịch vụ",
      title: "Toàn bộ dry-lab trên một nền tảng",
      paragraph:
        "Quản lý người dùng, dữ liệu, công cụ và hạ tầng tính toán trên một nền tảng tin sinh học, với phương án triển khai phù hợp hạ tầng hiện có và dịch vụ chuyên môn cho yêu cầu riêng.",
      items: [
        {
          title: "Quản lý người dùng, dữ liệu, công cụ và tính toán",
          paragraph:
            "Giám sát toàn diện phân quyền và hoạt động của hệ thống phân tích. Người quản lý tạo tổ chức, không gian làm việc và quản trị người dùng, tài nguyên. Chuyên viên phân tích nhận tài nguyên, tự xây dựng công cụ hoặc dùng công cụ sẵn có (nf-core) để phân tích dữ liệu, trả kết quả và xem kết quả ngay trên nền tảng. Mọi thao tác với dữ liệu đều được ghi lại và kiểm tra, đảm bảo truy xuất và sử dụng dữ liệu an toàn.",
          cta: "Mở nền tảng",
        },
        {
          title: "Tích hợp hạ tầng của bạn",
          paragraph:
            "Tự vận hành nền tảng ngay tại chỗ, kết nối cụm HPC Slurm của riêng bạn và mang các quy trình hiện có vào với công sức tối thiểu. Dữ liệu được lưu trữ theo dung lượng — bạn chỉ trả phí cho gói lưu trữ đã chọn.",
          cta: "Tài liệu triển khai",
        },
        {
          title: "Trả phí và chạy, trọn gói",
          paragraph:
            "Mọi thứ đã sẵn sàng: đăng nhập, chọn một quy trình nf-core như rnaseq hoặc sarek, thiết lập tham số và tài nguyên rồi bấm chạy — tính toán trên CloudFly hoặc GreenNode, lưu trữ, và kết quả trả về ngay trên nền tảng. Hệ thống tối ưu cho Nextflow và nf-core nhưng không giới hạn ở đó; bên cạnh Studio như RStudio, JupyterLab và VS Code, nền tảng còn chạy được mọi ứng dụng web triển khai bằng Docker.",
          cta: "Đọc tài liệu",
        },
        {
          title: "Dịch vụ tin sinh học theo dự án",
          paragraph:
            "Bạn đã có cụm HPC Slurm và hệ thống lưu trữ tương thích S3, muốn mở rộng dịch vụ sản xuất mà không phải gỡ bỏ cụm hiện có — nền tảng tích hợp vào hạ tầng sẵn có, cho phép một phần cụm chuyển sang vai trò phát triển, phần còn lại mở rộng cho sản xuất. Các bộ dữ liệu nhạy cảm như NIPT (dữ liệu bộ gen người) chỉ được xử lý trong mô hình tự vận hành (self-hosted) chạy hoàn toàn trên hạ tầng của chính bạn, nơi dữ liệu ở lại trong môi trường của bạn: nền tảng giúp tải lên, lưu trữ dữ liệu, tạo mẫu kèm quản lý cohort và tự động kích hoạt các quy trình đã cấu hình sẵn ở quy mô lớn (qua tính năng mini LIMS). Kiến trúc plugin cho phép tích hợp toàn bộ chức năng LIMS khi cần xử lý dữ liệu nhạy cảm.",
          cta: "Liên hệ với chúng tôi",
        },
      ],
    },
    howItWorks: {
      subtitle: "Cách hoạt động",
      title: "Quy trình toàn diện trên nền tảng",
      paragraph:
        "Từ khi tạo tổ chức đến khi có kết quả — mọi bước diễn ra trên cùng một nền tảng.",
      steps: [
        {
          title: "Tạo tổ chức",
          paragraph:
            "Thiết lập tổ chức, mời thành viên và kích hoạt giấy phép bằng cách thanh toán phí gói sử dụng.",
        },
        {
          title: "Thêm hạ tầng và lưu trữ",
          paragraph:
            "Cloud và HPC đã được cấu hình sẵn, sẵn sàng để chạy — bạn chỉ cần chọn CloudFly, GreenNode hoặc một cụm Slurm và trả phí theo mức sử dụng, không cần cấu hình gì thêm. Đã có máy tính và lưu trữ tương thích S3 của riêng bạn? Chỉ cần kết nối.",
        },
        {
          title: "Chọn dữ liệu đầu vào",
          paragraph:
            "Chọn các tệp cần phân tích ngay trên trình duyệt dữ liệu — tải lên hoặc lấy từ hạ tầng sẵn có của bạn.",
        },
        {
          title: "Chọn quy trình và chạy",
          paragraph:
            "Chạy Nextflow và nf-core, hoặc bất kỳ quy trình nào có schema được cấu hình sẵn (bash, Snakemake và nhiều hơn nữa) — tham số, tài nguyên, log và kết quả đều được quản lý toàn diện trên nền tảng.",
        },
      ],
      noteLabel: "Lưu ý",
      note: "Dùng hạ tầng của riêng bạn? Phí nền tảng là 0 VND/giờ đến hết ngày 31/12/2026 (thông thường 1.000 VND/giờ); chi phí compute và lưu trữ do nhà cung cấp của bạn thu.",
    },
    platforms: {
      subtitle: "Tương thích với",
      title: "Cloud, quy trình và công cụ bạn đang dùng",
      paragraph:
        "Được thiết kế để hoạt động với mọi cloud và mọi hình thức lưu trữ, Omicslab ưu tiên tối ưu cho các nhà cung cấp Việt Nam — CloudFly và GreenNode — để bạn có thể giữ dữ liệu nghiên cứu trong nước và việc xử lý dữ liệu phù hợp với Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15) cùng Nghị định 356/2025/NĐ-CP, văn bản kế thừa Nghị định 13/2023/NĐ-CP.",
      items: [
        {
          title: "CloudFly",
          detail: "Cloud Việt Nam — Hà Nội, Đà Nẵng, TP.HCM",
        },
        { title: "GreenNode", detail: "Greennode (VNG Cloud) - TP.HCM" },
        { title: "Slurm HPC", detail: "Cụm riêng của bạn, kết nối qua SDK" },
        {
          title: "Nextflow",
          detail:
            "Chủ yếu Nextflow & nf-core, nhưng không giới hạn, mở rộng dễ dàng với bash, Snakemake, vv",
        },
        {
          title: "Lưu trữ",
          detail:
            "Lưu trữ đối tượng tương thích S3 — mua theo gói dung lượng hoặc dùng của riêng bạn",
        },
        {
          title: "Studio",
          detail:
            "Galaxy, Streamlit, RStudio, vv — hoặc mọi ứng dụng web Docker",
        },
      ],
    },
    customers: {
      subtitle: "Khách hàng",
      title: "Các nhóm nghiên cứu đang làm việc với Omicslab",
      paragraph:
        "Dưới đây là một số nhóm nghiên cứu đang làm việc với Omicslab. Chúng tôi chỉ nêu tên những nhóm đã đồng ý được giới thiệu.",
      cta: "Xem trang nhóm nghiên cứu",
      members: [
        {
          initials: "NTD",
          name: "Nguyen Thanh Danh Lab",
          affiliation:
            "Nhóm nghiên cứu T.D. Nguyen, Viện Công nghệ Tiên tiến, Viện Hàn lâm Khoa học và Công nghệ Việt Nam (VAST)",
          location: "TP. Hồ Chí Minh, Việt Nam",
          focus:
            "Hướng nghiên cứu của nhóm gồm tổng hợp và đặc trưng vật liệu lai, cảm biến phát hiện hợp chất độc hại và xúc tác dị thể.",
          link: "https://sites.google.com/view/nguyensresearchgroup/thanh-danh-nguyen",
        },
      ],
    },
    about: {
      title: "Dịch vụ tin sinh học dry-lab toàn diện, phát triển tại Việt Nam",
      paragraph1:
        "Omicslab được phát triển bởi Công ty TNHH Vieomics. Chúng tôi cung cấp dịch vụ dry-lab toàn diện: nền tảng tin sinh học cho người dùng, dữ liệu, công cụ và tính toán, cùng các dịch vụ chuyên môn xoay quanh nó.",
      cta: "Khám phá trên GitHub",
      badge: {
        line1: "Omics",
        line2: "Dịch vụ Dry-Lab",
        line3: "Nền tảng & Chuyên môn",
      },
    },
    cta: {
      title: "Sẵn sàng hiện đại hóa dry-lab của bạn?",
      titleAccent: "Bắt đầu trên Omicslab",
      paragraph:
        "Tạo tài khoản và chạy quy trình đầu tiên, hoặc liên hệ để di chuyển quy trình, thiết lập HPC và trao đổi về dịch vụ tin sinh học tùy chỉnh.",
      button: "Liên hệ hợp tác",
    },
    faq: {
      subtitle: "Câu hỏi thường gặp",
      title: "Giải đáp các câu hỏi thường gặp",
      paragraph:
        "Những câu hỏi chúng tôi nhận được nhiều nhất về nền tảng, hạ tầng và chi phí.",
      items: [
        {
          question: "Omicslab là gì?",
          answer:
            "Omicslab là dịch vụ tin sinh học dry-lab toàn diện: nền tảng giúp bạn quản lý người dùng, dữ liệu, công cụ và hạ tầng tính toán, cộng thêm dịch vụ chuyên môn khi cần phân tích theo yêu cầu. Tạo tổ chức, kết nối hạ tầng, chọn quy trình và chạy — mọi thứ cùng một nơi.",
        },
        {
          question: "Omicslab có hoạt động ngoài Việt Nam không?",
          answer:
            "Hiện tại Vieomics **chỉ vận hành Nền tảng Omicslab tại Việt Nam** và làm việc với **người Việt Nam hoặc người sinh sống tại Việt Nam**, cùng các hợp tác đa quốc gia. Dữ liệu và tính toán do Vieomics cung cấp **được đặt tại Việt Nam**; chúng tôi chưa vận hành Nền tảng ở nước ngoài.",
        },
        {
          question:
            "Tôi đã có quy trình và hạ tầng riêng, có chuyển sang dùng được không?",
          answer:
            "Hoàn toàn được. Bạn vận hành nền tảng tại chỗ hoặc trên cloud riêng, đăng ký cụm HPC Slurm qua SDK, kết nối lưu trữ sẵn có rồi mang quy trình vào dưới dạng kho Git. Không cần viết lại từ đầu — chúng tôi đồng hành cùng bạn ở từng bước.",
        },
        {
          question: "Tôi có thể chạy những quy trình nào?",
          answer:
            "Từ các pipeline nf-core phổ biến như rnaseq, sarek, scrnaseq, chipseq, atacseq, methylseq, ampliseq, mag, taxprofiler và rnafusion, đến quy trình riêng của bạn — chỉ cần repo Git kèm script chạy và schema tham số. Báo cáo MultiQC và Nextflow hiển thị ngay trên trình duyệt, không cần cài thêm công cụ.",
        },
        {
          question: "Nền tảng hỗ trợ những cloud và hạ tầng nào?",
          answer:
            "Omicslab chạy được ở bất cứ đâu bạn cần: mọi cloud, cụm HPC Slurm riêng được đăng ký qua SDK, hoặc triển khai hoàn toàn tại chỗ. Chúng tôi hỗ trợ sẵn CloudFly và GreenNode tại Việt Nam, cùng lưu trữ mua theo gói hoặc mang theo của riêng bạn. Khi bạn chọn hạ tầng đặt tại Việt Nam, việc giữ khối lượng công việc trong nước được thiết kế để hỗ trợ, phù hợp với Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15) và Nghị định 356/2025/NĐ-CP. Môi trường tự vận hành và biệt lập có thể cung cấp theo yêu cầu.",
        },
        {
          question: "Tôi có cần tự chuẩn bị hạ tầng không?",
          answer:
            "Không. Chỉ cần trả phí, bạn nhận ngay tính toán, lưu trữ và thư viện quy trình sẵn sàng để chạy. Đăng ký tại platform.omicslab.io — không cần thẻ tín dụng.",
        },
        {
          question: "Dữ liệu của tôi được lưu ở đâu?",
          answer:
            "Trong dung lượng lưu trữ bạn chọn. Lưu trữ là dịch vụ lưu trữ đối tượng tương thích S3, nên có thể là CloudFly/VNG, bucket riêng của bạn, hoặc Amazon S3 — AWS Hanoi Local Zone đã hoạt động chính thức từ tháng 6 năm 2026, cho phép dữ liệu S3 được lưu tại Việt Nam. Với lưu trữ và tính toán do Vieomics cung cấp, phiên bản theo khu vực được thiết kế để giữ dữ liệu của khách hàng trong lãnh thổ Việt Nam, không chuyển dữ liệu qua biên giới, phù hợp với Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15) và Nghị định 356/2025/NĐ-CP về chuyển dữ liệu xuyên biên giới và đánh giá tác động xử lý dữ liệu. Khi bạn kết nối lưu trữ, cloud hoặc máy chủ của riêng mình (BYOC), vị trí dữ liệu phụ thuộc vào hạ tầng do bạn lựa chọn và vận hành — Vieomics không kiểm soát hay bảo đảm vị trí đó.",
        },
        {
          question: "Chi phí như thế nào?",
          answer:
            "Chi phí phụ thuộc gói, dung lượng lưu trữ và mức sử dụng tính toán. Hãy liên hệ để nhận báo giá — chúng tôi có cả gói trả phí theo mức sử dụng và hợp đồng theo dự án.",
        },
      ],
    },
    blog: {
      subtitle: "Blog của chúng tôi",
      title: "Tin tức mới nhất",
      paragraph:
        "Khám phá các bài viết và giải pháp mới nhất từ OmicsLab, với dịch vụ và giải pháp tin sinh học được thiết kế riêng.",
    },
    contact: {
      subtitle: "Liên hệ",
      title: "Hãy cùng nhau giải quyết các bài toán tin sinh học của bạn.",
      locationLabel: "Địa chỉ",
      emailLabel: "Email",
      email: "contact@omicslab.io",
    },
  },
  aboutPage: {
    title: "Giới thiệu",
    description: "Tìm hiểu thêm về Omicslab và đội ngũ của chúng tôi.",
    whatWeDo: {
      subtitle: "Chúng tôi làm gì",
      title: "Nền tảng và các dịch vụ xung quanh",
      paragraph:
        "Omicslab kết hợp một nền tảng tin sinh học với phần công việc cần thiết để vận hành nó trong phòng thí nghiệm thực tế. Phạm vi hợp tác có thể chỉ gồm nền tảng, một dự án cụ thể, hoặc cả hai.",
      items: [
        {
          title: "Phát triển nền tảng",
          paragraph:
            "Chúng tôi phát triển và vận hành Nền tảng Omicslab: quản lý tổ chức và workspace, danh mục dữ liệu và công cụ, thực thi tác vụ và trình xem kết quả.",
        },
        {
          title: "Tích hợp hạ tầng",
          paragraph:
            "Chúng tôi kết nối cụm HPC Slurm, lưu trữ tương thích S3 và tài khoản cloud sẵn có, hoặc làm việc trong mô hình tự vận hành trên hạ tầng do khách hàng kiểm soát.",
        },
        {
          title: "Dịch vụ chuyên môn",
          paragraph:
            "Chúng tôi phát triển và tích hợp quy trình, hỗ trợ chuyển đổi từ workflow hiện có, và cung cấp đào tạo hoặc hỗ trợ vận hành nền tảng trong phạm vi đã thỏa thuận.",
        },
      ],
    },
    approach: {
      subtitle: "Cách chúng tôi làm việc",
      title: "Bắt đầu từ hệ thống bạn đã có",
      paragraphs: [
        "Phần lớn công việc bắt đầu bằng một buổi trao đổi ngắn: phân tích cần tạo ra kết quả gì, dữ liệu và hạ tầng nào đã có, và quy trình hiện tại đang tắc ở đâu. Mô hình triển khai, ranh giới dữ liệu và trách nhiệm được ghi rõ trước khi bắt đầu.",
        "Khi cụm máy, hệ thống lưu trữ hoặc quy trình hiện có vẫn dùng được, chúng tôi tích hợp thay vì thay thế. Với mô hình tự vận hành và tích hợp, kết quả cần là một hệ thống mà khách hàng có thể tự vận hành và kiểm tra trong môi trường của mình.",
      ],
      links: [
        { label: "Tìm hiểu nền tảng", href: "/solutions/data-platform" },
        {
          label: "Tìm hiểu dịch vụ tin sinh học",
          href: "/dich-vu-tin-sinh-hoc",
        },
        { label: "Đọc hướng dẫn sử dụng", href: "/guide" },
      ],
    },
    team: {
      title: "Đội ngũ của chúng tôi",
      publicationsTitle: "Công bố khoa học",
      members: [
        {
          designation:
            "Founder @ Vieomics | Ex-DNAnexus | Scaling Multi-Omics Infrastructure & AI",
          quote: [
            "Tôi thành lập Vieomics với mong muốn đưa nghiên cứu khoa học vượt ra ngoài khuôn khổ các công bố học thuật, trở thành những công nghệ, sản phẩm và giải pháp có giá trị ứng dụng thực tiễn.",
            "Từng làm việc trong lĩnh vực tin sinh học tại DNAnexus – công ty công nghệ sinh học tính toán hàng đầu thế giới, tôi nhận ra rằng nghiên cứu và phát triển sản phẩm không phải hai con đường tách biệt. Tôi muốn xây dựng tại Việt Nam một hệ sinh thái R&D thực chất, nơi các nhà nghiên cứu và doanh nghiệp có thể tập trung vào chuyên môn, thay vì tiêu tốn thời gian và nguồn lực cho những khâu trung gian như đầu tư hạ tầng, quản trị và vận hành công nghệ.",
            "Quan trọng hơn, những kết quả nghiên cứu không dừng lại ở phòng thí nghiệm hay các công bố khoa học, mà có thể tiếp tục được phát triển, kiểm chứng và triển khai thành sản phẩm ngay trên chính hệ sinh thái Vieomics. Tôi tin rằng công nghệ nên phục vụ nghiên cứu và phát triển sản phẩm, chứ không nên trở thành rào cản của chúng.",
          ],
          quoteAttribution: "Giang Nguyen, Nhà sáng lập Vieomics",
          publications: [
            {
              title:
                "Biogenic fabrication of a gold nanoparticle sensor for detection of Fe³⁺ ions using a smartphone and machine learning",
              authors: "Dang, K.-P. T., Nguyen, T. T.-G., Cao, T.-D., et al.",
              venue: "RSC Advances",
              details: "14(29), 20466–20478",
              year: "2024",
              href: "https://doi.org/10.1039/d4ra03265a",
            },
            {
              title:
                "A novel signature predicts recurrence risk and therapeutic response in breast cancer patients",
              authors: "Tran, Q. H., Than, V. T., Luu, P. L., et al.",
              venue: "International Journal of Cancer",
              details: "148(11), 2848–2856",
              year: "2021",
              href: "https://doi.org/10.1002/ijc.33512",
            },
            {
              title:
                "Predicting the severity of COVID-19 patients using the CD24-CSF1R index in whole blood samples",
              authors: "Thanh, D. N., Nguyen, T. G. T., Le, T. V., et al.",
              venue: "Heliyon",
              details: "9(3), e13945",
              year: "2023",
              href: "https://doi.org/10.1016/j.heliyon.2023.e13945",
            },
            {
              title:
                "Colorimetric detection of ampicillin using a gold nanoparticle–aptamer sensor: Integrating portable readout and smartphone-based online machine learning",
              authors:
                "Nguyen, L.-K.-T., Nguyen, T.-T.-G., Cao, T.-D., et al.",
              venue: "Journal of Environmental Chemical Engineering",
              details: "120935",
              year: "2025",
              href: "https://doi.org/10.1016/j.jece.2025.120935",
            },
            {
              title:
                "Identification of GRB10 Expression as a Novel Blood Biomarker for Prognosis of COVID-19 Severity",
              authors: "Truong, N. M., Nguyen, T. T. G., Vo, U., et al.",
              venue:
                "International Conference on the Development of Biomedical Engineering in Vietnam (BME9)",
              details: "IFMBE Proceedings, 917–929",
              year: "2022",
              href: "https://doi.org/10.1007/978-3-031-44630-6_73",
            },
          ],
        },
      ],
    },
  },
  contactPage: {
    subtitle: "Trước khi gửi tin nhắn",
    title: "Một tin nhắn ngắn với các thông tin chính là đủ",
    paragraph:
      "Chúng tôi đọc mọi tin nhắn. Để phản hồi hữu ích, các điểm dưới đây thường là đủ; nếu còn thiếu, chúng tôi sẽ hỏi thêm.",
    items: [
      {
        title: "Mục tiêu phân tích",
        paragraph:
          "Phân tích cần tạo ra kết quả gì, và câu hỏi sinh học hoặc vận hành phía sau là gì.",
      },
      {
        title: "Dữ liệu và điều kiện",
        paragraph:
          "Loại dữ liệu, kích thước ước tính, và dữ liệu là công khai, mô phỏng hay thuộc một điều kiện truy cập cụ thể.",
      },
      {
        title: "Môi trường hiện có",
        paragraph:
          "Bạn đã có tài khoản cloud, cụm Slurm hay hạ tầng tại chỗ chưa, và phần nào muốn giữ lại.",
      },
    ],
    support: {
      title: "Đang dùng nền tảng?",
      paragraph:
        "Hướng dẫn sử dụng trình bày thiết lập tổ chức, thanh toán, workspace và phân tích. Chính sách hỗ trợ mô tả kênh và phạm vi hỗ trợ.",
      guideLabel: "Mở hướng dẫn sử dụng",
      supportLabel: "Đọc chính sách hỗ trợ",
    },
  },
  blogPage: {
    title: "Blog",
    description: "Khám phá các bài viết và giải pháp mới nhất từ Omicslab.",
    searchPlaceholder: "Tìm kiếm bài viết...",
    searchPipelines: "Tìm kiếm quy trình...",
    searchInfrastructure: "Tìm kiếm bài viết hạ tầng...",
    terminologyNote:
      "Bioinformatics có rất nhiều thuật ngữ chuyên ngành. Các thuật ngữ được giữ nguyên tiếng Anh để bảo toàn trọn vẹn ý nghĩa gốc.",
    paginationLabel: "Phân trang",
    paginationPrevious: "Trước",
    readingTimeSuffix: "phút đọc",
    paginationNext: "Sau",
    guides: {
      title: "Hướng dẫn hạ tầng",
      paragraph:
        "Các hướng dẫn kỹ thuật để thiết lập và quản lý hạ tầng HPC. Mỗi hướng dẫn có thể được tùy chỉnh theo yêu cầu cụ thể của bạn.",
    },
    topics: {
      title: "Chủ đề blog",
      subtitle: "Toàn bộ bài viết, nhóm theo chủ đề",
      description:
        "Tất cả bài viết của Omicslab được gom theo một số chủ đề, để có thể đọc trọn một mảng nội dung hoặc một chuỗi bài.",
      intro:
        "Các bài viết được nhóm theo chủ đề bên dưới. Với chủ đề gồm nhiều bài, thứ tự trong chuỗi được hiển thị để đọc lần lượt.",
      columnPost: "Bài viết",
      columnSeries: "Chuỗi bài",
      columnDate: "Ngày",
      postsSuffix: "bài",
      browseAll: "Xem tất cả bài viết",
      browseTopics: "Xem theo chủ đề",
    },
    serviceBox: {
      title: "Dịch vụ tin sinh học",
      text:
        "Omicslab phân tích dữ liệu NGS và triển khai nền tảng trên HPC/cloud của bạn. Xem cách dịch vụ vận hành.",
      linkLabel: "Xem dịch vụ tin sinh học →",
    },
  },
  solutions: {
    index: {
      title: "Giải pháp",
      subtitle: "Giải pháp tin sinh học cho nghiên cứu đa omics",
      paragraph:
        "Năm hướng bao quát phần lớn nhu cầu: Nền tảng Omicslab được quản lý, Phân tích vi sinh vật (Metagenomics), Phân tích Methyl hóa DNA, Phân tích biến thể (WGS, WES, Cohort variants), và Giải pháp tùy chỉnh cho phát triển quy trình, tích hợp hạ tầng và triển khai riêng. Năm hướng có thể kết hợp, và hệ thống hiện có có thể được tích hợp thay vì thay thế.",
      metadataDescription:
        "Giải pháp tin sinh học cho phân tích đa omics, quản lý dữ liệu và thực thi quy trình.",
    },
    metagenomics: {
      metadataTitle: "Phân tích vi sinh vật (Metagenomics)",
      metadataDescription:
        "Phân tích vi sinh vật trên nền tảng Omicslab: shotgun metagenomics, amplicon 16S/ITS, lắp ráp hệ gen vi khuẩn, hệ gen virus, phân tích chức năng và MAG với nf-core/taxprofiler, bacass, viralrecon, ampliseq, funcscan và mag.",
      serviceType: "Phân tích vi sinh vật trên nền tảng Omicslab",
      title: "Phân tích vi sinh vật (Metagenomics)",
      subtitle:
        "Từ read thô đến thành phần cộng đồng, tiềm năng chức năng và hệ gen vi sinh vật — trên một nền tảng tái lập.",
      intro:
        "Metagenomics trả lời câu hỏi: trong mẫu có những sinh vật nào, chúng mang gene gì và cộng đồng thay đổi ra sao. Omicslab cung cấp nơi chạy các pipeline chuẩn, giữ dữ liệu thô và đã xử lý trong cùng một dự án, và lưu lại tham số cùng phiên bản công cụ của từng kết quả. Cùng một dự án có thể chứa hệ gen phân lập, amplicon và shotgun, nên kết quả có thể so sánh mà không phải chuyển tệp qua nhiều hệ thống.",
      blog: {
        title: "Phân tích mẫu từ dữ liệu thực tế",
        subtitle:
          "Các ví dụ trên dữ liệu công khai, kèm hướng dẫn cho từng phân tích và cách đọc kết quả.",
        slugs: [
          "pa-st1971-genome-amr-analysis",
          "shotgun-metagenomics-taxprofiler",
          "hbv-ngs-analysis-guide",
          "reading-hbv-ngs-results",
          "bacterial-genome-assembly-without-coding",
          "bla-ndm-on-omicslab",
          "how-to-run-nf-core-pipelines-on-omicslab",
        ],
      },
      cta: {
        title: "Bắt đầu với dữ liệu của bạn",
        paragraph:
          "Nền tảng đã sẵn sàng cho một dự án đầu tiên: đưa một lượt chạy nhỏ vào, so sánh với các ví dụ công khai, rồi chạy cohort của bạn.",
        primaryLabel: "Mở nền tảng",
        primaryHref: "https://platform.omicslab.io",
        secondaryLabel: "Đọc hướng dẫn nf-core",
        secondaryHref: "/blogs/how-to-run-nf-core-pipelines-on-omicslab",
      },
    },
    methylation: {
      metadataTitle: "Phân tích Methyl hóa DNA (DNA methylation)",
      metadataDescription:
        "Phân tích methyl hóa DNA từ dữ liệu bisulfite/WGBS với nf-core/methylseq: align, gọi methylation theo từng cytosine, DMR và so sánh nhóm trên nền tảng Omicslab. Chỉ dùng cho mục đích nghiên cứu.",
      serviceType: "Phân tích methyl hóa DNA trên nền tảng Omicslab",
      researchOnly: {
        label: "Chỉ dùng cho mục đích nghiên cứu",
        text: "Các phân tích này chỉ dành cho mục đích nghiên cứu. Chúng chưa được xác nhận để chẩn đoán, chọn phác đồ điều trị hoặc quản lý bệnh nhân.",
      },
      title: "Phân tích Methyl hóa DNA (DNA methylation)",
      subtitle:
        "Từ read bisulfite/WGBS đến mức methyl hóa theo từng cytosine, vùng gen và mẫu — trên một nền tảng tái lập.",
      intro:
        "Methyl hóa DNA là thông tin không nằm trong trình tự base. Bisulfite sequencing (WGBS hoặc RRBS) chuyển cytosine không methyl thành uracil, nên việc align và gọi methylation cần tham chiếu đã chuyển đổi và kiểm tra chất lượng thư viện cẩn thận. Omicslab giữ read, tham chiếu, kết quả methylation và manifest của từng lượt chạy trong cùng một dự án, để có thể so sánh mẫu và nhóm mà không phải dựng lại môi trường.",
      blog: {
        title: "Hướng dẫn và ví dụ",
        subtitle:
          "Pipeline methyl hóa, dữ liệu cohort và cách chạy trên nền tảng.",
        slugs: [
          "short-read-methylation-pipeline",
          "data-curation-harmonization-geo-cohorts",
          "how-to-run-nf-core-pipelines-on-omicslab",
        ],
      },
      cta: {
        title: "Bắt đầu với dữ liệu methyl hóa của bạn",
        paragraph:
          "Đưa một lượt chạy bisulfite nhỏ vào, kiểm tra conversion và coverage, rồi mở rộng cùng cấu hình cho một cohort.",
        primaryLabel: "Mở nền tảng",
        primaryHref: "https://platform.omicslab.io",
        secondaryLabel: "Đọc hướng dẫn methyl hóa",
        secondaryHref: "/blogs/short-read-methylation-pipeline",
      },
    },
    variants: {
      metadataTitle: "Phân tích biến thể (WGS, WES, Cohort variants)",
      metadataDescription:
        "Phân tích biến thể từ WGS/WES trên nền tảng Omicslab: gọi germline và somatic, gVCF và joint calling, lọc, chú giải, QC và so sánh cohort. Chỉ dùng cho mục đích nghiên cứu.",
      serviceType: "Phân tích biến thể trên nền tảng Omicslab",
      researchOnly: {
        label: "Chỉ dùng cho mục đích nghiên cứu",
        text: "Các phân tích này chỉ dành cho mục đích nghiên cứu. Chúng chưa được xác nhận để chẩn đoán, chọn phác đồ điều trị hoặc quản lý bệnh nhân.",
      },
      title: "Phân tích biến thể (WGS, WES, Cohort variants)",
      subtitle:
        "Từ read thô đến biến thể germline/somatic, gVCF và so sánh cohort — với quy trình có thể tái lập.",
      intro:
        "Phân tích biến thể là một chuỗi quyết định: align, gọi biến thể, lọc, chú giải và QC. Với WGS và WES, kết quả phụ thuộc vào độ phủ, thiết kế mẫu (germline, tumour-normal, tumour-only) và cách xử lý vùng lặp. Ở quy mô cohort, gVCF và joint calling giữ cách biểu diễn nhất quán giữa các mẫu. Omicslab giữ read, tham chiếu, VCF/gVCF và manifest của từng lượt chạy trong cùng một dự án.",
      blog: {
        title: "Phân tích và quy trình sản phẩm",
        subtitle:
          "Các ví dụ trên dữ liệu công khai và benchmark, cùng quy trình sản phẩm panel mục tiêu, kèm hướng dẫn cho từng phân tích.",
        slugs: [
          "nf-variants",
          "short-read-germline-variant-calling-pipeline",
          "short-read-somatic-variant-calling-pipeline",
          "gvcf-population-scale-genotyping",
          "giab-pilot-study-benchmark-development",
          "structural-variant-calling-short-reads-challenges",
          "gatk-variant-calling-bash-workflow-pixi-part1",
        ],
      },
      cta: {
        title: "Bắt đầu với dữ liệu biến thể của bạn",
        paragraph:
          "Đưa một lượt chạy WGS hoặc WES nhỏ vào, kiểm tra độ phủ và callability, rồi mở rộng cùng cấu hình cho một cohort.",
        primaryLabel: "Mở nền tảng",
        primaryHref: "https://platform.omicslab.io",
        secondaryLabel: "Đọc hướng dẫn germline",
        secondaryHref: "/blogs/short-read-germline-variant-calling-pipeline",
      },
    },
    dataPlatform: {
      metadataTitle: "Nền tảng Omicslab",
      metadataDescription:
        "Omicslab - Nền tảng nghiên cứu tin sinh học cho quản lý dữ liệu, HPC và thực thi công cụ.",
      serviceType: "Nền tảng tin sinh học được quản lý",
      title: "Nền tảng Omicslab",
      subtitle: "Omicslab — nền tảng nghiên cứu tin sinh học toàn diện",
      intro:
        "Nghiên cứu tin sinh học thường bị phân mảnh do phải qua nhiều bước rời rạc — từ tải dữ liệu, cài đặt công cụ, chạy tác vụ trên cụm máy đến theo dõi kết quả rải rác ở nhiều nơi, khiến việc tái lập kết quả gặp rất nhiều khó khăn. Omicslab giải quyết triệt để vấn đề này bằng cách gom tất cả về một nền tảng duy nhất, nơi lưu trữ dữ liệu, thư viện công cụ và tài nguyên tính toán vận hành liền mạch cùng nhau.\n\nVới Omicslab, quản trị viên chỉ cần kết nối hệ thống một lần cho toàn tổ chức — bao gồm thông tin xác thực, nhà cung cấp cloud hay cụm máy HPC — rồi phân quyền theo từng vai trò (quản trị, cộng tác hoặc chỉ xem). Chuyên viên phân tích chỉ việc chọn công cụ, điền tham số theo biểu mẫu, bấm chạy và theo dõi log trực tiếp ngay trên giao diện web. Mọi cấu hình lượt chạy, nhật ký hoạt động và chi phí liên quan đều được lưu trữ đầy đủ, giúp bạn dễ dàng tái lập kết quả bất cứ lúc nào.",
      note: [
        { strong: "Lưu ý:" },
        { text: " Dùng thử hoặc cần hỗ trợ, liên hệ " },
        {
          link: {
            href: "mailto:contact@omicslab.io",
            text: "contact@omicslab.io",
          },
        },
        { text: "." },
      ] as TextSegment[],
      deployments: {
        eyebrow: "Mô hình triển khai",
        title: "Nền tảng công khai hay OMX-1 trong lab của bạn",
        intro:
          "Cả hai chạy cùng một bộ phân tích. Lựa chọn nằm ở ranh giới dữ liệu, cách vận hành và hỗ trợ, không phải một pipeline khác.",
        items: [
          {
            name: "Nền tảng công khai",
            label: "Cloud được quản lý",
            description:
              "Truy cập tự phục vụ Nền tảng Omicslab trên hạ tầng do chúng tôi quản lý.",
            points: [
              "Dành cho dữ liệu phi người, dữ liệu mô phỏng hoặc benchmark, và dữ liệu đã công bố hợp pháp hoặc đã ẩn danh đúng cách.",
              "Omicslab quản lý nền tảng, bản cập nhật và tài nguyên tính toán.",
              "Truy cập web, thanh toán theo thuê bao hoặc mức sử dụng.",
            ],
            ctaLabel: "Mở nền tảng",
            ctaHref: "https://platform.omicslab.io",
            secondaryLabel: "",
            secondaryHref: "",
          },
          {
            name: "OMX-1",
            label: "Tại chỗ / in-house",
            description:
              "Nền tảng được cài trên máy chủ trong lab, kết nối với máy giải trình tự và NAS.",
            points: [
              "Dành cho dữ liệu hệ gen và sức khỏe của người chưa công bố, theo thỏa thuận riêng.",
              "Khách hàng triển khai và vận hành; Vieomics cung cấp phần mềm, cập nhật và hỗ trợ.",
              "Không có dữ liệu của khách hàng nào được tự động truyền tới Vieomics; vị trí dữ liệu phụ thuộc hạ tầng của lab.",
            ],
            ctaLabel: "Trao đổi về OMX-1",
            ctaHref: "/contact",
            secondaryLabel: "Đọc bài OMX-1",
            secondaryHref: "/blogs/omx-1-local-deployment",
          },
        ],
        note: [
          {
            text: "Nền tảng công khai chỉ dành cho dữ liệu phi người, dữ liệu mô phỏng hoặc benchmark, và dữ liệu đã công bố hợp pháp hoặc đã ẩn danh đúng cách. Dữ liệu cá nhân nhạy cảm chưa công bố chỉ được xử lý qua một mô hình triển khai tại chỗ theo hợp đồng riêng. Xem ",
          },
          { link: { href: "/privacy", text: "Chính sách bảo mật" } },
          { text: " và " },
          {
            link: {
              href: "/policies/service-provision",
              text: "Chính sách cung cấp dịch vụ",
            },
          },
          { text: "." },
        ] as TextSegment[],
      },
      promo: {
        eyebrow: "Redeem · Mã khuyến mãi",
        title: "Gói Lite — 1.000.000 VND/tháng, nhận 20.000 VND credit",
        paragraph:
          "Đăng ký gói Lite, hiện có giá 1.000.000 VND/tháng, và nhập mã ở ô mã khuyến mãi để nhận 20.000 VND credit. Mã được giới hạn cho 100 suất.",
        codeLabel: "Mã khuyến mãi",
        code: "WELCOME2VIEOMICS",
        copyLabel: "Sao chép mã",
        copiedLabel: "Đã sao chép",
        details: [
          { label: "Gói áp dụng", value: "Lite" },
          { label: "Giá gói", value: "1.000.000 VND/tháng" },
          { label: "Giá trị", value: "20.000 VND credit" },
          { label: "Số lượng", value: "100 suất" },
        ],
        cta: "Đăng ký gói Lite",
        ctaHref: "https://platform.omicslab.io",
        note: [
          {
            text: "Mã được nhập trong hộp thoại đăng ký gói Lite. Xem ",
          },
          { link: { href: "/policies/pricing", text: "Chính sách giá" } },
          { text: " để biết cách áp dụng khuyến mại." },
        ] as TextSegment[],
      },
      pricing: {
        title: "Bảng giá",
        subscription,
        topup,
        usageCosts,
        trialNote: [
          { strong: "Lưu ý:" },
          {
            text: " Các mức giá dành cho hình thức tự phục vụ. Theo tài liệu hướng dẫn của nền tảng, bạn tự tạo và chạy phân tích — Vieomics không nhận dữ liệu của bạn, chạy toàn bộ thay bạn rồi trả lại kết quả. Nếu bạn muốn dịch vụ trọn gói, xem ",
          },
          {
            link: {
              href: "/dich-vu-tin-sinh-hoc",
              text: "Dịch vụ tin sinh học",
            },
          },
          { text: ". Dùng thử hoặc cần hỗ trợ, liên hệ " },
          {
            link: {
              href: "mailto:contact@omicslab.io",
              text: "contact@omicslab.io",
            },
          },
          { text: "." },
        ] as TextSegment[],
        estimates: [
          {
            title: "Ước tính chi phí — 100 mẫu lắp ráp hệ gen vi khuẩn / tháng",
            columns: {
              item: "Hạng mục",
              unitPrice: "Đơn giá",
              qty: "Số lượng",
              subtotal: "Tạm tính",
            },
            rows: [
              {
                item: "Lắp ráp hệ gen vi khuẩn (quy trình OmicsLab tùy chỉnh)",
                unitPrice: "100.000 VND/mẫu",
                qty: "100",
                subtotal: "10.000.000 VND",
              },
              {
                item: "Điện toán (16 CPU / 32 GB trên GreenNode)",
                unitPrice: "8.868 VND/giờ",
                qty: "~200 giờ",
                subtotal: "~1.773.600 VND",
              },
              {
                item: "Gói sử dụng nền tảng",
                unitPrice: "1.000.000 VND/tháng",
                qty: "1",
                subtotal: "1.000.000 VND",
              },
              {
                item: "Lưu trữ (Object Storage)",
                unitPrice: "500 VND/GB",
                qty: "~5 GB/mẫu × 100 = ~500 GB",
                subtotal: "~250.000 VND",
              },
            ],
            totalLabel: "Tổng ước tính / tháng",
            total: "~13.023.600 VND (~3.023.600 VND nếu dùng nf-core/bacass)",
            footnote: [
              {
                text: "* Ước tính dựa trên khối lượng công việc lắp ráp hệ gen vi khuẩn thông thường. Chi phí thực tế có thể thay đổi. ",
              },
              { link: { href: "/contact", text: "Liên hệ với chúng tôi" } },
              {
                text: " để nhận báo giá chính xác. Mới bắt đầu? Xem hướng dẫn từng bước: ",
              },
              {
                link: {
                  href: "/blogs/how-to-run-nf-core-pipelines-on-omicslab",
                  text: "Cách chạy pipeline nf-core trên nền tảng Omicslab",
                },
              },
              { text: " và " },
              {
                link: {
                  href: "/blogs/bacterial-genome-assembly-without-coding",
                  text: "Xây dựng bộ genome vi khuẩn không cần lập trình",
                },
              },
              { text: "." },
            ] as TextSegment[],
          },
          {
            title: "Ước tính chi phí — 100 mẫu 16S rRNA / tháng",
            columns: {
              item: "Hạng mục",
              unitPrice: "Đơn giá",
              qty: "Số lượng",
              subtotal: "Tạm tính",
            },
            rows: [
              {
                item: "Phân tích 16S rRNA (quy trình OmicsLab tùy chỉnh)",
                unitPrice: "100.000 VND/mẫu",
                qty: "100",
                subtotal: "10.000.000 VND",
              },
              {
                item: "Điện toán (16 CPU / 32 GB trên GreenNode)",
                unitPrice: "8.868 VND/giờ",
                qty: "~50 giờ",
                subtotal: "~443.400 VND",
              },
              {
                item: "Gói sử dụng nền tảng",
                unitPrice: "1.000.000 VND/tháng",
                qty: "1",
                subtotal: "1.000.000 VND",
              },
              {
                item: "Lưu trữ (Object Storage)",
                unitPrice: "500 VND/GB",
                qty: "~100 MB/mẫu × 100 = ~10 GB",
                subtotal: "~5.000 VND",
              },
            ],
            totalLabel: "Tổng ước tính / tháng",
            total: "~11.448.400 VND (~1.448.400 VND nếu dùng nf-core/ampliseq)",
            footnote: [
              {
                text: "* Ước tính dựa trên khối lượng phân tích 16S rRNA thông thường. Chi phí thực tế có thể thay đổi. ",
              },
              { link: { href: "/contact", text: "Liên hệ với chúng tôi" } },
              { text: " để nhận báo giá chính xác." },
            ] as TextSegment[],
          },
        ],
      },
      features: {
        title: "Tính năng chính",
        items: [
          {
            title: "Tổ chức",
            paragraph:
              "Tạo và quản lý tổ chức cùng thành viên, vai trò và thông tin xác thực. Hỗ trợ phân tích độc lập và tái lập giữa các nhóm với tài nguyên tính toán riêng của tổ chức.",
          },
          {
            title: "Tích hợp tính toán",
            paragraph:
              "Kết nối tới cụm HPC Slurm cho các phân tích đòi hỏi tính toán lớn. Tác vụ được khởi chạy và giám sát qua giao diện web thân thiện.",
          },
          {
            title: "Tích hợp công cụ",
            paragraph:
              "Dễ dàng tích hợp và thực thi các quy trình do cộng đồng phát triển (như nf-core) cũng như quy trình tùy chỉnh. Hỗ trợ phân tích dữ liệu đa omics.",
          },
          {
            title: "Lưu trữ dữ liệu",
            paragraph:
              "Lưu trữ an toàn, dễ mở rộng cho các tập dữ liệu. Tổ chức dữ liệu theo dự án, loại và phân tích. Dữ liệu thô hoặc đã xử lý có thể được lưu trữ và chia sẻ bằng phân quyền theo vai trò (RBAC), trong đó nguồn dữ liệu có thể được đăng ký với dịch vụ xác thực lưu trữ đối tượng.",
          },
        ],
      },
      gettingStarted: {
        title: "Bắt đầu nhanh",
        steps: [
          "Tạo tổ chức",
          "Thanh toán gói sử dụng",
          "Nạp tiền vào ví",
          "Tạo workspace",
          "Tải dữ liệu lên",
          "Chọn dữ liệu để chạy quy trình",
          "Chờ quy trình hoàn tất và xem kết quả",
        ],
        notes: [
          "Có thể tự động kích hoạt quy trình cho các cohort.",
          "Dữ liệu có thể được cấu hình đồng bộ từ máy giải trình tự.",
        ],
        videoTitle: "Omicslab Platform - Nền tảng phân tích tin sinh học",
        tutorialsLink: "Mở trang video đầy đủ",
        tutorialsTitle: "Video hướng dẫn",
        tutorialsDescription:
          "Sáu video ghi lại các bước trong phần bắt đầu nhanh. Video tổng quan phía trên trình bày toàn bộ quy trình; chọn một video bên dưới để phát ngay tại đây.",
      },
    },
  },
  bioinformaticsServices: {
    metadataTitle: "Dịch vụ tin sinh học",
    metadataDescription:
      "Dịch vụ tin sinh học tại Việt Nam: phân tích dữ liệu NGS (hệ gen, hệ phiên mã, metagenomics, biến thể), triển khai nền tảng Omicslab trên HPC/cloud của bạn và pipeline tái lập được.",
    serviceType: "Dịch vụ phân tích tin sinh học và triển khai nền tảng",
    title: "Dịch vụ tin sinh học",
    subtitle:
      "Từ dữ liệu giải trình tự thô đến kết quả được báo cáo và tái lập được — dịch vụ phân tích tin sinh học, và nền tảng Omicslab để tự vận hành phân tích trên hạ tầng của bạn.",
    intro:
      "Tin sinh học (bioinformatics) là việc dùng tính toán và thống kê để phân tích dữ liệu sinh học lớn — trong thực tế chủ yếu là dữ liệu đọc (reads) từ các nền tảng giải trình tự NGS. Biến dữ liệu thô thành một kết quả tin cậy gồm các bước kiểm soát chất lượng, căn chỉnh, gọi biến thể hoặc định lượng, chú giải và báo cáo, với phiên bản phần mềm và tham số được ghi lại để kết quả có thể chạy lại và kiểm chứng.\n\nOmicslab được phát triển bởi Công ty TNHH Vieomics tại Việt Nam. Dịch vụ kết hợp nền tảng được quản lý — người dùng, dữ liệu, công cụ và tính toán trong một workspace — với dịch vụ phân tích theo dự án xoay quanh nền tảng. Dịch vụ công cộng do nền tảng quản lý chỉ dành cho dữ liệu không phải người (vi sinh vật, thực vật, động vật, mẫu môi trường), dữ liệu mô phỏng/benchmark và dữ liệu công khai hợp pháp hoặc đã ẩn danh đúng quy định. Dữ liệu hệ gen hoặc sức khỏe con người thuộc triển khai self-hosted theo hợp đồng riêng trên hạ tầng của khách hàng; xem Chính sách quyền riêng tư để biết phạm vi đầy đủ.",
    guideLink: {
      label: "Mới bắt đầu? Đọc “Tin sinh học là gì?”",
      href: "/tin-sinh-hoc",
    },
    services: {
      title: "Dịch vụ tin sinh học gồm những gì",
      subtitle:
        "Mỗi mảng dưới đây liên kết tới một giải pháp kèm phân tích mẫu trên dữ liệu công khai.",
      items: [
        {
          title: "Phân tích hệ gen và biến thể",
          description:
            "WGS, WES và panel đích: gọi biến thể germline và somatic, chú giải theo ACMG/ClinVar và phân tích lại ở quy mô cohort với phiên bản được ghi lại.",
          href: "/solutions/variants",
        },
        {
          title: "Metagenomics và phân tích vi sinh",
          description:
            "Shotgun metagenomics, amplicon 16S/ITS, lắp ráp hệ gen vi khuẩn, sàng lọc kháng kháng sinh và lập hồ sơ chức năng.",
          href: "/solutions/metagenomics",
        },
        {
          title: "Methylation và epigenomics",
          description:
            "Phân tích bisulfite/WGBS bằng nf-core/methylseq: căn chỉnh, methylation theo cytosine, vùng vi phân methylation (DMR) và so sánh nhóm.",
          href: "/solutions/methylation",
        },
        {
          title: "Nền tảng dữ liệu, HPC và cloud",
          description:
            "Triển khai nền tảng Omicslab trên cụm máy hoặc cloud của bạn, với phân quyền workspace, lưu trữ, audit và lập lịch job trong một nơi.",
          href: "/solutions/data-platform",
        },
        {
          title: "Pipeline tùy chỉnh và tự động hóa",
          description:
            "Phát triển và tích hợp pipeline theo dự án — bao gồm theo dõi thí nghiệm và triển khai mô hình học máy với MLflow.",
          href: "/contact",
        },
        {
          title: "Tất cả giải pháp",
          description:
            "Danh mục giải pháp đầy đủ, gồm các phân tích mẫu đã chạy trên dữ liệu công khai kèm hướng dẫn từng bước.",
          href: "/solutions",
        },
      ],
    },
    process: {
      title: "Một dự án dịch vụ tin sinh học diễn ra thế nào",
      subtitle:
        "Các bước dưới đây là quy trình dùng cho các phân tích mẫu được liên kết từ trang này.",
      steps: [
        {
          title: "Trao đổi yêu cầu và đánh giá dữ liệu",
          text: "Trước tiên chốt câu hỏi nghiên cứu/lâm sàng, nhãn hoặc đích cần trả lời và định dạng dữ liệu đầu vào, sau đó kiểm tra metadata mẫu và chất lượng read trước khi chọn pipeline.",
        },
        {
          title: "Thiết kế quy trình và chạy thử",
          text: "Một pipeline tái lập được (thường là Nextflow/nf-core) được cấu hình và chạy trên bộ dữ liệu mẫu nhỏ hoặc công khai, để kiểm tra định dạng đầu ra và thời gian chạy trước khi vào toàn bộ cohort.",
        },
        {
          title: "Chạy phân tích trên Omicslab",
          text: "Job chạy trong workspace với phiên bản phần mềm, tham số và seed cố định được ghi lại — trên hạ tầng do chúng tôi quản lý, hoặc trên HPC/cloud của bạn trong triển khai self-hosted.",
        },
        {
          title: "Bàn giao kết quả và hỗ trợ diễn giải",
          text: "Bạn nhận bảng và hình kết quả, cấu hình pipeline chính xác đã tạo ra chúng, cùng hỗ trợ đọc hiểu kết quả — bao gồm cả giới hạn của phân tích.",
        },
      ],
    },
    blog: {
      title: "Phân tích mẫu từ blog",
      subtitle:
        "Hơn 200 bài viết và hướng dẫn trên trang này ghi lại toàn bộ quy trình, trên dữ liệu công khai.",
      slugs: [
        "pa-st1971-genome-amr-analysis",
        "shotgun-metagenomics-taxprofiler",
        "bacterial-genome-assembly-without-coding",
        "how-to-run-nf-core-pipelines-on-omicslab",
        "nanopore-gpu-dorado-basecalling",
        "ai-model-breast-cancer-workflow-part1",
      ],
    },
    faq: {
      title: "Dịch vụ tin sinh học — câu hỏi thường gặp",
      subtitle: "Các câu trả lời ngắn; từng workflow được nêu chi tiết ở các trang giải pháp liên kết.",
      items: [
        {
          question: "Tin sinh học là gì?",
          answer:
            "Tin sinh học là phân tích tính toán dữ liệu sinh học — phổ biến nhất là dữ liệu đọc giải trình tự — bao gồm kiểm soát chất lượng, căn chỉnh hoặc lắp ráp, ước lượng biến thể/độ phong phú, chú giải và thống kê. Mục tiêu là kết quả mà nghiên cứu viên khác có thể chạy lại và kiểm chứng.",
        },
        {
          question: "Dịch vụ tin sinh học gồm những gì?",
          answer:
            "Thông thường gồm: đánh giá dữ liệu đầu vào, chạy một pipeline tái lập được trên hạ tầng phù hợp, bảng và hình kết quả, cấu hình chính xác đã dùng, cùng hỗ trợ diễn giải đầu ra. Omicslab cung cấp cả hai hình thức: nền tảng tự vận hành và dịch vụ phân tích theo dự án.",
        },
        {
          question: "Khác gì giữa dùng nền tảng tự chạy và thuê dịch vụ theo dự án?",
          answer:
            "Với nền tảng, đội của bạn tự chạy các pipeline chuẩn trong workspace (bạn kiểm soát dữ liệu, phiên bản và tính toán). Với dịch vụ dự án, chúng tôi chạy phân tích cho một câu hỏi cụ thể và bàn giao kết quả kèm cấu hình. Nhiều khách hàng dùng nền tảng sau dự án đầu tiên.",
        },
        {
          question: "Dữ liệu hệ gen người có đưa lên nền tảng công cộng được không?",
          answer:
            "Dịch vụ công cộng do nền tảng quản lý chỉ dành cho dữ liệu không phải người, dữ liệu mô phỏng/benchmark và dữ liệu công khai hợp pháp hoặc đã ẩn danh đúng quy định. Dữ liệu hệ gen hoặc sức khỏe con người được xử lý qua triển khai self-hosted theo hợp đồng riêng trên hạ tầng của khách hàng. Xem Chính sách quyền riêng tư để biết chi tiết.",
        },
        {
          question: "Chi phí dịch vụ tin sinh học được tính thế nào?",
          answer:
            "Nền tảng dùng gói trả trước và nạp thêm (top-up) theo mức sử dụng thực tế; dịch vụ dự án được xác định theo phạm vi phân tích. Vì phạm vi khác nhau nhiều (lượng dữ liệu, pipeline, hỗ trợ), hãy liên hệ với quy mô dữ liệu và đầu ra mong muốn để có ước tính cụ thể.",
        },
        {
          question: "Tôi không biết lập trình có dùng được không?",
          answer:
            "Với pipeline chuẩn thì không cần: trong Studio bạn chọn pipeline, điền tham số và theo dõi nhật ký ngay trên trình duyệt. Phát triển tùy chỉnh, thiết lập HPC và các phân tích đặc thù được xử lý qua dịch vụ dự án.",
        },
      ],
    },
    note: {
      label: "Phạm vi sử dụng",
      text: "Phân tích trên dịch vụ công cộng do nền tảng quản lý dành cho mục đích nghiên cứu với dữ liệu không phải người, dữ liệu mô phỏng/benchmark hoặc dữ liệu công khai/đã ẩn danh hợp pháp. Dữ liệu hệ gen hoặc sức khỏe con người yêu cầu triển khai self-hosted riêng trên hạ tầng của khách hàng. Xem Chính sách quyền riêng tư và Điều khoản dịch vụ.",
    },
    cta: {
      title: "Trao đổi về dữ liệu của bạn",
      paragraph:
        "Cho chúng tôi biết loại xét nghiệm, số lượng mẫu và câu hỏi cần trả lời. Chúng tôi sẽ phác thảo pipeline và định dạng dữ liệu cần thiết cho lần chạy đầu tiên.",
      primaryLabel: "Mở nền tảng",
      primaryHref: "https://platform.omicslab.io",
      secondaryLabel: "Liên hệ",
      secondaryHref: "/contact",
    },
  },
  bioinformaticsGuide: {
    metadataTitle: "Tin sinh học là gì?",
    metadataDescription:
      "Tin sinh học (bioinformatics) là gì: định nghĩa, các bước của một phân tích NGS điển hình, ứng dụng trong lâm sàng, nông nghiệp và môi trường, kỹ năng và công cụ cần có, cùng những giới hạn thường gặp.",
    title: "Tin sinh học là gì?",
    subtitle:
      "Giải thích tin sinh học bằng ngôn ngữ dễ hiểu: công việc thực sự gồm những gì, có thể và không thể trả lời điều gì, và một bộ dữ liệu giải trình tự trở thành kết quả mà người khác kiểm chứng được như thế nào.",
    intro:
      "Tin sinh học (bioinformatics) là việc dùng tính toán và thống kê để phân tích dữ liệu sinh học. Trong thực tế, đây thường là dữ liệu giải trình tự: hàng triệu đoạn DNA hoặc RNA ngắn hoặc dài cần được kiểm soát chất lượng, định vị, đếm và diễn giải trước khi có thể đưa ra bất kỳ kết luận sinh học nào.\n\nThuật ngữ bao gồm cả phần mềm lẫn cách lập luận xung quanh nó — dùng hệ gen tham chiếu nào, chia các mẫu cùng một bệnh nhân ra sao, một ngưỡng có ý nghĩa gì ở tỷ lệ hiện mắc cụ thể, và bước nào phải lặp lại bên trong mỗi fold kiểm định chéo. Phần tính toán là phần dễ mô tả nhất; chính các quyết định mới làm nên một kết quả đứng vững được.",
    sections: [
      {
        title: "Một phân tích giải trình tự gồm những bước nào",
        paragraphs: [
          "Một phân tích NGS điển hình đi qua một chuỗi bước cố định. Read được kiểm soát chất lượng và cắt bỏ adapter, sau đó căn chỉnh lên hệ gen tham chiếu (hoặc lắp ráp de novo khi không có hệ gen tham chiếu phù hợp). Tiếp theo là gọi biến thể hoặc định lượng: SNP, indel và biến thể cấu trúc với dữ liệu hệ gen; số đếm và biểu hiện vi phân với RNA; thành phần phân loại và tiềm năng chức năng với metagenomics.",
          "Chú giải đặt các kết quả đó vào bối cảnh — mô hình gen, tần suất quần thể, bằng chứng lâm sàng, cơ sở dữ liệu con đường chuyển hóa. Cuối cùng kết quả được tóm tắt, kèm phiên bản phần mềm, tham số và seed ngẫu nhiên được ghi lại để có thể chạy lại. Một kết quả không chạy lại được là một khẳng định, không phải bằng chứng.",
        ],
      },
      {
        title: "Được dùng ở đâu",
        paragraphs: [
          "Hệ gen lâm sàng và ung thư: diễn giải biến thể germline và somatic cho bệnh hiếm và ung thư, với phân loại ACMG/AMP và bằng chứng ClinVar/COSMIC. Nông nghiệp và nuôi trồng thủy sản: ước tính giá trị giống, chọn lọc có trợ giúp chỉ thị, giám sát tác nhân gây bệnh và kháng kháng sinh. Môi trường và vi sinh: lập hồ sơ quần xã, hệ gen phân lập, chú giải chức năng. Nghiên cứu: phân tích lại ở quy mô cohort, so sánh phương pháp và pipeline tái lập được cho công bố.",
          "Cùng một bộ công cụ xuất hiện ở các lĩnh vực này; điều thay đổi là nhãn, chi phí sai số chấp nhận được và bối cảnh pháp lý. Một bộ phân loại có AUC tốt trên cohort case–control không tự động là xét nghiệm sàng lọc — tỷ lệ hiện mắc làm thay đổi giá trị tiên đoán, và chương trình sàng lọc xác nhận kết quả dương bằng một xét nghiệm chẩn đoán.",
        ],
      },
      {
        title: "Kỹ năng và công cụ",
        paragraphs: [
          "Công việc hằng ngày cần môi trường Linux, bộ lập lịch job (Slurm trên HPC hoặc tương đương trên cloud), workflow manager như Nextflow/nf-core hoặc WDL/Cromwell, và đủ Python hoặc R để kiểm tra bảng kết quả và vẽ hình. Kiến thức chuyên ngành quan trọng không kém: biết phiên bản hệ gen tham chiếu nào đang hiện hành, vì sao hiệu ứng lô có thể trông như tín hiệu sinh học, và khi nào một biến thể là lỗi kỹ thuật.",
          "Phần lớn phân tích phổ biến đã được đóng gói thành pipeline của cộng đồng. Giá trị nằm ở việc chọn đúng pipeline, cấu hình đúng cho câu hỏi, và đọc đầu ra một cách phản biện — không phải viết aligner mới.",
        ],
      },
      {
        title: "Các giới hạn thường gặp",
        paragraphs: [
          "Một số kiểu sai sót lặp lại. Coi nhiều đặc trưng tương quan là bằng chứng độc lập dẫn đến overfitting trên cohort nhỏ. Chọn đặc trưng hoặc chuẩn hóa trên toàn bộ dữ liệu trước khi chia tập làm rò rỉ thông tin kiểm định vào huấn luyện. Đọc thống kê lắp ráp (N50, số contig) như thước đo độ chính xác. Và chấp nhận kết quả học máy mà không có hiệu chuẩn, kiểm định ngoại vi hay so sánh với baseline.",
          "Đây không phải các lỗi hiếm; chúng xuất hiện trong công bố thường xuyên. Báo cáo đối chứng âm, thiết kế chia tập và cấu hình chính xác là điều phân biệt một phân tích dùng được với một phân tích quá lạc quan.",
        ],
      },
    ],
    checklist: {
      title: "Những câu hỏi nên trả lời trước khi bắt đầu",
      subtitle: "Mỗi câu trả lời đều thay đổi pipeline, phần thống kê, hoặc cả hai.",
      items: [
        {
          title: "Câu hỏi chính xác là gì?",
          text: "Case–control, triage so với sàng lọc, biểu hiện vi phân hay chất lượng lắp ráp mỗi loại hàm ý nhãn, độ đo và thiết kế kiểm định khác nhau.",
        },
        {
          title: "Dùng hệ gen tham chiếu và chú giải phiên bản nào?",
          text: "Kết quả chỉ so sánh được trong cùng một phiên bản hệ gen và bản chú giải; cần ghi lại cả hai.",
        },
        {
          title: "Các mẫu liên quan đến nhau thế nào?",
          text: "Mẫu trùng bệnh nhân, đợt xử lý và cơ sở thu mẫu không được nằm ở cả hai phía của ranh giới huấn luyện/kiểm định.",
        },
        {
          title: "Sẽ báo cáo kết quả gì, cho ai?",
          text: "Một hình cho bài báo, một báo cáo lâm sàng và một hồ sơ pháp lý cần mức bằng chứng và nhật ký audit khác nhau.",
        },
      ],
    },
    faq: {
      title: "Tin sinh học — câu hỏi thường gặp",
      subtitle:
        "Câu trả lời ngắn cho người đang so sánh các lựa chọn; trang dịch vụ mô tả cách một dự án diễn ra.",
      items: [
        {
          question: "Tin sinh học có phải là sinh học tính toán?",
          answer:
            "Hai khái niệm chồng lấn và thường được dùng thay thế nhau. Trong cách dùng phổ biến, tin sinh học thiên về phương pháp và phần mềm xử lý dữ liệu sinh học, còn sinh học tính toán thiên về mô hình hóa hệ thống sinh học. Ranh giới không tuyệt đối.",
        },
        {
          question: "Có cần biết lập trình không?",
          answer:
            "Với pipeline chuẩn thì không: các nền tảng như Omicslab cho phép chọn pipeline, điền tham số và theo dõi nhật ký trên trình duyệt. Phân tích tùy chỉnh, thiết lập HPC và phát triển phương pháp thì cần viết script.",
        },
        {
          question: "Cần cung cấp dữ liệu gì?",
          answer:
            "Thường là read thô (FASTQ) kèm metadata mẫu: mẫu nào thuộc bệnh nhân, nhóm hay điều kiện nào, cùng thông tin thu mẫu và chuẩn bị mẫu. Vấn đề metadata là rào cản phổ biến hơn kích thước file.",
        },
        {
          question: "Một phân tích mất bao lâu?",
          answer:
            "Thời gian chạy phụ thuộc loại xét nghiệm, độ sâu và quy mô cohort: một hệ gen vi khuẩn có thể xong trong vài phút, trong khi cohort lớn hoặc lắp ráp de novo có thể mất nhiều giờ. Bước xác định phạm vi, kiểm tra và diễn giải thường lâu hơn phần tính toán.",
        },
        {
          question: "Có thể tin kết quả mà không kiểm định không?",
          answer:
            "Kiểm định chéo nội bộ là kiểm tra độ ổn định, không phải kiểm định ngoại vi. Các tuyên bố về hiệu năng trên quần thể mới cần một cohort độc lập, và tuyên bố lâm sàng cần đánh giá tiền cứu.",
        },
      ],
    },
    related: {
      title: "Đọc tiếp",
      subtitle: "Các trang liên quan và phân tích mẫu tiếp nối phần tổng quan này.",
      links: [
        { label: "Dịch vụ tin sinh học", href: "/dich-vu-tin-sinh-hoc" },
        { label: "Nền tảng Omicslab", href: "/solutions/data-platform" },
        { label: "Phân tích biến thể", href: "/solutions/variants" },
        { label: "Metagenomics", href: "/solutions/metagenomics" },
        { label: "Đọc blog", href: "/blogs" },
      ],
    },
    cta: {
      title: "Bắt đầu từ một bộ dữ liệu thật",
      paragraph:
        "Chọn một bộ dữ liệu công khai nhỏ và chạy trọn quy trình, hoặc liên hệ với chúng tôi về dữ liệu và câu hỏi của bạn.",
      primaryLabel: "Mở nền tảng",
      primaryHref: "https://platform.omicslab.io",
      secondaryLabel: "Dịch vụ tin sinh học",
      secondaryHref: "/dich-vu-tin-sinh-hoc",
    },
  },
  errorPage: {
    title: "Trang 404",
    description: "Trang bạn tìm kiếm không tồn tại.",
  },
  notFound: {
    heading: "Chúng tôi không tìm thấy trang bạn đang tìm.",
    paragraph:
      "Rất tiếc! Trang bạn tìm không tồn tại. Có thể trang đã được di chuyển hoặc xóa.",
    button: "Về trang chủ",
  },
  globalNotFound: {
    heading: "404 - Không tìm thấy trang",
    paragraph: "Trang bạn tìm kiếm không tồn tại.",
    homeVi: "Trang chủ (Tiếng Việt)",
    homeEn: "Home (English)",
  },
  metadata: {
    siteDescription:
      "Dịch vụ tin sinh học dry-lab toàn diện. Quản lý người dùng, dữ liệu, công cụ và tính toán trên một nền tảng — di chuyển quy trình với công sức tối thiểu hoặc trả phí để có mọi thứ sẵn sàng.",
    home: {
      title: "Omicslab — Nền tảng tin sinh học dry-lab toàn diện",
      description:
        "Dịch vụ tin sinh học dry-lab toàn diện. Quản lý người dùng, dữ liệu, công cụ và tính toán trên một nền tảng — di chuyển quy trình với công sức tối thiểu hoặc trả phí để có mọi thứ sẵn sàng.",
    },
    about: {
      title: "Giới thiệu",
      description:
        "Omicslab được phát triển bởi Vieomics tại Việt Nam: nền tảng tin sinh học cho người dùng, dữ liệu, công cụ và tính toán, cùng dịch vụ chuyên môn cho phân tích theo yêu cầu và tích hợp hạ tầng.",
    },
    blog: {
      title: "Blog tin sinh học",
      description:
        "Hướng dẫn kỹ thuật và ghi chép về pipeline tin sinh học, hạ tầng HPC, container, khả năng tái lập quy trình và phân tích dữ liệu.",
    },
    contact: {
      title: "Liên hệ",
      description:
        "Liên hệ Omicslab để được tư vấn truy cập nền tảng, tích hợp pipeline, thiết lập HPC và dịch vụ tin sinh học theo yêu cầu.",
    },
    guide: {
      title: "Hướng dẫn sử dụng",
      description:
        "Hướng dẫn từng bước sử dụng Nền tảng Omicslab: tổ chức, thanh toán, workspace, phân tích, Studio và hỗ trợ.",
    },
    guideVideos: {
      title: "Video hướng dẫn",
      description:
        "Bảy video hướng dẫn sử dụng Nền tảng Omicslab: đăng ký tài khoản, workspace, LIMS/Cohorts, samplesheet, trình xem và Studio.",
    },
    privacy: {
      title: "Chính sách bảo mật",
      description:
        "Cách Omicslab thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân theo quy định của pháp luật Việt Nam và các tiêu chuẩn bảo mật quốc tế.",
    },
    terms: {
      title: "Điều khoản Dịch vụ",
      description:
        "Các điều khoản điều chỉnh việc bạn sử dụng Nền tảng Omicslab.",
    },
  },
};
