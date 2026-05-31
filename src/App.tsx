export default function App() {
  const phoneNumber = "+225 0574287152";
  const rawNumber = "2250574287152";
  const defaultMessage = encodeURIComponent("OUI, je veux profiter de l'offre à 700FCFA");

  const openWhatsApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Ouvre directement l'application WhatsApp installée sur le téléphone
    window.location.href = `whatsapp://send?phone=${rawNumber}&text=${defaultMessage}`;
    // Fallback vers wa.me si l'application n'est pas installée
    setTimeout(() => {
      window.open(`https://wa.me/${rawNumber}?text=${defaultMessage}`, "_blank");
    }, 800);
  };

  const handleDownloadApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Détection du type d'appareil
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || 
                   (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 0);
    const isAndroid = /Android/i.test(navigator.userAgent);

    if (isIOS || isAndroid) {
      // Redirection vers le bon store
      if (isIOS) {
        window.open("https://apps.apple.com/app/whatsapp-messenger/id310633997", "_blank");
      } else {
        window.open("https://play.google.com/store/apps/details?id=com.whatsapp", "_blank");
      }
    } else {
      // Si c'est un ordinateur, vers la page de téléchargement officielle
      window.open("https://www.whatsapp.com/download", "_blank");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      {/* Main content */}
      <div className="flex flex-1 flex-col items-center justify-center">
        <h1 className="mb-16 text-center text-[22px] font-normal text-[#1a1a1a] sm:text-[26px]">
          Discuter sur WhatsApp avec le {phoneNumber}
        </h1>

        <div className="flex w-full max-w-[420px] flex-col gap-4 px-4">
          {/* Bouton vert - Ouvrir l'application */}
          <a
            href={`whatsapp://send?phone=${rawNumber}`}
            onClick={openWhatsApp}
            className="flex h-[58px] w-full items-center justify-center rounded-full bg-[#25D366] text-[17px] font-medium text-[#111b21] transition-colors hover:bg-[#22c55e]"
          >
            Ouvrir l'application
          </a>

          {/* Bouton blanc - Continuer vers WhatsApp Web */}
          <a
            href={`https://web.whatsapp.com/send?phone=${rawNumber}&text=${defaultMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[58px] w-full items-center justify-center rounded-full border border-[#1a1a1a] bg-white text-[17px] font-medium text-[#111b21] transition-colors hover:bg-gray-50"
          >
            Continuer vers WhatsApp Web
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="mb-8 flex items-center gap-3 px-4">
        {/* Logo WhatsApp SVG */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path d="M20 2C10.059 2 2 10.059 2 20c0 3.553.93 6.886 2.562 9.776L2.06 37.285a1 1 0 001.07 1.33l7.807-1.62A17.906 17.906 0 0020 38c9.94 0 18-8.06 18-18S29.94 2 20 2z" fill="#25D366"/>
          <path d="M28.71 26.42c-.37-.92-.95-1.54-2.39-2.2-.73-.34-1.63-.72-2.49-1.09-.86-.37-1.47-.61-2.03.05-.41.48-.83.97-1.19 1.35-.31.33-.79.36-1.24.15-1.45-.65-3.02-1.53-4.43-3.01-1.46-1.52-2.35-3.23-2.62-3.72-.27-.49.04-.78.34-1.07l.91-.88c.28-.27.51-.52.74-.87.23-.35.14-.67-.02-1.02s-.98-2.36-1.35-3.23c-.36-.85-.73-.73-1-.76H11c-.35 0-.92.13-1.4.64-.48.51-1.84 1.79-1.84 4.37s1.89 5.07 2.15 5.44c.27.37 3.74 5.81 9.13 8.07 3.57 1.49 4.96 1.62 6.04 1.43 1.08-.19 3.49-1.42 3.99-2.8.5-1.38.5-2.57.35-2.82z" fill="white"/>
        </svg>

        <p className="text-[15px] text-[#1a1a1a]">
          Vous n'avez pas l'application ?{" "}
          <a
            href="https://www.whatsapp.com/download"
            onClick={handleDownloadApp}
            className="font-medium text-[#1a1a1a] underline decoration-[#25D366] decoration-2 underline-offset-4 hover:text-[#25D366]"
          >
            Téléchargez l'application maintenant
          </a>
        </p>
      </div>
    </div>
  );
}
