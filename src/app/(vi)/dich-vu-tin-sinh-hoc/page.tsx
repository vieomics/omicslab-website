import JsonLd from "@/components/Seo/JsonLd";
import { getDictionary } from "@/i18n";
import { pageMetadata } from "@/i18n/metadata";
import { localizedRoutePaths } from "@/i18n/paths";
import { getAllPosts } from "@/utils/markdown";
import { faqJsonLd, serviceJsonLd } from "@/utils/structuredData";
import BioinformaticsServicesView from "@/views/BioinformaticsServicesView";
import type { Metadata } from "next";

const dict = getDictionary("vi");
const content = dict.bioinformaticsServices;
const paths = localizedRoutePaths.bioinformaticsServices;

export const metadata: Metadata = pageMetadata({
  locale: "vi",
  path: paths.vi,
  pathByLocale: paths,
  title: content.metadataTitle,
  description: content.metadataDescription,
});

export default function BioinformaticsServicesPage() {
  const posts = getAllPosts("vi", [
    "title",
    "slug",
    "date",
    "description",
    "coverImage",
    "tags",
    "author",
  ]);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          locale: "vi",
          path: paths.vi,
          name: content.title,
          description: content.metadataDescription,
          serviceType: content.serviceType,
        })}
      />
      <JsonLd data={faqJsonLd(content.faq.items)} />
      <BioinformaticsServicesView
        content={content}
        dict={dict}
        locale="vi"
        posts={posts}
      />
    </>
  );
}
