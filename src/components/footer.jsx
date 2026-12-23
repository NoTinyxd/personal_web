import { JetBrains_Mono } from "next/font/google";
const mono = JetBrains_Mono({ subsets: ["latin"] });

export default function Footer() {

  return (
    <>
      <div className={`${mono.className}  bottom-0 w-full text-center text-2xl font-extrabold mt-6`}>
        {/* <hr className="border-2 border-t border-black w-90 mx-auto"></hr>*/}
        <div className="border-t-8  border-[#292e42] w-fit py-5 mx-auto ">made using nextjs in 2026</div>


      </div>
    </>
  )
}
