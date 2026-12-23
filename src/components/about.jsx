"use client";
import { useState, useEffect } from "react";
import { useFloating, FloatingPortal, offset, shift } from "@floating-ui/react";
import { JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import { BiGlobe } from "react-icons/bi";
import { FaGithub, FaDiscord, FaReddit } from "react-icons/fa";
import Lanyard from "./lanyard";
const mono = JetBrains_Mono({ subsets: ["latin"] });
import ShowDf from "./tz";
const lnk =
  "https://count.getloli.com/@NoTinyxd?name=NoTinyxd&padding=7&offset=0&align=top&scale=1&pixelated=1&darkmode=auto";
export default function AboutCard() {
  const [open, setOpen] = useState(false);
  const id = "1069163000910585966";
  const data = Lanyard(id);
  const oNstatus = data?.discord_status;
  const pfp_hash = data?.discord_user.avatar;
  const pfp = `https://cdn.discordapp.com/avatars/${id}/${pfp_hash}.png`;
  const birth = new Date("2007-01-01");
  const code = new Date("2025-12-07");
  const [tooltip, setTooltip] = useState("...");
  const calcCode = () => (Date.now() - code) / 31557600000;
  const calcAge = () => (Date.now() - birth) / 31557600000;

  //const calcAge = 2000;
  const [age, setAge] = useState("...");
  const [CodingFrom, setCodingfrom] = useState("...");
  function show(eo, text) {
    //eo = event object
    refs.setReference(eo.currentTarget);
    setTooltip(text);
    setOpen(true);
  }
  useEffect(() => {
    setAge(calcAge());
    setCodingfrom(calcCode());
    console.log(data);
  }, []);
  const { refs, floatingStyles } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: "top",
    middleware: [offset(2), shift()],
  });
  function status(st) {
    if (st == "dnd") return "/dnd.svg";
    if (st == "offline") return "/offline.svg";
  }
  return (
    <>
      <div
        className={`${mono.className} w-[550px]  min-h-80 flex flex-col bg-[#16161e] rounded-sm selection:bg-lime-50/25 selection:text-lime-50 mt-5 p-2 max-w-full border-2 border-[#292e42]`}
      >
        <div className="flex gap-6 items-center justify-center">
          <div>
            <div className="flex items-center">
              {" "}
              <Image src="/jk.gif" width={80} height={80} className="pr-2"></Image>{" "}
              <h1 className="text-3xl font-bold text-lime-50 whitespace-nowrap">
                Hi I am Tiny!!
              </h1>
            </div>

            <div>
              <div className="flex flex-row gap-2 mx-auto justify-center items-center rounded-2xl p-1.5 w-fit bg-[#1f2030] border border-[#292e42] mt-2">
                <a href="https://github.com/notinyxd" target="_blank">
                  <FaGithub

                    size={25}
                    className="hover:opacity-50 transition"
                  ></FaGithub>
                </a>
                <a href="https://discord.com/users/1069163000910585966" target="_blank">
                  <FaDiscord size={25} className="hover:opacity-50"></FaDiscord>
                </a>
                <a href="" target="_blank">
                  <BiGlobe size={25} className="hover:opacity-50"></BiGlobe>
                </a>
                <a href="https://www.reddit.com/u/TimelyLoss3723" target="_blank">
                  <FaReddit size={25} className="hover:opacity-50"></FaReddit>
                </a>
              </div>
            </div>
          </div>
          <div className="relative mt-2">
            <Image
              alt="pfp"
              src={pfp}
              width={90}
              height={90}
              className="rounded-sm mb-2"
            ></Image>
            {status(oNstatus) && (
              <Image
                src={status(oNstatus)}
                alt="icon"
                width={20}
                height={20}
                className="absolute -bottom-0.5 -left-1.5 bg-gray-700 rounded-full border-2 border-gray-700"
                onMouseEnter={(e) => show(e, oNstatus)}
                onMouseLeave={() => setOpen(false)}
              ></Image>
            )}
          </div>
        </div>
        <p>
          i am a {""}
          <span
            className="underline decoration-2 decoration-dotted cursor-help "
            onMouseEnter={(e) => show(e, age + " years old")}
            onMouseLeave={() => setOpen(false)}
          >
            {Math.floor(age)} {""} years old
          </span>
          <span>{""} developer coding for over </span>
          <span
            className="underline decoration-2 decoration-dotted cursor-help whitespace-nowrap"

            onMouseEnter={(e) => show(e, CodingFrom + " years")}
            onMouseLeave={() => setOpen(false)}
          >
            {Math.floor(CodingFrom)} {""} years
          </span>
          <span className="leading-relaxed mt-3 ">
            {" "}
            and i loves coding as a hobby. i mostly code for fun and haven't
            really done it for anything serious. i'm currently learning a lot of
            different stuff so i'm still pretty bad at coding. i mostly work on
            automation and basic reverse engineering.
          </span>
        </p>

        <div className="flex justify-between items-end my-auto">
          <ShowDf />
          <img
            src={lnk}
            height={30}
            className="h-auto max-w-full min-w-0"
            alt="View count"
          />
        </div>
      </div>

      {open && (
        <FloatingPortal>
          <div
            className={`${mono.className} bg-[#24283b] rounded p-1 text-xs`}
            ref={refs.setFloating}
            style={floatingStyles}
          >
            {tooltip}
          </div>
        </FloatingPortal>
      )}
    </>
  );
}
