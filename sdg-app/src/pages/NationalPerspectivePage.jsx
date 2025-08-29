

// function NationalPerspectivePage(){
//     return(
//         <div>
//             <h1>National Perspective Page Works! Huraaayy!</h1>
//         </div>
//     )
// }

// export default NationalPerspectivePage;

// import Highcharts from 'highcharts';
// import HighchartsReact from 'highcharts-react-official';

// const dummyData = [
//   { target: '1.1', CF: 100, COF: 50, SF: 70, DP: 40 },
//   { target: '1.2', CF: 120, COF: 60, SF: 50, DP: 30 },
//   { target: '1.3', CF: 80, COF: 90, SF: 60, DP: 70 },
// ];

// const pieChartOptions = {
//   chart: { type: 'pie' },
//   title: { text: 'Fund Distribution by Source' },
//   series: [
//     {
//       name: 'Amount',
//       data: [
//         { name: 'Consolidated Fund', y: 300 },
//         { name: 'Consolidated Other Fund', y: 200 },
//         { name: 'Statutory Fund', y: 180 },
//         { name: 'Development Partners', y: 140 },
//       ],
//     },
//   ],
// };

// const barChartOptions = {
//   chart: { type: 'column' },
//   title: { text: 'Funds by Target' },
//   xAxis: {
//     categories: dummyData.map((item) => item.target),
//     title: { text: 'Targets' },
//   },
//   yAxis: {
//     min: 0,
//     title: { text: 'Amount' },
//   },
//   series: [
//     {
//       name: 'Consolidated Fund',
//       data: dummyData.map((item) => item.CF),
//     },
//     {
//       name: 'Consolidated Other Fund',
//       data: dummyData.map((item) => item.COF),
//     },
//     {
//       name: 'Statutory Fund',
//       data: dummyData.map((item) => item.SF),
//     },
//     {
//       name: 'Development Partners',
//       data: dummyData.map((item) => item.DP),
//     },
//   ],
// };

// function NationalPerspectivePage() {
//   return (
//     <div className="p-6 space-y-12 min-h-screen bg-white">
//       <h1 className="text-2xl font-bold text-center">
//         National Perspective – Goal 1
//       </h1>

//       {/* Pie Chart */}
//       <div className="max-w-4xl mx-auto">
//         <HighchartsReact highcharts={Highcharts} options={pieChartOptions} />
//       </div>

//       {/* Bar Chart */}
//       <div className="max-w-5xl mx-auto">
//         <HighchartsReact highcharts={Highcharts} options={barChartOptions} />
//       </div>
//     </div>
//   );
// }

// export default NationalPerspectivePage;



// HIGHCHARTS 2D RENDERING
import { useParams } from "react-router-dom";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import sdgData, { sdgColors } from "../data/sdgData";

const NationalPerspective = () => {
  const { goalId } = useParams(); // From URL param
  const goal = sdgData[goalId];

  if (!goal) {
    return <div className="text-red-500">Goal not found</div>;
  }

  const goalColor = sdgColors[goalId] || "#007BFF"; // fallback to blue
  const pieData = goal.pie?.national?.slice(1) || [];
  const barData = goal.bar?.national?.slice(1) || [];
  const barCategories = barData.map(row => row[0]);

  const formatAmount = (num) => new Intl.NumberFormat().format(num);

  const pieOptions = {
    chart: { type: "pie" },
    title: { text: `${goal.title} - National Funding Sources` },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          format: "{point.y:,.0f}",
          distance: 30,
        },
        showInLegend: false,
        colors: Highcharts.getOptions().colors.map((_, i) =>
          Highcharts.color(goalColor).brighten(i * 0.15 - 0.3).get()
        ),
      },
    },
    tooltip: {
      formatter: function () {
        const percentage = this.point.percentage.toFixed(1);
        return `<b>${this.point.name}</b><br/>Approved budget: ${percentage}%`;
      },
    },
    series: [
      {
        name: "Amount (M)",
        data: pieData.map(([fund, amount]) => ({
          name: fund,
          y: amount,
        })),
      },
    ],
  };

  const barOptions = {
    chart: { type: "bar" },
    title: { text: `${goal.title} - National Funding by Target` },
    xAxis: {
      categories: barCategories,
      title: { text: "Targets" },
    },
    yAxis: {
      min: 0,
      tickInterval: 250000,
      title: { text: "Budget (Ghs)" },
      labels: {
        formatter: function () {
          return (this.value / 1_000_000).toFixed(1) + "M";
        },
      },
    },
    plotOptions: {
      series: {
        stacking: "normal",
        dataLabels: {
          enabled: true,
          formatter: function () {
            return (this.y / 1_000_000).toFixed(1) + "M";
          },
        },
      },
    },
    colors: Highcharts.getOptions().colors.map((_, i) =>
      Highcharts.color(goalColor).brighten(i * 0.15 - 0.3).get()
    ),
    series: [
      {
        name: "Consolidated Fund",
        data: barData.map(row => row[1]),
      },
      {
        name: "Consolidated Other Fund",
        data: barData.map(row => row[2]),
      },
      {
        name: "Development Partners",
        data: barData.map(row => row[3]),
      },
      {
        name: "Statutory Funds",
        data: barData.map(row => row[4]),
      },
    ],
  };

  return (
    <div className="p-4 space-y-10">
      <h1 className="text-2xl font-bold">{goal.title} - National Perspective</h1>

      <div className="mt-8">
        <HighchartsReact highcharts={Highcharts} options={pieOptions} />
      </div>

      <div className="mt-16">
        <HighchartsReact highcharts={Highcharts} options={barOptions} />
      </div>
    </div>
  );
};

export default NationalPerspective;



// import { useParams } from "react-router-dom";
// import Highcharts from "highcharts";
// import Highcharts3D from "highcharts/highcharts-3d";
// import HighchartsReact from "highcharts-react-official";
// import sdgData from "../data/sdgData";

// // Initialize 3D module
// Highcharts3D(Highcharts);

// const NationalPerspective = () => {
//   const { goalId } = useParams(); // From URL param
//   const goal = sdgData[goalId];

//   if (!goal) {
//     return <div className="text-red-500">Goal not found</div>;
//   }

//   const pieData = goal.pie?.national?.slice(1) || []; // skip header row
//   const barData = goal.bar?.national?.slice(1) || [];
//   const barCategories = barData.map(row => row[0]);

//   // 3D Pie chart config
//   const pieOptions = {
//     chart: {
//       type: "pie",
//       options3d: {
//         enabled: true,
//         alpha: 45,
//         beta: 0,
//       },
//       backgroundColor: "transparent",
//     },
//     title: {
//       text: `${goal.title} - National Funding Sources`,
//     },
//     accessibility: {
//       point: {
//         valueSuffix: "M",
//       },
//     },
//     tooltip: {
//       pointFormat: "{series.name}: <b>{point.y:.2f}M</b>",
//     },
//     plotOptions: {
//       pie: {
//         allowPointSelect: true,
//         cursor: "pointer",
//         depth: 35,
//         dataLabels: {
//           enabled: true,
//           format: "{point.name}: {point.y:.2f}M",
//         },
//       },
//     },
//     series: [
//       {
//         name: "Amount (M)",
//         data: pieData.map(([fund, amount]) => ({
//           name: fund,
//           y: amount,
//         })),
//       },
//     ],
//   };

//   // Stacked Horizontal Bar chart config
//   const barOptions = {
//     chart: {
//       type: "bar",
//       backgroundColor: "transparent",
//     },
//     title: {
//       text: `${goal.title} - National Funding by Target`,
//     },
//     xAxis: {
//       categories: barCategories,
//       title: {
//         text: "Targets",
//       },
//     },
//     yAxis: {
//       min: 0,
//       title: {
//         text: "Amount",
//       },
//     },
//     legend: {
//       reversed: true,
//     },
//     plotOptions: {
//       series: {
//         stacking: "normal",
//       },
//     },
//     series: [
//       {
//         name: "Consolidated Fund",
//         data: barData.map(row => row[1]),
//       },
//       {
//         name: "Consolidated Other Fund",
//         data: barData.map(row => row[2]),
//       },
//       {
//         name: "Development Partners",
//         data: barData.map(row => row[3]),
//       },
//       {
//         name: "Statutory Funds",
//         data: barData.map(row => row[4]),
//       },
//     ],
//   };

//   return (
//     <div className="p-4 space-y-10">
//       <h1 className="text-2xl font-bold">{goal.title} - National Perspective</h1>

//       {/* 3D Pie Chart */}
//       <div className="mt-8" style={{ height: "400px" }}>
//         <HighchartsReact highcharts={Highcharts} options={pieOptions} />
//       </div>

//       {/* Horizontal Stacked Bar Chart */}
//       <div className="mt-16">
//         <HighchartsReact highcharts={Highcharts} options={barOptions} />
//       </div>
//     </div>
//   );
// };

// export default NationalPerspective;

// import { useParams } from 'react-router-dom';
// import Highcharts from 'highcharts';
// import * as Highcharts3D from 'highcharts/highcharts-3d';
// import HighchartsReact from 'highcharts-react-official';
// import sdgData from '../data/sdgData';

// // ✅ Initialize 3D
// Highcharts3D.default(Highcharts);

// const NationalPerspective = () => {
//   const { goalId } = useParams();
//   const goal = sdgData[goalId];
//   if (!goal) return <div className="text-red-500">Goal not found</div>;

//   const pieData = goal.pie?.national?.slice(1) || [];

//   const pieOptions = {
//     chart: {
//       type: 'pie',
//       options3d: { enabled: true, alpha: 45, beta: 0 }
//     },
//     title: { text: `${goal.title} – National Funding` },
//     plotOptions: {
//       pie: {
//         allowPointSelect: true,
//         depth: 35,
//         dataLabels: { format: '{point.name}: {point.y:.2f}M' }
//       }
//     },
//     series: [{
//       name: 'Amount (M)',
//       data: pieData.map(([n, y]) => ({ name: n, y }))
//     }]
//   };

//   return (
//     <div style={{ height: '400px' }}>
//       <HighchartsReact highcharts={Highcharts} options={pieOptions} />
//     </div>
//   );
// };

// export default NationalPerspective;
