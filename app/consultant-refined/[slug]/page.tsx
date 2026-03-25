import { ConsultantTemplateRefined } from "@/components/consultant-template-refined";
import { getConsultantData } from "@/lib/consultant-template/registry";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// Apply refined template theme overrides
function applyRefinedTheme(data: ConsultantTemplateData): ConsultantTemplateData {
  return {
    ...data,
    theme: {
      ...data.theme,
      accentColor: "#2E5C55", // Hunter Green - classic, editorial
    },
  };
}

export default async function ConsultantTemplateRefinedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data, source } = await getConsultantData(slug);

  if (!data) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-neutral-900 mb-4">Consultant Not Found</h1>
          <p className="text-neutral-600">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  const themedData = applyRefinedTheme(data);

  return <ConsultantTemplateRefined data={themedData} />;
}
