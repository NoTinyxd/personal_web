"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { FaSpotify, FaPlayCircle } from "react-icons/fa";
import { Play, RotateCw,AudioLines } from "lucide-react";
export default function Statsfm() {
  const baseUrl = "https://api.stats.fm/api/v1";
  const usrname = "notinyxd";
  const limit = 5;
  const CurrentUrl = `${baseUrl}/users/${usrname}/streams/current`;
  const RecentUrl = `${baseUrl}/users/${usrname}/streams/recent?limit=${limit}`;
  const [RecentStreams, setRecentStreams] = useState(null);
  const [loading, setloading] = useState(true);
  const [CurrentStreams, setCurrentStreams] = useState(null);
  const cooldown = 60000; // 1 minute
  useEffect(() => {
    loadCurrentStreams();
    const interval = setInterval(() => {
      loadCurrentStreams();
    }, cooldown);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    RecentData();
  }, []);
  async function RecentData() {
    const recents = await fetch(RecentUrl);
    const data = await recents.json();
    console.log(data);
    setRecentStreams(data);
    setloading(false);
  }
  async function loadCurrentStreams() {
    const currentt = await fetch(CurrentUrl);
    const _data = await currentt.json();
    setCurrentStreams(_data);
    setloading(false);
  }
  const listen_stat = {
    true: "text-[#1DB954] group-hover:text-black",
    false: "text-red-500 group-hover:text-black",
  };
  function Timeago(endTime) {
    const currentTime = Date.now();
    const seconds = Math.floor(
      (currentTime - new Date(endTime).getTime()) / 1000,
    );
    if (seconds < 60) return `${seconds}s ago`;

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }
  const platforms = {
    SPOTIFY: <FaSpotify className="text-[#1DB954]" />,
  };
  const progress = CurrentStreams?.item?.progressMs
    ? (CurrentStreams.item.progressMs / CurrentStreams?.item.track.durationMs) *
      100
    : 0;

  return (
    <>
      <div className="h-[375px] w-[550px] max-w-full overflow-auto rounded mt-5 max-w-full rounded-sm bg-[#16161e] border-2 border-[#292e42]">
        {loading && (
          <div className="flex h-full w-full items-center justify-center text-gray-600">
            loading
          </div>
        )}
        {CurrentStreams?.item?.isPlaying &&
          CurrentStreams.item.track.albums.map((albums) => (
            <div className="bg-[#16161e] py-1 flex items-center p-2  space-y-2 flex gap-2 justify-between">
              <div className="flex items-center gap-2 pt-2 font-extrabold min-w-0 text-2xl">
                <Image src={albums.image} width={70} height={70}></Image>
                {CurrentStreams.item.track.name}
              </div>
              <div
                className={`text-sm pr-2 gray-500 font-bold whitespace-nowrap flex gap-2 ${listen_stat[CurrentStreams?.item?.isPlaying]} `}
              >
                {CurrentStreams?.item?.isPlaying

                  ? (< AudioLines size={50} className="text-[#1DB954] animate-pulse [animation-duration:2s]" strokeWidth={2}>
                    <title>currently listening</title>
                  </AudioLines>)
                  : null}
                {/* <RotateCw className="text-gray-600"
                  onClick={()=> loadCurrentStreams()}
                />*/}
              </div>
            </div>
          ))}
        {CurrentStreams?.item?.isPlaying && (
          <div className="bg-[#16161e] px-2 py-2 border-b border-gray-700">
            <div className="bg-gray-600 h-2 rounded-sm ">
              <div
                className={`bg-green-500 h-full rounded-full`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {RecentStreams?.items?.map((items) => (
          <div
            key={`${items.track.id}-${items.endTime}`}
            className="bg-[#16161e] text-white py-1 flex items-center p-2 justify-between space-y-2 "
          >
            {items?.track?.albums?.map((albums) => (
              <div key={albums.id} className="flex items-center gap-2 flex-1 min-w-0">
                <div className="relative shrink-0">
                  <Image
                    src={albums.image}
                    width={50}
                    height={50}
                    className="rounded shrink-0"
                  ></Image>
                  {/* <Play className="absolute inset-0 group-hover:opacity-100 justify-center opacity-0 transition-opacity bg-black/56 h-[50px] w-[50px] text-gray-400 text-sm"></Play>*/}
                </div>
                <div className="font-bold truncate min-w-0">
                  {items.track.name}
                  {/* {platforms[items.platform]}*/}

                  <div className="text-xs truncate">
                    by{" "}
                    {items?.track?.artists
                      ?.slice(0,2).map((artist) => artist.name)
                      .join(", ")}
                    {items?.track?.artists.length > 2 && " & more"}
                  </div>
                </div>
              </div>
            ))}
            <div className="text-sm pr-2 gray-500 font-normal whitespace-nowrap shrink-0 pl-6">
              {Timeago(items.endTime)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
