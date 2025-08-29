import sdgLogo from '../assets/logos/sdg-logo.png';
import mofepLogo from '../assets/logos/mof-logo.png';

function LogoRow() {
  return (
    <div className="flex flex-col sm:flex-row justify-center gap-8 items-center my-6">
      <img src={mofepLogo} alt="MoFEP Logo" className="w-48 h-auto" />
      <img src={sdgLogo} alt="SDG Logo" className="w-48 h-auto" />
    </div>
  );
}

export default LogoRow;
