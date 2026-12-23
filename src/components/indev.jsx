import {CodeXml} from "lucide-react"

export default function InDevCard() {
  return (
    <>
      <div className="h-[275px] w-[550px] text-center bg-[#16161e] border-2 border-[#292e42] flex justify-center items-center text-3xl rounded-2xl max-w-full">
        In development
        <CodeXml size={50}/>
      </div>
    </>
  )
}
