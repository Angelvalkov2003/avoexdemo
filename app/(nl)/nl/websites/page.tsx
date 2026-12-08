import TrackPage from "../../../components/TrackPage";
import { buildMetadata } from "../../../components/seo";
import { nl } from "../../../i18n/dictionaries";

export const metadata = buildMetadata(nl, "websites");

export default function Page() {
  return <TrackPage t={nl} track="web" />;
}
