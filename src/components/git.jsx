"use client";
import { useFloating, FloatingPortal, offset,shift } from "@floating-ui/react";
import { useEffect, useRef, useState } from "react";
import { JetBrains_Mono } from "next/font/google";
const mono = JetBrains_Mono({ subsets: ["latin"] });

export default function GitCard() {
  const url = "https://github-contributions-api.jogruber.de/v4/notinyxd?y=last";
  const [data, setData] = useState(null);
  const [tooltip, setTooltip] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const ScrollRef = useRef(null);
  const isChristmas = new Date().getMonth() === 11;
  const colors =  isChristmas
    ? {
        0: "bg-white/10",
        1: "bg-[#064e3b]",
        2: "bg-[#15803d]",
        3: "bg-[#b91c1c]",
        4: "bg-[#f87171]",
      }
    : {
      0: "bg-white/10",
      1: "bg-[#0e4429]",
      2: "bg-[#006d32]",
      3: "bg-[#26a641]",
      4: "bg-[#39d353]",
    }

  async function loadData() {
    const r = await fetch(url);
    const json = await r.json();
    setLoading(false);

    setData(json);
  }
  useEffect(() => {
    loadData();
  }, []);
  useEffect(() => {
    if (data && data.contributions)
      ScrollRef.current.scrollLeft = ScrollRef.current.scrollWidth;
  }, [data]);
  function show(eo, text) {
    //eo = event object
    refs.setReference(eo.currentTarget);
    setTooltip(text);
    setOpen(true);
  }
  const { refs, floatingStyles } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: "top",
    middleware: [offset(2),shift()],
  });

  return (

    <>
      <div
        ref={ScrollRef}
        className="mx-auto grid grid-rows-7  gap-2 grid-flow-col overflow-x-scroll w-[550px] relative w-122px pt-2 max-w-full pb-4 bg-[#16161e] p-2 mt-2 rounded-t-md border-t-2 border-[#292e42] border-x-2 border-[#292e42]"
      >
        {loading && (
          <div className="absolute text-gray-600 justify-center items-center flex inset-0 selection:bg-lime-50/25 selection:text-lime-50 h-full w-full">loading</div>
        )}
        {data?.contributions?.map((arr) => (
          <div
            key={arr.date}
            className={`w-6 h-6 rounded-[5px] ${colors[arr.level]}`}
            onMouseEnter={(e) =>
              show(e, arr.count + " contributions on " + arr.date)
            }
            onMouseLeave={() => setOpen(false)}
          ></div>
        ))}


        {open && (
          <FloatingPortal>
            <div
              className={`${mono.className} bg- rounded p-1 text-xs font-bold bg-[#24283b] `}
              ref={refs.setFloating}
              style={floatingStyles}
            >
              {tooltip}
            </div>
          </FloatingPortal>
        )}
      </div>
      {data?.total?.lastYear &&
        <div className="w-[550px] max-w-full mx-auto">
          < div className="text-1xl bg-[#16161e] rounded-b-2xl pl-3 border-b-2 border-[#292e42] ">{`last year contributions: ${data?.total?.lastYear}`}</div>
        </div>
      }
    </>
  );
}
