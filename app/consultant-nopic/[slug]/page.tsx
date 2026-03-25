import { ConsultantTemplateNopic } from "@/components/consultant-template-nopic";
import { getConsultantData } from "@/lib/consultant-template/registry";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// Apply nopic template theme overrides
function applyNopicTheme(data: ConsultantTemplateData): ConsultantTemplateData {
  return {
    ...data,
    theme: {
      ...data.theme,
      accentColor: "#1a1a1a",
    },
  };
}

export default async function ConsultantTemplateNopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data, source } = await getConsultantData(slug);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-medium text-neutral-900 mb-4">Consultant Not Found</h1>
          <p className="text-neutral-500">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  const themedData = applyNopicTheme(data);

  return <ConsultantTemplateNopic data={themedData} />;
}
