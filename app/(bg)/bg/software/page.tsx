import TrackPage from "../../../components/TrackPage";
import { buildMetadata } from "../../../components/seo";
import { bg } from "../../../i18n/dictionaries";

export const metadata = buildMetadata(bg, "software");

export default function Page() {
  return <TrackPage t={bg} track="software" />;
}
