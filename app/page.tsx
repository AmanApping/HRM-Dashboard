"use client"

import Image from "next/image";
import { useState } from "react";
import Chart from "./chart";

export default function Home() {
  const [menu, setMenu] = useState(
    {
      'menu1': [
        { 'title': 'Company Townhall – Friday 3 PM', 'des': 'Join for Q3 updates & AMA.' },
        { 'title': 'Open Enrollment: Health Benefits (Sep 10–25)' },
        { 'title': 'Security: Enable MFA by Sep 20' }
      ],
      'menu2': [
        { 'title': 'Leave Balance', 'count': '15 Days' },
        { 'title': 'Last Payroll', 'count': '$4,453', 'date': 'Aug 30 credited' },
        { 'title': 'Expense Claim Status', 'count': '1 pending' },

      ]

    }
  )
  return (
    <div className="font-sans  items-center justify-items-center p-8 pb-20 gap-16">
      {/* <main className=""> */}

      <div className="w-full container mx-md">
        <nav className="flex justify-between p-4">
          <div>
            <h1 className="text-xl">HR Analytics Dashboard</h1>
            <span>Unified view across Employee, Manager, and Admin roles</span>
          </div>
          <div>

            <select className=" border-gray-200 flex-none rounded-full  px-3.5 py-1 text-sm font-semibold  shadow-xs  hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" name="hello">
              <option>Employee</option>
              <option>Manager</option>
              <option>Admin</option>
            </select>
          </div>
        </nav>

      </div>
      <div className="w-full container mx-md  rounded-xl ">
        <div className="rounded-tl-lg rounded-tr-lg bg-linear-65 from-purple-500  border-gray-200 to-pink-500 p-4">
          <div className="text-white ">
            <h2 className="text-xl flex text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 mx-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
              </svg>
              Announcements</h2>
          </div>
          <span className="text-white"> Latest HR news, events and urgent notices</span>

        </div>
        <div className="p-5 border-2  border-gray-200">
          {menu.menu1.map((item, index) => {
            return (
              <div className="p-2 my-2 rounded-2xl border-2  border-gray-200" key={index}>
                <div className="" >            <h2 className="text-xl flex ">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 mx-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 0 1-1.44-4.282m3.102.069a18.03 18.03 0 0 1-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 0 1 8.835 2.535M10.34 6.66a23.847 23.847 0 0 0 8.835-2.535m0 0A23.74 23.74 0 0 0 18.795 3m.38 1.125a23.91 23.91 0 0 1 1.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 0 0 1.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 0 1 0 3.46" />
                  </svg>
                  Announcements</h2>
                </div>
                <span className=""> Latest HR news, events and urgent notices</span>

              </div>
            )
          })}
        </div>
        <div className="flex justify-between my-4">
          {menu?.menu2?.map((item, index) => {
            return (
              <div className="p-2 my-2 rounded-2xl border-2 h-40 w-125 bg-teal-50 border-teal-500" key={index}>
                <div className="">
                  <span className="text-md text-gray-500"><b> {item.title}</b></span><br />
                  <h1 className="text-lg" style={{ fontSize: "30px" }}> <b>{item.count}</b></h1>

                </div>
              </div>
            )
          })}

        </div>
        <Chart menu__={menu} />
        <div className="flex justify-between my-4">
          {menu?.menu2?.map((item, index) => {
            return (
              <div className="p-2 flex items-center my-2 rounded-2xl border-1 h-15 w-125 bg-gray-50 border-gray-200" key={index}>
                {/* <div className=""> */}
                  <span className="text-md text-gray-1000"><b> {item.title}</b></span><br />               
                {/* </div> */}
              </div>
            )
          })}

        </div>
        <div className="flex justify-between my-4">
          {menu?.menu2?.map((item, index) => {
            return (
              <div className="p-2 flex items-center my-2 rounded-2xl border-1 h-15 w-125 bg-gray-50 border-gray-200" key={index}>
                {/* <div className=""> */}
                  <span className="text-md text-gray-1000"><b> {item.title}</b></span><br />               
                {/* </div> */}
              </div>
            )
          })}

        </div>
      </div>


      {/* </main> */}
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
