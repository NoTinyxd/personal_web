import { ArrowUpRight } from "lucide-react";

export default function View_Source() {
  return (
    <>
      <div className="font-bold underline group relative">
        <div className="flex justify-center">
          <a
            href="https://github.com/NoTinyxd/personal_web"
            target="_blank"
            rel="noopener noreferrer"
            className=""
          >
            source code
          </a>
          <ArrowUpRight />
        </div>
        <img
          alt="src"
          src="https://opengraph.githubassets.com/1/NoTinyxd/personal_web"
          className="opacity-0 group-hover:opacity-100 rounded-2xl w-72 absolute bottom-full left-1/2 -translate-x-1/2 pointer-events-none "
        ></img>
      </div>
    </>
  );
}
