import type { Locale } from "@/i18n/config";

/**
 * Shared glossary for ALL blog articles — the single source of truth.
 * Add a term once here and every post (existing and future, EN and VI)
 * reuses it automatically: there is no per-blog copy and blog markdown
 * is never edited. Terms are wrapped at build time by the
 * `rehypeGlossary` plugin in `src/utils/markdownToHtml.ts` (first
 * occurrence per article only; the button carries just the term `id`)
 * and their definitions are shown by
 * `src/components/Blog/GlossaryArticle.tsx`. Definitions are short,
 * scoped explanations — not clinical or statistical authority.
 */
export interface GlossaryTerm {
  id: string;
  label: Record<Locale, string>;
  definition: Record<Locale, string>;
  /** Extra surface forms to match, per locale. Labels are matched too. */
  aliases?: Partial<Record<Locale, string[]>>;
  /** Surface forms shared by both locales (abbreviations, loanwords). */
  commonAliases?: string[];
}

export const glossary: GlossaryTerm[] = [
  {
    id: "cfdna",
    label: { en: "cfDNA", vi: "cfDNA" },
    commonAliases: ["cell-free DNA"],
    definition: {
      en: "Cell-free DNA: short DNA fragments released into the bloodstream by cells throughout the body. A blood sample contains a mixture, so a cfDNA signal is a blend of many sources rather than a pure sample from one tissue.",
      vi: "DNA tự do lưu hành (cell-free DNA): các đoạn DNA ngắn được tế bào khắp cơ thể giải phóng vào máu. Một mẫu máu chứa hỗn hợp từ nhiều nguồn, nên tín hiệu cfDNA là sự pha trộn chứ không phải mẫu thuần từ một mô.",
    },
  },
  {
    id: "ctdna",
    label: { en: "ctDNA", vi: "ctDNA" },
    commonAliases: ["circulating tumor DNA"],
    definition: {
      en: "Circulating tumor DNA: the fraction of cell-free DNA that comes from tumor cells. In most samples it is a small minority of all cfDNA, and its share tends to vary with stage and with how the tumor releases DNA.",
      vi: "DNA khối u lưu hành (circulating tumor DNA): phần cfDNA có nguồn gốc từ tế bào khối u. Trong hầu hết mẫu, đây là thiểu số nhỏ trong tổng cfDNA, và tỷ lệ này thường biến thiên theo giai đoạn bệnh và cơ chế giải phóng DNA của khối u.",
    },
  },
  {
    id: "cna",
    label: { en: "CNA (copy-number alterations)", vi: "CNA (biến đổi số bản sao)" },
    commonAliases: ["copy-number", "copy number"],
    definition: {
      en: "In this series, CNA features summarise copy-number variation along the genome — here, 1 Mb genome-wide bins. A higher value means more copies of that segment are measured in the sample than expected.",
      vi: "Trong loạt bài này, đặc trưng CNA tóm tắt biến thiên số bản sao dọc hệ gen — ở đây là các bin 1 Mb toàn hệ gen. Giá trị cao hơn nghĩa là vùng đó được đo có nhiều bản sao hơn mức kỳ vọng.",
    },
  },
  {
    id: "t-cna",
    label: { en: "T_CNA", vi: "T_CNA" },
    definition: {
      en: "Targeted copy-number features: copy-number measurements restricted to selected target regions, instead of the whole genome. In the Part 2 dataset this family has 450 features.",
      vi: "Đặc trưng copy-number đích (targeted copy-number): phép đo số bản sao giới hạn ở các vùng đích được chọn, thay vì toàn bộ hệ gen. Trong bộ dữ liệu Phần 2, họ này có 450 đặc trưng.",
    },
  },
  {
    id: "tmd",
    label: { en: "TMD", vi: "TMD" },
    definition: {
      en: "Targeted methylation density: a summary of how densely methylation marks occur in selected target regions. In the Part 2 dataset this family has 446 features.",
      vi: "Mật độ methylation đích (targeted methylation density): chỉ số tóm tắt mật độ dấu methylation tại các vùng đích được chọn. Trong bộ dữ liệu Phần 2, họ này có 446 đặc trưng.",
    },
  },
  {
    id: "me21",
    label: { en: "ME21", vi: "ME21" },
    definition: {
      en: "A compact feature set of 84 values describing where cfDNA fragments are cut: a 21-position cleavage-site PWM (4 × 21). It is used in Part 2 as the small-assay reference that larger feature sets are compared against.",
      vi: "Tập đặc trưng gọn gồm 84 giá trị mô tả vị trí cắt của các đoạn cfDNA: PWM vị trí cắt 21 vị trí (4 × 21). Trong Phần 2, ME21 là mốc tham chiếu xét nghiệm nhỏ để so sánh với các tập đặc trưng lớn hơn.",
    },
  },
  {
    id: "auc",
    label: { en: "AUC (area under the ROC curve)", vi: "AUC (diện tích dưới đường cong ROC)" },
    aliases: { en: ["ROC-AUC"], vi: ["ROC-AUC"] },
    commonAliases: ["ROC curve"],
    definition: {
      en: "A ranking measure between 0.5 and 1.0: the probability that a randomly chosen positive sample scores higher than a randomly chosen negative one. AUC describes ranking only — it does not say how many calls are correct at any particular threshold.",
      vi: "Độ đo xếp hạng từ 0,5 đến 1,0: xác suất một mẫu dương được chọn ngẫu nhiên được chấm cao hơn một mẫu âm được chọn ngẫu nhiên. AUC chỉ mô tả khả năng xếp hạng — nó không cho biết có bao nhiêu quyết định đúng ở một ngưỡng cụ thể.",
    },
  },
  {
    id: "sensitivity",
    label: { en: "Sensitivity", vi: "Độ nhạy" },
    aliases: { vi: ["sensitivity"] },
    definition: {
      en: "The fraction of true cases the test detects: TP / (TP + FN). A screening or rule-out test usually prioritises sensitivity, because a missed case is the main harm.",
      vi: "Tỷ lệ ca bệnh thật được xét nghiệm phát hiện: TP / (TP + FN). Xét nghiệm sàng lọc hoặc loại trừ thường ưu tiên độ nhạy, vì bỏ sót ca bệnh là tổn thất chính.",
    },
  },
  {
    id: "specificity",
    label: { en: "Specificity", vi: "Độ đặc hiệu" },
    aliases: { vi: ["specificity"] },
    definition: {
      en: "The fraction of true non-cases the test correctly clears: TN / (TN + FP). Fixing specificity (for example at 95%) pins down the false-positive rate before sensitivity is compared.",
      vi: "Tỷ lệ ca không bệnh thật được xét nghiệm loại đúng: TN / (TN + FP). Cố định độ đặc hiệu (ví dụ 95%) sẽ chốt tỷ lệ dương tính giả trước khi so sánh độ nhạy.",
    },
  },
  {
    id: "ppv",
    label: { en: "PPV (positive predictive value)", vi: "PPV (giá trị tiên đoán dương)" },
    aliases: { vi: ["giá trị tiên đoán dương", "giá trị dự đoán dương tính"] },
    definition: {
      en: "The fraction of positive calls that are true: TP / (TP + FP). PPV depends on prevalence, so the same sensitivity and specificity give a much lower PPV in a low-prevalence screening population than in a hospital cohort.",
      vi: "Tỷ lệ các lần gọi dương là đúng: TP / (TP + FP). PPV phụ thuộc tỷ lệ hiện mắc, nên cùng một độ nhạy và độ đặc hiệu sẽ cho PPV thấp hơn nhiều trong quần thể sàng lọc có tỷ lệ hiện mắc thấp so với cohort bệnh viện.",
    },
  },
  {
    id: "npv",
    label: { en: "NPV (negative predictive value)", vi: "NPV (giá trị tiên đoán âm)" },
    aliases: { vi: ["giá trị tiên đoán âm", "giá trị dự đoán âm tính"] },
    definition: {
      en: "The fraction of negative calls that are true: TN / (TN + FN). Like PPV, NPV shifts with prevalence, so it should be read at the prevalence of the population where the test would be used.",
      vi: "Tỷ lệ các lần gọi âm là đúng: TN / (TN + FN). Cũng như PPV, NPV thay đổi theo tỷ lệ hiện mắc, nên cần đọc NPV ở tỷ lệ hiện mắc của quần thể sẽ dùng xét nghiệm.",
    },
  },
  {
    id: "prevalence",
    label: { en: "Prevalence", vi: "Tỷ lệ hiện mắc" },
    definition: {
      en: "The share of a population that has the condition at a given time. Prevalence is why predictive values such as PPV are not properties of the test alone — they also depend on who is tested.",
      vi: "Tỷ lệ dân số có tình trạng bệnh tại một thời điểm. Tỷ lệ hiện mắc là lý do khiến các giá trị tiên đoán như PPV không chỉ là tính chất của xét nghiệm — chúng còn phụ thuộc vào đối tượng được xét nghiệm.",
    },
  },
  {
    id: "calibration",
    label: { en: "Calibration", vi: "Hiệu chuẩn" },
    aliases: { vi: ["hiệu chỉnh xác suất"] },
    definition: {
      en: "Whether predicted probabilities match observed frequencies: among samples given a probability of about 0.8, roughly 80% should have the condition. A model can rank well (high AUC) yet be poorly calibrated.",
      vi: "Xác suất dự đoán có khớp tần suất quan sát hay không: trong các mẫu được gán xác suất khoảng 0,8, khoảng 80% nên có bệnh. Một mô hình có thể xếp hạng tốt (AUC cao) nhưng hiệu chuẩn kém.",
    },
  },
  {
    id: "cross-validation",
    label: { en: "Cross-validation (k-fold)", vi: "Kiểm định chéo (k-fold)" },
    aliases: {
      en: ["k-fold cross-validation"],
      vi: ["kiểm định chéo k-fold", "cross-validation"],
    },
    definition: {
      en: "A resampling design: split the cohort into k folds, train on k−1 and validate on the remaining fold, rotating until every sample has been validated once. Every sample contributes to the estimate, which is more stable than a single holdout on a small cohort.",
      vi: "Thiết kế lấy mẫu lại: chia cohort thành k fold, huấn luyện trên k−1 fold và kiểm định trên fold còn lại, luân phiên đến khi mọi mẫu đều được kiểm định một lần. Mọi mẫu đều đóng góp vào ước lượng, nên ổn định hơn một lần holdout trên cohort nhỏ.",
    },
  },
  {
    id: "loocv",
    label: { en: "LOOCV (leave-one-out cross-validation)", vi: "LOOCV (leave-one-out)" },
    aliases: {
      en: ["leave-one-out cross-validation", "leave-one-out"],
      vi: ["leave-one-out"],
    },
    definition: {
      en: "The limiting case of k-fold with k = n: one sample is held out per fit, so training uses almost all data, but n fits are needed and the n estimates are highly correlated.",
      vi: "Trường hợp giới hạn của k-fold với k = n: mỗi lần giữ ra một mẫu, nên huấn luyện dùng gần như toàn bộ dữ liệu, nhưng cần n lần fit và n ước lượng tương quan mạnh với nhau.",
    },
  },
  {
    id: "out-of-fold",
    label: { en: "Out-of-fold prediction", vi: "Dự đoán ngoài fold" },
    aliases: { en: ["out-of-fold"], vi: ["ngoài fold"] },
    definition: {
      en: "A prediction for a sample made by a model that was not trained on that sample. Collecting one out-of-fold prediction per sample lets metrics and thresholds be computed without training-set optimism.",
      vi: "Dự đoán cho một mẫu bởi mô hình không được huấn luyện trên mẫu đó. Thu thập một dự đoán ngoài fold cho mỗi mẫu cho phép tính độ đo và chọn ngưỡng mà không bị lạc quan từ tập huấn luyện.",
    },
  },
  {
    id: "feature-selection",
    label: { en: "Feature selection", vi: "Chọn đặc trưng" },
    aliases: { vi: ["lựa chọn đặc trưng", "chọn lọc đặc trưng"] },
    definition: {
      en: "Choosing a subset of features before fitting. Selection must be fitted inside each training fold; fitting it on the full cohort first leaks validation information into training.",
      vi: "Chọn một tập con đặc trưng trước khi fit. Việc chọn phải được fit trong từng fold huấn luyện; fit trên toàn bộ cohort trước sẽ rò rỉ thông tin kiểm định vào huấn luyện.",
    },
  },
  {
    id: "f-test",
    label: { en: "F-test", vi: "F-test" },
    definition: {
      en: "A univariate feature score: the variance between class means divided by the variance within classes. It scores one feature at a time, so it cannot see combinations and can retain many correlated features.",
      vi: "Điểm chấm đặc trưng đơn biến: phương sai giữa các trung bình lớp chia phương sai trong nội bộ lớp. F-test chấm từng đặc trưng một nên không thấy được các tổ hợp và có thể giữ lại nhiều đặc trưng tương quan.",
    },
  },
  {
    id: "logistic-regression",
    label: { en: "Logistic regression", vi: "Hồi quy logistic" },
    aliases: { vi: ["hồi quy logistic"] },
    definition: {
      en: "A linear model for a binary label: it fits P(y = 1 | x) as a squashing (logistic) function of a weighted sum of features. It is often used as a transparent baseline that more complex models must beat by a clear margin.",
      vi: "Mô hình tuyến tính cho nhãn nhị phân: fit P(y = 1 | x) dưới dạng hàm logistic của tổng có trọng số các đặc trưng. Thường dùng làm mốc cơ sở minh bạch mà các mô hình phức tạp hơn cần vượt qua với chênh lệch rõ ràng.",
    },
  },
  {
    id: "overfitting",
    label: { en: "Overfitting", vi: "Overfitting" },
    aliases: { vi: ["khớp quá mức"] },
    definition: {
      en: "The model fits the training samples but does not generalise: training performance is high, validation performance is lower, and the gap grows with complexity or feature count. On a few hundred samples with thousands of correlated features, this is often the more common failure.",
      vi: "Mô hình khớp với mẫu huấn luyện nhưng không tổng quát hóa: hiệu năng huấn luyện cao, hiệu năng kiểm định thấp hơn, và khoảng cách tăng theo độ phức tạp hoặc số đặc trưng. Trên vài trăm mẫu với hàng nghìn đặc trưng tương quan, đây thường là thất bại phổ biến hơn.",
    },
  },
  {
    id: "underfitting",
    label: { en: "Underfitting", vi: "Underfitting" },
    definition: {
      en: "The model is too simple, or the features do not carry enough signal: training and validation performance are both poor.",
      vi: "Mô hình quá đơn giản, hoặc đặc trưng không mang đủ tín hiệu: hiệu năng trên cả huấn luyện và kiểm định đều thấp.",
    },
  },
  {
    id: "confusion-matrix",
    label: { en: "Confusion matrix", vi: "Ma trận nhầm lẫn" },
    aliases: { vi: ["ma trận nhầm lẫn"] },
    definition: {
      en: "The 2 × 2 table of true vs predicted calls (TP, FP, TN, FN) at a chosen threshold. Sensitivity, specificity, PPV and NPV are all read from this table at one operating point.",
      vi: "Bảng 2 × 2 của các lần gọi đúng/sai (TP, FP, TN, FN) tại một ngưỡng đã chọn. Độ nhạy, độ đặc hiệu, PPV và NPV đều được đọc từ bảng này ở một điểm vận hành.",
    },
  },
  {
    id: "batch-effect",
    label: { en: "Batch effect", vi: "Hiệu ứng lô" },
    aliases: { en: ["batch effects"], vi: ["hiệu ứng batch"] },
    definition: {
      en: "Systematic technical differences between processing batches (hospital, date, library preparation) that can be mistaken for biology. If batch correlates with the label, a model can learn the batch instead of the disease.",
      vi: "Khác biệt kỹ thuật hệ thống giữa các đợt xử lý (bệnh viện, ngày, chuẩn bị thư viện) có thể bị nhầm với tín hiệu sinh học. Nếu đợt xử lý tương quan với nhãn, mô hình có thể học đợt xử lý thay vì học bệnh.",
    },
  },
  {
    id: "external-validation",
    label: { en: "External validation", vi: "Kiểm định ngoại vi" },
    aliases: {
      en: ["external cohort"],
      vi: ["cohort ngoại vi", "đánh giá ngoại vi"],
    },
    definition: {
      en: "Testing the locked model on samples that played no role in training or model selection. It checks whether performance survives a change of population and setting, which internal cross-validation cannot show.",
      vi: "Kiểm tra mô hình đã khóa trên các mẫu không tham gia huấn luyện hay chọn mô hình. Kiểm định ngoại vi cho thấy hiệu năng có giữ được khi đổi quần thể và bối cảnh hay không — điều kiểm định chéo nội bộ không thể hiện.",
    },
  },
  {
    id: "mlflow",
    label: { en: "MLflow", vi: "MLflow" },
    definition: {
      en: "An open-source platform for the machine-learning lifecycle: experiment tracking (runs, parameters, metrics, artifacts) and a model registry. In the Part 3 setup, Omicslab provides identity, roles, storage and audit in front of it.",
      vi: "Nền tảng mã nguồn mở cho vòng đời học máy: theo dõi thí nghiệm (run, tham số, độ đo, artifact) và model registry. Trong thiết lập ở Phần 3, Omicslab cung cấp định danh, phân quyền, lưu trữ và audit phía trước MLflow.",
    },
  },
  {
    id: "model-registry",
    label: { en: "Model registry", vi: "Model registry" },
    aliases: { vi: ["MLflow registry"] },
    definition: {
      en: "A versioned store of registered models: each version is immutable, with its metrics, artifacts and approval state recorded. Deployments point at a version through an alias rather than rebuilding the model.",
      vi: "Kho lưu mô hình có phiên bản: mỗi phiên bản là bất biến, kèm độ đo, artifact và trạng thái phê duyệt. Việc triển khai trỏ tới một phiên bản qua alias thay vì xây dựng lại mô hình.",
    },
  },
  {
    id: "model-alias",
    label: { en: "Model alias", vi: "Alias mô hình" },
    aliases: { en: ["alias"], vi: ["alias"] },
    definition: {
      en: "A named pointer to a model version, such as candidate or production. A release is an alias change, and a rollback is the reverse alias change — the previous artifact is still there, so no retraining is needed.",
      vi: "Con trỏ có tên tới một phiên bản mô hình, ví dụ candidate hoặc production. Một lần release là một lần đổi alias, và rollback là đổi alias ngược lại — artifact cũ vẫn còn đó nên không cần huấn luyện lại.",
    },
  },
  {
    id: "rollback",
    label: { en: "Rollback", vi: "Rollback" },
    definition: {
      en: "Returning production to the previous model version, typically by moving the production alias back and recording the reason. Because old versions stay in the registry, rollback does not depend on retraining.",
      vi: "Đưa production về phiên bản mô hình trước đó, thường bằng cách chuyển alias production trở lại và ghi lại lý do. Vì các phiên bản cũ vẫn còn trong registry, rollback không phụ thuộc vào việc huấn luyện lại.",
    },
  },
  {
    id: "data-drift",
    label: { en: "Data drift", vi: "Data drift" },
    aliases: { en: ["input drift", "drift"], vi: ["drift"] },
    definition: {
      en: "A change in the distribution of incoming inputs over time (new hospitals, library preparations or populations). Drift can be monitored before outcome labels arrive, but it is a proxy — a stable model can still be wrong in a new population.",
      vi: "Sự thay đổi phân bố của dữ liệu đầu vào theo thời gian (bệnh viện mới, cách chuẩn bị thư viện mới hoặc quần thể mới). Drift có thể được theo dõi trước khi có nhãn kết quả, nhưng đây chỉ là chỉ báo thay thế — mô hình ổn định vẫn có thể sai trên quần thể mới.",
    },
  },
  {
    id: "canary-release",
    label: { en: "Canary / shadow release", vi: "Canary / shadow release" },
    aliases: {
      en: ["canary", "shadow release"],
      vi: ["canary", "shadow"],
    },
    definition: {
      en: "A cautious release strategy: route a small fraction of traffic to the new version (canary), or run it in parallel without serving its outputs (shadow), before making it production. For batch scoring, the equivalent is scoring a fixed evaluation cohort first.",
      vi: "Chiến lược release thận trọng: chuyển một phần nhỏ lưu lượng sang phiên bản mới (canary), hoặc chạy song song mà không dùng đầu ra của nó (shadow), trước khi đưa lên production. Với chấm điểm theo lô, cách tương đương là chấm một cohort đánh giá cố định trước.",
    },
  },
  {
    id: "hpc",
    label: { en: "HPC (high-performance computing)", vi: "HPC (điện toán hiệu năng cao)" },
    aliases: { en: ["high-performance computing"] },
    definition: {
      en: "Computing on clusters built for large workloads: many machines or cores working together, usually coordinated by a job scheduler. Used when a single workstation is too slow or too small for the data.",
      vi: "Điện toán hiệu năng cao: tính toán trên cụm máy được xây dựng cho khối lượng công việc lớn, thường được điều phối bởi bộ lập lịch job. Dùng khi một máy trạm đơn lẻ quá chậm hoặc quá nhỏ so với dữ liệu.",
    },
  },
  {
    id: "fastq",
    label: { en: "FASTQ", vi: "FASTQ" },
    definition: {
      en: "A text format for sequencing reads, storing each read's base sequence together with its per-base quality scores. It is typically the starting point of an analysis pipeline.",
      vi: "Định dạng văn bản cho các read giải trình tự, lưu trình tự base của mỗi read cùng điểm chất lượng theo từng base. Đây thường là điểm khởi đầu của pipeline phân tích.",
    },
  },
  {
    id: "bam",
    label: { en: "BAM", vi: "BAM" },
    definition: {
      en: "A compressed binary format for read alignments: where each read maps on the reference genome, and with what quality. BAM files are the usual input to variant calling.",
      vi: "Định dạng nhị phân đã nén cho các alignment của read: vị trí mỗi read gắn lên hệ gen tham chiếu và mức chất lượng. File BAM thường là đầu vào của bước gọi biến thể (variant calling).",
    },
  },
  {
    id: "cram",
    label: { en: "CRAM", vi: "CRAM" },
    definition: {
      en: "A reference-based compressed successor to BAM: it stores only the differences from the reference sequence, so files are typically much smaller, at the cost of also needing the matching reference.",
      vi: "Định dạng nén hướng tham chiếu, kế thừa của BAM: chỉ lưu phần khác biệt so với trình tự tham chiếu nên file thường nhỏ hơn nhiều, đổi lại cần có đúng file tham chiếu tương ứng.",
    },
  },
  {
    id: "vcf",
    label: { en: "VCF (Variant Call Format)", vi: "VCF (định dạng gọi biến thể)" },
    definition: {
      en: "The standard tabular text format for describing variants found in a sample: position, reference and alternate alleles, and per-sample genotypes and quality fields in columns.",
      vi: "Định dạng văn bản dạng bảng chuẩn để mô tả các biến thể tìm thấy trong mẫu: vị trí, allele tham chiếu và allele thay thế, cùng các trường genotype và chất lượng theo mẫu ở các cột.",
    },
  },
  {
    id: "gatk",
    label: { en: "GATK", vi: "GATK" },
    definition: {
      en: "The Genome Analysis Toolkit from the Broad Institute: a widely used set of tools for variant discovery and genotyping from sequencing reads, including the HaplotypeCaller best-practice workflows.",
      vi: "Genome Analysis Toolkit của Viện Broad: bộ công cụ được dùng rộng rãi để phát hiện biến thể và xác định genotype từ read giải trình tự, bao gồm các workflow HaplotypeCaller theo best practice.",
    },
  },
  {
    id: "acmg",
    label: { en: "ACMG", vi: "ACMG" },
    definition: {
      en: "The American College of Medical Genetics and Genomics. Its best-practice guidelines classify variants into five categories, from benign to pathogenic, using a combination of evidence types.",
      vi: "American College of Medical Genetics and Genomics. Hướng dẫn thực hành của ACMG phân loại biến thể thành năm nhóm, từ lành tính đến gây bệnh, dựa trên tổng hợp nhiều loại bằng chứng.",
    },
  },
  {
    id: "snp",
    label: { en: "SNP (single-nucleotide polymorphism)", vi: "SNP (đa hình đơn nucleotide)" },
    definition: {
      en: "A position in the genome where the reference and a sample differ by a single base, and the variant is common enough in populations to be called a polymorphism rather than a rare mutation.",
      vi: "Một vị trí trong hệ gen mà mẫu khác hệ gen tham chiếu đúng một base, và biến thể đủ phổ biến trong quần thể để được gọi là đa hình thay vì đột biến hiếm.",
    },
  },
  {
    id: "wgs",
    label: { en: "WGS (whole-genome sequencing)", vi: "WGS (giải trình tự toàn hệ gen)" },
    definition: {
      en: "Sequencing essentially the entire genome rather than selected regions (as in a targeted panel or exome). It gives broader coverage, but produces far more data and more incidental findings to handle.",
      vi: "Giải trình tự gần như toàn bộ hệ gen thay vì các vùng được chọn (như panel đích hoặc exome). WGS cho độ bao phủ rộng hơn, nhưng tạo ra nhiều dữ liệu hơn và nhiều phát hiện ngoài ý muốn cần xử lý hơn.",
    },
  },
  {
    id: "ont",
    label: { en: "ONT (Oxford Nanopore Technologies)", vi: "ONT (Oxford Nanopore Technologies)" },
    commonAliases: ["Oxford Nanopore"],
    definition: {
      en: "A long-read sequencing platform that reads DNA strands as they pass through nanopores, producing reads that can span tens to hundreds of kilobases. In these posts it is the platform compared for on-device basecalling.",
      vi: "Nền tảng giải trình tự long-read đọc sợi DNA khi đi qua các nanopore, tạo ra các read có thể dài hàng chục đến hàng trăm kilobase. Trong loạt bài này, ONT là nền tảng được so sánh về basecalling tại thiết bị (on-device).",
    },
  },
  {
    id: "gpu",
    label: { en: "GPU (graphics processing unit)", vi: "GPU (bộ xử lý đồ họa)" },
    definition: {
      en: "A processor originally built for graphics, now also used for highly parallel numeric work such as basecalling and alignment. Many independent reads can be processed at once, which suits these embarrassingly parallel steps.",
      vi: "Bộ xử lý vốn xây dựng cho đồ họa, nay cũng dùng cho các phép tính song song cao như basecalling và alignment. Nhiều read độc lập có thể được xử lý cùng lúc, phù hợp với các bước song song tự nhiên này.",
    },
  },
  {
    id: "cpu",
    label: { en: "CPU (central processing unit)", vi: "CPU (bộ xử lý trung tâm)" },
    definition: {
      en: "The general-purpose processor that runs the operating system and most pipeline steps. In benchmarks here, CPU time is reported alongside wall-clock time so parallel speed-ups are visible.",
      vi: "Bộ xử lý đa dụng chạy hệ điều hành và hầu hết các bước trong pipeline. Trong các benchmark ở đây, thời gian CPU được báo cáo cùng thời gian thực (wall-clock) để thấy mức tăng tốc từ song song hóa.",
    },
  },
  {
    id: "sv",
    label: { en: "SV (structural variant)", vi: "SV (biến thể cấu trúc)" },
    definition: {
      en: "In variant-analysis contexts: a larger genomic change — a deletion, duplication, inversion, insertion or translocation affecting a long stretch of DNA, typically longer than a single-nucleotide variant.",
      vi: "Trong bối cảnh phân tích biến thể: một thay đổi hệ gen lớn — xóa đoạn, lặp đoạn, đảo đoạn, chèn đoạn hoặc chuyển đoạn ảnh hưởng một đoạn DNA dài, thường dài hơn biến thể đơn nucleotide.",
    },
  },
  {
    id: "indel",
    label: { en: "Indel (insertion/deletion)", vi: "Indel (chèn/xóa đoạn)" },
    aliases: { en: ["indels"], vi: ["indels"] },
    definition: {
      en: "A small insertion or deletion of bases relative to the reference genome. Indels are harder to align and call than single-base substitutions because the read sequence shifts around them.",
      vi: "Một đoạn base được chèn vào hoặc xóa đi so với hệ gen tham chiếu. Indel khó căn chỉnh và gọi hơn thay thế đơn base vì trình tự read bị dịch chuyển xung quanh vị trí này.",
    },
  },
  {
    id: "vus",
    label: { en: "VUS (variant of uncertain significance)", vi: "VUS (biến thể ý nghĩa chưa rõ)" },
    definition: {
      en: "An ACMG category for variants whose evidence is conflicting or insufficient to classify as benign or pathogenic. A VUS result is not a diagnosis, and reclassification can occur as more evidence accumulates.",
      vi: "Nhóm phân loại ACMG cho các biến thể có bằng chứng mâu thuẫn hoặc chưa đủ để xếp loại lành tính hay gây bệnh. Kết quả VUS không phải chẩn đoán, và phân loại có thể thay đổi khi có thêm bằng chứng.",
    },
  },
  {
    id: "vaf",
    label: { en: "VAF (variant allele fraction)", vi: "VAF (tỷ lệ allele biến thể)" },
    definition: {
      en: "The fraction of reads (or cells) carrying the alternate allele at a variant site: ALT depth divided by total depth. In a diploid sample, a heterozygous germline variant sits near 0.5.",
      vi: "Tỷ lệ read (hoặc tế bào) mang allele thay thế tại một vị trí biến thể: độ sâu ALT chia tổng độ sâu. Trong mẫu lưỡng bội, biến thể germline dị hợp thường nằm gần 0,5.",
    },
  },
  {
    id: "gq",
    label: { en: "GQ (genotype quality)", vi: "GQ (chất lượng genotype)" },
    definition: {
      en: "In VCF files: a Phred-scaled confidence that the called genotype is correct. Higher GQ means the read evidence supports the genotype more strongly; thresholds vary by study design.",
      vi: "Trong file VCF: độ tin cậy theo thang Phred rằng genotype được gọi là đúng. GQ cao hơn nghĩa là bằng chứng từ read ủng hộ genotype mạnh hơn; ngưỡng áp dụng tùy thiết kế nghiên cứu.",
    },
  },
  {
    id: "mapq",
    label: { en: "MAPQ (mapping quality)", vi: "MAPQ (chất lượng căn chỉnh)" },
    definition: {
      en: "How confidently a read's reported alignment position is correct rather than one of several equivalent placements. Low-MAPQ reads often come from repetitive regions where the true origin is ambiguous.",
      vi: "Mức độ tin cậy rằng vị trí căn chỉnh được báo cáo của một read là đúng, thay vì một trong nhiều vị trí tương đương. Read có MAPQ thấp thường đến từ vùng lặp lại, nơi nguồn gốc thật không rõ ràng.",
    },
  },
  {
    id: "n50",
    label: { en: "N50", vi: "N50" },
    definition: {
      en: "A contiguity statistic for assemblies or read sets: the length at which half of the total sequence sits in pieces of that length or longer. Higher N50 generally means longer, less fragmented pieces — but it says nothing about correctness.",
      vi: "Chỉ số tính liên tục của bộ lắp ráp hoặc bộ read: độ dài mà tại đó một nửa tổng trình tự nằm trong các mảnh có độ dài bằng hoặc lớn hơn. N50 cao hơn thường nghĩa là các mảnh dài và ít đứt gãy hơn — nhưng không nói gì về độ chính xác.",
    },
  },
  {
    id: "giab",
    label: { en: "GIAB (Genome in a Bottle)", vi: "GIAB (Genome in a Bottle)" },
    definition: {
      en: "A NIST-led effort that publishes deeply characterised reference genomes (such as HG002) with high-confidence variant truth sets, used as benchmarks for comparing pipelines and callers.",
      vi: "Chương trình do NIST dẫn dắt công bố các hệ gen tham chiếu được đặc trưng sâu (như HG002) kèm bộ biến thể chuẩn có độ tin cậy cao, dùng làm mốc benchmark để so sánh pipeline và bộ gọi biến thể.",
    },
  },
  {
    id: "vep",
    label: { en: "VEP (Variant Effect Predictor)", vi: "VEP (Variant Effect Predictor)" },
    definition: {
      en: "Ensembl's annotation tool: given a variant, it reports the predicted consequence for each affected transcript (missense, synonymous, splice-region, …) plus population and clinical annotations.",
      vi: "Công cụ chú thích của Ensembl: với một biến thể, VEP báo cáo hậu quả dự đoán cho từng transcript bị ảnh hưởng (missense, synonymous, vùng cắt nối,…) cùng chú thích quần thể và lâm sàng.",
    },
  },
  {
    id: "bwa",
    label: { en: "BWA (Burrows–Wheeler Aligner)", vi: "BWA (Burrows–Wheeler Aligner)" },
    definition: {
      en: "A widely used read aligner based on the Burrows–Wheeler transform, which indexes the reference genome compactly so reads can be placed quickly. BWA-MEM is the variant most pipelines use for DNA reads.",
      vi: "Bộ công cụ căn chỉnh read được dùng rộng rãi, dựa trên biến đổi Burrows–Wheeler giúp lập chỉ mục hệ gen tham chiếu gọn để đặt read nhanh. BWA-MEM là biến thể mà hầu hết pipeline dùng cho read DNA.",
    },
  },
  {
    id: "qc",
    label: { en: "QC (quality control)", vi: "QC (kiểm soát chất lượng)" },
    aliases: { en: ["quality control"], vi: ["kiểm soát chất lượng"] },
    definition: {
      en: "Checks on data quality before and during analysis — read counts, base qualities, duplication rates, contamination, and similar metrics. QC failures are usually investigated before any biological interpretation.",
      vi: "Các phép kiểm tra chất lượng dữ liệu trước và trong phân tích — số lượng read, chất lượng base, tỷ lệ trùng lặp, nhiễm chéo và các chỉ số tương tự. Lỗi QC thường được điều tra trước khi diễn giải sinh học.",
    },
  },
  {
    id: "dna",
    label: { en: "DNA (deoxyribonucleic acid)", vi: "DNA (axit deoxyribonucleic)" },
    definition: {
      en: "The molecule that stores genetic instructions in cells: two strands of nucleotide bases (A, T, C, G) wound together. Sequencing reads this base order from a sample.",
      vi: "Phân tử lưu trữ hướng dẫn di truyền trong tế bào: hai sợi nucleotide (A, T, C, G) xoắn vào nhau. Giải trình tự đọc thứ tự các base này từ một mẫu.",
    },
  },
  {
    id: "rna",
    label: { en: "RNA (ribonucleic acid)", vi: "RNA (axit ribonucleic)" },
    definition: {
      en: "A single-stranded cousin of DNA that carries messages from genes and, in many viruses, the genome itself. RNA sequencing profiles which genes are transcribed and at what level.",
      vi: "Một họ hàng sợi đơn của DNA, mang thông điệp từ gen và — ở nhiều virus — chính là hệ gen. Giải trình tự RNA lập hồ sơ gen nào được phiên mã và ở mức độ nào.",
    },
  },
  {
    id: "pcr",
    label: { en: "PCR (polymerase chain reaction)", vi: "PCR (phản ứng chuỗi polymerase)" },
    definition: {
      en: "A laboratory method that repeatedly copies a chosen DNA region, amplifying it millions of times so it can be detected or sequenced. Library preparation for most sequencing starts with PCR or a related amplification step.",
      vi: "Phương pháp phòng thí nghiệm nhân bản lặp lại một vùng DNA được chọn, khuếch đại lên hàng triệu lần để có thể phát hiện hoặc giải trình tự. Chuẩn bị thư viện cho hầu hết giải trình tự bắt đầu bằng PCR hoặc bước khuếch đại tương tự.",
    },
  },
  {
    id: "ngs",
    label: { en: "NGS (next-generation sequencing)", vi: "NGS (giải trình tự thế hệ mới)" },
    aliases: { en: ["next-generation sequencing"] },
    definition: {
      en: "High-throughput sequencing technologies that read millions of short (or, for long-read platforms, long) DNA fragments in parallel. NGS is the umbrella term covering the platforms used across this site.",
      vi: "Thuật ngữ chung cho các công nghệ giải trình tự thông lượng cao, đọc hàng triệu đoạn DNA ngắn (hoặc dài, với nền tảng long-read) song song. NGS bao quát các nền tảng được dùng trên trang này.",
    },
  },
  {
    id: "slurm",
    label: { en: "Slurm", vi: "Slurm" },
    definition: {
      en: "A workload manager for HPC clusters: users submit jobs with resource requests (CPUs, memory, time), and Slurm schedules them onto cluster nodes and accounts for usage.",
      vi: "Bộ quản lý khối lượng công việc cho cụm HPC: người dùng gửi job kèm yêu cầu tài nguyên (CPU, bộ nhớ, thời gian), Slurm xếp lịch chạy trên các nút cụm và ghi nhận mức sử dụng.",
    },
  },
  {
    id: "wdl",
    label: { en: "WDL (Workflow Description Language)", vi: "WDL (Workflow Description Language)" },
    definition: {
      en: "A language for describing data-processing workflows as tasks and calls, designed to run portably across local machines, HPC schedulers, and cloud engines such as Cromwell.",
      vi: "Ngôn ngữ mô tả workflow xử lý dữ liệu dưới dạng task và call, thiết kế để chạy linh hoạt trên máy cục bộ, bộ lập lịch HPC và các engine đám mây như Cromwell.",
    },
  },
  {
    id: "gc-content",
    label: { en: "GC content", vi: "Hàm lượng GC" },
    aliases: { en: ["GC"], vi: ["GC"] },
    definition: {
      en: "The fraction of bases in a sequence that are guanine (G) or cytosine (C). Extreme GC content can bias amplification and sequencing coverage in some protocols.",
      vi: "Tỷ lệ các base thuộc nhóm guanine (G) hoặc cytosine (C) trong một trình tự. Hàm lượng GC cực đoan có thể làm lệch khuếch đại và độ bao phủ giải trình tự ở một số quy trình.",
    },
  },
  {
    id: "ram",
    label: { en: "RAM (random-access memory)", vi: "RAM (bộ nhớ truy cập ngẫu nhiên)" },
    definition: {
      en: "The fast working memory a running program uses. Memory limits are a common cause of pipeline job failures — tools often need several times the input file size in RAM.",
      vi: "Bộ nhớ làm việc tốc độ cao mà chương trình đang chạy sử dụng. Giới hạn bộ nhớ là nguyên nhân phổ biến khiến job pipeline thất bại — nhiều công cụ cần RAM gấp nhiều lần kích thước file đầu vào.",
    },
  },
  {
    id: "md5",
    label: { en: "MD5 (checksum)", vi: "MD5 (mã kiểm tra)" },
    definition: {
      en: "A short fingerprint computed from a file's contents. Comparing checksums after transfer or download shows whether the file arrived unchanged; a single changed byte produces a completely different value.",
      vi: "Dấu vân tay ngắn được tính từ nội dung file. So sánh mã kiểm tra sau khi chuyển hoặc tải file cho thấy file có toàn vẹn hay không; chỉ một byte thay đổi cũng cho giá trị hoàn toàn khác.",
    },
  },
  {
    id: "aws",
    label: { en: "AWS (Amazon Web Services)", vi: "AWS (Amazon Web Services)" },
    definition: {
      en: "Amazon's cloud platform: on-demand compute, storage, and managed services accessed over the internet. In these posts AWS appears as one option for hosting pipelines and data, alongside on-premise HPC.",
      vi: "Nền tảng đám mây của Amazon: compute, lưu trữ và dịch vụ quản trị theo nhu cầu qua internet. Trong các bài này, AWS xuất hiện như một lựa chọn lưu trữ pipeline và dữ liệu bên cạnh HPC tại chỗ.",
    },
  },
  {
    id: "ssh",
    label: { en: "SSH (Secure Shell)", vi: "SSH (Secure Shell)" },
    definition: {
      en: "An encrypted protocol for logging into a remote machine and running commands there, and for forwarding other traffic through that encrypted connection. It is the usual way into HPC login nodes.",
      vi: "Giao thức mã hóa để đăng nhập máy từ xa, chạy lệnh ở đó và chuyển tiếp lưu lượng khác qua kết nối đã mã hóa. Đây là cách thông thường để vào nút đăng nhập của HPC.",
    },
  },
  {
    id: "ncbi",
    label: { en: "NCBI (National Center for Biotechnology Information)", vi: "NCBI (Trung tâm Thông tin Công nghệ sinh học Quốc gia)" },
    definition: {
      en: "A US institute that hosts major public biology databases — including GenBank sequences, PubMed literature records, and the datasets many pipelines download as references.",
      vi: "Viện của Hoa Kỳ quản lý các cơ sở dữ liệu sinh học công cộng lớn — bao gồm trình tự GenBank, bản ghi PubMed và các bộ dữ liệu mà nhiều pipeline tải về làm tham chiếu.",
    },
  },
  {
    id: "ena",
    label: { en: "ENA (European Nucleotide Archive)", vi: "ENA (European Nucleotide Archive)" },
    definition: {
      en: "Europe's public archive for nucleotide sequencing data, operated by EMBL-EBI. Raw reads from many published studies — the ones reused in these posts — are deposited there under stable accession numbers.",
      vi: "Kho lưu dữ liệu giải trình tự nucleotide công cộng của châu Âu, vận hành bởi EMBL-EBI. Read thô từ nhiều nghiên cứu đã công bố — những bộ được dùng lại trong các bài này — được lưu tại đây dưới mã truy cập ổn định.",
    },
  },
  {
    id: "cosmic",
    label: { en: "COSMIC", vi: "COSMIC" },
    definition: {
      en: "The Catalogue of Somatic Mutations in Cancer: a curated database of cancer-associated somatic mutations, used to check whether a tumour variant has been seen before and how often.",
      vi: "Catalogue of Somatic Mutations in Cancer: cơ sở dữ liệu chọn lọc các đột biến somatic liên quan ung thư, dùng để kiểm tra biến thể khối u đã từng xuất hiện chưa và tần suất ra sao.",
    },
  },
  {
    id: "vfdb",
    label: { en: "VFDB (Virulence Factor Database)", vi: "VFDB (Virulence Factor Database)" },
    definition: {
      en: "A database of bacterial virulence factors — genes that help pathogens colonise hosts and cause disease. Screening a genome against VFDB is a standard step in pathogen analyses.",
      vi: "Cơ sở dữ liệu các yếu tố độc lực của vi khuẩn — các gen giúp tác nhân gây bệnh xâm nhập vật chủ và gây bệnh. Sàng lọc hệ gen so với VFDB là bước chuẩn trong phân tích tác nhân gây bệnh.",
    },
  },
  {
    id: "silva",
    label: { en: "SILVA", vi: "SILVA" },
    definition: {
      en: "A curated database of small- and large-subunit ribosomal RNA sequences (16S/18S and 23S/28S), used as the reference for classifying bacteria and archaea in amplicon studies.",
      vi: "Cơ sở dữ liệu chọn lọc các trình tự RNA ribosome tiểu đơn vị nhỏ và lớn (16S/18S và 23S/28S), dùng làm tham chiếu phân loại vi khuẩn và cổ khuẩn trong nghiên cứu amplicon.",
    },
  },
  {
    id: "ffpe",
    label: { en: "FFPE (formalin-fixed, paraffin-embedded)", vi: "FFPE (cố định formalin, vùi paraffin)" },
    definition: {
      en: "The standard way hospital pathology samples are preserved: fixed in formalin and embedded in paraffin wax blocks. FFPE DNA is fragmented and chemically damaged, which complicates sequencing.",
      vi: "Cách bảo quản mẫu bệnh học chuẩn trong bệnh viện: cố định bằng formalin và vùi trong khối sáp paraffin. DNA từ FFPE bị phân mảnh và hư hại hóa học, gây khó khăn cho giải trình tự.",
    },
  },
  {
    id: "hla",
    label: { en: "HLA (human leukocyte antigen)", vi: "HLA (kháng nguyên bạch cầu người)" },
    definition: {
      en: "A highly variable set of genes encoding cell-surface proteins that present peptides to the immune system. HLA typing matters for transplantation matching and for disease-association studies.",
      vi: "Nhóm gen biến thiên cao mã hóa các protein bề mặt tế bào trình diện peptide cho hệ miễn dịch. Xác định kiểu HLA quan trọng trong ghép tạng và nghiên cứu liên quan bệnh.",
    },
  },
  {
    id: "gwas",
    label: { en: "GWAS (genome-wide association study)", vi: "GWAS (nghiên cứu liên kết toàn hệ gen)" },
    definition: {
      en: "A study design that tests millions of common variants across many people for association with a trait or disease. GWAS hits are statistical associations that need follow-up to find causal variants.",
      vi: "Thiết kế nghiên cứu kiểm định hàng triệu biến thể phổ biến trên nhiều người về liên kết với một tính trạng hoặc bệnh. Các tín hiệu GWAS là liên kết thống kê, cần nghiên cứu tiếp để tìm biến thể nhân quả.",
    },
  },
  {
    id: "wes",
    label: { en: "WES (whole-exome sequencing)", vi: "WES (giải trình tự toàn exome)" },
    aliases: { en: ["whole-exome sequencing", "whole exome sequencing"] },
    definition: {
      en: "Sequencing only the exome — the roughly 1–2% of the genome that codes for proteins. It captures most disease-causing coding variants at a fraction of whole-genome cost and data volume.",
      vi: "Giải trình tự chỉ exome — khoảng 1–2% hệ gen mã hóa protein. WES bao phủ hầu hết biến thể mã hóa gây bệnh với chi phí và lượng dữ liệu chỉ bằng một phần của toàn hệ gen.",
    },
  },
  {
    id: "nipt",
    label: { en: "NIPT (non-invasive prenatal testing)", vi: "NIPT (xét nghiệm tiền sản không xâm lấn)" },
    definition: {
      en: "A prenatal screening test that analyses cell-free fetal DNA in maternal blood, usually for common trisomies. NIPT is screening, not diagnosis: positive results are confirmed with a diagnostic test.",
      vi: "Xét nghiệm sàng lọc tiền sản phân tích cfDNA của thai trong máu mẹ, thường để tầm soát các trisomy phổ biến. NIPT là sàng lọc, không phải chẩn đoán: kết quả dương được xác nhận bằng xét nghiệm chẩn đoán.",
    },
  },
  {
    id: "brca",
    label: { en: "BRCA (breast cancer genes)", vi: "BRCA (gen ung thư vú)" },
    definition: {
      en: "Short names for the BRCA1 and BRCA2 genes, which normally help repair DNA damage. Inherited pathogenic variants in these genes substantially raise breast and ovarian cancer risk.",
      vi: "Tên ngắn của hai gen BRCA1 và BRCA2, vốn giúp sửa chữa tổn thương DNA. Các biến thể gây bệnh di truyền ở hai gen này làm tăng đáng kể nguy cơ ung thư vú và buồng trứng.",
    },
  },
  {
    id: "quast",
    label: { en: "QUAST", vi: "QUAST" },
    definition: {
      en: "A tool for evaluating genome assemblies: contig counts and lengths, N50, GC content, and — when a reference is given — misassemblies and missed regions.",
      vi: "Công cụ đánh giá bộ lắp ráp hệ gen: số lượng và độ dài contig, N50, hàm lượng GC và — khi có hệ gen tham chiếu — các lỗi lắp ráp và vùng bị bỏ sót.",
    },
  },
  {
    id: "busco",
    label: { en: "BUSCO", vi: "BUSCO" },
    definition: {
      en: "An assessment of assembly or annotation completeness based on expected single-copy genes for a lineage: how many are found intact, fragmented, or missing.",
      vi: "Đánh giá độ hoàn chỉnh của bộ lắp ráp hoặc chú thích dựa trên các gen đơn bản sao kỳ vọng theo một dòng tiến hóa: có bao nhiêu gen được tìm thấy nguyên vẹn, đứt gãy hoặc thiếu.",
    },
  },
  {
    id: "igv",
    label: { en: "IGV (Integrative Genomics Viewer)", vi: "IGV (Integrative Genomics Viewer)" },
    definition: {
      en: "An interactive genome browser for visually inspecting alignments, variant calls, and coverage tracks against a reference genome — a common way to sanity-check a call before trusting it.",
      vi: "Trình duyệt hệ gen tương tác để quan sát trực tiếp các alignment, biến thể được gọi và đường bao phủ so với hệ gen tham chiếu — cách phổ biến để kiểm tra nhanh một kết quả gọi trước khi tin cậy.",
    },
  },
  {
    id: "dragen",
    label: { en: "DRAGEN", vi: "DRAGEN" },
    definition: {
      en: "Illumina's hardware-accelerated secondary-analysis platform, covering mapping, variant calling, and related steps. Its speed comes from dedicated FPGA hardware, with accuracy trade-offs that depend on the configuration.",
      vi: "Nền tảng phân tích thứ cấp tăng tốc bằng phần cứng của Illumina, bao gồm căn chỉnh, gọi biến thể và các bước liên quan. Tốc độ đến từ phần cứng FPGA chuyên dụng, với đánh đổi độ chính xác tùy cấu hình.",
    },
  },
  {
    id: "bed",
    label: { en: "BED (Browser Extensible Data)", vi: "BED (định dạng khoảng/genomic)" },
    definition: {
      en: "A simple tab-delimited format for genomic intervals — chromosome, start, end, and optional name or score. BED files are used for target regions, peaks, and annotation tracks.",
      vi: "Định dạng phân cách bằng tab đơn giản cho các khoảng hệ gen — nhiễm sắc thể, vị trí bắt đầu, kết thúc và tên/điểm tùy chọn. File BED được dùng cho vùng đích, đỉnh tín hiệu và rãnh chú thích.",
    },
  },
  {
    id: "q30",
    label: { en: "Q30", vi: "Q30" },
    definition: {
      en: "A Phred quality score of 30 for a base call, meaning an estimated error probability of 1 in 1,000. Sequencing runs are commonly summarised by the percentage of bases reaching Q30 or better.",
      vi: "Điểm chất lượng Phred bằng 30 cho một lần gọi base, nghĩa là xác suất sai ước tính 1/1.000. Các lượt giải trình tự thường được tóm tắt bằng tỷ lệ phần trăm base đạt Q30 trở lên.",
    },
  },
  {
    id: "umi",
    label: { en: "UMI (unique molecular identifier)", vi: "UMI (định danh phân tử duy nhất)" },
    definition: {
      en: "A short random barcode attached to each original DNA molecule before PCR. Reads sharing a UMI come from the same molecule, so they can be collapsed to remove PCR duplicates and correct copying errors.",
      vi: "Barcode ngẫu nhiên ngắn gắn vào mỗi phân tử DNA gốc trước PCR. Các read cùng UMI xuất phát từ cùng một phân tử, nên có thể gộp lại để loại trùng lặp PCR và sửa lỗi sao chép.",
    },
  },
  {
    id: "cds",
    label: { en: "CDS (coding sequence)", vi: "CDS (trình tự mã hóa)" },
    definition: {
      en: "The part of a transcript that is translated into protein, from the start codon to the stop codon. Variant-effect tools report CDS changes separately from untranslated-region changes.",
      vi: "Phần của transcript được dịch thành protein, từ codon mở đầu đến codon kết thúc. Các công cụ dự đoán hậu quả biến thể báo cáo thay đổi CDS tách riêng với thay đổi vùng không dịch mã.",
    },
  },
  {
    id: "llm",
    label: { en: "LLM (large language model)", vi: "LLM (mô hình ngôn ngữ lớn)" },
    definition: {
      en: "A neural language model trained on very large text corpora, used here for drafting, summarising, and code assistance. Outputs can be fluent yet wrong, so factual claims still need checking against sources.",
      vi: "Mô hình ngôn ngữ mạng nơ-ron được huấn luyện trên kho văn bản rất lớn, dùng ở đây để soạn thảo, tóm tắt và hỗ trợ viết mã. Đầu ra có thể trôi chảy nhưng sai, nên các khẳng định thực tế vẫn cần kiểm tra với nguồn.",
    },
  },
  {
    id: "ai",
    label: { en: "AI (artificial intelligence)", vi: "AI (trí tuệ nhân tạo)" },
    definition: {
      en: "Systems that learn patterns from data rather than following only hand-written rules. In these posts, AI usually means machine-learning classifiers trained on omics measurements.",
      vi: "Các hệ thống học mẫu từ dữ liệu thay vì chỉ theo quy tắc viết sẵn. Trong các bài này, AI thường chỉ bộ phân loại học máy được huấn luyện trên dữ liệu omics.",
    },
  },
  {
    id: "long-read",
    label: { en: "Long-read sequencing", vi: "Giải trình tự long-read" },
    aliases: { en: ["long-read", "long reads"], vi: ["long-read"] },
    definition: {
      en: "Sequencing that produces reads tens to hundreds of kilobases long, able to span repetitive regions and structural variants whole. The trade-off is typically higher per-base error than short-read platforms.",
      vi: "Giải trình tự tạo ra các read dài hàng chục đến hàng trăm kilobase, có thể bao trọn vùng lặp lại và biến thể cấu trúc. Đánh đổi thường là lỗi theo base cao hơn nền tảng short-read.",
    },
  },
  {
    id: "short-read",
    label: { en: "Short-read sequencing", vi: "Giải trình tự short-read" },
    aliases: { en: ["short-read", "short reads"], vi: ["short-read"] },
    definition: {
      en: "Sequencing that produces reads of roughly 100–300 bases, as on Illumina platforms. Short reads are accurate and cheap per base, but must be assembled or mapped to reconstruct longer context.",
      vi: "Giải trình tự tạo ra các read khoảng 100–300 base, như trên nền tảng Illumina. Short-read chính xác và rẻ theo base, nhưng cần lắp ráp hoặc căn chỉnh để tái cấu trúc bối cảnh dài hơn.",
    },
  },
  {
    id: "single-cell",
    label: { en: "Single-cell analysis", vi: "Phân tích đơn tế bào" },
    aliases: { en: ["single-cell"], vi: ["single-cell"] },
    definition: {
      en: "Measuring molecular profiles (usually RNA) cell by cell instead of from a pooled sample, revealing differences between individual cells that bulk measurements average away.",
      vi: "Đo hồ sơ phân tử (thường là RNA) theo từng tế bào thay vì mẫu gộp, làm lộ ra khác biệt giữa các tế bào riêng lẻ mà phép đo khối (bulk) làm trung bình mất đi.",
    },
  },
  {
    id: "rna-seq",
    label: { en: "RNA-seq", vi: "RNA-seq" },
    definition: {
      en: "Sequencing of RNA molecules in a sample, used to quantify gene expression, detect splice junctions, and find fusion transcripts. Counts per gene are the usual starting point for differential-expression analysis.",
      vi: "Giải trình tự các phân tử RNA trong mẫu, dùng để định lượng biểu hiện gen, phát hiện điểm nối cắt và tìm transcript dung hợp. Số đếm theo gen là điểm khởi đầu thông thường cho phân tích biểu hiện vi phân.",
    },
  },
  {
    id: "variant-calling",
    label: { en: "Variant calling", vi: "Gọi biến thể (variant calling)" },
    aliases: { vi: ["variant calling"] },
    definition: {
      en: "The computational step that inspects aligned reads and decides which positions differ from the reference, with what genotype and confidence. Errors here propagate into every downstream interpretation.",
      vi: "Bước tính toán kiểm tra các read đã căn chỉnh và quyết định vị trí nào khác hệ gen tham chiếu, với genotype và độ tin cậy bao nhiêu. Sai sót ở đây lan truyền vào mọi diễn giải phía sau.",
    },
  },
  {
    id: "paired-end",
    label: { en: "Paired-end sequencing", vi: "Giải trình tự paired-end" },
    aliases: { en: ["paired-end"], vi: ["paired-end"] },
    definition: {
      en: "Sequencing both ends of a DNA fragment, producing two reads that point toward each other. The pair's spacing helps alignment and structural-variant detection beyond what either read alone could do.",
      vi: "Giải trình tự cả hai đầu của một đoạn DNA, tạo ra hai read hướng vào nhau. Khoảng cách cặp read hỗ trợ căn chỉnh và phát hiện biến thể cấu trúc vượt khả năng của từng read đơn lẻ.",
    },
  },
  {
    id: "genome-wide",
    label: { en: "Genome-wide", vi: "Toàn hệ gen" },
    definition: {
      en: "Covering effectively the whole genome rather than selected regions. The term is used for both assay scope (whole-genome sequencing) and analysis scope (genome-wide association studies).",
      vi: "Bao phủ gần như toàn bộ hệ gen thay vì các vùng chọn lọc. Thuật ngữ này dùng cho cả phạm vi xét nghiệm (giải trình tự toàn hệ gen) lẫn phạm vi phân tích (nghiên cứu liên kết toàn hệ gen).",
    },
  },
  {
    id: "multi-omics",
    label: { en: "Multi-omics", vi: "Đa omics (multi-omics)" },
    aliases: { en: ["multiomics", "multimodal"], vi: ["multiomics"] },
    definition: {
      en: "Combining measurements from several molecular layers — for example DNA copy number, methylation, and fragment patterns from the same cfDNA sample — into one analysis. Each layer carries partially independent signal.",
      vi: "Kết hợp số đo từ nhiều lớp phân tử — ví dụ số bản sao DNA, methylation và mô hình đoạn từ cùng một mẫu cfDNA — vào một phân tích chung. Mỗi lớp mang tín hiệu bán độc lập.",
    },
  },
  {
    id: "basecalling",
    label: { en: "Basecalling", vi: "Basecalling (gọi base)" },
    definition: {
      en: "Converting the raw signal recorded during sequencing (for nanopore, electrical current traces) into DNA base sequences with quality scores. Model choice and hardware here directly affect downstream accuracy.",
      vi: "Chuyển tín hiệu thô ghi lại trong giải trình tự (với nanopore là dòng điện qua lỗ) thành trình tự base kèm điểm chất lượng. Lựa chọn mô hình và phần cứng ở bước này ảnh hưởng trực tiếp độ chính xác phía sau.",
    },
  },
  {
    id: "germline",
    label: { en: "Germline variant", vi: "Biến thể germline (hệ gen di truyền)" },
    aliases: { en: ["germline"], vi: ["germline"] },
    definition: {
      en: "A variant present in the egg or sperm — and therefore in (nearly) every cell of the person who inherits it. Germline variants are contrasted with somatic variants acquired during life, typically in tumours.",
      vi: "Biến thể có trong trứng hoặc tinh trùng — và do đó trong (gần như) mọi tế bào của người thừa hưởng. Biến thể germline đối lập với biến thể somatic tích lũy trong đời sống, điển hình ở khối u.",
    },
  },
  {
    id: "somatic",
    label: { en: "Somatic variant", vi: "Biến thể somatic (nhiễm phải)" },
    aliases: { en: ["somatic"], vi: ["somatic"] },
    definition: {
      en: "A variant acquired during life in some cells, most notably in tumours, and not passed to offspring. Somatic calling compares tumour against matched normal tissue to separate acquired changes from germline ones.",
      vi: "Biến thể tích lũy trong đời sống ở một số tế bào, nổi bật nhất trong khối u, và không truyền cho thế hệ sau. Gọi biến thể somatic so sánh khối u với mô lành đối chứng để tách thay đổi tích lũy khỏi biến thể germline.",
    },
  },
  {
    id: "allele",
    label: { en: "Allele", vi: "Allele (alen)" },
    definition: {
      en: "One version of a genomic position: at a variant site, the reference allele is the genome's base and the alternate allele is the differing one carried by the sample.",
      vi: "Một phiên bản của một vị trí hệ gen: tại vị trí biến thể, allele tham chiếu là base của hệ gen tham chiếu, còn allele thay thế là bản khác mà mẫu mang theo.",
    },
  },
  {
    id: "genotype",
    label: { en: "Genotype", vi: "Genotype (kiểu gen)" },
    aliases: { en: ["genotypes"], vi: ["genotype"] },
    definition: {
      en: "The pair of alleles a sample carries at a position (for diploid genomes): homozygous reference, heterozygous, or homozygous alternate. Variant calling infers genotypes from read evidence.",
      vi: "Cặp allele mà mẫu mang tại một vị trí (với hệ gen lưỡng bội): đồng hợp tham chiếu, dị hợp hoặc đồng hợp thay thế. Gọi biến thể suy luận genotype từ bằng chứng read.",
    },
  },
  {
    id: "haplotype",
    label: { en: "Haplotype", vi: "Haplotype (kiểu haplotype)" },
    aliases: { en: ["haplotypes"], vi: ["haplotype"] },
    definition: {
      en: "The set of alleles inherited together on one chromosome copy. Phasing assigns variants to the maternal or paternal haplotype, which matters when two variants may interact.",
      vi: "Tập hợp allele được thừa hưởng cùng nhau trên một bản sao nhiễm sắc thể. Pha haplotype gán biến thể về haplotype của mẹ hoặc cha, quan trọng khi hai biến thể có thể tương tác.",
    },
  },
  {
    id: "reference-genome",
    label: { en: "Reference genome", vi: "Hệ gen tham chiếu" },
    aliases: { en: ["reference genomes"], vi: ["hệ gen tham chiếu"] },
    definition: {
      en: "A standard, extensively characterised genome sequence (such as GRCh38) used as the coordinate system every sample is aligned and compared against. Results are only meaningful relative to a stated reference build.",
      vi: "Trình tự hệ gen chuẩn, được đặc trưng kỹ (như GRCh38), dùng làm hệ tọa độ để căn chỉnh và so sánh mọi mẫu. Kết quả chỉ có ý nghĩa khi gắn với một phiên bản tham chiếu cụ thể.",
    },
  },
];

export const glossaryById: Record<string, GlossaryTerm> = Object.fromEntries(
  glossary.map((term) => [term.id, term]),
);

/**
 * Surface forms for one locale: the locale label, its locale aliases, and
 * the shared abbreviations. Sorted longest-first so e.g. "T_CNA" wins over
 * "CNA" and "model alias" wins over "alias" in a single regex alternation.
 */
export function glossaryPatterns(locale: Locale): Array<{ id: string; pattern: string }> {
  // Dedupe case-insensitively but keep the original casing: acronyms are
  // matched case-sensitively (see `rehypeGlossary`) so Vietnamese words like
  // "ai" or "em" do not open the AI / EM definitions.
  const seen = new Map<string, { id: string; pattern: string }>();
  for (const term of glossary) {
    // Labels may carry a parenthetical expansion ("AUC (area under …)");
    // the short head ("AUC") is what actually appears in prose.
    const shortLabel = term.label[locale].replace(/\s*\(.*\)\s*$/, "");
    const forms = [
      term.label[locale],
      shortLabel,
      ...(term.aliases?.[locale] ?? []),
      ...(term.commonAliases ?? []),
    ];
    for (const form of forms) {
      const key = form.toLocaleLowerCase(locale);
      if (!seen.has(key)) seen.set(key, { id: term.id, pattern: form });
    }
  }
  return Array.from(seen.values()).sort(
    (a, b) => b.pattern.length - a.pattern.length,
  );
}
