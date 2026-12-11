import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import CursorSteam from "@/components/CursorSteam";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import KulhadMaking from "@/components/KulhadMaking";
import ChaiMaking from "@/components/ChaiMaking";
import Tapri from "@/components/Tapri";
import Reactions from "@/components/Reactions";
import Delivery from "@/components/Delivery";
import Shipping from "@/components/Shipping";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import DeveloperIntro from "@/components/developer-intro";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <CursorSteam />
      <Nav />
      <main>
        <Hero />
        <KulhadMaking />
        <ChaiMaking />
        <Tapri />
        <Reactions />
        <Delivery />
        <Shipping />
        <Menu />
      </main>
      <Footer />
      <DeveloperIntro />
    </>
  );
}
