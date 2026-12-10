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
    aliases: { vi: ["kiểm soát chất lượng"] },
    definition: {
      en: "Checks on data quality before and during analysis — read counts, base qualities, duplication rates, contamination, and similar metrics. QC failures are usually investigated before any biological interpretation.",
      vi: "Các phép kiểm tra chất lượng dữ liệu trước và trong phân tích — số lượng read, chất lượng base, tỷ lệ trùng lặp, nhiễm chéo và các chỉ số tương tự. Lỗi QC thường được điều tra trước khi diễn giải sinh học.",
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
  const seen = new Map<string, string>();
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
      if (!seen.has(key)) seen.set(key, term.id);
    }
  }
  return Array.from(seen.entries())
    .map(([pattern, id]) => ({ id, pattern }))
    .sort((a, b) => b.pattern.length - a.pattern.length);
}
