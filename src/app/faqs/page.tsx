import { getConvocationData } from "@/lib/dataFetcher";
import { notFound } from "next/navigation";
import FaqsClient from "./FaqsClient";
import { ConvocationProvider } from "@/context/ConvocationContext";

export default async function FaqsPage() {
  const data = await getConvocationData("2026");
  if (!data) notFound();
  return (
    <ConvocationProvider data={data} year="2026">
      <FaqsClient data={data} />
    </ConvocationProvider>
  );
}
