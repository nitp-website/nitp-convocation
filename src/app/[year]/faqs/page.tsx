import { getConvocationData, getAvailableConvocations } from "@/lib/dataFetcher";
import { notFound } from "next/navigation";
import FaqsClient from "@/app/faqs/FaqsClient";
import { ConvocationProvider } from "@/context/ConvocationContext";

export async function generateStaticParams() {
  return getAvailableConvocations().map((c) => ({ year: c.year }));
}

export default async function YearFaqsPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const data = await getConvocationData(year);
  if (!data) notFound();
  return (
    <ConvocationProvider data={data} year={year}>
      <FaqsClient data={data} />
    </ConvocationProvider>
  );
}
