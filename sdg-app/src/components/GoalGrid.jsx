
import GoalCard from './GoalCard';

import goal1 from '../assets/goal_img/goal1.png';
import goalCard1 from '../assets/goal_cards/1.png';
import goal2 from '../assets/goal_img/goal2.png';
import goalCard2 from '../assets/goal_cards/2.png';
import goal3 from '../assets/goal_img/goal3.png';
import goalCard3 from '../assets/goal_cards/3.png';
import goal4 from '../assets/goal_img/goal4.png';
import goalCard4 from '../assets/goal_cards/4.png';
import goal5 from '../assets/goal_img/goal5.png';
import goalCard5 from '../assets/goal_cards/5.png';
import goal6 from '../assets/goal_img/goal6.png';
import goalCard6 from '../assets/goal_cards/6.png';
import goal7 from '../assets/goal_img/goal7.png';
import goalCard7 from '../assets/goal_cards/7.png';
import goal8 from '../assets/goal_img/goal8.png';
import goalCard8 from '../assets/goal_cards/8.png';
import goal9 from '../assets/goal_img/goal9.png';
import goalCard9 from '../assets/goal_cards/9.png';
import goal10 from '../assets/goal_img/goal10.png';
import goalCard10 from '../assets/goal_cards/10.png';
import goal11 from '../assets/goal_img/goal11.png';
import goalCard11 from '../assets/goal_cards/11.png';
import goal12 from '../assets/goal_img/goal12.png';
import goalCard12 from '../assets/goal_cards/12.png';
import goal13 from '../assets/goal_img/goal13.png';
import goalCard13 from '../assets/goal_cards/13.png';
import goal14 from '../assets/goal_img/goal14.png';
import goalCard14 from '../assets/goal_cards/14.png';
import goal15 from '../assets/goal_img/goal15.png';
import goalCard15 from '../assets/goal_cards/15.png';
import goal16 from '../assets/goal_img/goal16.png';
import goalCard16 from '../assets/goal_cards/16.png';
import goal17 from '../assets/goal_img/goal17.png';
import goalCard17 from '../assets/goal_cards/17.png';

const goalData = [
  {
    id: 1,
    title: 'No Poverty',
    backgroundImage: goal1,
    cardImage: goalCard1,
  },
  {
    id: 2,
    title: 'Zero Hunger',
    backgroundImage: goal2,
    cardImage: goalCard2,
  },
  {
    id: 3,
    title: 'Good Health and Well-being',
    backgroundImage: goal3,
    cardImage: goalCard3,
  },
  {
    id: 4,
    title: 'Quality Education',
    backgroundImage: goal4,
    cardImage: goalCard4,
  },
  {
    id: 5,
    title: 'Gender equality',
    backgroundImage: goal5,
    cardImage: goalCard5,
  },
  {
    id: 6,
    title: 'Clean Water and Sanitation',
    backgroundImage: goal6,
    cardImage: goalCard6,
  },
  {
    id: 7,
    title: 'Affordable and Clean Energy',
    backgroundImage: goal7,
    cardImage: goalCard7,
  },
  {
    id: 8,
    title: 'Decent Work and Economic growth',
    backgroundImage: goal8,
    cardImage: goalCard8,
  },
  {
    id: 9,
    title: 'Industry, Innovation and Infrastructure',
    backgroundImage: goal9,
    cardImage: goalCard9,
  },
  {
    id: 10,
    title: 'Reduced Inequalities',
    backgroundImage: goal10,
    cardImage: goalCard10,
  },
  {
    id: 11,
    title: 'Sustainable Cities and Communities',
    backgroundImage: goal11,
    cardImage: goalCard11,
  },
  {
    id: 12,
    title: 'Responsible Consumption and Production',
    backgroundImage: goal12,
    cardImage: goalCard12,
  },
  {
    id: 13,
    title: 'Climate Action',
    backgroundImage: goal13,
    cardImage: goalCard13,
  },
  {
    id: 14,
    title: 'Life Below Water',
    backgroundImage: goal14,
    cardImage: goalCard14,
  },
  {
    id: 15,
    title: 'Life on Land',
    backgroundImage: goal15,
    cardImage: goalCard15,
  },
  {
    id: 16,
    title: 'Peace, Justice and Strong Institutions',
    backgroundImage: goal16,
    cardImage: goalCard16,
  },
  {
    id: 17,
    title: 'Partnership for the Goals',
    backgroundImage: goal17,
    cardImage: goalCard17,
  },
  // Add others
];

// function GoalGrid() {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center p-8">
//       {goalData.map(goal => (
//         <GoalCard
//           key={goal.id}
//           id={goal.id}
//           title={goal.title}
//           backgroundImage={goal.backgroundImage}
//           cardImage={goal.cardImage}
//         />
//       ))}
//     </div>
//   );
// }

import { cardBacks } from '../data/dataStore';

function GoalGrid() {

  const data = cardBacks[0].data;
  console.log(data)
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center p-8">
      {data.map(goal => (
        <GoalCard
          key={goal.goalNumber}
          id={goal.goalNumber}
          title={goal.title}
          goalName={goal.subtitle}
          description={goal.description}
          approvedBudget={goal.budgetSmall}
          backgroundImage={goal.frontImage}
          targetCount={goal.targets}
          budget={goal.budget}
          actual={goal.actual}
          cardImage={goal.goalCard}
        />
      ))}
    </div>
  );
}

export default GoalGrid;
