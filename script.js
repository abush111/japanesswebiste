// script.js - 最適化版

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    
    // 初期化
    initMobileMenu();
    initScrollHandler();
    loadLazyContent();
    setupInteractions();
});

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');
    
    if (!mobileMenuBtn || !mainNav) return;
    
    // レスポンシブメニューの切り替え
    function toggleMobileMenu() {
        const isActive = mainNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        
        if (isActive) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
    
    // イベントリスナー
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // ウィンドウリサイズ時の処理
    function handleResize() {
        if (window.innerWidth > 768) {
            mainNav.classList.remove('active');
            mainNav.style.display = 'flex';
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        } else {
            mainNav.style.display = 'none';
        }
    }
    
    window.addEventListener('resize', handleResize);
    handleResize(); // 初期実行
}

function initScrollHandler() {
    let ticking = false;
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    
    if (!header) return;
    
    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
            
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
        } else {
            header.classList.remove('scrolled', 'hidden');
        }
        
        lastScrollTop = scrollTop;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }, { passive: true });
}
function loadLazyContent() {
    const lazyContent = document.getElementById('lazy-content');
    if (!lazyContent) return;
    
    // 遅延読み込みするコンテンツを生成
    setTimeout(() => {
        lazyContent.innerHTML = `
            <!-- Mission/Vision/Value ベン図セクション -->
            <section class="mission-vision-section lazy">
                <div class="mv-container">
                    <!-- 左側テキストブロック -->
                    <div class="left-text-block">
                        <h3>企業理念</h3>
                        <p>人とテクノロジーの融合により、企業の成長を支えるキャリアカンパニーとして、持続的な価値創造を追求します。</p>
                    </div>
                    
                    <!-- ベン図コンテナ -->
                    <div class="venn-container">
                        <!-- 重なり部分の装飾 -->
                        <div class="overlap-decoration overlap-deco-1"></div>
                        <div class="overlap-decoration overlap-deco-2"></div>
                        <div class="overlap-decoration overlap-deco-3"></div>
                        
                        <!-- Mission 円 -->
                        <div class="venn-circle venn-mission">
                            Mission
                            <span class="circle-subtitle">使命</span>
                        </div>
                        
                        <!-- Vision 円 -->
                        <div class="venn-circle venn-vision">
                            Vision
                            <span class="circle-subtitle">ビジョン</span>
                        </div>
                        
                        <!-- Value 円 -->
                        <div class="venn-circle venn-value">
                            Value
                            <span class="circle-subtitle">価値観</span>
                        </div>
                        
                        <!-- 中心ラベル -->
                        <div class="center-label">
                            エンデバース
                            <span class="circle-subtitle">成長の核</span>
                        </div>
                    </div>
                    
                    <!-- 右側テキストブロック -->
                    <div class="right-text-block">
                        <h3>私たちの約束</h3>
                        <p>Integrity・Growth・ChallengeとHospitality・Respect・Reflectionの価値観を体現し、信頼と成長を追求します。</p>
                      <p>
    <span class="blue">挑戦する人</span> が輝き、<br>
    <span class="blue">信頼される社会</span> を当たり前に。<br>
    目指すのは、クライアントにも仲間にも選ばれる<br>
    <span class="blue">キャリアカンパニー</span>
  </p>
                    
                        </div>
                </div>
            </section>

           <section id="services" class="services-section lazy">
    <div class="section-title-container">
        <h2 class="section-title">Our Services</h2>
        <div class="title-line-animation"></div>
    </div>
    
    <p class="services-description">
        エンデバースは、人材とテクノロジーの力を最大限に活かし、
        企業の多様な課題に応じた最適なソリューションを提供しています。
        SES事業、人材紹介事業、ITスクール事業、採用コンサルティング事業を通じて、
        クライアントの持続的な成長を支援します。
    </p>
    
    <div class="services-grid">
        <div class="service-card">
            <div class="service-icon-wrapper">
                <div class="service-icon">💻</div>
            </div>
            <h3>SES事業</h3>
            <p>必要な時に、必要なスキルを</p>
            <a href="#" class="service-link">
                <span>For More</span>
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
        
        <div class="service-card">
            <div class="service-icon-wrapper">
                <div class="service-icon">🏫</div>
            </div>
            <h3>ITスクール事業</h3>
            <p>学びからキャリアを切り拓く</p>
            <a href="#" class="service-link">
                <span>For More</span>
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
        
        <div class="service-card">
            <div class="service-icon-wrapper">
                <div class="service-icon">🤝</div>
            </div>
            <h3>転職支援事業</h3>
            <p>最適な人材との出会いを創る</p>
            <a href="#" class="service-link">
                <span>For More</span>
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
        
        <div class="service-card">
            <div class="service-icon-wrapper">
                <div class="service-icon">💡</div>
            </div>
            <h3>採用コンサルティング事業</h3>
            <p>戦略的な採用で未来を創る</p>
            <a href="#" class="service-link">
                <span>For More</span>
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    </div>
</section>

            <!-- About Us セクション -->
            <section id="about" class="about-section lazy">
                <div class="section-title-container">
                    <h2 class="section-title">About Us</h2>
                    <div class="title-line-animation"></div>
                </div>
                
                <div class="about-content">
                    <div class="about-text">
                        <p>株式会社エンデバースは、人の努力とテクノロジーの力を組み合わせ、企業の成長と社会の発展を支援する「キャリアカンパニー」です。私たちは、ITとキャリア支援の両輪で、クライアント企業と個人の双方の成長をサポートします。</p>
                        <p>誠実さ、成長、挑戦を価値の柱として、常に高い倫理観と向上心を持って業務に取り組みます。ホスピタリティ、尊重、内省を大切にし、お客様、パートナー、そして社員一人ひとりを大切にします。</p>
                    </div>
                    
                    <div class="about-details">
                        <div class="company-info">
                            <div class="info-item fade-in">
                                <strong>企業名</strong>
                                <p>株式会社エンデバース</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.1s">
                                <strong>企業名（英字）</strong>
                                <p>Endeverse Inc.</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.2s">
                                <strong>資本金</strong>
                                <p>10,000,000円</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.3s">
                                <strong>設立日</strong>
                                <p>2022年10月26日</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.4s">
                                <strong>電話番号</strong>
                                <p>03-6902-0830</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.5s">
                                <strong>所在地</strong>
                                <p>〒170-0005 豊島区南大塚2-26-7 ME新大塚ビル6F</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.6s">
                                <strong>代表取締役</strong>
                                <p>百瀬 将悟</p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.7s">
                                <strong>URL</strong>
                                <p><a href="https://endeverse.co.jp" target="_blank">https://endeverse.co.jp</a></p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.8s">
                                <strong>事業内容</strong>
                                <p>
                                    システムインテグレーション(SI)事業<br>
                                    ロスターJL事業<br>
                                    労働省派遣事業 許可番号 13-3-319137<br>
                                    有料職業紹介事業 許可番号 13-1-315027<br>
                                    採用コンサルティング事業
                                </p>
                            </div>
                            <div class="info-item fade-in" style="animation-delay: 0.9s">
                                <strong>取引銀行</strong>
                                <p>
                                    みずほ銀行 神田支店<br>
                                    りそな銀行 赤坂支店
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="contact" class="contact-section lazy">
                <h2 class="section-title">Contact Us</h2>
                <div class="contact-content">
                    <div class="contact-info">
                        <p>サービスに関するご相談・お見積り・採用請求は、下記フォームよりお気軽にお問い合わせください。採用情報をご希望の方は、Recruit（採用情報）ページをご覧ください。</p>
                    
                        
                        <div class="contact-buttons">
                            <a href="#" class="contact-btn">
                                <i class="fas fa-envelope"></i>
                                Contact Us
                            </a>
                            <a href="#" class="contact-btn secondary">
                                <i class="fas fa-user-tie"></i>
                                Recruit(採用情報)
                            </a>
                        </div>
                    </div>
                </div>
            </section>

        `;
        
        // 遅延読み込みされた要素を表示
        setTimeout(() => {
            document.querySelectorAll('.lazy').forEach(el => {
                el.classList.add('loaded');
            });
        }, 100);
    }, 300);
}

// function loadLazyContent() {
//     const lazyContent = document.getElementById('lazy-content');
//     if (!lazyContent) return;
    
//     // 遅延読み込みするコンテンツを生成
//     setTimeout(() => {
//         lazyContent.innerHTML = `
//             <section class="venn-section lazy">
//                 <div class="venn venn-people">人</div>
//                 <div class="venn venn-tech">テクノロジー</div>
//                 <div class="venn-center">企業の成長</div>
//             </section>


//         // 遅延読み込みされた要素を表示
//         setTimeout(() => {
//             document.querySelectorAll('.lazy').forEach(el => {
//                 el.classList.add('loaded');
//             });
//         }, 100);
//     }, 300);
// }

function setupInteractions() {
    // スムーズスクロール
    document.addEventListener('click', function(e) {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // モバイルメニューを閉じる
            const mainNav = document.getElementById('main-nav');
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
    
    // ホバーエフェクト
    const interactiveElements = document.querySelectorAll('.icon-circle, .service-card, .contact-btn, .venn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}