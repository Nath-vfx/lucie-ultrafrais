export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#5E7D4F] px-6 text-center text-[#F6F1E6]">
      <div>
        <p className="font-['berthold-block-w1g','Bricolage_Grotesque',sans-serif] text-[64px] uppercase leading-none">Lucie</p>
        <p className="mt-4 font-['Poppins',sans-serif] text-[18px]">Cette page n'existe pas.</p>
        <a href="/" className="mt-6 inline-block font-['Poppins',sans-serif] underline">
          Retour à l'accueil
        </a>
      </div>
    </main>
  );
}
