export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white mt-24">
      <div className="container-max py-16 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-xl font-semibold mb-4">PrimeEstate</h3>
          <p className="text-sm text-neutral-400">Imóveis premium.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Links</h4>
          <ul className="space-y-2 text-neutral-400 text-sm">
            <li>Comprar</li>
            <li>Alugar</li>
            <li>Sobre</li>
            <li>Contato</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contato</h4>
          <p className="text-sm text-neutral-400">(31) 99999-9999</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Cidade</h4>
          <p className="text-sm text-neutral-400">Belo Horizonte</p>
        </div>
      </div>
      <div className="text-center text-xs text-neutral-500 pb-6">©2026</div>
    </footer>
  );
}
