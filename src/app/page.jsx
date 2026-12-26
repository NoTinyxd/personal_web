import Statsfm from "@/components/music";
import GitCard from "@/components/git";
import AboutCard from "@/components/about";
import InDevCard from "@/components/indev";
import Footer from "@/components/footer";
import { JetBrains_Mono } from "next/font/google";
import View_Source from "@/components/view_source";
const mono = JetBrains_Mono({ subsets: ["latin"] });

export default function Home() {
  return (
    <div className={`p-3 ${mono.className} selection:bg-lime-50/25 selection:text-lime-50`}>
      <div className="flex justify-center gap-3 flex-wrap">
        <AboutCard />
        <Statsfm className="w-[550px] max-w-full"/>
      </div>
      <div className="flex justify-center gap-3 mt-2 flex-wrap ">
        <InDevCard/>
        <div className="w-[550px] max-w-full"><GitCard /></div>

      </div>
      <Footer />
      <View_Source />
    </div>

  )
}
