import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TheStay from "@/components/TheStay";
import DayOnFarm from "@/components/DayOnFarm";
import TheTable from "@/components/TheTable";
import Gallery from "@/components/Gallery";
import Reserve from "@/components/Reserve";
import Footer from "@/components/Footer";
import MobileEnquireBar from "@/components/MobileEnquireBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TheStay />
        <DayOnFarm />
        <TheTable />
        <Gallery />
        <Reserve />
      </main>
      <Footer />
      <MobileEnquireBar />
    </>
  );
}
