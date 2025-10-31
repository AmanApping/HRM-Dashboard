"use client";

import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

// Register necessary chart components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);
import Line_chart from "./line_chart";
// import Circle_chart from "./circle_chart";
import Bar_chart from "./circle_chart";
import Doughnut_chart from "./Doughnut_chart";

const menu = {
    'menu2': [
        { 'title': 'Leave Balance', 'count': '15 Days', 'chart': 'line_chart' },
        { 'title': 'Last Payroll', 'count': '$4,453', 'date': 'Aug 30 credited' ,'chart': 'line_chart'},
        { 'title': 'Expense Claim Status', 'count': '1 pending' , 'chart':'doughnut_chart'},
        { 'title': 'Leave Balance', 'count': '15 Days', 'chart': 'bar_chart' },
        { 'title': 'Last Payroll', 'count': '$4,453', 'date': 'Aug 30 credited' , 'chart': 'bar_chart'},
        { 'title': 'Expense Claim Status', 'count': '1 pending','chart': 'line_chart'},

    ]
}

export default function Chart() {

    return (
        <>
            <div className="flex justify-between flex-wrap my-4">
                {menu?.menu2?.map((item, index) => (
                    <div
                        className="p-2 my-2 rounded-2xl border-2 h-100 w-125 bg-white-50 border-gray-200"
                        key={index}
                    >
                        <span>{item.title}</span>
                        <div className="">
                            {item.chart=='line_chart'?<Line_chart/>:""}
                            {item.chart=='bar_chart'?<Bar_chart/>:""}
                            {item.chart=='doughnut_chart'?<Doughnut_chart/>:""}
                        </div>
                    </div>
                ))}

                {/* <Circle_chart/> */}
            </div>

        </>
    );
}
