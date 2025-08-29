import { useParams, Link, useNavigate } from 'react-router-dom';
import Disclaimer from '../components/Disclaimer';
import FooterLogos from '../components/FooterLogos';
import { sdgColors } from '../data/sdgData'

function BudgetVsExpenditurePage() {
  const { goalId } = useParams();
  const navigate = useNavigate();
  const id = parseInt(goalId);

  

  const heading = `Goal ${goalId} - Budget vs Expenditure by Target`;
  const color = sdgColors[goalId] || '#E5243B';

  const dummyDefinitions = [
    { target: '2.1', definition: 'Definition for 2.1' },
    { target: '2.2', definition: 'Definition for 2.2' },
    { target: '2.3', definition: 'Definition for 2.3' },
    { target: '2.a', definition: 'Definition for 2.a' },
    { target: '2.b', definition: 'Definition for 2.b' },
  ];

  const handleNextGoal = () => {
    if (id < 17) navigate(`/goal/${id + 1}/budget-vs-expenditure`);
  };

  return (
    <div className="bg-white min-h-screen p-6 space-y-10">
      <h1 className="text-2xl font-bold text-center"
      style={{
        color: color
      }}
      >
        {heading}
      </h1>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 text-sm text-center">
          <thead className="bg-gray-100">
            <tr>
              <th rowSpan="2" className="border border-gray-300 px-4 py-2">Target</th>
              <th colSpan="2" className="border border-gray-300 px-4 py-2">Consolidated Fund</th>
              <th colSpan="2" className="border border-gray-300 px-4 py-2">Consolidated Other Fund</th>
            </tr>
            <tr>
              <th className="border border-gray-300 px-4 py-2">Approved Budget</th>
              <th className="border border-gray-300 px-4 py-2">Expenditure</th>
              <th className="border border-gray-300 px-4 py-2">Approved Budget</th>
              <th className="border border-gray-300 px-4 py-2">Expenditure</th>
            </tr>
          </thead>
          <tbody>
            {/* Populate this with real data */}
            <tr>
              <td className="border border-gray-300 px-4 py-2">2.1</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">2.2</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
              <td className="border border-gray-300 px-4 py-2">—</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Download Button */}
      <div className="text-center">
        <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-full hover:bg-gray-300 transition">
          Download Goal {goalId} Data Sheet for More Details
        </button>
      </div>

      {/* Definitions Card */}
      <div className="bg-gray-100 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Goal {goalId} Definitions</h2>
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Target</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Definition</th>
              </tr>
            </thead>
            <tbody>
              {dummyDefinitions.map((item, index) => (
                <tr key={index}>
                  <td className="border border-gray-300 px-4 py-2">{item.target}</td>
                  <td className="border border-gray-300 px-4 py-2">{item.definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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

      {/* Footer */}
      <Disclaimer />
      <FooterLogos />
    </div>
  );
}

export default BudgetVsExpenditurePage;
