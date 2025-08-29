import unicefLogo from '../assets/logos/unicef-logo.png';
import mofepLogo from '../assets/logos/mof-logo.png';

function FooterLogos() {
  return (
    // <div className="flex justify-center mt-4 mb-8">
    //   <img src={mofepLogo} alt="MOFEP Logo" className="w-24 h-auto" />
    //   <img src={unicefLogo} alt="UNICEF Logo" className="w-24 h-auto" />
    // </div>
    <div className="flex flex-col items-center mt-10">
      <img src={mofepLogo} alt="MOFEP Logo" className="w-48 h-auto mb-4" />
      <img src={unicefLogo} alt="UNICEF Logo" className="max-w-xl h-24" />
    </div>
  );
}

export default FooterLogos;
