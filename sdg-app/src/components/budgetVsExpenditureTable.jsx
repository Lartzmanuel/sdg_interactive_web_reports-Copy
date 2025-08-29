import { useParams } from "react-router-dom";
import { goals } from '../data/dataStore'

function TargetDescriptions(){
    const {goalId} = useParams();
    // console.log(goalId)

    // console.log(goals[goalId-1])
    const goalTarget = goals[goalId-1].targets
    // console.log(goalTarget)

    return(
      <div>
          {/* Data Table */}
          {/* <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 text-sm text-center mb-5">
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
          </div> */}

          {/* Table Data */}
          <div className="overflow-x-auto">
            <table className="w-[80%] mx-auto border border-gray-300 text-sm text-center">
              <thead className="bg-gray-100">
                <tr>
                  <th rowSpan="1" className="border border-gray-300 px-4 py-2">Target</th>
                  <th className="border border-gray-300 px-4 py-2">Definitions</th>
                </tr>
              </thead>
              <tbody>
                {/* <tr>
                  <td className="border border-gray-300 px-4 py-2">Dummy</td>
                  <td className="border border-gray-300 px-4 py-2">Description</td>
                </tr> */}
                {goalTarget.map((target, index) => (
                  // console.log(target.target);
                    <tr key={index} >
                      <td className="border border-gray-300 px-4 py-2">{target.target}</td>
                      <td className="border border-gray-300 px-4 py-2">{target.definition}</td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
    </div>
  );
}

export default TargetDescriptions;