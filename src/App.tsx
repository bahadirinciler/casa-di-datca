import Header from "./components/Header";
import Hero from "./components/Hero";
import House from "./components/House";
import Rooms from "./components/Rooms";
import Rhythm from "./components/Rhythm";
import Experience from "./components/Experience";
import Location from "./components/Location";
import { TerraDiDatca, YoggaMia } from "./components/Features";
import FamilyLogos from "./components/FamilyLogos";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import TurizmlinkBadge from "./components/TurizmlinkBadge";
import IncilerChatBubble from "./components/IncilerChatBubble";
import IncilerChatPanel from "./components/IncilerChatPanel";
import RoomDetailView from "./components/RoomDetailView";
import { LanguageProvider } from "./i18n/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <House />
        <Rooms />
        <Rhythm />
        <Experience />
        <TerraDiDatca />
        <YoggaMia />
        <Location />
        <Faq />
        <FamilyLogos />
      </main>
      <Footer />
      <TurizmlinkBadge />
      <IncilerChatBubble />
      <RoomDetailView />
      <IncilerChatPanel />
    </LanguageProvider>
  );
}
