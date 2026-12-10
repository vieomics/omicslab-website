import JsonLd from "@/components/Seo/JsonLd";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/metadata";
import { localizedRoutePaths } from "@/i18n/paths";
import { faqJsonLd } from "@/utils/structuredData";
import BioinformaticsGuideView from "@/views/BioinformaticsGuideView";
import type { Metadata } from "next";

const dict = getDictionary("vi");
const content = dict.bioinformaticsGuide;
const paths = localizedRoutePaths.bioinformaticsGuide;

export const metadata: Metadata = pageMetadata({
  locale: "vi",
  path: paths.vi,
  pathByLocale: paths,
  title: content.metadataTitle,
  description: content.metadataDescription,
});

export default function BioinformaticsGuidePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(content.faq.items)} />
      <BioinformaticsGuideView content={content} dict={dict} locale="vi" />
    </>
  );
}
