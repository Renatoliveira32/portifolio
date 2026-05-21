import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Zap, BarChart3, FileText } from 'lucide-react'

const featureCards = [
  { title: 'Assinatura Digital', desc: 'Envie e assine documentos online com segurança.' },
  { title: 'Integração API', desc: 'Conecte sua plataforma com sistemas externos.' },
  { title: 'Gestão Inteligente', desc: 'Organize arquivos automaticamente com IA.' },
  { title: 'Criptografia', desc: 'Proteção avançada para todos os documentos.' },
  { title: 'Dashboard Completo', desc: 'Visualize métricas e desempenho em tempo real.' },
  { title: 'Automação', desc: 'Elimine tarefas repetitivas da sua equipe.' }
]

const benefitItems = [
  'Fluxos automatizados',
  'Armazenamento seguro',
  'Acesso em tempo real',
  'Interface moderna e intuitiva'
]

const pricingPlans = [
  { name: 'Starter', price: 'R$49', features: ['Até 100 documentos', 'Assinatura digital', 'Suporte básico'] },
  { name: 'Professional', price: 'R$149', features: ['Documentos ilimitados', 'Automação avançada', 'Integrações API'] },
  { name: 'Enterprise', price: 'Sob consulta', features: ['Infraestrutura dedicada', 'Equipe especializada', 'Suporte prioritário'] }
]

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-zinc-800">
        <div className="text-2xl font-bold tracking-wide">
          AutoDocs
        </div>

        <nav className="hidden md:flex gap-8 text-sm text-zinc-300">
          <a href="#features" className="hover:text-white transition">Funcionalidades</a>
          <a href="#benefits" className="hover:text-white transition">Benefícios</a>
          <a href="#pricing" className="hover:text-white transition">Planos</a>
        </nav>

        <button className="bg-white text-black px-5 py-2 rounded-xl font-medium hover:opacity-90 transition">
          Começar
        </button>
      </header>

      {/* Hero */}
      <section className="px-8 py-20 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
          <span className="inline-block bg-zinc-900 border border-zinc-700 px-4 py-2 rounded-full text-sm text-zinc-300 mb-6">
            Plataforma inteligente para documentação
          </span>

          <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            Automatize sua gestão de documentos
          </h1>

          <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-xl">
            Centralize contratos, assinaturas e processos em uma plataforma moderna,
            rápida e segura.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-black px-7 py-4 rounded-2xl font-semibold hover:opacity-90 transition">
              Teste grátis <ArrowRight className="inline ml-2 w-4 h-4" /></button>

            <button className="border border-zinc-700 px-7 py-4 rounded-2xl font-semibold hover:bg-zinc-900 transition">
              Ver demonstração
            </button>
          </div>

          <div className="flex gap-6 mt-10 text-sm text-zinc-400 flex-wrap">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Segurança avançada
            </div>

            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" /> Automação rápida
            </div>

            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Dashboard inteligente
            </div>
          </div>
          </motion.div>

        <div className="relative">
          <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full"></div>

          <div className="relative bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
            <div className="bg-zinc-950 rounded-2xl border border-zinc-800 p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Painel Inteligente</h3>
                  <p className="text-zinc-400 text-sm">Controle completo dos documentos</p>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center font-bold">
                  AI
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Contratos processados</span>
                    <span className="text-sm font-semibold">84%</span>
                  </div>

                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-white h-full w-[84%]"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                    <h4 className="text-3xl font-bold mb-1">1.2k</h4>
                    <p className="text-zinc-400 text-sm">Documentos ativos</p>
                  </div>

                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                    <h4 className="text-3xl font-bold mb-1">99.9%</h4>
                    <p className="text-zinc-400 text-sm">Disponibilidade</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-20 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Recursos completos para sua operação
            </h2>

            <p className="text-zinc-400 max-w-2xl mx-auto">
              Tudo o que você precisa para automatizar processos e organizar documentos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureCards.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-zinc-700 hover:-translate-y-2 transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center font-bold mb-6">
                  <FileText className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="px-8 py-20 bg-zinc-900/40">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Reduza custos e aumente produtividade
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Nossa plataforma foi desenvolvida para acelerar processos internos
              e melhorar a eficiência operacional da sua empresa.
            </p>

            <div className="space-y-5">
              {benefitItems.map((benefit, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center text-sm font-bold">
                    ✓
                  </div>
                  <span className="text-zinc-200">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <div className="space-y-6">
              <div className="border border-zinc-800 rounded-2xl p-5">
                <div className="flex justify-between mb-2">
                  <span>Economia operacional</span>
                  <span className="font-bold">+72%</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full w-[72%]"></div>
                </div>
              </div>

              <div className="border border-zinc-800 rounded-2xl p-5">
                <div className="flex justify-between mb-2">
                  <span>Agilidade nos processos</span>
                  <span className="font-bold">+91%</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full w-[91%]"></div>
                </div>
              </div>

              <div className="border border-zinc-800 rounded-2xl p-5">
                <div className="flex justify-between mb-2">
                  <span>Satisfação dos clientes</span>
                  <span className="font-bold">98%</span>
                </div>
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full w-[98%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-8 py-20">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Planos simples e transparentes</h2>
          <p className="text-zinc-400">
            Escolha o plano ideal para sua empresa.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold mb-3">{plan.name}</h3>
              <p className="text-4xl font-black mb-6">{plan.price}</p>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="text-zinc-300">
                    • {feature}
                  </div>
                ))}
              </div>

              <button className="w-full bg-white text-black py-3 rounded-2xl font-semibold hover:opacity-90 transition">
                Escolher plano
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 pb-20">
        <div className="max-w-6xl mx-auto bg-white text-black rounded-[2rem] p-12 text-center">
          <h2 className="text-4xl font-black mb-4">
            Comece a automatizar hoje mesmo
          </h2>

          <p className="text-zinc-700 text-lg max-w-2xl mx-auto mb-8">
            Transforme sua operação com uma plataforma moderna e escalável.
          </p>

          <button className="bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition">
            Criar conta gratuita
          </button>
        </div>
      </section>
    </div>
  )
}
