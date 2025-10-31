'use client';
import React, { useEffect, useRef } from 'react';
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';

Chart.register(ArcElement, Tooltip, Legend, Title);

const DoughnutChart = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const ctx = chartRef.current?.getContext('2d');
    if (!ctx) return;

    // ✅ Destroy existing chart instance to avoid duplicates on re-render
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const data = {
      labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
      datasets: [
        {
          label: 'Expense Claim Status',
          data: [30, 50, 20, 10, 5],
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
          ],
          hoverOffset: 10,
        },
      ],
    };

    const config = {
      type: 'doughnut' as const,
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false, // ✅ Allow resizing inside fixed height container
        cutout: '70%', // makes inner hole larger (more modern look)
        plugins: {
          legend: {
            position: 'top' as const,
            labels: {
              boxWidth: 15,
              padding: 10,
            },
          },
          title: {
            display: true,
            text: 'Expense Claim Status',
            font: {
              size: 14,
            },
          },
        },
      },
    };

    chartInstanceRef.current = new Chart(ctx, config);

    return () => {
      chartInstanceRef.current?.destroy();
    };
  }, []);

  return (
    <div className="chart-wrapper">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default DoughnutChart;
