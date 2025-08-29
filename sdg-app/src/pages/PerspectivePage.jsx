// // PerspectivePage.jsx
// import { useParams } from 'react-router-dom';
// import { useEffect } from 'react';
// import { loadCharts } from '../utils/sdgCharts'; // as defined earlier
// // import goalDefinitions from '../data/goalDefinitions'; // optional

// export default function PerspectivePage({ view }) {
//   const { goalId } = useParams();
//   const goalPrefix = `G${goalId}`;

//   const chartIds = getChartIds(goalPrefix, view); // e.g. ['G1P', 'G1B'] or ['G1P1', 'G1P2', ...]

//   useEffect(() => {
//     loadCharts(chartIds);
//   }, [goalId, view]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold text-center mb-8">
//         Goal {goalId} – {capitalize(view)} Perspective
//       </h1>

//       <div className="space-y-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {chartIds.map(id => (
//             <div key={id} className="bg-white rounded p-4 shadow">
//               <h2 className="text-center font-semibold mb-2">{id.includes('P') ? 'Pie Chart' : 'Bar Chart'}</h2>
//               <div id={id} className="chart-container " data-filename={id}></div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div id="tooltip"></div>
//     </div>
//   );
// }



// function getChartIds(goalPrefix, view) {
//   if (view === 'national') {
//     return [`${goalPrefix}P`, `${goalPrefix}B`];
//   }

//   if (view === 'regional') {
//     return [
//       `${goalPrefix}P1`, `${goalPrefix}P2`, `${goalPrefix}P3`,
//       `${goalPrefix}B1`, `${goalPrefix}B2`, `${goalPrefix}B3`
//     ];
//   }

//   if (view === 'district') {
//     return [
//       `${goalPrefix}P4`, `${goalPrefix}P5`, `${goalPrefix}P6`,
//       `${goalPrefix}B4`, `${goalPrefix}B5`, `${goalPrefix}B6`
//     ];
//   }

//   return [];
// }

// function capitalize(word) {
//   return word.charAt(0).toUpperCase() + word.slice(1);
// }


// import { useParams, Link, useNavigate } from 'react-router-dom';
// import { useEffect } from 'react';
// import { loadCharts } from '../utils/sdgCharts';
// import Disclaimer from '../components/Disclaimer';
// import FooterLogos from '../components/FooterLogos';

// export default function PerspectivePage({ view }) {
//   const { goalId } = useParams();
//   const goalPrefix = `G${goalId}`;
//   const navigate = useNavigate();

//   const chartIds = getChartIds(goalPrefix, view);

//   useEffect(() => {
//     loadCharts(chartIds);
//   }, [goalId, view]);

//   const nextGoal = parseInt(goalId) + 1;

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold text-center mb-8">
//         Goal {goalId} – {capitalize(view)} Perspective
//       </h1>

//       {/* Navigation Buttons */}
//       <div className="flex flex-wrap justify-center gap-4 mb-10">
//         <button
//           onClick={() => navigate(`/goal/${nextGoal}`)}
//           className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-full shadow"
//         >
//           Goal {goalId} to Goal {nextGoal}
//         </button>
//         <Link
//           to="/"
//           className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2 rounded-full shadow"
//         >
//           All Goals
//         </Link>
//         {/* <a
//           href={`/pdfs/goal${goalId}_report.pdf`}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full shadow"
//         >
//           Read Report
//         </a> */}
//         <a
//           className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-full shadow"
//         >
//           Read Report
//         </a>
//       </div>

//       {/* Charts */}
//       <div className="space-y-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {chartIds.map(id => (
//             <div key={id} className="bg-white rounded p-4 shadow">
//               <h2 className="text-center font-semibold mb-2">
//                 {id.includes('P') ? 'Pie Chart' : 'Bar Chart'}
//               </h2>
//               <div id={id} className="chart-container" data-filename={id}></div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Tooltip */}
//       <div id="tooltip"></div>

//       {/* Disclaimer and Footer */}
//       <div className="mt-16">
//         <Disclaimer />
//         <FooterLogos />
//       </div>
//     </div>
//   );
// }

// function getChartIds(goalPrefix, view) {
//   if (view === 'national') {
//     return [`${goalPrefix}P`, `${goalPrefix}B`];
//   }
//   if (view === 'regional') {
//     return [
//       `${goalPrefix}P1`, `${goalPrefix}P2`, `${goalPrefix}P3`,
//       `${goalPrefix}B1`, `${goalPrefix}B2`, `${goalPrefix}B3`
//     ];
//   }
//   if (view === 'district') {
//     return [
//       `${goalPrefix}P4`, `${goalPrefix}P5`, `${goalPrefix}P6`,
//       `${goalPrefix}B4`, `${goalPrefix}B5`, `${goalPrefix}B6`
//     ];
//   }
//   return [];
// }

// function capitalize(word) {
//   return word.charAt(0).toUpperCase() + word.slice(1);
// }


// import { useParams, Link, useNavigate } from 'react-router-dom';
// import { useEffect } from 'react';
// import { loadCharts } from '../utils/sdgCharts';
// import Disclaimer from '../components/Disclaimer';
// import FooterLogos from '../components/FooterLogos';
// import { sdgColors } from '../data/sdgData';

// export default function PerspectivePage({ view }) {
//   const { goalId } = useParams();
//   const navigate = useNavigate();
//   const goalPrefix = `G${goalId}`;
//   const chartIds = getChartIds(goalPrefix, view);
//   const color = sdgColors[goalId] || '#E5243B';

//   useEffect(() => {
//     loadCharts(chartIds);
//   }, [goalId, view]);

//   const currentGoal = parseInt(goalId);
//   const nextGoal = currentGoal === 17 ? 1 : currentGoal + 1;

//   const handleNextGoalClick = () => {
//     navigate(`/goal/${nextGoal}`);
//   };

//   return (
//     <div className="p-6">
//       {/* Page Title */}
//       <h1 className="text-2xl font-bold text-center mb-8">
//         Goal {goalId} – {capitalize(view)} Perspective
//       </h1>

//       {/* Charts */}
//       <div className="space-y-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {chartIds.map(id => (
//             <div key={id} className="bg-white rounded p-4 shadow">
//               <h2 className="text-center font-semibold mb-2">
//                 {id.includes('P') ? 'Pie Chart' : 'Bar Chart'}
//               </h2>
//               <div id={id} className="chart-container" data-filename={id}></div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Buttons Section */}
//       <div className="mt-12 flex flex-col gap-8 justify-between sm:flex-row sm:flex-wrap sm:gap-4">
//         {/* Next Goal Button */}
//         <button
//           onClick={handleNextGoalClick}
//           className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto"
//           style={{
//             border: `2px solid ${color}`,
//             color: color,
//           }}
//           onMouseOver={(e) => {
//             e.currentTarget.style.backgroundColor = color;
//             e.currentTarget.style.color = '#fff';
//           }}
//           onMouseOut={(e) => {
//             e.currentTarget.style.backgroundColor = 'transparent';
//             e.currentTarget.style.color = color;
//           }}
//         >
//           Go to Goal {nextGoal}
//         </button>

//         {/* All Goals Button */}
//         <Link
//           to="/"
//           className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto text-center"
//           style={{
//             border: `2px solid ${color}`,
//             color: color,
//           }}
//           onMouseOver={(e) => {
//             e.currentTarget.style.backgroundColor = color;
//             e.currentTarget.style.color = '#fff';
//           }}
//           onMouseOut={(e) => {
//             e.currentTarget.style.backgroundColor = 'transparent';
//             e.currentTarget.style.color = color;
//           }}
//         >
//           All Goals
//         </Link>
//       </div>

//       {/* Tooltip */}
//       <div id="tooltip"></div>

//       {/* Disclaimer and Footer */}
//       <div className="mt-12">
//         <Disclaimer />
//         <FooterLogos />
//       </div>
//     </div>
//   );
// }

// function getChartIds(goalPrefix, view) {
//   if (view === 'national') {
//     return [`${goalPrefix}P`, `${goalPrefix}B`];
//   }
//   if (view === 'regional') {
//     return [
//       `${goalPrefix}P1`, `${goalPrefix}P2`, `${goalPrefix}P3`,
//       `${goalPrefix}B1`, `${goalPrefix}B2`, `${goalPrefix}B3`
//     ];
//   }
//   if (view === 'district') {
//     return [
//       `${goalPrefix}P4`, `${goalPrefix}P5`, `${goalPrefix}P6`,
//       `${goalPrefix}B4`, `${goalPrefix}B5`, `${goalPrefix}B6`
//     ];
//   }
//   return [];
// }

// function capitalize(word) {
//   return word.charAt(0).toUpperCase() + word.slice(1);
// }


// WITHOUT HIGHCHARTS
// import { useParams, Link, useNavigate } from 'react-router-dom';
// import { useEffect } from 'react';
// import { loadCharts } from '../utils/sdgCharts';
// import Disclaimer from '../components/Disclaimer';
// import FooterLogos from '../components/FooterLogos';
// import { sdgColors } from '../data/sdgData';

// export default function PerspectivePage({ view }) {
//   const { goalId } = useParams();
//   const navigate = useNavigate();
//   const goalPrefix = `G${goalId}`;
//   const chartIds = getChartIds(goalPrefix, view);
//   const color = sdgColors[goalId] || '#E5243B';

//   useEffect(() => {
//     loadCharts(chartIds);
//   }, [goalId, view]);

//   const currentGoal = parseInt(goalId);
//   const nextGoal = currentGoal === 17 ? 1 : currentGoal + 1;

//   const handleNextGoalClick = () => {
//     navigate(`/goal/${nextGoal}`);
//   };

//   return (
//     <div className="p-6">
//       {/* Page Title */}
//       <h1 className="text-2xl font-bold text-center mb-8">
//         Goal {goalId} – {capitalize(view)} Perspective
//       </h1>

//       {/* Charts */}
//       <div className="space-y-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {chartIds.map(id => (
//             <div key={id} className="bg-white rounded p-4 shadow">
//               <h2 className="text-center font-semibold mb-2">
//                 {id.includes('P') ? 'Pie Chart' : 'Bar Chart'}
//               </h2>
//               {/* <div id={id} className="chart-container" data-filename={id}></div> */}
//               <div id={id} className="chart-containers overflow-visible" data-filename={id}></div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Buttons Section */}
//       {/* <div className="mt-8 mx-auto w-[70%] flex flex-col gap-4 justify-between sm:flex-row sm:flex-wrap sm:gap-4"> */}
//       <div className="flex flex-col sm:flex-row justify-center gap-4">
//         {/* Go to Next Goal */}
//         <button
//           onClick={handleNextGoalClick}
//           className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto"
//           style={{
//             border: `2px solid ${color}`,
//             color: color,
//           }}
//           onMouseOver={(e) => {
//             e.currentTarget.style.backgroundColor = color;
//             e.currentTarget.style.color = '#fff';
//           }}
//           onMouseOut={(e) => {
//             e.currentTarget.style.backgroundColor = 'transparent';
//             e.currentTarget.style.color = color;
//           }}
//         >
//           Go to Goal {nextGoal}
//         </button>

//         {/* All Goals */}
//         <Link
//           to="/"
//           className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto text-center"
//           style={{
//             border: `2px solid ${color}`,
//             color: color,
//           }}
//           onMouseOver={(e) => {
//             e.currentTarget.style.backgroundColor = color;
//             e.currentTarget.style.color = '#fff';
//           }}
//           onMouseOut={(e) => {
//             e.currentTarget.style.backgroundColor = 'transparent';
//             e.currentTarget.style.color = color;
//           }}
//         >
//           All Goals
//         </Link>

//         {/* Read Report PDF */}
//         <a
//           href={`/pdfs/goal${goalId}_report.pdf`}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto text-center"
//           style={{
//             border: `2px solid ${color}`,
//             color: color,
//           }}
//           onMouseOver={(e) => {
//             e.currentTarget.style.backgroundColor = color;
//             e.currentTarget.style.color = '#fff';
//           }}
//           onMouseOut={(e) => {
//             e.currentTarget.style.backgroundColor = 'transparent';
//             e.currentTarget.style.color = color;
//           }}
//         >
//           Read Report
//         </a>
//       </div>

//       {/* Tooltip */}
//       <div id="tooltip" className="absolute z-50 hidden pointer-events-none text-sm text-white bg-black bg-opacity-80 px-3 py-2 rounded shadow-md transition-opacity duration-150"></div>

//       {/* Disclaimer and Footer */}
//       <div className="mt-12">
//         <Disclaimer />
//         <FooterLogos />
//       </div>
//     </div>
//   );
// }

// function getChartIds(goalPrefix, view) {
//   if (view === 'national') {
//     return [`${goalPrefix}P`, `${goalPrefix}B`];
//   }
//   if (view === 'regional') {
//     return [
//       `${goalPrefix}P1`, `${goalPrefix}P2`, `${goalPrefix}P3`,
//       `${goalPrefix}B1`, `${goalPrefix}B2`, `${goalPrefix}B3`
//     ];
//   }
//   if (view === 'district') {
//     return [
//       `${goalPrefix}P4`, `${goalPrefix}P5`, `${goalPrefix}P6`,
//       `${goalPrefix}B4`, `${goalPrefix}B5`, `${goalPrefix}B6`
//     ];
//   }
//   return [];
// }

// function capitalize(word) {
//   return word.charAt(0).toUpperCase() + word.slice(1);
// }



// PerspectivePage.jsx
// import { useParams } from "react-router-dom";
// import Highcharts from "highcharts";
// import HighchartsReact from "highcharts-react-official";
// import sdgData, { sdgColors } from "../data/sdgData";

// const PerspectivePage = ({ view }) => {
//   const { goalId } = useParams();
//   const goal = sdgData[goalId];
//   const goalColor = sdgColors[goalId];

//   if (!goal) {
//     return <div className="text-red-500">Goal not found</div>;
//   }

//   const isMultiView = view === "regional" || view === "district";

//   const pieSets = isMultiView ? goal.pie?.[view] || [] : [goal.pie?.[view]];
//   const barSets = isMultiView ? goal.bar?.[view] || [] : [goal.bar?.[view]];

//   const formatMillions = (num) => (num / 1_000_000).toFixed(1) + "M";

//   const buildPieOptions = (title, dataSet) => {
//     const rows = dataSet?.slice(1) || [];
//     return {
//       chart: { type: "pie" },
//       title: { text: title },
//       plotOptions: {
//         pie: {
//           allowPointSelect: true,
//           cursor: "pointer",
//           dataLabels: {
//             enabled: true,
//             format: "{point.y:,.0f}",
//             distance: 30,
//           },
//           colors: Highcharts.getOptions().colors.map((c, i) =>
//             Highcharts.color(goalColor).brighten(i * 0.15 - 0.3).get()
//           ),
//         },
//       },
//       tooltip: {
//         formatter: function () {
//           const percentage = this.point.percentage.toFixed(1);
//           return `<b>${this.point.name}</b><br/>Approved budget: ${percentage}%`;
//         },
//       },
//       series: [
//         {
//           name: "Amount (M)",
//           data: rows.map(([fund, amount]) => ({
//             name: fund,
//             y: amount,
//           })),
//         },
//       ],
//     };
//   };

//   const buildBarOptions = (title, dataSet) => {
//     const rows = dataSet?.slice(1) || [];
//     const categories = rows.map((row) => row[0]);

//     return {
//       chart: { type: "bar" },
//       title: { text: title },
//       xAxis: {
//         categories,
//         title: { text: "Targets" },
//       },
//       yAxis: {
//         min: 0,
//         tickInterval: 250000,
//         title: { text: "Budget (Ghs)" },
//         labels: {
//           formatter: function () {
//             return formatMillions(this.value);
//           },
//         },
//       },
//       plotOptions: {
//         series: {
//           stacking: "normal",
//           dataLabels: {
//             enabled: true,
//             formatter: function () {
//               return formatMillions(this.y);
//             },
//           },
//         },
//       },
//       colors: Highcharts.getOptions().colors.map((c, i) =>
//         Highcharts.color(goalColor).brighten(i * 0.15 - 0.3).get()
//       ),
//       series: [
//         {
//           name: "Consolidated Fund",
//           data: rows.map((row) => row[1]),
//         },
//         {
//           name: "Consolidated Other Fund",
//           data: rows.map((row) => row[2]),
//         },
//         {
//           name: "Development Partners",
//           data: rows.map((row) => row[3]),
//         },
//         {
//           name: "Statutory Funds",
//           data: rows.map((row) => row[4]),
//         },
//       ],
//     };
//   };

//   return (
//     <div className="p-4 space-y-12">
//       <h1 className="text-2xl font-bold">
//         {goal.title} - {view.charAt(0).toUpperCase() + view.slice(1)} Perspective
//       </h1>

//       {pieSets.map((pieSet, index) => (
//         <div key={index} className="space-y-4">
//           {isMultiView && (
//             <h2 className="text-lg font-semibold">
//               {view === "regional" ? `Region ${index + 1}` : `District ${index + 1}`}
//             </h2>
//           )}
//           <div className="flex flex-col md:flex-row gap-8 items-start">
//             <div className="w-full md:w-1/2">
//               <HighchartsReact
//                 highcharts={Highcharts}
//                 options={buildPieOptions(`${goal.title} - ${view} ${index + 1} Funding Sources`, pieSet)}
//               />
//             </div>
//             <div className="w-full md:w-1/2">
//               <HighchartsReact
//                 highcharts={Highcharts}
//                 options={buildBarOptions(`${goal.title} - ${view} ${index + 1} Funding by Target`, barSets[index])}
//               />
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default PerspectivePage;


// import { useParams, useLocation } from 'react-router-dom';
// import { sdgData } from '../data/sdgData'; // Your complete data object
// import { sdgColors, goalTitles } from '../data/sdgData';

// function PerspectivePage() {
//   const { goalId } = useParams();
//   const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   const view = queryParams.get('view') || 'national'; // fallback to national

//   const viewKey = view.charAt(0).toUpperCase() + view.slice(1); // National, Regional, etc.
//   const goal = sdgData[goalId];
//   const data = goal?.[viewKey];

//   const color = sdgColors[goalId] || '#E5243B';

//   if (!data) {
//     return <div className="p-8 text-red-600">No data available for this view.</div>;
//   }

//   return (
//     <div className="p-6">
//       <h2 className="text-xl font-bold mb-4 text-center">
//         {`Goal ${goalId}: ${goalTitles[goalId]}`} - {viewKey} Perspective
//       </h2>

//       {/* Pie Charts */}
//       <div className="mb-8">
//         <h3 className="text-lg font-semibold mb-2">Pie Charts</h3>
//         <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
//           {JSON.stringify(data.Pie, null, 2)}
//         </pre>
//       </div>

//       {/* Bar Charts */}
//       <div>
//         <h3 className="text-lg font-semibold mb-2">Bar Charts</h3>
//         <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
//           {JSON.stringify(data.Bar, null, 2)}
//         </pre>
//       </div>
//     </div>
//   );
// }

// export default PerspectivePage;




// PerspectivePage.jsx
import { useParams, useNavigate, Link } from "react-router-dom";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import sdgData, { sdgColors } from "../data/sdgData";
import Disclaimer from '../components/Disclaimer';
import FooterLogos from '../components/FooterLogos';
import TargetDescriptions from "../components/budgetVsExpenditureTable";


const PerspectivePage = ({ view }) => {
  const { goalId } = useParams();
  const goal = sdgData[goalId];
  const goalColor = sdgColors[goalId];
  const navigate = useNavigate();
  const id = parseInt(goalId);
  const color = sdgColors[goalId] || '#E5243B';


  const currentGoal = parseInt(goalId);
  const nextGoal = currentGoal === 17 ? 1 : currentGoal + 1;

  const handleNextGoal = () => {
    navigate(`/goal/${nextGoal}`);
  };

  if (!goal) {
    return <div className="text-red-500">Goal not found</div>;
  }

  const isMultiView = view === "regional" || view === "district";
  // console.log(isMultiView)

  const pieSets = isMultiView ? goal.pie?.[view] || [] : [goal.pie?.[view]];
  const barSets = isMultiView ? goal.bar?.[view] || [] : [goal.bar?.[view]];

  const formatMillions = (num) => (num / 1_000_000).toFixed(1) + "M";

  const buildPieOptions = (title, dataSet) => {
    const rows = dataSet?.slice(1) || [];
    return {
      chart: { type: "pie" },
      title: { text: title },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: "pointer",
          dataLabels: {
            enabled: true,
            format: "{point.y:,.0f}",
            distance: 30,
          },
          colors: Highcharts.getOptions().colors.map((c, i) =>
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
          data: rows.map(([fund, amount]) => ({
            name: fund,
            y: amount,
          })),
        },
      ],
    };
  };

  const buildBarOptions = (title, dataSet) => {
    const rows = dataSet?.slice(1) || [];
    const categories = rows.map((row) => row[0]);

    return {
      chart: { type: "bar" },
      title: { text: title },
      xAxis: {
        categories,
        title: { text: "Targets" },
      },
      yAxis: {
        min: 0,
        tickInterval: 250000,
        title: { text: "Budget (Ghs)" },
        labels: {
          formatter: function () {
            return formatMillions(this.value);
          },
        },
      },
      plotOptions: {
        series: {
          stacking: "normal",
          dataLabels: {
            enabled: true,
            formatter: function () {
              return formatMillions(this.y);
            },
          },
        },
      },
      colors: Highcharts.getOptions().colors.map((c, i) =>
        Highcharts.color(goalColor).brighten(i * 0.15 - 0.3).get()
      ),
      series: [
        {
          name: "Consolidated Fund",
          data: rows.map((row) => row[1]),
        },
        {
          name: "Consolidated Other Fund",
          data: rows.map((row) => row[2]),
        },
        {
          name: "Development Partners",
          data: rows.map((row) => row[3]),
        },
        {
          name: "Statutory Funds",
          data: rows.map((row) => row[4]),
        },
      ],
    };
  };

  return (
    <div className="p-4 space-y-12">
      <h1 className="text-2xl font-bold">
        {goal.title} - {view.charAt(0).toUpperCase() + view.slice(1)} Perspective
      </h1>

      {pieSets.map((pieSet, index) => (
        <div key={index} className="space-y-4">
          {/* {isMultiView && (
            <h2 className="text-lg font-semibold">
              {view === "regional" ? `Region ${index + 1}` : `District ${index + 1}`}
            </h2>
          )} */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/2">
              <HighchartsReact
                highcharts={Highcharts}
                options={buildPieOptions(`${goal.title} - ${view} ${index + 1} Funding Sources`, pieSet)}
              />
            </div>
            <div className="w-full md:w-1/2">
              <HighchartsReact
                highcharts={Highcharts}
                options={buildBarOptions(`${goal.title} - ${view} ${index + 1} Funding by Target`, barSets[index])}
              />
            </div>
          </div>
        </div>
      ))}
      
      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        {id < 17 && (
          <button
            onClick={handleNextGoal}
            className="font-semibold px-8 py-4 rounded-lg transition"
            style={{
              border: `2px solid ${color}`,
              color: color
            }}
            onMouseOver={ e => {
              e.currentTarget.style.backgroundColor = color;
              e.currentTarget.style.color = '#fff'
            }}
            onMouseOut={ e => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = color;
            }}
          >
            Go to Goal {id + 1}
          </button>
        )}
        <Link
          to="/"
          className="font-semibold px-8 py-4 rounded-lg transition text-center"
          style={{
            border: `2px solid ${color}`,
            color: color
          }}
          onMouseOver={ e=> {
            e.currentTarget.style.backgroundColor = color;
            e.currentTarget.style.color = '#fff'
          }}
          onMouseOut={e => {
            e.currentTarget.style.backgroundColor = 'transparent',
            e.currentTarget.style.color = color
          }}
        >
          All Goals
        </Link>
        <button
          className="font-semibold px-8 py-4 rounded-lg transition"
          style={{
            border: `2px solid ${color}`,
            color: color
          }}
          onMouseOver={ e=> {
            e.currentTarget.style.backgroundColor = color;
            e.currentTarget.style.color = '#fff'
          }}
          onMouseOut={e => {
            e.currentTarget.style.backgroundColor = 'transparent',
            e.currentTarget.style.color = color
          }}
        >
          Read Report PDF
        </button>
      </div>

      <TargetDescriptions />

      {/* Footer */}
      <Disclaimer />
      <FooterLogos />
    </div>
  );
};

export default PerspectivePage;
