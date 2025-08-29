// import { Link } from 'react-router-dom';

// function GoalCard({ id, backgroundImage, cardImage, title }) {
//   return (
//     <Link to={`/goal/${id}`} className="block w-[270px] h-[400px] [perspective:1000px] group">
//       <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
//         {/* Front face */}
//         <div
//           className="absolute w-full h-full rounded-xl overflow-hidden shadow-md [backface-visibility:hidden]"
//           style={{
//             backgroundImage: `url("${backgroundImage}")`,
//             backgroundSize: 'cover',
//             backgroundPosition: '70% 50%',
//           }}
//         >
//           {/* Overlay */}
//           <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]" />
//           {/* SDG card image */}
//           <img
//             src={cardImage}
//             alt={title}
//             className="absolute bottom-4 left-4 w-[150px] h-[150px] object-contain rounded-md shadow-lg"
//           />
//         </div>

//         {/* Back face */}
//         <div className="absolute w-full h-full bg-white rounded-xl p-4 flex items-center justify-center text-center shadow-md rotate-y-180 [backface-visibility:hidden]">
//           <p className="text-lg font-semibold text-gray-700">{title}</p>
//         </div>
//       </div>
//     </Link>
//   );
// }

// export default GoalCard;




// const goalNames = {
//   1: 'No Poverty',
//   2: 'Zero Hunger',
//   3: 'Good Health and Well-being',
//   4: 'Quality Education',
//   5: 'Gender Equality',
//   6: 'Clean Water and Sanitation',
//   7: 'Affordable and Clean Energy',
//   8: 'Decent Work and Economic Growth',
//   9: 'Industry, Innovation and Infrastructure',
//   10: 'Reduced Inequality',
//   11: 'Sustainable Cities and Communities',
//   12: 'Responsible Consumption and Production',
//   13: 'Climate Action',
//   14: 'Life Below Water',
//   15: 'Life on Land',
//   16: 'Peace, Justice and Strong Institutions',
//   17: 'Partnerships for the Goals',
// };

// const goalDescriptions = {
//   1: 'End poverty in all its forms everywhere.',
//   2: 'End hunger, achieve food security and improved nutrition and promote sustainable agriculture.',
//   3: 'Ensure healthy lives and promote well-being for all at all ages.',
//   4: 'Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.',
//   5: 'Achieve gender equality and empower all women and girls.',
//   6: 'Ensure availability and sustainable management of water and sanitation for all.',
//   7: 'Ensure access to affordable, reliable, sustainable and modern energy for all.',
//   8: 'Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work for all.',
//   9: 'Build resilient infrastructure, promote inclusive and sustainable industrialization and foster innovation.',
//   10: 'Reduce inequality within and among countries.',
//   11: 'Make cities and human settlements inclusive, safe, resilient and sustainable.',
//   12: 'Ensure sustainable consumption and production patterns.',
//   13: 'Take urgent action to combat climate change and its impacts.',
//   14: 'Conserve and sustainably use the oceans, seas and marine resources for sustainable development.',
//   15: 'Protect, restore and promote sustainable use of terrestrial ecosystems.',
//   16: 'Promote peaceful and inclusive societies for sustainable development.',
//   17: 'Strengthen the means of implementation and revitalize the Global Partnership for Sustainable Development.',
// };

const sdgColors = {
  1: '#E5243B',
  2: '#DDA63A',
  3: '#4C9F38',
  4: '#C5192D',
  5: '#FF3A21',
  6: '#26BDE2',
  7: '#FCC30B',
  8: '#A21942',
  9: '#FD6925',
  10: '#DD1367',
  11: '#FD9D24',
  12: '#BF8B2E',
  13: '#3F7E44',
  14: '#0A97D9',
  15: '#56C02B',
  16: '#00689D',
  17: '#19486A',
};


import { Link } from 'react-router-dom';

function GoalCard({ id, backgroundImage, goalName, description, cardImage, approvedBudget, targetCount, budget, actual }) {
  const color = sdgColors[id];

  return (
    <Link to={`/goal/${id}`} className="block w-[270px] h-[400px] [perspective:1000px] group">
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front face */}
        <div
          className="absolute w-full h-full rounded-md overflow-hidden shadow-md [backface-visibility:hidden]"
          style={{
            backgroundImage: `url("${backgroundImage}")`,
            backgroundSize: 'cover',
            backgroundPosition: '70% 50%',
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]" />
          {/* SDG card image */}
          <img
            src={cardImage}
            alt={goalName}
            className="absolute bottom-4 left-4 w-[150px] h-[150px] object-contain rounded-md shadow-lg"
          />
        </div>

        {/* Back face */}
        <div
          className="absolute w-full h-full rounded-md p-4 flex flex-col justify-between text-white shadow-md [transform:rotateY(180deg)] [backface-visibility:hidden]"
          style={{ backgroundColor: color }}
        >
          {/* Top Section */}
          <div>
            <h3 className="text-xl font-bold">Goal {id}</h3>
            <p className="text-sm font-bold mt-1">{goalName}</p>
            <p className="text-xs mt-1">{description}</p>
          </div>

          {/* Middle Section */}
          <div className="grid grid-cols-2 gap-4 text-xs mt-2">
            <div>
              <p className="text-lg font-semibold">{approvedBudget}</p>
              <p className='text-[9px]'>Approved Budget</p>
            </div>
            <div>
              <p className="text-lg font-semibold">{targetCount}</p>
              <p className='text-[9px]'>Targets</p>
            </div>
            <div>
              <p className="text-lg font-semibold">{budget}</p>
              <p className='text-[9px]'>Budget - Consolidated Fund & Consolidated Other Fund</p>
            </div>
            <div>
              <p className="text-lg font-semibold">{actual}</p>
              <p className='text-[9px]'>Actual Expenditure - Consolidated Fund & Consolidated Other Fund</p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="text-center mt-4">
            <button className="border-1 font-semibold px-4 py-2 hover:scale-110 w-[70%] transition">
              More Info
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default GoalCard;
