'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { CiHome } from "react-icons/ci";
import { ImStatsDots } from "react-icons/im";
import { RiTimeLine } from "react-icons/ri";

const Navbar = () => {
    const pathName = usePathname();
  const links = <>
  <li><Link className={pathName === '/' ? 'bg-[#244D3F] text-white font-bold' : ''} href="/"><CiHome />Home</Link></li>
  <li><Link className={pathName === '/timeline' ? 'bg-[#244D3F] text-white font-bold' : ''} href="/timeline"><RiTimeLine />Timeline</Link></li>
  <li><Link className={pathName === '/stats' ? 'bg-[#244D3F] text-white font-bold' : ''} href="/stats"><ImStatsDots />Stats</Link></li>
  </>;
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl font-bold">Keen<span className="text-[#244D3F] font-bold">Keeper</span></a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-3">
          {links}
          
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
