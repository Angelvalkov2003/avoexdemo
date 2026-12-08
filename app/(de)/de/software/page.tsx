import TrackPage from "../../../components/TrackPage";
import { buildMetadata } from "../../../components/seo";
import { de } from "../../../i18n/dictionaries";

export const metadata = buildMetadata(de, "software");

export default function Page() {
  return <TrackPage t={de} track="software" />;
}
