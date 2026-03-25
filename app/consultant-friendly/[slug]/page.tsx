import { ConsultantTemplateFriendly } from "@/components/consultant-template-friendly";
import { getConsultantData } from "@/lib/consultant-template/registry";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// Apply friendly template theme overrides
function applyFriendlyTheme(data: ConsultantTemplateData): ConsultantTemplateData {
  return {
    ...data,
    theme: {
      ...data.theme,
      accentColor: data.theme.accentColor || "#E07B54", // Warm coral - friendly and approachable
    },
  };
}

export default async function ConsultantTemplateFriendlyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data } = await getConsultantData(slug);

  if (!data) {
    return (
      <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-stone-800 mb-4">Consultant Not Found</h1>
          <p className="text-stone-500">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  const themedData = applyFriendlyTheme(data);

  return <ConsultantTemplateFriendly data={themedData} />;
}
