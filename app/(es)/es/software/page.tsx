import TrackPage from "../../../components/TrackPage";
import { buildMetadata } from "../../../components/seo";
import { es } from "../../../i18n/dictionaries";

export const metadata = buildMetadata(es, "software");

export default function Page() {
  return <TrackPage t={es} track="software" />;
}
