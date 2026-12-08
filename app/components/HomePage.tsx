import type { Dictionary } from "../i18n/dictionaries";
import Chooser from "./Chooser";
import ClientsStrip from "./ClientsStrip";
import Contact from "./Contact";
import FAQ from "./FAQ";
import Footer from "./Footer";
import Navigation from "./Navigation";
import Process from "./Process";
import Team from "./Team";
import Why from "./Why";
import { JsonLd } from "./seo";

export default function HomePage({ t }: { t: Dictionary }) {
  return (
    <>
      <Navigation t={t} page="home" />
      <main>
        <Chooser t={t} />
        <ClientsStrip t={t} />
        <Why t={t} />
        <Team t={t} />
        <Process t={t} />
        <FAQ faq={t.faq} />
        <Contact t={t} />
      </main>
      <Footer t={t} page="home" />
      <JsonLd t={t} page="home" />
    </>
  );
}
