// import { useParams, Link, useNavigate } from 'react-router-dom';
// import mofLogo from '../assets/logos/mof-logo.png';
// import { goalTitles, sdgColors } from  '../data/sdgData'

// function GoalDetail() {
//   const { goalId } = useParams();

//   const goalTitle = `Goal ${goalId}: ${goalTitles[goalId] || 'Unknown Goal'}`;
//   const goalCardImg = `../src/assets/goal_cards/${goalId}.png`;
//   const goalImg = `../src/assets/goal_img/goal${goalId}.png`;
//   const color = sdgColors[goalId] || '#E5243B'; // Default to red if not found

//   const navigate = useNavigate()
  
//   const handleButtonClick = (perspective) => {
//     if (perspective === 'National Perspective'){
//       navigate(`/goal/${goalId}/nationalPerspective`);
//     } 
//     else if(perspective === 'Regional Perspective'){
//       navigate(`/goal/${goalId}/regionalPerspective`);
//     }
//     else if(perspective === 'District Perspective'){
//       navigate(`/goal/${goalId}/districtPerspective`);
//     }
//     else navigate(`/goal/${goalId}/budget-vs-expenditure`);
//   };
  

//   return (
//     <div className="bg-white min-h-screen">
//       {/* Header */}
//       <div className="p-8 text-center text-2xl font-bold bg-gray-100 shadow-md">
//         {goalTitle}
//       </div>

//       <div className="w-[80%] lg:w-[75%] mx-auto">
//         {/* Logo Row - mobile first layout */}
//         {/* <div className="flex flex-col w-[100%] items-center gap-6 my-6 sm:flex-row sm:justify-between sm:gap-8">
//           <img src={goalCardImg} alt="Goal Card" className="w-90 h-90 object-cover" />
//           <img src={mofLogo} alt="MoF Logo" className="w-80 h-auto" />
//           <img src={goalImg} alt="Goal Image" className="w-80 h-[350px] object-cover" />
//         </div> */}

//             <div className="flex flex-col items-center gap-6 my-6 lg:flex-row lg:justify-center lg:gap-12 overflow-hidden">
//                 <img
//                     src={goalCardImg}
//                     alt="Goal Card"
//                     // className="max-w-[200px] flex-1 w-full h-auto object-contain"
//                     className="w-[70%] lg:w-70 h-auto grow object-contain"
//                 />
//                 <img
//                     src={mofLogo}
//                     alt="MoF Logo"
//                     className=" w-[50%] lg:w-50 h-auto grow object-contain"
//                 />
//                 <img
//                     src={goalImg}
//                     alt="Goal Image"
//                     // className="max-w-[200px] flex-1 w-full h-[256px] object-cover"
//                     className="w-[70%] lg:w-70 h-[256px] grow lg:max-h-120 object-cover"
//                 />
//             </div>


//         {/* Perspective Buttons */}
//         <div className="flex flex-col gap-8 justify-between sm:flex-row sm:flex-wrap sm:gap-4">
//           {['National Perspective', 'Regional Perspective', 'District Perspective', 'Budget vs Expenditure'].map((label, index) => (
//             <button
//               key={index}
//               onClick={()=> handleButtonClick(label)}
//               className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto"
//               style={{
//                 border: `2px solid ${color}`,
//                 color: color,
//               }}
//               onMouseOver={e => {
//                 e.currentTarget.style.backgroundColor = color;
//                 e.currentTarget.style.color = '#fff';
//               }}
//               onMouseOut={e => {
//                 e.currentTarget.style.backgroundColor = 'transparent';
//                 e.currentTarget.style.color = color;
//               }}
//             >
//               {label}
//             </button>
//           ))}
//         </div>

//         {/* Pill Buttons */}
//         <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
//           <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition w-full sm:w-auto">Other Goals</button>
//           <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition w-full sm:w-auto">Read Report</button>
//         </div>

//         {/* Back to Homepage */}
//         <div className="flex justify-center my-6">
//           <Link to="/" className="text-blue-600 hover:underline flex items-center">
//             <span className="mr-2">&#8592;</span> Homepage
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default GoalDetail;



// GoalDetailPage.jsx
// import { useParams, Link } from 'react-router-dom';
// import Header from '../components/Header';
// import LogoRow from '../components/LogoRow';

// function GoalDetailPage() {
//   const { goalId } = useParams();

//   return (
//     <div className="p-6">
//       <Header goalId={goalId} />
//       <LogoRow goalId={goalId} />

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
//         <Link to={`/goal/${goalId}/nationalPerspective`} className="btn-primary">
//           National Perspective
//         </Link>
//         <Link to={`/goal/${goalId}/regionalPerspective`} className="btn-primary">
//           Regional Perspective
//         </Link>
//         <Link to={`/goal/${goalId}/districtPerspective`} className="btn-primary">
//           District Perspective
//         </Link>
//         <Link to={`/goal/${goalId}/budget-vs-expenditure`} className="btn-primary">
//           Budget vs Expenditure
//         </Link>
//       </div>

//       <div className="flex flex-col md:flex-row gap-4 mt-4">
//         <button className="pill-button">Other Goals</button>
//         <button className="pill-button">Read Report</button>
//       </div>

//       <Link to="/" className="mt-6 inline-flex items-center text-blue-600 hover:underline">
//         ← Homepage
//       </Link>
//     </div>
//   );
// }

// export default GoalDetailPage;


import { useParams, useNavigate, Link } from 'react-router-dom';
import mofLogo from '../assets/logos/mof-logo.png';
import { goalTitles, sdgColors } from '../data/sdgData';



function GoalDetailPage() {
  const { goalId } = useParams();
  const navigate = useNavigate();
  const color = sdgColors[goalId] || '#E5243B';

  const goalTitle = `Goal ${goalId}: ${goalTitles[goalId] || 'Unknown Goal'}`;
  const goalCardImg = `../src/assets/goal_cards/${goalId}.png`; // Use /assets path in production
  const goalImg = `../src/assets/goal_img/goal${goalId}.png`;

  const handleButtonClick = (perspective) => {
    const path =
      perspective === 'budget-vs-expenditure'
        ? `/goal/${goalId}/budget-vs-expenditure`
        : `/goal/${goalId}/${perspective}`;
    navigate(path);
  };



  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="p-8 text-center text-2xl font-bold bg-gray-100 shadow-md">
        {goalTitle}
      </div>

      <div className="w-[80%] lg:w-[75%] mx-auto">
        {/* Logo Row */}
        <div className="flex flex-col items-center gap-6 my-6 lg:flex-row lg:justify-center lg:gap-12 overflow-hidden">
          <img
            src={goalCardImg}
            alt="Goal Card"
            className="w-[70%] lg:w-70 h-auto grow object-contain"
          />
          <img
            src={mofLogo}
            alt="MoF Logo"
            className="w-[50%] lg:w-50 h-auto grow object-contain"
          />
          <img
            src={goalImg}
            alt="Goal Image"
            className="w-[70%] lg:w-70 h-[256px] grow lg:max-h-120 object-cover"
          />
        </div>

        {/* Perspective Buttons */}
        <div className="flex flex-col gap-8 justify-between sm:flex-row sm:flex-wrap sm:gap-4">
          {[
            { label: 'National Perspective', path: 'nationalPerspective' },
            { label: 'Regional Perspective', path: 'regionalPerspective' },
            { label: 'District Perspective', path: 'districtPerspective' },
            { label: 'Budget vs Expenditure', path: 'budget-vs-expenditure' }
          ].map(({ label, path }, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(path)}
              className="font-semibold px-8 py-6 my-2 md:my-5 rounded-lg transition w-full sm:w-auto"
              style={{
                border: `2px solid ${color}`,
                color: color,
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = color;
                e.currentTarget.style.color = '#fff';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = color;
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Pill Buttons */}
        {/* <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
          <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition w-full sm:w-auto">
            Other Goals
          </button>
          <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition w-full sm:w-auto">
            Read Report
          </button>
        </div> */}

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
            <Link to="/" className="w-full sm:w-auto">
              <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition w-full sm:w-auto">
                Other Goals
              </button>
            </Link>
            <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-300 transition w-full sm:w-auto">
              Read Report
            </button>
        </div>

        {/* Back to Homepage */}
        <div className="flex justify-center my-6">
          <Link to="/" className="text-blue-600 hover:underline flex items-center">
            <span className="mr-2">&#8592;</span> Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

export default GoalDetailPage;
