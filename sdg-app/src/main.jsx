import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App';
import GoalDetail from './pages/GoalDetailPage';
import BudgetVsExpenditurePage from './pages/BudgetVsExpenditurePage';
// import NationalPerspectivePage from './pages/NationalPerspectivePage';
// import RegionalPerspectivePage from './pages/RegionalPerspectivePage'
// import DistrictPerspectivePage from './pages/DistrictPerspectivePage'
import PerspectivePage from './pages/PerspectivePage'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/goal/:goalId" element={<GoalDetail />} />
        <Route path="/goal/:goalId/budget-vs-expenditure" element={<BudgetVsExpenditurePage />} />
        <Route path="/goal/:goalId/nationalPerspective" element={<NationalPerspectivePage />} />
        <Route path="/goal/:goalId/regionalPerspective" element={<RegionalPerspectivePage />} /> 
        <Route path="/goal/:goalId/districtPerspective" element={<DistrictPerspectivePage />} />     
      </Routes>
    </BrowserRouter> */}
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/goal/:goalId" element={<GoalDetail />} />
        <Route path="/goal/:goalId/budget-vs-expenditure" element={<BudgetVsExpenditurePage />} />
        <Route path="/goal/:goalId/nationalPerspective" element={<PerspectivePage view="national" />} />
        <Route path="/goal/:goalId/regionalPerspective" element={<PerspectivePage view="regional" />} />
        <Route path="/goal/:goalId/districtPerspective" element={<PerspectivePage view="district" />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
