"use client";
import { useEffect, useState } from "react";
import { Clock8 } from "lucide-react";
export default function ShowDf() {
  const offset = new Date().getTimezoneOffset();
  const url = `/api/timezone/?offset=${offset}`;
  const [Diff, setDiff] = useState("");

  useEffect(() => {
    loadDifference();
  }, []);
  async function loadDifference() {
    const req = await fetch(url);
    const data = await req.json();
    const difference = data.difference;
    if (difference === null) return null;
    let res = "same timezone"; // default res
    if (difference > 0) res = `${Math.abs(difference)}h ahead`;
    if (difference < 0) res = `${Math.abs(difference)}h behind`;
    setDiff(res);
  }
  return <div className="text-white border #1f2030 flex flex-row-reverse items-center border-2 border-[#292e42] rounded-sm whitespace-nowrap p-1">{Diff}
    <Clock8 size={20}/>
  </div>;
}
