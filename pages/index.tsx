export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold mb-6">DreamCurrencY</h1>
      <p className="mb-6 max-w-xl">
        A new playground for digital artists to mint and showcase NFTs.
        Powered by $DREAM.
      </p>

      <img
        src="/placeholder.png"
        alt="NFT"
        className="rounded-xl w-80 shadow-lg mb-6"
      />

      <button
        disabled
        className="px-6 py-3 bg-gray-600 rounded-lg text-white cursor-not-allowed"
      >
        Buy with $DREAM (Coming Soon)
      </button>

      <footer className="mt-12 text-gray-400">
        © {new Date().getFullYear()} DreamCurrencY
      </footer>
    </div>
  );
}
