import { useState, useRef } from 'react';
import { ArrowLeft, Share2, ShoppingCart, MoreVertical, Truck, Store, MessageCircle, ChevronRight, Bookmark, CreditCard, Gift, Grid2X2, Shield, Check, Camera, Star } from 'lucide-react';

export default function Home() {
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [usedCoupons, setUsedCoupons] = useState<string[]>([]);

  const reviewsRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const overviewRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (section: string, ref: React.RefObject<HTMLDivElement | null>) => {
    setActiveTab(section);
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleSaved = () => {
    setIsSaved(!isSaved);
  };

  const useCoupon = (couponId: string) => {
    if (!usedCoupons.includes(couponId)) {
      setUsedCoupons([...usedCoupons, couponId]);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Mobile Container - 9:16 aspect ratio simulation */}
      <div className="max-w-md mx-auto bg-white min-h-screen relative">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-10">
          <button className="p-1">
            <ArrowLeft className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
          </button>
          <div className="flex items-center gap-4">
            <button className="p-1">
              <Share2 className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
            </button>
            <button className="p-1 relative">
              <ShoppingCart className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">17</span>
            </button>
            <button className="p-1">
              <MoreVertical className="w-6 h-6 text-gray-900" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Product Image Section */}
        <div className="relative bg-white px-4 py-6">
          <div className="w-full aspect-square flex items-center justify-center">
            <img 
              src="https://mocha-cdn.com/019ab290-94ee-7f25-b3b7-6efa12570ee2/product-ring-turner.png" 
              alt="Black Bluetooth Ring Remote"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute bottom-8 right-6 bg-gray-600 bg-opacity-60 text-white text-xs font-medium px-2 py-1 rounded">
            1/9
          </div>
        </div>

        {/* Price Section */}
        <div className="px-4 pt-2 pb-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">-22%</span>
            <span className="text-sm text-gray-700">A partir de</span>
            <span className="text-red-500 text-3xl font-bold">R$ 107,50</span>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-gray-400 text-sm line-through">R$ 138,00</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-gray-700 text-sm">
            <CreditCard className="w-4 h-4" strokeWidth={2} />
            <span>2x R$ 53,75 sem juros</span>
            <ChevronRight className="w-4 h-4 text-gray-400" strokeWidth={2} />
          </div>
        </div>

        {/* Coupon Tags */}
        <div className="px-4 pb-4 flex items-center gap-2">
          <div className="bg-red-50 text-red-600 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
            <Gift className="w-3 h-3" strokeWidth={2} />
            <span>Desconto de R$ 10</span>
          </div>
          <div className="bg-red-50 text-red-600 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
            <Gift className="w-3 h-3" strokeWidth={2} />
            <span>Desconto de R$ 20</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" strokeWidth={2} />
        </div>

        {/* Product Title */}
        <div className="px-4 pb-3 border-b border-gray-100">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-start gap-2 flex-1">
              <span className="bg-black text-white text-xs font-bold px-2 py-0.5 rounded shrink-0">Black Friday</span>
              <h1 className="text-gray-900 text-base leading-snug font-normal">
                Anel Page Turner Da Câmera Para Celular De Controle Remoto
              </h1>
            </div>
            <button 
              onClick={toggleSaved}
              className="p-1 shrink-0"
            >
              <Bookmark 
                className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} 
                strokeWidth={2} 
              />
            </button>
          </div>
          <div className="text-gray-500 text-sm">8 vendidos</div>
        </div>

        {/* Shipping Section */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1">
              <Truck className="w-5 h-5 text-gray-700 mt-0.5 shrink-0" strokeWidth={2} />
              <div>
                <div className="text-gray-900 text-sm font-medium mb-1">
                  Receba até 26 de nov - 3 de dez
                </div>
                <div className="text-gray-700 text-sm mb-1">
                  Taxa de envio: <span className="line-through text-gray-400">R$ 10,80</span> R$ 0,80
                </div>
                <div className="text-teal-600 text-sm">
                  Desconto de R$ 10 no frete em pedidos acima de
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 mt-1 shrink-0" strokeWidth={2} />
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="sticky top-14 bg-white z-10 border-b border-gray-200">
          <div className="flex items-center px-4">
            <button 
              onClick={() => scrollToSection('overview', overviewRef)}
              className={`py-3 px-3 text-sm font-medium ${activeTab === 'overview' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
            >
              Visão geral
            </button>
            <button 
              onClick={() => scrollToSection('reviews', reviewsRef)}
              className={`py-3 px-3 text-sm font-medium ${activeTab === 'reviews' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
            >
              Avaliações
            </button>
            <button 
              onClick={() => scrollToSection('description', descriptionRef)}
              className={`py-3 px-3 text-sm font-medium ${activeTab === 'description' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
            >
              Descrição
            </button>
            <button className="py-3 px-3 text-sm font-medium text-gray-500">
              Recomen...
            </button>
          </div>
        </div>

        {/* Product Variants */}
        <div ref={overviewRef} className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Grid2X2 className="w-5 h-5 text-gray-700" strokeWidth={2} />
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg border border-gray-200 overflow-hidden">
                  <img 
                    src="https://mocha-cdn.com/019ab290-94ee-7f25-b3b7-6efa12570ee2/product-ring-turner.png" 
                    alt="Black variant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-10 h-10 rounded-lg border border-gray-200 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1610651684090-5ab7b3bc5e64?w=100&h=100&fit=crop" 
                    alt="Pink variant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-gray-700 text-sm">2 opções disponíveis</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" strokeWidth={2} />
          </div>
        </div>

        {/* Customer Protection */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-700" strokeWidth={2} fill="currentColor" />
              <h2 className="text-gray-900 text-base font-medium">Proteção do cliente</h2>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" strokeWidth={2} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
              <span className="text-gray-700 text-sm">Devolução gratuita</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
              <span className="text-gray-700 text-sm">Reembolso automático por dano</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
              <span className="text-gray-700 text-sm">Pagamento seguro</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-gray-700" strokeWidth={2.5} />
              <span className="text-gray-700 text-sm">Cupom por atraso na coleta</span>
            </div>
          </div>
        </div>

        {/* Ofertas Section */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900 text-lg font-semibold">Ofertas</h2>
            <ChevronRight className="w-5 h-5 text-gray-400" strokeWidth={2} />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-4 min-w-[280px] border border-teal-200">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-gray-900 font-semibold text-base mb-1">Cupom de envio</div>
                  <div className="text-gray-600 text-sm">Desconto de R$ 10 no frete em pedidos acima de R$ 29</div>
                </div>
                <div className="bg-teal-500 text-white text-xs font-bold px-2 py-1 rounded">x29</div>
              </div>
              <button 
                onClick={() => useCoupon('shipping')}
                className={`mt-3 font-semibold text-sm px-6 py-2 rounded-lg w-full transition-colors ${
                  usedCoupons.includes('shipping')
                    ? 'bg-gray-100 border-2 border-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-white border-2 border-teal-500 text-teal-600 hover:bg-teal-50'
                }`}
                disabled={usedCoupons.includes('shipping')}
              >
                {usedCoupons.includes('shipping') ? 'Utilizado' : 'Usar'}
              </button>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 min-w-[280px] border border-red-200">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-gray-900 font-semibold text-base mb-1">Desconto</div>
                  <div className="text-gray-600 text-sm">Desconto de R$ 5 nos pedidos</div>
                </div>
                <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">x5</div>
              </div>
              <button 
                onClick={() => useCoupon('discount')}
                className={`mt-3 font-semibold text-sm px-6 py-2 rounded-lg w-full transition-colors ${
                  usedCoupons.includes('discount')
                    ? 'bg-gray-100 border-2 border-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-white border-2 border-red-500 text-red-600 hover:bg-red-50'
                }`}
                disabled={usedCoupons.includes('discount')}
              >
                {usedCoupons.includes('discount') ? 'Utilizado' : 'Usar'}
              </button>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div ref={reviewsRef} className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-gray-900 text-lg font-semibold mb-1">Avaliações dos clientes (0)</h2>
        </div>

        {/* Store Reviews */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900 text-lg font-semibold">Avaliações da loja (408)</h2>
            <ChevronRight className="w-5 h-5 text-gray-400" strokeWidth={2} />
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
              <Camera className="w-4 h-4 text-gray-700" strokeWidth={2} />
              <span className="text-gray-900 text-sm">Inclui imagens ou vídeos(79)</span>
            </button>
            <button className="flex items-center gap-1 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
              <span className="text-gray-900 text-sm font-medium">5</span>
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" strokeWidth={2} />
              <span className="text-gray-600 text-sm">(323)</span>
            </button>
            <button className="flex items-center gap-1 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
              <span className="text-gray-900 text-sm font-medium">4</span>
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" strokeWidth={2} />
              <span className="text-gray-600 text-sm">(31)</span>
            </button>
          </div>
        </div>

        {/* Seller Info */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center">
                <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <div className="text-gray-900 text-base font-semibold">TK-Shine</div>
                <div className="text-gray-600 text-sm">2918 vendido(s)</div>
              </div>
            </div>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium text-sm px-6 py-2.5 rounded-lg transition-colors">
              Visitar
            </button>
          </div>
        </div>

        {/* More from Store */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900 text-lg font-semibold">Mais desta loja</h2>
            <ChevronRight className="w-5 h-5 text-gray-400" strokeWidth={2} />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            <div className="min-w-[140px] relative">
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10">x5</div>
              <div className="aspect-square bg-gradient-to-br from-red-50 to-red-100 rounded-lg mb-2 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-red-600 text-2xl font-bold mb-1">Desconto</div>
                  <div className="text-red-600 text-xl font-bold">de R$ 5</div>
                </div>
              </div>
            </div>
            <div className="min-w-[140px]">
              <div className="aspect-square bg-white rounded-lg border border-gray-200 mb-2 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=200&h=200&fit=crop" 
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-gray-900 text-sm line-clamp-2">Fita Adesiva Mágica Dupla Face</div>
              <div className="text-red-500 font-semibold text-sm mt-1">R$ 12,90</div>
            </div>
            <div className="min-w-[140px]">
              <div className="aspect-square bg-white rounded-lg border border-gray-200 mb-2 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1588200908342-23b585c03e26?w=200&h=200&fit=crop" 
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-gray-900 text-sm line-clamp-2">Calculadora Digital Portátil</div>
              <div className="text-red-500 font-semibold text-sm mt-1">R$ 28,50</div>
            </div>
          </div>
        </div>

        {/* Product Description Section */}
        <div ref={descriptionRef} className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-gray-900 text-lg font-semibold mb-4">Sobre este produto</h2>
          
          <div className="text-gray-900 text-base font-semibold mb-3">Pronta Entrega !</div>
          
          <div className="text-gray-700 text-sm leading-relaxed space-y-4">
            <p>
              Com o controle remoto que vira páginas, não é necessário tocar continuamente na tela para virar as páginas. 
              Basta pressionar o botão para virar a página remotamente. Durante o inverno, você pode ler confortavelmente na cama, 
              mantendo as mãos aquecidas sob o cobertor, sem precisar estender a mão para virar as páginas sem esforço. 
              Especialmente fácil de usar para pessoas com problemas nas articulações das mãos.
            </p>
            
            <p>
              [Obturador remoto da câmera para smartphones] Funcionando como um disparador remoto, ele elimina o constrangimento 
              de tirar fotos ao ar livre sem ajuda. Seja para selfies ou fotos em grupo, este botão remoto lida com isso sem esforço. 
              Além disso, ele suporta gravação remota de vídeo. Capture vídeos incríveis sem movimentos constantes ou cliques no botão, 
              mesmo se estiver sozinho.
            </p>
            
            <p>
              [Compatibilidade] Adequado para Kindle 10/11, Paperwhite 1/2/3/4/5, Paperwhite 5 Signature Edition, Oasis 1/2/3, 
              Scribe; Kobo Aura N514/One N709/H2O Edition 2N867, Clara HD N249, Forma N782, Libra H2O N873, N306, Elipsa N604, 
              Libra 2 N418, Sage N778, Clara 2E N506, Elipsa 2E N605 e outros eReaders com tela sensível ao toque, inclusive para 
              iPhone, iPad e outros dispositivos iOS Android.!
            </p>
            
            <p>
              Não é para Kindle 1/2/4/5/7/8/DX/DX Graphite, para Kindle Keyboard, para Kindle Touch etc. eReaders sem suporte 
              para tela sensível ao toque.
            </p>
          </div>
        </div>

        {/* Spacer for bottom bar */}
        <div className="h-24"></div>

        {/* Bottom Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2.5 shadow-lg z-20">
          <div className="max-w-md mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-6">
              <button className="flex flex-col items-center">
                <Store className="w-6 h-6 text-gray-900" strokeWidth={2} />
                <span className="text-xs text-gray-900 mt-0.5">Loja</span>
              </button>
              <button className="flex flex-col items-center">
                <MessageCircle className="w-6 h-6 text-gray-900" strokeWidth={2} />
                <span className="text-xs text-gray-900 mt-0.5">Chat</span>
              </button>
              <button className="flex flex-col items-center relative">
                <ShoppingCart className="w-6 h-6 text-gray-900" strokeWidth={2} />
                <span className="text-xs text-gray-900 mt-0.5">Carrinho</span>
              </button>
            </div>
            <button className="bg-red-500 hover:bg-red-600 text-white font-bold text-sm px-5 py-3 rounded-lg shadow-md flex-shrink-0 transition-colors">
              <div>Comprar agora</div>
              <div className="text-xs font-normal">R$ 107,50 com cupom</div>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
