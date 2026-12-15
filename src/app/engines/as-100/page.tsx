import { EnginePage } from "@/components/engine-page";
import { getEngine } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "AS-100 · 1,000 N class mini jet engine",
  description: "AS-100 is a 1,000 N thrust class mini jet engine development programme by Vector Dynamics Aeroworks, currently in prototype development.",
  path: "/engines/as-100",
});

export default function Page() {
  return <EnginePage engine={getEngine("as-100")} />;
}
