import TrackPage from "../../components/TrackPage";
import { buildMetadata } from "../../components/seo";
import { en } from "../../i18n/dictionaries";

export const metadata = buildMetadata(en, "software");

export default function Page() {
  return <TrackPage t={en} track="software" />;
}
