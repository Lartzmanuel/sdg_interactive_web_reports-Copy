import Header from '../components/Header';
import LogoRow from '../components/LogoRow';
import GoalGrid from '../components/GoalGrid';
import Disclaimer from '../components/Disclaimer';
import FooterLogos from '../components/FooterLogos';
import { cardBacks } from '../data/dataStore'

function HomePage() {

  const data = cardBacks[0].data
  data.map((cardInfo) => {
    console.log(cardInfo.description)
  })

  return (
    <div className="bg-white min-h-screen">
      <Header />

      {/* Central container */}
      <div className="md:w-[85%] mx-auto">
        <LogoRow />
        <GoalGrid />
        <Disclaimer />
        <FooterLogos />
      </div>
    </div>
  );
}

export default HomePage;
