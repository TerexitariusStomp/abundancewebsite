import React, { useState, useEffect } from 'react';
import { Leaf, TrendingUp, Shield, Users, BarChart3, Wallet, ArrowRight, ArrowUpRight, 
         ChevronRight, Globe, Droplets, TreePine, Sun, Activity, Lock, Zap, 
         PieChart, AlertTriangle, CheckCircle, Clock, Menu, X, ExternalLink } from 'lucide-react';

// ============================================
// STYLES
// ============================================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&display=swap');
  
  :root {
    --forest: #1a3d2e;
    --forest-light: #2d5a47;
    --sage: #7d9f8c;
    --sand: #f5f0e8;
    --cream: #faf8f4;
    --amber: #d4a853;
    --amber-light: #e8c77b;
    --coral: #e07a5f;
    --ocean: #3d7a8c;
    --earth: #8b6f47;
    --charcoal: #2c2c2c;
    --mist: #e8ebe9;
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--charcoal);
    line-height: 1.6;
  }
  
  .font-display {
    font-family: 'Fraunces', serif;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes pulse-gentle {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.02); }
  }
  
  @keyframes gradient-shift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  
  .animate-fade-in {
    animation: fadeInUp 0.6s ease-out forwards;
  }
  
  .animate-delay-1 { animation-delay: 0.1s; }
  .animate-delay-2 { animation-delay: 0.2s; }
  .animate-delay-3 { animation-delay: 0.3s; }
  .animate-delay-4 { animation-delay: 0.4s; }
  
  .gradient-text {
    background: linear-gradient(135deg, var(--forest) 0%, var(--sage) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .card-hover {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(26, 61, 46, 0.12);
  }
  
  .btn-primary {
    background: var(--forest);
    color: white;
    padding: 14px 28px;
    border-radius: 100px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;
    font-size: 15px;
  }
  
  .btn-primary:hover {
    background: var(--forest-light);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(26, 61, 46, 0.25);
  }
  
  .btn-secondary {
    background: transparent;
    color: var(--forest);
    padding: 14px 28px;
    border-radius: 100px;
    font-weight: 600;
    border: 2px solid var(--forest);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;
    font-size: 15px;
  }
  
  .btn-secondary:hover {
    background: var(--forest);
    color: white;
  }
  
  .stat-card {
    background: white;
    border-radius: 20px;
    padding: 24px;
    border: 1px solid var(--mist);
  }
  
  .tab-btn {
    padding: 12px 24px;
    border-radius: 100px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
    font-size: 14px;
  }
  
  .tab-btn.active {
    background: var(--forest);
    color: white;
  }
  
  .tab-btn:not(.active):hover {
    background: var(--mist);
  }
  
  .progress-bar {
    height: 8px;
    background: var(--mist);
    border-radius: 100px;
    overflow: hidden;
  }
  
  .progress-fill {
    height: 100%;
    border-radius: 100px;
    transition: width 1s ease-out;
  }
  
  .hero-pattern {
    background-image: 
      radial-gradient(circle at 20% 80%, rgba(125, 159, 140, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(212, 168, 83, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(26, 61, 46, 0.05) 0%, transparent 70%);
  }
  
  .noise-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  }
  
  .project-card-img {
    height: 200px;
    object-fit: cover;
    border-radius: 16px 16px 0 0;
  }
  
  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 100px;
    font-size: 13px;
    font-weight: 600;
  }
  
  .status-healthy {
    background: rgba(45, 90, 71, 0.1);
    color: var(--forest-light);
  }
  
  .status-moderate {
    background: rgba(212, 168, 83, 0.15);
    color: var(--earth);
  }
  
  .status-risk {
    background: rgba(224, 122, 95, 0.15);
    color: var(--coral);
  }
  
  .mobile-menu {
    position: fixed;
    top: 0;
    right: 0;
    width: 100%;
    max-width: 320px;
    height: 100vh;
    background: white;
    z-index: 1000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    padding: 24px;
  }
  
  .mobile-menu.open {
    transform: translateX(0);
  }
  
  .mobile-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    z-index: 999;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }
  
  .mobile-overlay.open {
    opacity: 1;
    visibility: visible;
  }
`;

// ============================================
// NAVIGATION COMPONENT
// ============================================
const Navigation = ({ currentPage, setCurrentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'investor', label: 'Investor Portal' },
    { id: 'project', label: 'Project Portal' },
    { id: 'admin', label: 'Admin' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(250, 248, 244, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--mist)' : 'none',
        transition: 'all 0.3s ease',
        padding: '16px 0',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div 
            onClick={() => setCurrentPage('home')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              cursor: 'pointer' 
            }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'var(--forest)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Leaf size={22} color="white" />
            </div>
            <span className="font-display" style={{ 
              fontSize: '22px', 
              fontWeight: '600',
              color: 'var(--forest)',
            }}>
              RegenFi
            </span>
          </div>

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '32px',
          }} className="desktop-nav">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '15px',
                  fontWeight: currentPage === item.id ? '600' : '500',
                  color: currentPage === item.id ? 'var(--forest)' : 'var(--charcoal)',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '8px 0',
                }}
              >
                {item.label}
                {currentPage === item.id && (
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: 'var(--forest)',
                    borderRadius: '2px',
                  }} />
                )}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button className="btn-primary" style={{ padding: '12px 20px' }}>
              <Wallet size={18} />
              <span className="connect-text">Connect Wallet</span>
            </button>
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
              }}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-overlay ${mobileMenuOpen ? 'open' : ''}`} onClick={() => setMobileMenuOpen(false)} />
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <span className="font-display" style={{ fontSize: '20px', fontWeight: '600' }}>Menu</span>
          <button onClick={() => setMobileMenuOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setCurrentPage(item.id); setMobileMenuOpen(false); }}
              style={{
                background: currentPage === item.id ? 'var(--mist)' : 'none',
                border: 'none',
                padding: '16px',
                borderRadius: '12px',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .connect-text { display: none; }
        }
      `}</style>
    </>
  );
};

// ============================================
// HOME PAGE
// ============================================
const HomePage = ({ setCurrentPage }) => {
  const loopSteps = [
    { icon: TrendingUp, title: 'Capital Inflow', desc: 'Investors purchase regenerative asset tokens' },
    { icon: Shield, title: 'CDP Backing', desc: 'Assets collateralize stablecoin minting' },
    { icon: Sun, title: 'Yield Generation', desc: 'Earn APY on stablecoins + project tokens' },
    { icon: Activity, title: 'Exit Liquidity', desc: 'Withdraw anytime with guaranteed liquidity' },
    { icon: TreePine, title: 'Real Impact', desc: 'Capital funds regenerative land projects' },
  ];

  const features = [
    { 
      icon: Shield, 
      title: 'Multi-Collateral Security', 
      desc: 'Diversified asset backing ensures stablecoin stability and reduces systemic risk.' 
    },
    { 
      icon: TrendingUp, 
      title: 'Sustainable Yields', 
      desc: 'Earn competitive APY from real regenerative projects, not speculative trading.' 
    },
    { 
      icon: Globe, 
      title: 'Verified Impact', 
      desc: 'Track real-world environmental and social impact through transparent reporting.' 
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-pattern" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '100px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '60px 24px',
          textAlign: 'center',
        }}>
          <div className="animate-fade-in" style={{ opacity: 0 }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(26, 61, 46, 0.08)',
              padding: '10px 20px',
              borderRadius: '100px',
              fontSize: '14px',
              fontWeight: '600',
              color: 'var(--forest)',
              marginBottom: '32px',
            }}>
              <Leaf size={16} />
              Regenerative Finance Infrastructure
            </span>
          </div>

          <h1 className="font-display animate-fade-in animate-delay-1" style={{
            fontSize: 'clamp(40px, 8vw, 80px)',
            fontWeight: '600',
            lineHeight: '1.1',
            marginBottom: '24px',
            color: 'var(--forest)',
            opacity: 0,
          }}>
            Tokenize Nature,<br />
            <span style={{ color: 'var(--sage)' }}>Stabilize Finance</span>
          </h1>

          <p className="animate-fade-in animate-delay-2" style={{
            fontSize: '18px',
            maxWidth: '600px',
            margin: '0 auto 40px',
            color: 'var(--charcoal)',
            opacity: 0.8,
            lineHeight: '1.7',
          }}>
            Transform regenerative land projects into tokenized assets that back 
            multi-collateral stablecoins. Create real-world impact while earning sustainable yields.
          </p>

          <div className="animate-fade-in animate-delay-3" style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            opacity: 0,
          }}>
            <button className="btn-primary" onClick={() => setCurrentPage('investor')}>
              Start Investing
              <ArrowRight size={18} />
            </button>
            <button className="btn-secondary" onClick={() => setCurrentPage('project')}>
              Launch Project
              <Leaf size={18} />
            </button>
          </div>

          {/* Floating elements */}
          <div style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            animation: 'float 6s ease-in-out infinite',
            opacity: 0.15,
          }}>
            <TreePine size={80} color="var(--forest)" />
          </div>
          <div style={{
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            animation: 'float 8s ease-in-out infinite',
            animationDelay: '2s',
            opacity: 0.1,
          }}>
            <Globe size={100} color="var(--sage)" />
          </div>
        </div>
      </section>

      {/* Closed Loop Section */}
      <section style={{
        padding: '100px 24px',
        background: 'white',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 className="font-display" style={{
            fontSize: '36px',
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: '60px',
            color: 'var(--forest)',
          }}>
            Closed Financial Loop
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '24px',
            position: 'relative',
          }}>
            {loopSteps.map((step, i) => (
              <div key={i} className="card-hover" style={{
                background: 'var(--cream)',
                borderRadius: '20px',
                padding: '32px 24px',
                textAlign: 'center',
                position: 'relative',
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: 'var(--forest)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}>
                  <step.icon size={26} color="white" />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '14px', opacity: 0.7, lineHeight: '1.5' }}>
                  {step.desc}
                </p>
                {i < loopSteps.length - 1 && (
                  <ChevronRight 
                    size={20} 
                    style={{
                      position: 'absolute',
                      right: '-22px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--sage)',
                      zIndex: 1,
                    }}
                    className="loop-arrow"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .loop-arrow { display: none; }
          }
        `}</style>
      </section>

      {/* Why RegenFi Section */}
      <section style={{
        padding: '100px 24px',
        background: 'var(--sand)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 className="font-display" style={{
            fontSize: '36px',
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: '60px',
            color: 'var(--forest)',
          }}>
            Why RegenFi?
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
          }}>
            {features.map((feature, i) => (
              <div key={i} className="card-hover" style={{
                background: 'white',
                borderRadius: '24px',
                padding: '40px 32px',
                border: '1px solid var(--mist)',
              }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'rgba(26, 61, 46, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}>
                  <feature.icon size={24} color="var(--forest)" />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '15px', opacity: 0.7, lineHeight: '1.6' }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '100px 24px',
        background: 'var(--forest)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 30% 50%, rgba(125, 159, 140, 0.2) 0%, transparent 50%)',
        }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <h2 className="font-display" style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '600',
            color: 'white',
            marginBottom: '20px',
          }}>
            Ready to Regenerate?
          </h2>
          <p style={{
            fontSize: '18px',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '40px',
            lineHeight: '1.7',
          }}>
            Join thousands of investors and projects creating real-world impact 
            through regenerative finance.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setCurrentPage('investor')}
              style={{
                background: 'white',
                color: 'var(--forest)',
                padding: '16px 32px',
                borderRadius: '100px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '16px',
                transition: 'all 0.3s ease',
              }}
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

// ============================================
// INVESTOR PORTAL
// ============================================
const InvestorPortal = () => {
  const [activeTab, setActiveTab] = useState('browse');

  const stats = [
    { label: 'Total Holdings', value: '$45,230', change: '+12.5% this month', positive: true },
    { label: 'Active Yield', value: '14.2%', sub: 'APY' },
    { label: 'Collateral Ratio', value: '185%', status: 'Healthy', positive: true },
    { label: 'Impact Score', value: '8.4', sub: 'Carbon offset: 12t' },
  ];

  const projects = [
    {
      name: 'Amazon Reforestation Initiative',
      token: 'AMZN',
      desc: 'Restoring 10,000 hectares of Amazon rainforest',
      tvl: '$2.4M',
      apy: '12.5%',
      minCollateral: '150%',
      status: 'Active',
      impact: 'Carbon sequestration: 50,000 tons/year',
      image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=200&fit=crop',
    },
    {
      name: 'Regenerative Agriculture Fund',
      token: 'REGEN',
      desc: 'Converting 5,000 acres to regenerative farming',
      tvl: '$1.8M',
      apy: '15.2%',
      minCollateral: '175%',
      status: 'Active',
      impact: 'Soil health improvement: 2000 acres',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=200&fit=crop',
    },
    {
      name: 'Ocean Conservation DAO',
      token: 'OCEAN',
      desc: 'Protecting marine ecosystems and coral reefs',
      tvl: '$3.1M',
      apy: '10.8%',
      minCollateral: '200%',
      status: 'Active',
      impact: 'Marine protection: 1000 sq km',
      image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&h=200&fit=crop',
    },
  ];

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 className="font-display" style={{ fontSize: '36px', fontWeight: '600', marginBottom: '8px' }}>
            Investor Portal
          </h1>
          <p style={{ opacity: 0.7 }}>Browse regenerative projects, mint stablecoins, and earn yield</p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}>
          {stats.map((stat, i) => (
            <div key={i} className="stat-card card-hover">
              <p style={{ fontSize: '13px', opacity: 0.6, marginBottom: '8px' }}>{stat.label}</p>
              <p style={{ fontSize: '32px', fontWeight: '600', marginBottom: '4px' }}>{stat.value}</p>
              {stat.change && (
                <p style={{ fontSize: '13px', color: stat.positive ? 'var(--forest-light)' : 'var(--coral)' }}>
                  {stat.change}
                </p>
              )}
              {stat.sub && <p style={{ fontSize: '13px', opacity: 0.6 }}>{stat.sub}</p>}
              {stat.status && (
                <span className="status-badge status-healthy">
                  <CheckCircle size={14} />
                  {stat.status}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '32px',
          background: 'var(--mist)',
          padding: '6px',
          borderRadius: '100px',
          width: 'fit-content',
        }}>
          {['browse', 'mint', 'portfolio'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'browse' ? 'Browse Projects' : tab === 'mint' ? 'Mint CDP' : 'My Portfolio'}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {activeTab === 'browse' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}>
            {projects.map((project, i) => (
              <div key={i} className="card-hover" style={{
                background: 'white',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid var(--mist)',
              }}>
                <img 
                  src={project.image} 
                  alt={project.name}
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                />
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '600' }}>{project.name}</h3>
                    <span style={{
                      background: 'var(--mist)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}>
                      {project.token}
                    </span>
                  </div>
                  <p style={{ fontSize: '14px', opacity: 0.7, marginBottom: '20px' }}>{project.desc}</p>
                  
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                    marginBottom: '16px',
                  }}>
                    <div>
                      <p style={{ fontSize: '12px', opacity: 0.6 }}>TVL</p>
                      <p style={{ fontWeight: '600' }}>{project.tvl}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '12px', opacity: 0.6 }}>APY</p>
                      <p style={{ fontWeight: '600', color: 'var(--forest-light)' }}>{project.apy}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '12px', opacity: 0.6 }}>Min. Collateral</p>
                      <p style={{ fontWeight: '600' }}>{project.minCollateral}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: '12px', opacity: 0.6 }}>Status</p>
                      <span className="status-badge status-healthy" style={{ padding: '4px 8px' }}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div style={{
                    background: 'var(--sand)',
                    padding: '12px',
                    borderRadius: '12px',
                    marginBottom: '20px',
                  }}>
                    <p style={{ fontSize: '12px', opacity: 0.6 }}>Impact</p>
                    <p style={{ fontSize: '14px', fontWeight: '500' }}>{project.impact}</p>
                  </div>

                  <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Invest Now
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'mint' && (
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '40px',
            maxWidth: '500px',
            border: '1px solid var(--mist)',
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>Mint CDP Position</h3>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
                Collateral Amount
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  placeholder="0.00"
                  style={{
                    width: '100%',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '2px solid var(--mist)',
                    fontSize: '18px',
                    outline: 'none',
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontWeight: '600',
                  color: 'var(--sage)',
                }}>
                  AMZN
                </span>
              </div>
            </div>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
                Stablecoin to Mint
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="number"
                  placeholder="0.00"
                  style={{
                    width: '100%',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '2px solid var(--mist)',
                    fontSize: '18px',
                    outline: 'none',
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontWeight: '600',
                  color: 'var(--sage)',
                }}>
                  RGN
                </span>
              </div>
            </div>
            <div style={{
              background: 'var(--sand)',
              padding: '16px',
              borderRadius: '12px',
              marginBottom: '24px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ opacity: 0.7 }}>Collateral Ratio</span>
                <span style={{ fontWeight: '600', color: 'var(--forest-light)' }}>185%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.7 }}>Liquidation Price</span>
                <span style={{ fontWeight: '600' }}>$1.08</span>
              </div>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <Lock size={18} />
              Mint Position
            </button>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '32px',
            border: '1px solid var(--mist)',
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>Your Positions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { token: 'AMZN', collateral: '45,000', debt: '24,000', ratio: '187%', status: 'healthy' },
                { token: 'REGEN', collateral: '12,500', debt: '6,800', ratio: '184%', status: 'healthy' },
              ].map((pos, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '20px',
                  background: 'var(--cream)',
                  borderRadius: '16px',
                  flexWrap: 'wrap',
                  gap: '16px',
                }}>
                  <div>
                    <p style={{ fontWeight: '600', fontSize: '16px' }}>{pos.token} Position</p>
                    <p style={{ fontSize: '13px', opacity: 0.7 }}>Collateral: {pos.collateral} {pos.token}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: '600', color: 'var(--forest-light)' }}>{pos.ratio}</p>
                    <span className={`status-badge status-${pos.status}`}>
                      <CheckCircle size={14} />
                      Healthy
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

// ============================================
// PROJECT PORTAL
// ============================================
const ProjectPortal = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Total Minted', value: '150,000', sub: 'AMZN tokens' },
    { label: 'Total Value Locked', value: '$2.4M', change: '+18.5% this month', positive: true },
    { label: 'Active Investors', value: '342', change: '+47 new', positive: true },
    { label: 'Impact Score', value: '9.2', status: 'Excellent' },
  ];

  const cdpPositions = [
    { id: 1, collateral: '45,000 AMZN', ratio: '195%', status: 'healthy' },
    { id: 2, collateral: '32,500 AMZN', ratio: '178%', status: 'healthy' },
    { id: 3, collateral: '28,000 AMZN', ratio: '162%', status: 'moderate' },
  ];

  const impactMetrics = [
    { label: 'Carbon Sequestered', value: '50,000t', change: '+2,500t this month' },
    { label: 'Land Restored', value: '10,000ha', change: '+500ha this month' },
    { label: 'Jobs Created', value: '248', change: '+12 this month' },
    { label: 'Communities Supported', value: '18', change: '+2 this month' },
  ];

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 className="font-display" style={{ fontSize: '36px', fontWeight: '600', marginBottom: '8px' }}>
            Project Portal
          </h1>
          <p style={{ opacity: 0.7 }}>Onboard regenerative assets and manage your token ecosystem</p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}>
          {stats.map((stat, i) => (
            <div key={i} className="stat-card card-hover">
              <p style={{ fontSize: '13px', opacity: 0.6, marginBottom: '8px' }}>{stat.label}</p>
              <p style={{ fontSize: '32px', fontWeight: '600', marginBottom: '4px' }}>{stat.value}</p>
              {stat.change && (
                <p style={{ fontSize: '13px', color: stat.positive ? 'var(--forest-light)' : 'var(--coral)' }}>
                  {stat.change}
                </p>
              )}
              {stat.sub && <p style={{ fontSize: '13px', opacity: 0.6 }}>{stat.sub}</p>}
              {stat.status && (
                <span className="status-badge status-healthy">
                  {stat.status}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '32px',
          background: 'var(--mist)',
          padding: '6px',
          borderRadius: '100px',
          width: 'fit-content',
        }}>
          {['dashboard', 'onboard', 'treasury'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'dashboard' ? 'Dashboard' : tab === 'onboard' ? 'Onboard Asset' : 'Treasury'}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
            {/* Token Supply */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid var(--mist)',
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Token Supply</h3>
              <p style={{ fontSize: '14px', opacity: 0.6, marginBottom: '24px' }}>Current minting and circulation metrics</p>
              
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '14px' }}>Circulating Supply</span>
                  <span style={{ fontWeight: '600' }}>150,000 / 500,000</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '30%', background: 'var(--forest)' }} />
                </div>
                <p style={{ fontSize: '12px', opacity: 0.6, marginTop: '4px' }}>30% of max supply</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontSize: '12px', opacity: 0.6 }}>Total Minted</p>
                  <p style={{ fontSize: '24px', fontWeight: '600' }}>150,000</p>
                </div>
                <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontSize: '12px', opacity: 0.6 }}>Available to Mint</p>
                  <p style={{ fontSize: '24px', fontWeight: '600' }}>350,000</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.7 }}>Token Price</span>
                  <span style={{ fontWeight: '600' }}>$1.60</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.7 }}>Market Cap</span>
                  <span style={{ fontWeight: '600' }}>$240,000</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.7 }}>24h Volume</span>
                  <span style={{ fontWeight: '600', color: 'var(--forest-light)' }}>$18,450</span>
                </div>
              </div>
            </div>

            {/* CDP Positions */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid var(--mist)',
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>CDP Positions</h3>
              <p style={{ fontSize: '14px', opacity: 0.6, marginBottom: '24px' }}>Active collateral positions using your tokens</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                {cdpPositions.map(pos => (
                  <div key={pos.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    background: 'var(--cream)',
                    borderRadius: '12px',
                  }}>
                    <div>
                      <p style={{ fontWeight: '600' }}>Position #{pos.id}</p>
                      <p style={{ fontSize: '13px', opacity: 0.7 }}>Collateral: {pos.collateral}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: '600', color: pos.status === 'healthy' ? 'var(--forest-light)' : 'var(--amber)' }}>
                        {pos.ratio}
                      </p>
                      <span className={`status-badge status-${pos.status}`} style={{ padding: '4px 8px' }}>
                        {pos.status === 'healthy' ? 'Healthy' : 'Moderate'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--mist)', paddingTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ opacity: 0.7 }}>Total Locked in CDPs</span>
                  <span style={{ fontWeight: '600' }}>105,500 AMZN</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ opacity: 0.7 }}>Average Ratio</span>
                  <span style={{ fontWeight: '600', color: 'var(--forest-light)' }}>178%</span>
                </div>
              </div>
            </div>

            {/* Impact Metrics */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid var(--mist)',
              gridColumn: '1 / -1',
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Impact Metrics</h3>
              <p style={{ fontSize: '14px', opacity: 0.6, marginBottom: '24px' }}>Real-world regenerative impact from your project</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                {impactMetrics.map((metric, i) => (
                  <div key={i} style={{
                    background: 'var(--cream)',
                    padding: '24px',
                    borderRadius: '16px',
                  }}>
                    <p style={{ fontSize: '13px', opacity: 0.6, marginBottom: '8px' }}>{metric.label}</p>
                    <p style={{ fontSize: '32px', fontWeight: '600', marginBottom: '4px' }}>{metric.value}</p>
                    <p style={{ fontSize: '13px', color: 'var(--forest-light)' }}>{metric.change}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'onboard' && (
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '40px',
            maxWidth: '600px',
            border: '1px solid var(--mist)',
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>Onboard New Asset</h3>
            <form>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
                  Asset Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Amazon Reforestation Phase 2"
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    border: '2px solid var(--mist)',
                    fontSize: '15px',
                    outline: 'none',
                  }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
                  Token Symbol
                </label>
                <input
                  type="text"
                  placeholder="e.g., AMZN2"
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    border: '2px solid var(--mist)',
                    fontSize: '15px',
                    outline: 'none',
                  }}
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
                  Total Supply
                </label>
                <input
                  type="number"
                  placeholder="500000"
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    border: '2px solid var(--mist)',
                    fontSize: '15px',
                    outline: 'none',
                  }}
                />
              </div>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
                  Asset Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the regenerative project and its impact..."
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '12px',
                    border: '2px solid var(--mist)',
                    fontSize: '15px',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                  }}
                />
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Leaf size={18} />
                Submit for Review
              </button>
            </form>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

// ============================================
// ADMIN DASHBOARD
// ============================================
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('health');

  const systemStats = [
    { label: 'Total Value Locked', value: '$7.3M', change: '+22.5% this month', positive: true },
    { label: 'Avg Collateral Ratio', value: '182%', status: 'Healthy' },
    { label: 'Stablecoins Minted', value: '4.2M', sub: 'RGN tokens' },
    { label: 'Active Users', value: '1,247', change: '+156 this week', positive: true },
    { label: 'At-Risk Positions', value: '3', status: 'Moderate risk', warning: true },
  ];

  const projects = [
    { name: 'Amazon Reforestation Initiative', token: 'AMZN', tvl: '$2.4M', collateral: '105,500', ratio: '178%', health: 'Excellent' },
    { name: 'Regenerative Agriculture Fund', token: 'REGEN', tvl: '$1.8M', collateral: '78,200', ratio: '195%', health: 'Excellent' },
    { name: 'Ocean Conservation DAO', token: 'OCEAN', tvl: '$3.1M', collateral: '142,800', ratio: '172%', health: 'Good' },
  ];

  const positionDistribution = [
    { label: 'Safe (200%+)', count: 856, color: 'var(--forest-light)' },
    { label: 'Moderate (150-200%)', count: 388, color: 'var(--amber)' },
    { label: 'At Risk (<150%)', count: 3, color: 'var(--coral)' },
  ];

  const revenue = [
    { label: 'Stability Fees', amount: '$89,450' },
    { label: 'Liquidation Penalties', amount: '$12,300' },
    { label: 'Trading Fees', amount: '$42,890' },
    { label: 'Other Revenue', amount: '$11,600' },
  ];

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--cream)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 className="font-display" style={{ fontSize: '36px', fontWeight: '600', marginBottom: '8px' }}>
              Admin Dashboard
            </h1>
            <p style={{ opacity: 0.7 }}>Monitor system health and manage governance parameters</p>
          </div>
          <span className="status-badge status-healthy" style={{ padding: '10px 20px', fontSize: '15px' }}>
            <CheckCircle size={18} />
            System Healthy
          </span>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          marginBottom: '40px',
        }}>
          {systemStats.map((stat, i) => (
            <div key={i} className="stat-card card-hover">
              <p style={{ fontSize: '12px', opacity: 0.6, marginBottom: '6px' }}>{stat.label}</p>
              <p style={{ fontSize: '28px', fontWeight: '600', marginBottom: '4px' }}>{stat.value}</p>
              {stat.change && (
                <p style={{ fontSize: '12px', color: stat.positive ? 'var(--forest-light)' : 'var(--coral)' }}>
                  {stat.change}
                </p>
              )}
              {stat.sub && <p style={{ fontSize: '12px', opacity: 0.6 }}>{stat.sub}</p>}
              {stat.status && (
                <span className={`status-badge ${stat.warning ? 'status-moderate' : 'status-healthy'}`} style={{ padding: '4px 8px' }}>
                  {stat.status}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          marginBottom: '32px',
          background: 'var(--mist)',
          padding: '6px',
          borderRadius: '100px',
          width: 'fit-content',
          flexWrap: 'wrap',
        }}>
          {['health', 'governance', 'liquidations', 'impact'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'health' ? 'System Health' : 
               tab === 'governance' ? 'Governance' :
               tab === 'liquidations' ? 'Liquidations' : 'Impact Report'}
            </button>
          ))}
        </div>

        {activeTab === 'health' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
            {/* Collateralization Overview */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid var(--mist)',
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Collateralization Overview</h3>
              <p style={{ fontSize: '14px', opacity: 0.6, marginBottom: '24px' }}>System-wide collateral health metrics</p>
              
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Average Ratio</span>
                  <span style={{ fontWeight: '600', color: 'var(--forest-light)' }}>182%</span>
                </div>
                <div className="progress-bar" style={{ height: '12px' }}>
                  <div className="progress-fill" style={{ 
                    width: '60%', 
                    background: 'linear-gradient(90deg, var(--forest) 0%, var(--sage) 100%)' 
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '12px', opacity: 0.6 }}>
                  <span>0%</span>
                  <span>150% (Min)</span>
                  <span>300%+</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontSize: '12px', opacity: 0.6 }}>Total Collateral</p>
                  <p style={{ fontSize: '24px', fontWeight: '600' }}>$7.6M</p>
                </div>
                <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: '12px' }}>
                  <p style={{ fontSize: '12px', opacity: 0.6 }}>Total Debt</p>
                  <p style={{ fontSize: '24px', fontWeight: '600' }}>$4.2M</p>
                </div>
              </div>

              <div>
                <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Position Distribution</p>
                {positionDistribution.map((item, i) => (
                  <div key={i} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.color }} />
                      <span style={{ fontSize: '14px' }}>{item.label}</span>
                    </div>
                    <span style={{ fontWeight: '600' }}>{item.count} positions</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Protocol Revenue */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid var(--mist)',
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Protocol Revenue</h3>
              <p style={{ fontSize: '14px', opacity: 0.6, marginBottom: '24px' }}>Fees and earnings from system operations</p>
              
              <div style={{
                background: 'var(--forest)',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '24px',
                color: 'white',
              }}>
                <p style={{ fontSize: '13px', opacity: 0.8 }}>Total Revenue (30d)</p>
                <p style={{ fontSize: '36px', fontWeight: '600' }}>$156,240</p>
                <p style={{ fontSize: '13px', color: 'var(--amber-light)' }}>+18.5% from last month</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {revenue.map((item, i) => (
                  <div key={i} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    borderBottom: i < revenue.length - 1 ? '1px solid var(--mist)' : 'none',
                  }}>
                    <span style={{ opacity: 0.7 }}>{item.label}</span>
                    <span style={{ fontWeight: '600' }}>{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Projects */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              border: '1px solid var(--mist)',
              gridColumn: '1 / -1',
            }}>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>Active Projects</h3>
              <p style={{ fontSize: '14px', opacity: 0.6, marginBottom: '24px' }}>Monitor all regenerative asset projects</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {projects.map((project, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '20px',
                    background: 'var(--cream)',
                    borderRadius: '16px',
                    flexWrap: 'wrap',
                    gap: '16px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: 'var(--forest)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Leaf size={24} color="white" />
                      </div>
                      <div>
                        <p style={{ fontWeight: '600' }}>{project.name}</p>
                        <p style={{ fontSize: '13px', opacity: 0.7 }}>{project.token} Token</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                      <div>
                        <p style={{ fontSize: '12px', opacity: 0.6 }}>TVL</p>
                        <p style={{ fontWeight: '600' }}>{project.tvl}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '12px', opacity: 0.6 }}>Collateral</p>
                        <p style={{ fontWeight: '600' }}>{project.collateral}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '12px', opacity: 0.6 }}>Avg Ratio</p>
                        <p style={{ fontWeight: '600', color: 'var(--forest-light)' }}>{project.ratio}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '12px', opacity: 0.6 }}>Health</p>
                        <span className="status-badge status-healthy" style={{ padding: '4px 8px' }}>
                          {project.health}
                        </span>
                      </div>
                    </div>
                    <span className="status-badge status-healthy">Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'governance' && (
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '40px',
            border: '1px solid var(--mist)',
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>Governance Parameters</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
              {[
                { label: 'Minimum Collateral Ratio', value: '150%' },
                { label: 'Liquidation Penalty', value: '13%' },
                { label: 'Stability Fee', value: '2.5%' },
                { label: 'Debt Ceiling', value: '$10M' },
              ].map((param, i) => (
                <div key={i} style={{
                  padding: '24px',
                  background: 'var(--cream)',
                  borderRadius: '16px',
                }}>
                  <p style={{ fontSize: '14px', opacity: 0.7, marginBottom: '8px' }}>{param.label}</p>
                  <p style={{ fontSize: '24px', fontWeight: '600' }}>{param.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

// ============================================
// FOOTER
// ============================================
const Footer = ({ setCurrentPage }) => (
  <footer style={{
    background: 'var(--sand)',
    padding: '60px 24px 40px',
    borderTop: '1px solid var(--mist)',
  }}>
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '40px',
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'var(--forest)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Leaf size={20} color="white" />
          </div>
          <span className="font-display" style={{ fontSize: '20px', fontWeight: '600' }}>RegenFi</span>
        </div>
        <p style={{ fontSize: '14px', opacity: 0.7, lineHeight: '1.6' }}>
          Tokenizing regenerative assets for sustainable impact.
        </p>
      </div>

      <div>
        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>Resources</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a href="#" style={{ fontSize: '14px', opacity: 0.7, textDecoration: 'none', color: 'inherit' }}>Whitepaper</a>
          <a href="#" style={{ fontSize: '14px', opacity: 0.7, textDecoration: 'none', color: 'inherit' }}>Documentation</a>
          <a href="#" style={{ fontSize: '14px', opacity: 0.7, textDecoration: 'none', color: 'inherit' }}>FAQ</a>
        </div>
      </div>

      <div>
        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>Platform</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <a href="#" style={{ fontSize: '14px', opacity: 0.7, textDecoration: 'none', color: 'inherit' }}>Investor Portal</a>
          <a href="#" style={{ fontSize: '14px', opacity: 0.7, textDecoration: 'none', color: 'inherit' }}>Project Portal</a>
          <a href="#" style={{ fontSize: '14px', opacity: 0.7, textDecoration: 'none', color: 'inherit' }}>Admin Dashboard</a>
        </div>
      </div>

      <div>
        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>Community</h4>
        <div style={{ display: 'flex', gap: '12px' }}>
          <a href="#" style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--forest)',
          }}>
            <Globe size={20} />
          </a>
          <a href="#" style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--forest)',
          }}>
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>

    <div style={{
      maxWidth: '1200px',
      margin: '40px auto 0',
      paddingTop: '24px',
      borderTop: '1px solid var(--mist)',
      textAlign: 'center',
    }}>
      <p style={{ fontSize: '13px', opacity: 0.6 }}>© 2024 RegenFi. All rights reserved.</p>
    </div>
  </footer>
);

// ============================================
// MAIN APP
// ============================================
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <>
      <style>{styles}</style>
      <div className="noise-overlay" />
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {currentPage === 'home' && <HomePage setCurrentPage={setCurrentPage} />}
      {currentPage === 'investor' && <InvestorPortal />}
      {currentPage === 'project' && <ProjectPortal />}
      {currentPage === 'admin' && <AdminDashboard />}
    </>
  );
};

export default App;
