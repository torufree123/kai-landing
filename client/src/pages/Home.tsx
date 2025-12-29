import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, ArrowRight, Heart, Zap, Shield, TrendingUp, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<'ai' | 'habit' | 'emotion'>('ai');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-display">KAI</span>
          </motion.div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#concept" className="text-sm font-medium hover:text-primary transition-colors">Concept</a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
            <a href="#why-kai" className="text-sm font-medium hover:text-primary transition-colors">Why KAI</a>
          </nav>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-sm font-medium">AI Financial Companion</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Your Money,
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Reimagined</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                KAIは単なる金融アプリではありません。あなたの人生に寄り添い、共に成長するAIコンパニオンです。
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gap-2">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>

              <div className="flex gap-6 pt-4">
                <div>
                  <div className="text-2xl font-bold">50%+</div>
                  <div className="text-sm text-muted-foreground">Retention Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-muted-foreground">AI Support</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-3xl"></div>
              <div className="relative bg-card rounded-2xl p-6 border border-border shadow-lg">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">KAI</div>
                      <div className="text-xs text-muted-foreground">Just now</div>
                    </div>
                  </div>
                  <div className="bg-secondary rounded-lg p-3 text-sm">
                    今月の支出パターンから見ると、あなたの貯蓄目標達成まで、あと少しです。一緒に頑張りましょう！
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="text-xs">詳しく見る</Button>
                    <Button size="sm" className="text-xs">ありがとう</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Concept Section */}
      <section id="concept" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              従来の金融アプリの課題を解決
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              複雑なダッシュボードから、対話的で親しみやすい体験へ
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Heart,
                title: "感情的つながり",
                description: "単なるツールではなく、あなたの人生に寄り添うパートナーとして",
              },
              {
                icon: Zap,
                title: "習慣化の科学",
                description: "意志力に頼らず、自然にアプリを開く習慣を形成",
              },
              {
                icon: Sparkles,
                title: "予測不可能な体験",
                description: "毎日変化するインサイトが飽きを防ぎ、長期的なエンゲージメントを維持",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              KAIの主要機能
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              AIとの対話を通じて、あなたのお金について深く理解する
            </p>
          </motion.div>

          <div className="flex gap-4 mb-12 border-b border-border">
            {[
              { id: 'ai', label: 'AI対話', icon: MessageCircle },
              { id: 'habit', label: '習慣化', icon: Zap },
              { id: 'emotion', label: '感情連動', icon: Heart },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-card rounded-xl p-8 border border-border"
          >
            {activeTab === 'ai' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">チャットファースト設計</h3>
                <p className="text-muted-foreground">
                  複雑なデータは対話の流れの中で必要な時だけ提示。KAIとの会話を通じて、自然にお金と向き合う体験を実現します。
                </p>
                <ul className="space-y-2 mt-6">
                  {['リアルタイムの支出分析', 'パーソナライズされたアドバイス', 'わかりやすい説明'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'habit' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">フックモデルに基づく設計</h3>
                <p className="text-muted-foreground">
                  予測不可能な報酬とトリガーの組み合わせにより、ユーザーの意志力に頼らず自然にアプリを開く習慣を形成します。
                </p>
                <ul className="space-y-2 mt-6">
                  {['日々変わるインサイト', 'タイムリーな通知', '達成感の演出'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'emotion' && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">感情連動デザイン</h3>
                <p className="text-muted-foreground">
                  ユーザーの気分や状況に応じて、背景色やKAIの表情が微妙に変化。感情的なつながりを深めます。
                </p>
                <ul className="space-y-2 mt-6">
                  {['ムード検出', 'リアルタイム表現変化', 'パーソナルな対応'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Why KAI Section */}
      <section id="why-kai" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              なぜKAIなのか
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              信頼と安全性を基盤とした、新しい金融体験
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                icon: TrendingUp,
                title: "期待される効果",
                stats: [
                  "30日継続率: 5% → 50%以上",
                  "DAU（日次アクティブユーザー）の大幅増加",
                  "NPS（ネットプロモータースコア）の向上",
                ],
              },
              {
                icon: Shield,
                title: "セキュリティと信頼",
                stats: [
                  "金融機関レベルの暗号化",
                  "参照権限のみの限定接続",
                  "ISO 27001準拠の運用体制",
                ],
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-card rounded-xl p-8 border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-6">{item.title}</h3>
                <ul className="space-y-3">
                  {item.stats.map((stat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{stat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-accent/10 border-y border-border">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              KAIとの旅を始めましょう
            </h2>
            <p className="text-lg text-muted-foreground">
              あなたの人生に寄り添い、共に成長するAIコンパニオンが待っています。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2">
                今すぐ始める <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                デモを見る
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">KAI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your AI Financial Companion
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 KAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
