import React from 'react';

const BuildPC = () => {
    return (

  <main class="build-main-content">

    {/* Breadcrumb --> */}
    <div class="catalog-breadcrumb-wrapper">
      <div class="container">
        <nav class="catalog-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><a href="../index.html">Home</a></li>
            <li class="catalog-sep">/</li>
            <li aria-current="page">Custom PC Builder</li>
          </ol>
        </nav>
      </div>
    </div>

    {/* 1. BUILDER INTRODUCTION --> */}
    <section class="build-intro-section">
      <div class="container">
        <div class="build-intro-box">
          <div class="build-intro-text-col">
            <div class="build-intro-badge">
              <span class="home-badge-icon">🛠️</span>
              <span>100% COMPATIBILITY GUARANTEE &bull; SYSTEM CONFIGURATOR</span>
            </div>
            <h1 class="build-intro-title">Build Your Dream PC Component by Component</h1>
            <p class="build-intro-desc">
              Select perfectly matched hardware with real-time socket validation, power supply wattage calculations, and physical case clearance verification.
            </p>
          </div>
          <div class="build-intro-action-col">
            <a href="#pc-builder-workbench" class="btn btn-lg btn-primary">Start System Build &darr;</a>
          </div>
        </div>
      </div>
    </section>

    {/* 2. CHOOSE YOUR PURPOSE --> */}
    <section class="build-purpose-section" aria-label="Select Workload Purpose">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">What Are You Building For?</h2>
              <span class="home-section-eyebrow">STEP 1: SELECT YOUR PRIMARY WORKLOAD</span>
            </div>
          </div>

          <div class="build-purpose-grid" id="build-purpose-options">
            <button class="build-purpose-card active" data-purpose="gaming">
              <span class="build-purpose-icon">🎮</span>
              <strong>Gaming & Esports</strong>
              <small>High FPS & Low Latency</small>
            </button>
            <button class="build-purpose-card" data-purpose="creation">
              <span class="build-purpose-icon">🎨</span>
              <strong>3D & 4K Creation</strong>
              <small>Blender, Premiere & CAD</small>
            </button>
            <button class="build-purpose-card" data-purpose="streaming">
              <span class="build-purpose-icon">📡</span>
              <strong>Streaming & Broadcast</strong>
              <small>Dual AV1 Encoding</small>
            </button>
            <button class="build-purpose-card" data-purpose="coding">
              <span class="build-purpose-icon">💻</span>
              <strong>Software & Compiling</strong>
              <small>Multi-Threaded Workloads</small>
            </button>
            <button class="build-purpose-card" data-purpose="ai">
              <span class="build-purpose-icon">🤖</span>
              <strong>AI & Machine Learning</strong>
              <small>High VRAM & Tensor Compute</small>
            </button>
            <button class="build-purpose-card" data-purpose="productivity">
              <span class="build-purpose-icon">🏢</span>
              <strong>Office & Productivity</strong>
              <small>Silent & Multi-Display</small>
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* 3. CHOOSE YOUR BUDGET --> */}
    <section class="build-budget-section" aria-label="Select Target Budget">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">What's Your Target Budget?</h2>
              <span class="home-section-eyebrow">STEP 2: SELECT SYSTEM INVESTMENT LEVEL</span>
            </div>
          </div>

          <div class="build-budget-grid" id="build-budget-options">
            <button class="build-budget-card" data-budget="under600">
              <strong>Under $600</strong>
              <small>Entry Esports</small>
            </button>
            <button class="build-budget-card" data-budget="600-900">
              <strong>$600 – $900</strong>
              <small>1080p Ultra</small>
            </button>
            <button class="build-budget-card active" data-budget="900-1200">
              <strong>$900 – $1,200</strong>
              <small>1440p Sweet Spot</small>
            </button>
            <button class="build-budget-card" data-budget="1200-1500">
              <strong>$1,200 – $1,500</strong>
              <small>High FPS 1440p</small>
            </button>
            <button class="build-budget-card" data-budget="1500-2000">
              <strong>$1,500 – $2,000</strong>
              <small>4K Enthusiast</small>
            </button>
            <button class="build-budget-card" data-budget="2000plus">
              <strong>$2,000+</strong>
              <small>Ultimate Flagship</small>
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* 4. MAIN PC BUILDER WORKBENCH (2-COLUMN INTERFACE) --> */}
        {/* 4. MAIN PC BUILDER WORKBENCH (2-COLUMN INTERFACE) --> */}
    <section class="build-workbench-section" id="pc-builder-workbench" aria-label="Interactive PC Builder">
      <div class="container">
        
        <div class="build-workbench-layout">
          
          {/* LEFT COLUMN: COMPONENT SELECTION STAGES --> */}
          <div class="build-stages-col">
            
            {/* STAGE 1: CPU --> */}
            <div class="build-stage-card" id="stage-cpu">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">1</span>
                  <div>
                    <h3 class="build-stage-name">Processor (CPU)</h3>
                    <small class="build-stage-hint">Socket AM5 &bull; LGA1851 &bull; LGA1700</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">9 processors available</span>
                  <span class="build-stage-status selected" id="status-cpu">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search CPUs (e.g. 7800X3D, Ultra 9, i7)..." data-stage="cpu"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="brand" data-filter="all">All Brands</button>
                  <button class="build-pill" data-filter-group="brand" data-filter="amd">AMD</button>
                  <button class="build-pill" data-filter-group="brand" data-filter="intel">Intel</button>
                  <span class="build-filter-sep">|</span>
                  <button class="build-pill" data-filter-group="socket" data-filter="am5">AM5</button>
                  <button class="build-pill" data-filter-group="socket" data-filter="lga1851">LGA1851</button>
                  <button class="build-pill" data-filter-group="socket" data-filter="lga1700">LGA1700</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-cpu">
                
                <div class="build-part-card selected" data-category="cpu" data-id="cpu-1" data-name="AMD Ryzen 7 7800X3D" data-price="349.00" data-watts="120" data-socket="AM5" data-brand="amd">
                  <div class="build-part-top">
                    <span class="badge badge-accent">GAMING #1</span>
                    <span class="build-part-price">$349.00</span>
                  </div>
                  <strong class="build-part-title">AMD Ryzen™ 7 7800X3D 8-Core 3D V-Cache</strong>
                  <div class="build-part-chips">
                    <span>8C / 16T</span>
                    <span>5.0 GHz Boost</span>
                    <span>120W TDP</span>
                    <span class="chip-socket">AM5 Socket</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Compatible</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-2" data-name="AMD Ryzen 9 9950X" data-price="599.00" data-watts="170" data-socket="AM5" data-brand="amd">
                  <div class="build-part-top">
                    <span class="badge badge-success">ZEN 5 FLAGSHIP</span>
                    <span class="build-part-price">$599.00</span>
                  </div>
                  <strong class="build-part-title">AMD Ryzen™ 9 9950X 16-Core 32-Thread</strong>
                  <div class="build-part-chips">
                    <span>16C / 32T</span>
                    <span>5.7 GHz Boost</span>
                    <span>170W TDP</span>
                    <span class="chip-socket">AM5 Socket</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-3" data-name="AMD Ryzen 9 9900X" data-price="449.00" data-watts="120" data-socket="AM5" data-brand="amd">
                  <div class="build-part-top">
                    <span class="badge badge-primary">CREATOR PICK</span>
                    <span class="build-part-price">$449.00</span>
                  </div>
                  <strong class="build-part-title">AMD Ryzen™ 9 9900X 12-Core 24-Thread</strong>
                  <div class="build-part-chips">
                    <span>12C / 24T</span>
                    <span>5.6 GHz Boost</span>
                    <span>120W TDP</span>
                    <span class="chip-socket">AM5 Socket</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-4" data-name="AMD Ryzen 7 9700X" data-price="359.00" data-watts="65" data-socket="AM5" data-brand="amd">
                  <div class="build-part-top">
                    <span class="badge badge-success">65W EFFICIENCY</span>
                    <span class="build-part-price">$359.00</span>
                  </div>
                  <strong class="build-part-title">AMD Ryzen™ 7 9700X 8-Core 16-Thread</strong>
                  <div class="build-part-chips">
                    <span>8C / 16T</span>
                    <span>5.5 GHz Boost</span>
                    <span>65W TDP</span>
                    <span class="chip-socket">AM5 Socket</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-5" data-name="AMD Ryzen 5 7600X" data-price="199.00" data-watts="105" data-socket="AM5" data-brand="amd">
                  <div class="build-part-top">
                    <span class="badge badge-warning">SWEET VALUE</span>
                    <span class="build-part-price">$199.00</span>
                  </div>
                  <strong class="build-part-title">AMD Ryzen™ 5 7600X 6-Core 12-Thread</strong>
                  <div class="build-part-chips">
                    <span>6C / 12T</span>
                    <span>5.3 GHz Boost</span>
                    <span>105W TDP</span>
                    <span class="chip-socket">AM5 Socket</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-6" data-name="Intel Core Ultra 9 285K" data-price="589.00" data-watts="125" data-socket="LGA1851" data-brand="intel">
                  <div class="build-part-top">
                    <span class="badge badge-accent">ARROW LAKE FLAGSHIP</span>
                    <span class="build-part-price">$589.00</span>
                  </div>
                  <strong class="build-part-title">Intel® Core™ Ultra 9 285K 24-Core Desktop</strong>
                  <div class="build-part-chips">
                    <span>24C (8P+16E)</span>
                    <span>5.7 GHz Boost</span>
                    <span>125W Base</span>
                    <span class="chip-socket">LGA1851</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">LGA1851 Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-7" data-name="Intel Core Ultra 7 265K" data-price="399.00" data-watts="125" data-socket="LGA1851" data-brand="intel">
                  <div class="build-part-top">
                    <span class="badge badge-primary">HYBRID PERFORMANCE</span>
                    <span class="build-part-price">$399.00</span>
                  </div>
                  <strong class="build-part-title">Intel® Core™ Ultra 7 265K 20-Core Desktop</strong>
                  <div class="build-part-chips">
                    <span>20C (8P+12E)</span>
                    <span>5.5 GHz Boost</span>
                    <span>125W Base</span>
                    <span class="chip-socket">LGA1851</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">LGA1851 Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-8" data-name="Intel Core i7-14700K" data-price="369.00" data-watts="125" data-socket="LGA1700" data-brand="intel">
                  <div class="build-part-top">
                    <span class="badge badge-success">RAPTOR LAKE</span>
                    <span class="build-part-price">$369.00</span>
                  </div>
                  <strong class="build-part-title">Intel® Core™ i7-14700K 20-Core 28-Thread</strong>
                  <div class="build-part-chips">
                    <span>20C (8P+12E)</span>
                    <span>5.6 GHz Boost</span>
                    <span>125W TDP</span>
                    <span class="chip-socket">LGA1700</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">LGA1700 Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cpu" data-id="cpu-9" data-name="Intel Core i5-14600K" data-price="269.00" data-watts="125" data-socket="LGA1700" data-brand="intel">
                  <div class="build-part-top">
                    <span class="badge badge-warning">MID-TIER KING</span>
                    <span class="build-part-price">$269.00</span>
                  </div>
                  <strong class="build-part-title">Intel® Core™ i5-14600K 14-Core 20-Thread</strong>
                  <div class="build-part-chips">
                    <span>14C (6P+8E)</span>
                    <span>5.3 GHz Boost</span>
                    <span>125W TDP</span>
                    <span class="chip-socket">LGA1700</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">LGA1700 Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select CPU</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 2: MOTHERBOARD --> */}
            <div class="build-stage-card" id="stage-mobo">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">2</span>
                  <div>
                    <h3 class="build-stage-name">Motherboard</h3>
                    <small class="build-stage-hint">AM5 &bull; LGA1851 &bull; LGA1700 Chipsets</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">9 boards available</span>
                  <span class="build-stage-status selected" id="status-mobo">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search motherboards (e.g. B650, X870, Z890, Wi-Fi 7)..." data-stage="mobo"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="socket" data-filter="all">All Sockets</button>
                  <button class="build-pill" data-filter-group="socket" data-filter="am5">AM5 (AMD)</button>
                  <button class="build-pill" data-filter-group="socket" data-filter="lga1851">LGA1851 (Intel)</button>
                  <button class="build-pill" data-filter-group="socket" data-filter="lga1700">LGA1700 (Intel)</button>
                  <span class="build-filter-sep">|</span>
                  <button class="build-pill" data-filter-group="form" data-filter="atx">ATX</button>
                  <button class="build-pill" data-filter-group="form" data-filter="matx">Micro-ATX</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-mobo">
                
                <div class="build-part-card selected" data-category="mobo" data-id="mobo-1" data-name="MSI MAG B650 Tomahawk WiFi" data-price="199.00" data-watts="40" data-socket="AM5" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-success">BEST SELLER</span>
                    <span class="build-part-price">$199.00</span>
                  </div>
                  <strong class="build-part-title">MSI MAG B650 Tomahawk WiFi AM5 ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">AM5 Socket</span>
                    <span>DDR5 7600+</span>
                    <span>PCIe 5.0 M.2</span>
                    <span>Wi-Fi 6E</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Socket Match</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-2" data-name="ASUS ROG Strix X870-E Gaming WiFi 7" data-price="389.00" data-watts="50" data-socket="AM5" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-accent">FLAGSHIP X870</span>
                    <span class="build-part-price">$389.00</span>
                  </div>
                  <strong class="build-part-title">ASUS ROG Strix X870-E Gaming WiFi 7 ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">AM5 Socket</span>
                    <span>DDR5 8000+</span>
                    <span>Dual USB4 40G</span>
                    <span>Wi-Fi 7</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Socket Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-3" data-name="Gigabyte B650 AORUS Elite AX" data-price="189.00" data-watts="40" data-socket="AM5" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-primary">TOP VALUE</span>
                    <span class="build-part-price">$189.00</span>
                  </div>
                  <strong class="build-part-title">Gigabyte B650 AORUS Elite AX V2 ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">AM5 Socket</span>
                    <span>DDR5 7200</span>
                    <span>12+2+2 VRM</span>
                    <span>Wi-Fi 6E</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Socket Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-4" data-name="ASRock B650M Pro RS WiFi" data-price="149.00" data-watts="35" data-socket="AM5" data-form="matx">
                  <div class="build-part-top">
                    <span class="badge badge-warning">COMPACT MATX</span>
                    <span class="build-part-price">$149.00</span>
                  </div>
                  <strong class="build-part-title">ASRock B650M Pro RS WiFi Micro-ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">AM5 Socket</span>
                    <span>DDR5 7200+</span>
                    <span>PCIe 5.0 M.2</span>
                    <span>Micro-ATX</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Socket Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-5" data-name="ASUS ROG Crosshair X670E Hero" data-price="599.00" data-watts="50" data-socket="AM5" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-accent">EXTREME OC</span>
                    <span class="build-part-price">$599.00</span>
                  </div>
                  <strong class="build-part-title">ASUS ROG Crosshair X670E Hero Flagship ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">AM5 Socket</span>
                    <span>18+2+2 Power</span>
                    <span>PCIe 5.0 Slots</span>
                    <span>Polymo Lighting</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Socket Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-6" data-name="ASUS ROG Maximus Z890 Hero" data-price="649.00" data-watts="50" data-socket="LGA1851" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-accent">LGA1851 HERO</span>
                    <span class="build-part-price">$649.00</span>
                  </div>
                  <strong class="build-part-title">ASUS ROG Maximus Z890 Hero Thunderbolt 4</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">LGA1851</span>
                    <span>DDR5 8400+</span>
                    <span>Thunderbolt 4</span>
                    <span>Wi-Fi 7</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">Intel Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-7" data-name="MSI MAG Z890 Tomahawk WiFi" data-price="279.00" data-watts="45" data-socket="LGA1851" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-success">Z890 VALUE</span>
                    <span class="build-part-price">$279.00</span>
                  </div>
                  <strong class="build-part-title">MSI MAG Z890 Tomahawk WiFi ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">LGA1851</span>
                    <span>DDR5 8000+</span>
                    <span>PCIe 5.0</span>
                    <span>5G LAN</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">Intel Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-8" data-name="Gigabyte Z790 AORUS Master X" data-price="399.00" data-watts="50" data-socket="LGA1700" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-primary">Z790 PRO</span>
                    <span class="build-part-price">$399.00</span>
                  </div>
                  <strong class="build-part-title">Gigabyte Z790 AORUS Master X WiFi 7 ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">LGA1700</span>
                    <span>DDR5 8266+</span>
                    <span>10G LAN</span>
                    <span>10 M.2 Slots</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">Intel Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="mobo" data-id="mobo-9" data-name="MSI PRO Z790-A MAX WiFi" data-price="219.00" data-watts="40" data-socket="LGA1700" data-form="atx">
                  <div class="build-part-top">
                    <span class="badge badge-warning">Z790 MID-TIER</span>
                    <span class="build-part-price">$219.00</span>
                  </div>
                  <strong class="build-part-title">MSI PRO Z790-A MAX WiFi ATX</strong>
                  <div class="build-part-chips">
                    <span class="chip-socket">LGA1700</span>
                    <span>DDR5 7200</span>
                    <span>PCIe 5.0</span>
                    <span>Wi-Fi 7</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">Intel Socket</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Board</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 3: CPU COOLER --> */}
            <div class="build-stage-card" id="stage-cooler">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">3</span>
                  <div>
                    <h3 class="build-stage-name">CPU Cooler</h3>
                    <small class="build-stage-hint">AIO Liquid &bull; Dual-Tower Air</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">8 coolers available</span>
                  <span class="build-stage-status selected" id="status-cooler">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search coolers (e.g. Kraken, Liquid Freezer, Peerless Assassin)..." data-stage="cooler"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="type" data-filter="all">All Coolers</button>
                  <button class="build-pill" data-filter-group="type" data-filter="aio">AIO Liquid (360/240mm)</button>
                  <button class="build-pill" data-filter-group="type" data-filter="air">Air Coolers</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-cooler">
                
                <div class="build-part-card selected" data-category="cooler" data-id="cooler-1" data-name="NZXT Kraken Elite 360 RGB LCD" data-price="279.00" data-watts="15" data-type="aio">
                  <div class="build-part-top">
                    <span class="badge badge-accent">PREMIUM LCD</span>
                    <span class="build-part-price">$279.00</span>
                  </div>
                  <strong class="build-part-title">NZXT Kraken Elite 360 RGB LCD Liquid Cooler</strong>
                  <div class="build-part-chips">
                    <span>360mm Radiator</span>
                    <span>2.36" 60Hz LCD</span>
                    <span>F120 RGB Core</span>
                    <span>AM5 & LGA1851</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-2" data-name="Corsair iCUE LINK Titan 360 RX" data-price="249.00" data-watts="18" data-type="aio">
                  <div class="build-part-top">
                    <span class="badge badge-success">FLOWDRIVE PUMP</span>
                    <span class="build-part-price">$249.00</span>
                  </div>
                  <strong class="build-part-title">Corsair iCUE LINK Titan 360 RX RGB AIO</strong>
                  <div class="build-part-chips">
                    <span>360mm Radiator</span>
                    <span>Single-Cable Hub</span>
                    <span>RX120 Magnetic</span>
                    <span>CapSwap System</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-3" data-name="Arctic Liquid Freezer III 360" data-price="129.00" data-watts="12" data-type="aio">
                  <div class="build-part-top">
                    <span class="badge badge-primary">BEST THERMAL VALUE</span>
                    <span class="build-part-price">$129.00</span>
                  </div>
                  <strong class="build-part-title">Arctic Liquid Freezer III 360 High-Pressure AIO</strong>
                  <div class="build-part-chips">
                    <span>38mm Thick Rad</span>
                    <span>Integrated VRM Fan</span>
                    <span>P12 PWM Fans</span>
                    <span>Offset Mounting</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-4" data-name="DeepCool LT720 360mm AIO" data-price="119.00" data-watts="14" data-type="aio">
                  <div class="build-part-top">
                    <span class="badge badge-warning">INFINITY MIRROR</span>
                    <span class="build-part-price">$119.00</span>
                  </div>
                  <strong class="build-part-title">DeepCool LT720 360mm High-Performance AIO</strong>
                  <div class="build-part-chips">
                    <span>360mm Radiator</span>
                    <span>4th Gen Dual-Pump</span>
                    <span>FK120 FDB Fans</span>
                    <span>Leak-Free Tech</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-5" data-name="NZXT Kraken 240 RGB" data-price="149.00" data-watts="10" data-type="aio">
                  <div class="build-part-top">
                    <span class="badge badge-success">COMPACT 240MM</span>
                    <span class="build-part-price">$149.00</span>
                  </div>
                  <strong class="build-part-title">NZXT Kraken 240 RGB Liquid CPU Cooler</strong>
                  <div class="build-part-chips">
                    <span>240mm Radiator</span>
                    <span>1.54" LCD Screen</span>
                    <span>Dual F120 RGB</span>
                    <span>Micro-ATX Fit</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-6" data-name="Thermalright Peerless Assassin 120 SE" data-price="38.00" data-watts="5" data-type="air">
                  <div class="build-part-top">
                    <span class="badge badge-warning">LEGENDARY AIR VALUE</span>
                    <span class="build-part-price">$38.00</span>
                  </div>
                  <strong class="build-part-title">Thermalright Peerless Assassin 120 SE Dual Tower</strong>
                  <div class="build-part-chips">
                    <span>Dual 120mm Fans</span>
                    <span>6 Heatpipes</span>
                    <span>245W TDP Rated</span>
                    <span>Zero Pump Noise</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-7" data-name="Noctua NH-D15 chromax.black" data-price="119.00" data-watts="6" data-type="air">
                  <div class="build-part-top">
                    <span class="badge badge-primary">WHISPER QUIET</span>
                    <span class="build-part-price">$119.00</span>
                  </div>
                  <strong class="build-part-title">Noctua NH-D15 chromax.black Dual-Tower Air Cooler</strong>
                  <div class="build-part-chips">
                    <span>Dual NF-A15 140mm</span>
                    <span>SecuFirm2 System</span>
                    <span>6-Yr Warranty</span>
                    <span>Matte Black</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="cooler" data-id="cooler-8" data-name="be quiet! Dark Rock Pro 5" data-price="89.00" data-watts="6" data-type="air">
                  <div class="build-part-top">
                    <span class="badge badge-success">GERMAN ACOUSTICS</span>
                    <span class="build-part-price">$89.00</span>
                  </div>
                  <strong class="build-part-title">be quiet! Dark Rock Pro 5 Silent Dual-Tower</strong>
                  <div class="build-part-chips">
                    <span>270W TDP Capable</span>
                    <span>Silent Wings Fans</span>
                    <span>Speed Switch</span>
                    <span>Stealth Top Cover</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ AM5 Bracket Included</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Cooler</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 4: MEMORY (RAM) --> */}
            <div class="build-stage-card" id="stage-ram">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">4</span>
                  <div>
                    <h3 class="build-stage-name">Memory (RAM)</h3>
                    <small class="build-stage-hint">DDR5 Dual-Channel &bull; EXPO & XMP Ready</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">9 memory kits available</span>
                  <span class="build-stage-status selected" id="status-ram">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search RAM (e.g. 32GB, 64GB, 6000MHz, Dominator)..." data-stage="ram"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="capacity" data-filter="all">All Capacities</button>
                  <button class="build-pill" data-filter-group="capacity" data-filter="32gb">32GB (2x16GB)</button>
                  <button class="build-pill" data-filter-group="capacity" data-filter="64gb">64GB (2x32GB)</button>
                  <button class="build-pill" data-filter-group="capacity" data-filter="96gb">96GB (2x48GB)</button>
                  <span class="build-filter-sep">|</span>
                  <button class="build-pill" data-filter-group="speed" data-filter="6000">6000 MT/s</button>
                  <button class="build-pill" data-filter-group="speed" data-filter="7200">7200 MT/s</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-ram">
                
                <div class="build-part-card selected" data-category="ram" data-id="ram-1" data-name="G.Skill Trident Z5 RGB 32GB DDR5 6000" data-price="119.00" data-watts="15" data-capacity="32gb" data-speed="6000">
                  <div class="build-part-top">
                    <span class="badge badge-success">EXPO READY</span>
                    <span class="build-part-price">$119.00</span>
                  </div>
                  <strong class="build-part-title">G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6000 CL30</strong>
                  <div class="build-part-chips">
                    <span>32GB (2x16GB)</span>
                    <span>6000 MT/s</span>
                    <span>CL30 Low Latency</span>
                    <span>AMD EXPO / XMP</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-2" data-name="Corsair Dominator Titanium 64GB DDR5 7200" data-price="249.00" data-watts="20" data-capacity="64gb" data-speed="7200">
                  <div class="build-part-top">
                    <span class="badge badge-accent">CREATOR 64GB</span>
                    <span class="build-part-price">$249.00</span>
                  </div>
                  <strong class="build-part-title">Corsair Dominator Titanium 64GB (2x32GB) DDR5 7200</strong>
                  <div class="build-part-chips">
                    <span>64GB (2x32GB)</span>
                    <span>7200 MT/s</span>
                    <span>CL34 Timing</span>
                    <span>Forged Aluminum</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-3" data-name="Corsair Vengeance RGB 32GB DDR5 6000" data-price="109.00" data-watts="15" data-capacity="32gb" data-speed="6000">
                  <div class="build-part-top">
                    <span class="badge badge-primary">BEST SELLER</span>
                    <span class="build-part-price">$109.00</span>
                  </div>
                  <strong class="build-part-title">Corsair Vengeance RGB 32GB (2x16GB) DDR5 6000 CL30</strong>
                  <div class="build-part-chips">
                    <span>32GB (2x16GB)</span>
                    <span>6000 MT/s</span>
                    <span>CL30 Low-Latency</span>
                    <span>Ten-Zone RGB</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-4" data-name="TeamGroup T-Force Delta RGB 32GB DDR5 6400" data-price="115.00" data-watts="15" data-capacity="32gb" data-speed="6400">
                  <div class="build-part-top">
                    <span class="badge badge-warning">SPEED DEMON</span>
                    <span class="build-part-price">$115.00</span>
                  </div>
                  <strong class="build-part-title">TeamGroup T-Force Delta RGB 32GB DDR5 6400 CL32</strong>
                  <div class="build-part-chips">
                    <span>32GB (2x16GB)</span>
                    <span>6400 MT/s</span>
                    <span>CL32 Timing</span>
                    <span>120° Wide Angle</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-5" data-name="Kingston Fury Beast 32GB DDR5 5600" data-price="95.00" data-watts="12" data-capacity="32gb" data-speed="5600">
                  <div class="build-part-top">
                    <span class="badge badge-success">PLUG & PLAY</span>
                    <span class="build-part-price">$95.00</span>
                  </div>
                  <strong class="build-part-title">Kingston Fury Beast 32GB (2x16GB) DDR5 5600 CL36</strong>
                  <div class="build-part-chips">
                    <span>32GB (2x16GB)</span>
                    <span>5600 MT/s</span>
                    <span>Low-Profile Heat</span>
                    <span>JEDEC Stable</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-6" data-name="G.Skill Ripjaws S5 64GB DDR5 6000" data-price="199.00" data-watts="20" data-capacity="64gb" data-speed="6000">
                  <div class="build-part-top">
                    <span class="badge badge-primary">STEALTH 64GB</span>
                    <span class="build-part-price">$199.00</span>
                  </div>
                  <strong class="build-part-title">G.Skill Ripjaws S5 64GB (2x32GB) DDR5 6000 CL30</strong>
                  <div class="build-part-chips">
                    <span>64GB (2x32GB)</span>
                    <span>6000 MT/s</span>
                    <span>33mm Low Profile</span>
                    <span>Non-RGB Stealth</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-7" data-name="Corsair Dominator Titanium 96GB DDR5 6600" data-price="389.00" data-watts="25" data-capacity="96gb" data-speed="6600">
                  <div class="build-part-top">
                    <span class="badge badge-accent">ULTIMATE 96GB</span>
                    <span class="build-part-price">$389.00</span>
                  </div>
                  <strong class="build-part-title">Corsair Dominator Titanium 96GB (2x48GB) DDR5 6600</strong>
                  <div class="build-part-chips">
                    <span>96GB (2x48GB)</span>
                    <span>6600 MT/s</span>
                    <span>24GB Die Density</span>
                    <span>Workstation RAM</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-8" data-name="G.Skill Trident Z5 Neo 32GB DDR5 6000" data-price="125.00" data-watts="15" data-capacity="32gb" data-speed="6000">
                  <div class="build-part-top">
                    <span class="badge badge-success">AM5 OPTIMIZED</span>
                    <span class="build-part-price">$125.00</span>
                  </div>
                  <strong class="build-part-title">G.Skill Trident Z5 Neo RGB 32GB (2x16GB) DDR5 6000</strong>
                  <div class="build-part-chips">
                    <span>32GB (2x16GB)</span>
                    <span>6000 MT/s</span>
                    <span>CL30-38-38-96</span>
                    <span>Ryzen EXPO Tuned</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ram" data-id="ram-9" data-name="Crucial Pro 32GB DDR5 5600" data-price="84.00" data-watts="10" data-capacity="32gb" data-speed="5600">
                  <div class="build-part-top">
                    <span class="badge badge-warning">BUDGET PICK</span>
                    <span class="build-part-price">$84.00</span>
                  </div>
                  <strong class="build-part-title">Crucial Pro 32GB (2x16GB) DDR5 5600 UDIMM</strong>
                  <div class="build-part-chips">
                    <span>32GB (2x16GB)</span>
                    <span>5600 MT/s</span>
                    <span>Black Anodized</span>
                    <span>Plug & Play</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ DDR5 Motherboard Match</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select RAM</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 5: GRAPHICS CARD (GPU) --> */}
            <div class="build-stage-card" id="stage-gpu">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">5</span>
                  <div>
                    <h3 class="build-stage-name">Graphics Card (GPU)</h3>
                    <small class="build-stage-hint">NVIDIA RTX 50 & 40 Series &bull; AMD Radeon</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">9 GPUs available</span>
                  <span class="build-stage-status selected" id="status-gpu">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search GPUs (e.g. RTX 5080, 5070, RX 7900 XTX, 16GB)..." data-stage="gpu"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="brand" data-filter="all">All GPUs</button>
                  <button class="build-pill" data-filter-group="brand" data-filter="rtx50">RTX 50-Series</button>
                  <button class="build-pill" data-filter-group="brand" data-filter="rtx40">RTX 40-Series</button>
                  <button class="build-pill" data-filter-group="brand" data-filter="radeon">AMD Radeon</button>
                  <span class="build-filter-sep">|</span>
                  <button class="build-pill" data-filter-group="vram" data-filter="16gb">16GB+ VRAM</button>
                  <button class="build-pill" data-filter-group="vram" data-filter="12gb">12GB VRAM</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-gpu">
                
                <div class="build-part-card selected" data-category="gpu" data-id="gpu-1" data-name="NVIDIA RTX 5070 12GB" data-price="549.00" data-watts="220" data-length="280" data-brand="rtx50" data-vram="12gb">
                  <div class="build-part-top">
                    <span class="badge badge-warning">SWEET SPOT</span>
                    <span class="build-part-price">$549.00</span>
                  </div>
                  <strong class="build-part-title">NVIDIA GeForce RTX 5070 12GB GDDR7</strong>
                  <div class="build-part-chips">
                    <span>12GB GDDR7</span>
                    <span>DLSS 4.0</span>
                    <span>220W TGP</span>
                    <span>280mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (280mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-2" data-name="NVIDIA RTX 5070 Ti 16GB" data-price="749.00" data-watts="285" data-length="305" data-brand="rtx50" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-success">1440P ULTRA KING</span>
                    <span class="build-part-price">$749.00</span>
                  </div>
                  <strong class="build-part-title">NVIDIA GeForce RTX 5070 Ti 16GB GDDR7</strong>
                  <div class="build-part-chips">
                    <span>16GB GDDR7</span>
                    <span>DLSS 4.0 Ultra</span>
                    <span>285W TGP</span>
                    <span>305mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (305mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-3" data-name="ASUS ROG Strix RTX 5080 16GB" data-price="999.00" data-watts="360" data-length="336" data-brand="rtx50" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-accent">FLAGSHIP 4K</span>
                    <span class="build-part-price">$999.00</span>
                  </div>
                  <strong class="build-part-title">ASUS ROG Strix GeForce RTX 5080 16GB GDDR7</strong>
                  <div class="build-part-chips">
                    <span>16GB GDDR7</span>
                    <span>Blackwell 4K</span>
                    <span>360W TGP</span>
                    <span>336mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (336mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-4" data-name="MSI Gaming X Trio RTX 5080 16GB" data-price="1049.00" data-watts="360" data-length="330" data-brand="rtx50" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-accent">FACTORY OVERCLOCK</span>
                    <span class="build-part-price">$1,049.00</span>
                  </div>
                  <strong class="build-part-title">MSI Gaming X Trio RTX 5080 16GB GDDR7</strong>
                  <div class="build-part-chips">
                    <span>16GB GDDR7</span>
                    <span>Tri-Frozr 3 Fan</span>
                    <span>360W TGP</span>
                    <span>330mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (330mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-5" data-name="Gigabyte RTX 4070 Ti Super 16GB" data-price="789.00" data-watts="285" data-length="300" data-brand="rtx40" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-primary">16GB VRAM PRO</span>
                    <span class="build-part-price">$789.00</span>
                  </div>
                  <strong class="build-part-title">Gigabyte GeForce RTX 4070 Ti Super 16GB</strong>
                  <div class="build-part-chips">
                    <span>16GB GDDR6X</span>
                    <span>DLSS 3.5 & Frame Gen</span>
                    <span>285W TGP</span>
                    <span>300mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (300mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-6" data-name="Sapphire Nitro+ RX 7900 XTX 24GB" data-price="899.00" data-watts="355" data-length="320" data-brand="radeon" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-error">24GB VRAM BEAST</span>
                    <span class="build-part-price">$899.00</span>
                  </div>
                  <strong class="build-part-title">Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB</strong>
                  <div class="build-part-chips">
                    <span>24GB GDDR6</span>
                    <span>Vapor-X Cooling</span>
                    <span>355W TGP</span>
                    <span>320mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (320mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-7" data-name="PowerColor Hellhound RX 7800 XT 16GB" data-price="489.00" data-watts="263" data-length="322" data-brand="radeon" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-success">1440P VALUE PICK</span>
                    <span class="build-part-price">$489.00</span>
                  </div>
                  <strong class="build-part-title">PowerColor Hellhound AMD Radeon RX 7800 XT 16GB</strong>
                  <div class="build-part-chips">
                    <span>16GB GDDR6</span>
                    <span>Dual BIOS</span>
                    <span>263W TGP</span>
                    <span>322mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (322mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-8" data-name="Zotac Gaming RTX 4060 Ti 16GB" data-price="449.00" data-watts="165" data-length="225" data-brand="rtx40" data-vram="16gb">
                  <div class="build-part-top">
                    <span class="badge badge-warning">COMPACT 16GB</span>
                    <span class="build-part-price">$449.00</span>
                  </div>
                  <strong class="build-part-title">Zotac Gaming GeForce RTX 4060 Ti 16GB Twin Edge</strong>
                  <div class="build-part-chips">
                    <span>16GB GDDR6</span>
                    <span>Dual Fan Compact</span>
                    <span>165W TGP</span>
                    <span>225mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (225mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="gpu" data-id="gpu-9" data-name="ASUS Dual RTX 4060 8GB" data-price="299.00" data-watts="115" data-length="227" data-brand="rtx40" data-vram="8gb">
                  <div class="build-part-top">
                    <span class="badge badge-primary">1080P BUDGET</span>
                    <span class="build-part-price">$299.00</span>
                  </div>
                  <strong class="build-part-title">ASUS Dual GeForce RTX 4060 8GB GDDR6</strong>
                  <div class="build-part-chips">
                    <span>8GB GDDR6</span>
                    <span>Axial-Tech Fans</span>
                    <span>115W TGP</span>
                    <span>227mm Length</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits Case (227mm &lt; 435mm)</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select GPU</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 6: STORAGE (NVMe SSD) --> */}
            <div class="build-stage-card" id="stage-ssd">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">6</span>
                  <div>
                    <h3 class="build-stage-name">Storage (PCIe NVMe SSD)</h3>
                    <small class="build-stage-hint">PCIe Gen5 & Gen4 M.2 Solid State Drives</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">8 SSDs available</span>
                  <span class="build-stage-status selected" id="status-ssd">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search SSDs (e.g. 990 PRO, Gen5, 2TB, 4TB)..." data-stage="ssd"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="gen" data-filter="all">All Generations</button>
                  <button class="build-pill" data-filter-group="gen" data-filter="gen5">PCIe Gen5 (14,500 MB/s)</button>
                  <button class="build-pill" data-filter-group="gen" data-filter="gen4">PCIe Gen4 (7,450 MB/s)</button>
                  <span class="build-filter-sep">|</span>
                  <button class="build-pill" data-filter-group="cap" data-filter="2tb">2TB</button>
                  <button class="build-pill" data-filter-group="cap" data-filter="4tb">4TB</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-ssd">
                
                <div class="build-part-card selected" data-category="ssd" data-id="ssd-1" data-name="Samsung 990 EVO Plus 2TB" data-price="149.00" data-watts="8" data-gen="gen5" data-cap="2tb">
                  <div class="build-part-top">
                    <span class="badge badge-success">FAST 2TB GEN5</span>
                    <span class="build-part-price">$149.00</span>
                  </div>
                  <strong class="build-part-title">Samsung 990 EVO Plus 2TB PCIe Gen5 NVMe</strong>
                  <div class="build-part-chips">
                    <span>14,500 MB/s Read</span>
                    <span>2TB M.2 2280</span>
                    <span>DirectStorage 1.2</span>
                    <span>V-NAND V8</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-2" data-name="Samsung 990 EVO Plus 4TB" data-price="289.00" data-watts="10" data-gen="gen5" data-cap="4tb">
                  <div class="build-part-top">
                    <span class="badge badge-accent">MASSIVE 4TB</span>
                    <span class="build-part-price">$289.00</span>
                  </div>
                  <strong class="build-part-title">Samsung 990 EVO Plus 4TB PCIe Gen5 NVMe</strong>
                  <div class="build-part-chips">
                    <span>14,500 MB/s Read</span>
                    <span>4TB Capacity</span>
                    <span>2400 TBW Lifespan</span>
                    <span>5-Yr Warranty</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-3" data-name="Crucial T705 2TB PCIe 5.0 Heatsink" data-price="189.00" data-watts="11" data-gen="gen5" data-cap="2tb">
                  <div class="build-part-top">
                    <span class="badge badge-warning">MAX SPEED GEN5</span>
                    <span class="build-part-price">$189.00</span>
                  </div>
                  <strong class="build-part-title">Crucial T705 2TB PCIe 5.0 with Premium Heatsink</strong>
                  <div class="build-part-chips">
                    <span>14,500 MB/s Read</span>
                    <span>Copper Heatsink</span>
                    <span>Phison E26</span>
                    <span>Micron 232-Layer</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-4" data-name="WD_BLACK SN850X 2TB NVMe" data-price="139.00" data-watts="7" data-gen="gen4" data-cap="2tb">
                  <div class="build-part-top">
                    <span class="badge badge-primary">GAMER FAVORITE</span>
                    <span class="build-part-price">$139.00</span>
                  </div>
                  <strong class="build-part-title">WD_BLACK SN850X 2TB PCIe Gen4 NVMe M.2</strong>
                  <div class="build-part-chips">
                    <span>7,300 MB/s Read</span>
                    <span>Game Mode 2.0</span>
                    <span>Low Latency</span>
                    <span>2TB Capacity</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-5" data-name="Samsung 990 PRO 2TB with Heatsink" data-price="159.00" data-watts="8" data-gen="gen4" data-cap="2tb">
                  <div class="build-part-top">
                    <span class="badge badge-success">PRO HEATSINK</span>
                    <span class="build-part-price">$159.00</span>
                  </div>
                  <strong class="build-part-title">Samsung 990 PRO 2TB PCIe Gen4 with Heatsink</strong>
                  <div class="build-part-chips">
                    <span>7,450 MB/s Read</span>
                    <span>Integrated Heatsink</span>
                    <span>Pascal Controller</span>
                    <span>PS5 Compatible</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-6" data-name="Kingston KC3000 2TB NVMe" data-price="129.00" data-watts="7" data-gen="gen4" data-cap="2tb">
                  <div class="build-part-top">
                    <span class="badge badge-warning">VALUE GEN4</span>
                    <span class="build-part-price">$129.00</span>
                  </div>
                  <strong class="build-part-title">Kingston KC3000 2TB PCIe Gen4 NVMe M.2</strong>
                  <div class="build-part-chips">
                    <span>7,000 MB/s Read</span>
                    <span>Graphene Spreader</span>
                    <span>1600 TBW</span>
                    <span>2TB Storage</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-7" data-name="Crucial P3 Plus 1TB NVMe" data-price="64.00" data-watts="5" data-gen="gen4" data-cap="1tb">
                  <div class="build-part-top">
                    <span class="badge badge-primary">BUDGET 1TB</span>
                    <span class="build-part-price">$64.00</span>
                  </div>
                  <strong class="build-part-title">Crucial P3 Plus 1TB PCIe Gen4 NVMe M.2</strong>
                  <div class="build-part-chips">
                    <span>5,000 MB/s Read</span>
                    <span>1TB Capacity</span>
                    <span>Affordable OS Drive</span>
                    <span>Gen4 Speed</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="ssd" data-id="ssd-8" data-name="Seagate FireCuda 530 4TB NVMe" data-price="329.00" data-watts="9" data-gen="gen4" data-cap="4tb">
                  <div class="build-part-top">
                    <span class="badge badge-accent">ENDURANCE 4TB</span>
                    <span class="build-part-price">$329.00</span>
                  </div>
                  <strong class="build-part-title">Seagate FireCuda 530 4TB PCIe Gen4 NVMe</strong>
                  <div class="build-part-chips">
                    <span>7,300 MB/s Read</span>
                    <span>5100 TBW Extreme</span>
                    <span>Rescue Recovery</span>
                    <span>4TB Workstation</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ M.2 Slot Compatible</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select SSD</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 7: POWER SUPPLY (PSU) --> */}
            <div class="build-stage-card" id="stage-psu">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">7</span>
                  <div>
                    <h3 class="build-stage-name">Power Supply (PSU)</h3>
                    <small class="build-stage-hint">ATX 3.1 &bull; 80-Plus Gold & Platinum &bull; 12V-2x6 Cable</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">8 PSUs available</span>
                  <span class="build-stage-status selected" id="status-psu">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search PSUs (e.g. 850W, 1000W, RM850x, Seasonic)..." data-stage="psu"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="wattage" data-filter="all">All Wattages</button>
                  <button class="build-pill" data-filter-group="wattage" data-filter="1000w">1000W+</button>
                  <button class="build-pill" data-filter-group="wattage" data-filter="850w">850W</button>
                  <button class="build-pill" data-filter-group="wattage" data-filter="750w">750W</button>
                  <button class="build-pill" data-filter-group="wattage" data-filter="650w">650W</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-psu">
                
                <div class="build-part-card selected" data-category="psu" data-id="psu-1" data-name="Corsair RM850x 850W Gold ATX 3.1" data-price="139.00" data-capacity="850" data-wattage="850w">
                  <div class="build-part-top">
                    <span class="badge badge-success">850 WATTS</span>
                    <span class="build-part-price">$139.00</span>
                  </div>
                  <strong class="build-part-title">Corsair RM850x 850W 80+ Gold Modular ATX 3.1</strong>
                  <div class="build-part-chips">
                    <span>850W Output</span>
                    <span>80+ Gold</span>
                    <span>12V-2x6 GPU Cable</span>
                    <span>Zero RPM Fan</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-2" data-name="ASUS ROG Thor 1000W Platinum II" data-price="329.00" data-capacity="1000" data-wattage="1000w">
                  <div class="build-part-top">
                    <span class="badge badge-accent">1000W PLATINUM</span>
                    <span class="build-part-price">$329.00</span>
                  </div>
                  <strong class="build-part-title">ASUS ROG Thor 1000W Platinum II Modular PSU</strong>
                  <div class="build-part-chips">
                    <span>1000W Output</span>
                    <span>80+ Platinum</span>
                    <span>OLED Power Display</span>
                    <span>10-Yr Warranty</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-3" data-name="Seasonic Vertex GX-1000 ATX 3.1" data-price="189.00" data-capacity="1000" data-wattage="1000w">
                  <div class="build-part-top">
                    <span class="badge badge-primary">TIER-1 SEASONIC</span>
                    <span class="build-part-price">$189.00</span>
                  </div>
                  <strong class="build-part-title">Seasonic Vertex GX-1000 1000W 80+ Gold ATX 3.1</strong>
                  <div class="build-part-chips">
                    <span>1000W Gold</span>
                    <span>Native PCIe 5.1</span>
                    <span>135mm FDB Fan</span>
                    <span>12-Yr Warranty</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-4" data-name="be quiet! Straight Power 12 850W" data-price="159.00" data-capacity="850" data-wattage="850w">
                  <div class="build-part-top">
                    <span class="badge badge-success">SILENT PLATINUM</span>
                    <span class="build-part-price">$159.00</span>
                  </div>
                  <strong class="build-part-title">be quiet! Straight Power 12 850W Platinum ATX 3.1</strong>
                  <div class="build-part-chips">
                    <span>850W Output</span>
                    <span>80+ Platinum 94%</span>
                    <span>Silent Wings 135mm</span>
                    <span>Single-Rail 12V</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-5" data-name="Corsair RM1000x 1000W Gold" data-price="179.00" data-capacity="1000" data-wattage="1000w">
                  <div class="build-part-top">
                    <span class="badge badge-accent">HIGH CAPACITY</span>
                    <span class="build-part-price">$179.00</span>
                  </div>
                  <strong class="build-part-title">Corsair RM1000x 1000W 80+ Gold Modular ATX 3.1</strong>
                  <div class="build-part-chips">
                    <span>1000W Gold</span>
                    <span>105°C Japanese Caps</span>
                    <span>Magnetic Levitation</span>
                    <span>10-Yr Warranty</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-6" data-name="MSI MAG A750GL 750W Gold" data-price="99.00" data-capacity="750" data-wattage="750w">
                  <div class="build-part-top">
                    <span class="badge badge-warning">COMPACT 140MM</span>
                    <span class="build-part-price">$99.00</span>
                  </div>
                  <strong class="build-part-title">MSI MAG A750GL 750W 80+ Gold Modular ATX 3.0</strong>
                  <div class="build-part-chips">
                    <span>750W Output</span>
                    <span>80+ Gold</span>
                    <span>Dual-Color 16-Pin</span>
                    <span>Compact Depth</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-7" data-name="Corsair RM750e 750W Gold" data-price="89.00" data-capacity="750" data-wattage="750w">
                  <div class="build-part-top">
                    <span class="badge badge-primary">BUDGET GOLD</span>
                    <span class="build-part-price">$89.00</span>
                  </div>
                  <strong class="build-part-title">Corsair RM750e 750W 80+ Gold Modular ATX 3.0</strong>
                  <div class="build-part-chips">
                    <span>750W Output</span>
                    <span>80+ Gold Rated</span>
                    <span>Low Noise Level</span>
                    <span>7-Yr Warranty</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="psu" data-id="psu-8" data-name="Seasonic Focus GX-650 650W" data-price="85.00" data-capacity="650" data-wattage="650w">
                  <div class="build-part-top">
                    <span class="badge badge-success">650W VALUE</span>
                    <span class="build-part-price">$85.00</span>
                  </div>
                  <strong class="build-part-title">Seasonic Focus GX-650 650W 80+ Gold Modular</strong>
                  <div class="build-part-chips">
                    <span>650W Gold</span>
                    <span>Fluid Dynamic Bearing</span>
                    <span>Cable-Free Design</span>
                    <span>10-Yr Warranty</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Exceeds 415W System Load</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select PSU</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 8: PC CASE (CHASSIS) --> */}
            <div class="build-stage-card" id="stage-case">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">8</span>
                  <div>
                    <h3 class="build-stage-name">PC Case (Chassis)</h3>
                    <small class="build-stage-hint">Dual-Chamber Panoramic &bull; High Airflow Mid-Tower</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">8 cases available</span>
                  <span class="build-stage-status selected" id="status-case">Selected ✓</span>
                </div>
              </div>

              {/* Component Filter Toolbar --> */}
              <div class="build-filter-toolbar">
                <div class="build-filter-search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <input type="search" class="build-search-input" placeholder="Search cases (e.g. H9 Flow, Fractal North, O11 Vision, 4000D)..." data-stage="case"/>
                </div>
                <div class="build-filter-pills">
                  <button class="build-pill active" data-filter-group="style" data-filter="all">All Styles</button>
                  <button class="build-pill" data-filter-group="style" data-filter="dual">Panoramic Dual-Chamber</button>
                  <button class="build-pill" data-filter-group="style" data-filter="airflow">High-Airflow Mesh</button>
                  <button class="build-pill" data-filter-group="style" data-filter="itx">Mini-ITX SFF</button>
                </div>
              </div>

              <div class="build-components-grid" id="grid-case">
                
                <div class="build-part-card selected" data-category="case" data-id="case-1" data-name="NZXT H9 Flow Panoramic Glass" data-price="159.00" data-gpu-clearance="435" data-style="dual">
                  <div class="build-part-top">
                    <span class="badge badge-success">DUAL CHAMBER</span>
                    <span class="build-part-price">$159.00</span>
                  </div>
                  <strong class="build-part-title">NZXT H9 Flow Dual-Chamber Panoramic Glass ATX Case</strong>
                  <div class="build-part-chips">
                    <span>ATX Support</span>
                    <span>Up to 360mm Rad</span>
                    <span>435mm GPU Clearance</span>
                    <span>Mesh Top Panel</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-primary build-select-btn">Selected ✓</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-2" data-name="Fractal Design North Charcoal Mesh" data-price="139.00" data-gpu-clearance="355" data-style="airflow">
                  <div class="build-part-top">
                    <span class="badge badge-accent">REAL WALNUT WOOD</span>
                    <span class="build-part-price">$139.00</span>
                  </div>
                  <strong class="build-part-title">Fractal Design North Charcoal Black Mesh ATX Case</strong>
                  <div class="build-part-chips">
                    <span>Real Walnut Front</span>
                    <span>355mm GPU Space</span>
                    <span>Dual Aspect 140mm</span>
                    <span>Fine Mesh Side</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-3" data-name="Lian Li O11 Vision Chrome" data-price="139.00" data-gpu-clearance="455" data-style="dual">
                  <div class="build-part-top">
                    <span class="badge badge-primary">TRIPLE GLASS</span>
                    <span class="build-part-price">$139.00</span>
                  </div>
                  <strong class="build-part-title">Lian Li O11 Vision Chrome Seamless Glass ATX Case</strong>
                  <div class="build-part-chips">
                    <span>Seamless 3-Sided Glass</span>
                    <span>455mm GPU Space</span>
                    <span>Dual 360mm Rads</span>
                    <span>Mirror Finish</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-4" data-name="Corsair 4000D Airflow High-Airflow" data-price="89.00" data-gpu-clearance="360" data-style="airflow">
                  <div class="build-part-top">
                    <span class="badge badge-success">AIRFLOW CLASSIC</span>
                    <span class="build-part-price">$89.00</span>
                  </div>
                  <strong class="build-part-title">Corsair 4000D Airflow High-Airflow Mid-Tower ATX</strong>
                  <div class="build-part-chips">
                    <span>RapidRoute Cables</span>
                    <span>360mm Rad Space</span>
                    <span>Dual AirGuide Fans</span>
                    <span>Steel Front Panel</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-5" data-name="Hyte Y70 Touch Infinite Panoramic" data-price="379.00" data-gpu-clearance="422" data-style="dual">
                  <div class="build-part-top">
                    <span class="badge badge-accent">4K TOUCHSCREEN</span>
                    <span class="build-part-price">$379.00</span>
                  </div>
                  <strong class="build-part-title">Hyte Y70 Touch Infinite Panoramic ATX Chassis</strong>
                  <div class="build-part-chips">
                    <span>14.5" 4K 60Hz Display</span>
                    <span>PCIe 4.0 Luxury Riser</span>
                    <span>422mm GPU Space</span>
                    <span>Cold Floor Cooling</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-6" data-name="Lian Li LANCOOL 216 RGB" data-price="99.00" data-gpu-clearance="392" data-style="airflow">
                  <div class="build-part-top">
                    <span class="badge badge-warning">DUAL 160MM FANS</span>
                    <span class="build-part-price">$99.00</span>
                  </div>
                  <strong class="build-part-title">Lian Li LANCOOL 216 RGB High-Airflow Mid-Tower</strong>
                  <div class="build-part-chips">
                    <span>Dual 160mm ARGB Fans</span>
                    <span>392mm GPU Space</span>
                    <span>Continuous Mesh</span>
                    <span>Rear PCIe Fan Bracket</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-7" data-name="Fractal Design Terra Jade SFF" data-price="179.00" data-gpu-clearance="322" data-style="itx">
                  <div class="build-part-top">
                    <span class="badge badge-primary">PREMIUM SFF</span>
                    <span class="build-part-price">$179.00</span>
                  </div>
                  <strong class="build-part-title">Fractal Design Terra Jade Anodized Mini-ITX Case</strong>
                  <div class="build-part-chips">
                    <span>10.4L SFF Volume</span>
                    <span>Real Walnut Accent</span>
                    <span>PCIe 4.0 Riser Cable</span>
                    <span>Micro-Footprint</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill">Mini-ITX Only</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="case" data-id="case-8" data-name="NZXT H5 Flow Compact ATX" data-price="84.00" data-gpu-clearance="365" data-style="airflow">
                  <div class="build-part-top">
                    <span class="badge badge-success">COMPACT VALUE</span>
                    <span class="build-part-price">$84.00</span>
                  </div>
                  <strong class="build-part-title">NZXT H5 Flow Compact High-Airflow ATX Case</strong>
                  <div class="build-part-chips">
                    <span>Dedicated GPU Air Duct</span>
                    <span>365mm GPU Space</span>
                    <span>Perforated Panels</span>
                    <span>Ultra-Clean Cables</span>
                  </div>
                  <div class="build-part-bottom">
                    <span class="build-compat-pill match">✓ Fits ATX Motherboard</span>
                    <button class="btn btn-sm btn-outline build-select-btn">Select Case</button>
                  </div>
                </div>

              </div>
            </div>

            {/* STAGE 9: CASE FANS & CUSTOM EXTRAS (OPTIONAL) --> */}
            <div class="build-stage-card" id="stage-extras">
              <div class="build-stage-header">
                <div class="build-stage-title-wrap">
                  <span class="build-stage-num">9</span>
                  <div>
                    <h3 class="build-stage-name">Case Fans & Custom Accessories (Optional)</h3>
                    <small class="build-stage-hint">RGB Fan Kits &bull; Custom Sleeved Cables &bull; Acoustic Mats</small>
                  </div>
                </div>
                <div class="build-stage-header-right">
                  <span class="build-stage-avail-count">6 items available</span>
                  <span class="build-stage-status" id="status-extras">Optional</span>
                </div>
              </div>

              <div class="build-components-grid" id="grid-extras">
                
                <div class="build-part-card" data-category="extras" data-id="extra-1" data-name="Lian Li UNI FAN TL LCD 120 (3-Pack)" data-price="139.00" data-watts="10">
                  <div class="build-part-top">
                    <span class="badge badge-accent">LCD SCREEN FANS</span>
                    <span class="build-part-price">$139.00</span>
                  </div>
                  <strong class="build-part-title">Lian Li UNI FAN TL LCD 120 Wireless 3-Pack</strong>
                  <div class="build-part-chips">
                    <span>1.6" IPS LCD Display</span>
                    <span>Wireless Chain Link</span>
                    <span>L-Connect 3 Control</span>
                  </div>
                  <div class="build-part-bottom">
                    <button class="btn btn-sm btn-outline build-select-btn">Add Fans</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="extras" data-id="extra-2" data-name="Corsair iCUE LINK QX120 RGB (3-Pack)" data-price="119.00" data-watts="10">
                  <div class="build-part-top">
                    <span class="badge badge-success">SINGLE CABLE LINK</span>
                    <span class="build-part-price">$119.00</span>
                  </div>
                  <strong class="build-part-title">Corsair iCUE LINK QX120 RGB 3-Pack with Hub</strong>
                  <div class="build-part-chips">
                    <span>34 RGB LEDs Per Fan</span>
                    <span>Magnetic Dome Bearing</span>
                    <span>iCUE Link Hub</span>
                  </div>
                  <div class="build-part-bottom">
                    <button class="btn btn-sm btn-outline build-select-btn">Add Fans</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="extras" data-id="extra-3" data-name="Noctua NF-A12x25 chromax (120mm)" data-price="34.00" data-watts="2">
                  <div class="build-part-top">
                    <span class="badge badge-primary">REFERENCE FAN</span>
                    <span class="build-part-price">$34.00</span>
                  </div>
                  <strong class="build-part-title">Noctua NF-A12x25 PWM chromax.black 120mm Fan</strong>
                  <div class="build-part-chips">
                    <span>Sterrox® LCP Material</span>
                    <span>0.5mm Tip Clearance</span>
                    <span>Ultra-Quiet 2000 RPM</span>
                  </div>
                  <div class="build-part-bottom">
                    <button class="btn btn-sm btn-outline build-select-btn">Add Fan</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="extras" data-id="extra-4" data-name="Arctic P12 Max 120mm (5-Pack)" data-price="39.00" data-watts="6">
                  <div class="build-part-top">
                    <span class="badge badge-warning">BEST VALUE PACK</span>
                    <span class="build-part-price">$39.00</span>
                  </div>
                  <strong class="build-part-title">Arctic P12 Max High-Pressure 120mm 5-Pack</strong>
                  <div class="build-part-chips">
                    <span>3300 RPM High Static</span>
                    <span>0dB Zero RPM Mode</span>
                    <span>Dual Ball Bearing</span>
                  </div>
                  <div class="build-part-bottom">
                    <button class="btn btn-sm btn-outline build-select-btn">Add Fans</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="extras" data-id="extra-5" data-name="Custom Sleeved 12V-2x6 & 24-Pin Cables" data-price="49.00" data-watts="0">
                  <div class="build-part-top">
                    <span class="badge badge-accent">PRO CABLING</span>
                    <span class="build-part-price">$49.00</span>
                  </div>
                  <strong class="build-part-title">Custom GX16 Aviator Sleeved Cable Extension Kit</strong>
                  <div class="build-part-chips">
                    <span>16AWG High Current</span>
                    <span>Braided Paracord</span>
                    <span>Stealth Cable Combs</span>
                  </div>
                  <div class="build-part-bottom">
                    <button class="btn btn-sm btn-outline build-select-btn">Add Cables</button>
                  </div>
                </div>

                <div class="build-part-card" data-category="extras" data-id="extra-6" data-name="Merino Wool XXL Acoustic Desk Mat" data-price="45.00" data-watts="0">
                  <div class="build-part-top">
                    <span class="badge badge-primary">DESK ERGONOMICS</span>
                    <span class="build-part-price">$45.00</span>
                  </div>
                  <strong class="build-part-title">Natural Merino Wool XXL Acoustic Desk Mat</strong>
                  <div class="build-part-chips">
                    <span>900 x 400mm Surface</span>
                    <span>Vibration Damping</span>
                    <span>Anti-Slip Cork Base</span>
                  </div>
                  <div class="build-part-bottom">
                    <button class="btn btn-sm btn-outline build-select-btn">Add Mat</button>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: STICKY BUILD SUMMARY & COMPATIBILITY --> */}
          <aside class="build-summary-sidebar" aria-label="System Build Summary">
            <div class="build-summary-card">
              
              <div class="build-summary-top">
                <div>
                  <h3 class="build-summary-title">Your Custom PC Build</h3>
                  <small class="build-summary-sub">All components verified</small>
                </div>
                <span class="badge badge-success" id="build-compat-badge">✓ 100% Compatible</span>
              </div>

              {/* Itemized List with Change/Remove Actions --> */}
              <div class="build-summary-items" id="build-summary-lines">
                {/* Dynamically updated by js/build-pc.js --> */}
              </div>

              <hr class="divider" style={{marginBlock: 'var(--space-4)'}}/>

              {/* Wattage Meter --> */}
              <div class="build-wattage-box">
                <div class="build-wattage-header">
                  <span>Estimated Peak System Load:</span>
                  <strong id="build-total-watts">415 Watts</strong>
                </div>
                <div class="build-wattage-bar">
                  <div class="build-wattage-fill" id="build-wattage-fill" style={{width: '48%'}}></div>
                </div>
                <small class="build-wattage-note" id="build-wattage-note">Recommended PSU: <strong>650W – 850W</strong> (Selected: 850W ✓)</small>
              </div>

              {/* Compatibility Verification Checklist --> */}
              <div class="build-compat-box" id="build-compat-checklist">
                <div class="build-compat-item match">✓ CPU and Motherboard socket match (AM5)</div>
                <div class="build-compat-item match">✓ DDR5 RAM generation supported</div>
                <div class="build-compat-item match">✓ Cooler AM5 mounting bracket verified</div>
                <div class="build-compat-item match">✓ GPU length fits case clearance (280mm &lt; 435mm)</div>
                <div class="build-compat-item match">✓ PSU capacity exceeds peak system wattage</div>
              </div>

              <hr class="divider" style={{marginBlock: 'var(--space-4)'}}/>

              {/* Performance Radar Meters --> */}
              <div class="build-performance-box">
                <div class="build-perf-heading">ESTIMATED WORKLOAD SCORES</div>
                <div class="build-perf-row">
                  <span>1440p / 4K Gaming:</span>
                  <strong>100 / 100</strong>
                </div>
                <div class="build-perf-row">
                  <span>3D Rendering & Blender:</span>
                  <strong>92 / 100</strong>
                </div>
                <div class="build-perf-row">
                  <span>Streaming & Video Editing:</span>
                  <strong>98 / 100</strong>
                </div>
              </div>

              <hr class="divider" style={{marginBlock: 'var(--space-4)'}}/>

              {/* Total Price & Actions --> */}
              <div class="build-summary-total-row">
                <span>Estimated Total:</span>
                <strong class="build-total-price" id="build-total-price-display">$1,943.00</strong>
              </div>

              <div class="build-summary-actions">
                <button class="btn btn-lg btn-primary btn-block" id="build-add-cart-btn">
                  <span>🛒 Add Complete Build to Cart</span>
                </button>
                <button class="btn btn-secondary btn-block" id="build-save-config-btn">
                  <span>💾 Save Build Configuration</span>
                </button>
              </div>

              <div class="build-guarantee-note">
                <small>🔒 Includes full manufacturer warranties, free insured shipping, and expert compatibility verification prior to dispatch.</small>
              </div>

            </div>
          </aside>

        </div>

      </div>
    </section>

    {/* 5. RECOMMENDED PRE-CONFIGURED BUILDS --> */}
    <section class="home-section" aria-label="Recommended Pre-Configured Builds">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Pre-Configured Hardware Builds</h2>
              <span class="home-section-eyebrow">TESTED & OPTIMIZED FOR POPULAR BUDGET TIERS</span>
            </div>
          </div>

          <div class="build-recommended-grid">
            
            <div class="build-rec-card">
              <div class="build-rec-badge">ESPORTS SWEET SPOT</div>
              <h3 class="build-rec-title">1080p Ultra Esports Rig</h3>
              <p class="build-rec-specs">Ryzen 5 7600 &bull; RX 7600 8GB &bull; 16GB DDR5 &bull; 1TB NVMe &bull; 650W PSU</p>
              <div class="build-rec-footer">
                <span class="build-rec-price">$699.00</span>
                <button class="btn btn-xs btn-outline load-rec-build" data-rec="699">Load Config</button>
              </div>
            </div>

            <div class="build-rec-card featured">
              <div class="build-rec-badge">MOST POPULAR</div>
              <h3 class="build-rec-title">1440p High FPS Gaming Rig</h3>
              <p class="build-rec-specs">Ryzen 7 7800X3D &bull; RTX 5070 12GB &bull; 32GB DDR5 &bull; 2TB Gen5 &bull; 850W PSU</p>
              <div class="build-rec-footer">
                <span class="build-rec-price">$1,663.00</span>
                <button class="btn btn-xs btn-primary load-rec-build" data-rec="1663">Current Load</button>
              </div>
            </div>

            <div class="build-rec-card">
              <div class="build-rec-badge">4K ENTHUSIAST</div>
              <h3 class="build-rec-title">4K Ultimate Battlestation</h3>
              <p class="build-rec-specs">Ryzen 9 9950X &bull; RTX 5080 16GB &bull; 64GB DDR5 &bull; 4TB Gen5 &bull; 1000W Platinum</p>
              <div class="build-rec-footer">
                <span class="build-rec-price">$2,683.00</span>
                <button class="btn btn-xs btn-outline load-rec-build" data-rec="2683">Load Config</button>
              </div>
            </div>

            <div class="build-rec-card">
              <div class="build-rec-badge">3D & CAD WORKSTATION</div>
              <h3 class="build-rec-title">Creator Studio Pro Rig</h3>
              <p class="build-rec-specs">Ryzen 9 9950X &bull; RTX 5080 16GB &bull; 64GB DDR5 7200 &bull; 4TB Gen5 &bull; 360mm AIO</p>
              <div class="build-rec-footer">
                <span class="build-rec-price">$2,842.00</span>
                <button class="btn btn-xs btn-outline load-rec-build" data-rec="2842">Load Config</button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    {/* 6. HARDWARE BUILD GUIDES --> */}
    <section class="home-section" aria-label="PC Building Guides">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Hardware Buyer & Builder Guides</h2>
              <span class="home-section-eyebrow">STEP-BY-STEP ADVICE FROM BENCHMARK LABS</span>
            </div>
            <a href="blog.html" class="home-view-all-link">Browse All Guides &rarr;</a>
          </div>

          <div class="home-guides-grid">
            <div class="home-guide-card">
              <div class="home-guide-img">
                <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&auto=format&fit=crop&q=80" alt="GPU Guide"/>
                <span class="home-guide-badge">GPU SIZING</span>
              </div>
              <div class="home-guide-body">
                <h3 class="home-guide-title">How to Size Your GPU: 1080p, 1440p & 4K Recommendations</h3>
                <p class="home-guide-excerpt">Understand VRAM buffer requirements and PCIe lane saturation for high-refresh gaming.</p>
              </div>
            </div>

            <div class="home-guide-card">
              <div class="home-guide-img">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80" alt="PSU Guide"/>
                <span class="home-guide-badge">POWER SPIKES</span>
              </div>
              <div class="home-guide-body">
                <h3 class="home-guide-title">Choosing a Power Supply: ATX 3.1 & 12V-2x6 Safety Standards</h3>
                <p class="home-guide-excerpt">Calculate transient loads and Gold vs. Platinum efficiency curves for long-term reliability.</p>
              </div>
            </div>

            <div class="home-guide-card">
              <div class="home-guide-img">
                <img src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=80" alt="Cooling Guide"/>
                <span class="home-guide-badge">THERMAL TUNING</span>
              </div>
              <div class="home-guide-body">
                <h3 class="home-guide-title">Air vs Liquid Cooling: What Does Your Processor Actually Need?</h3>
                <p class="home-guide-excerpt">Comparing dual-tower heatsinks with 360mm AIO radiators under sustained Blender rendering.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 7. PC BUILDER FAQ ACCORDION --> */}
    <section class="home-section" aria-label="Frequently Asked Questions">
      <div class="container">
        <div class="home-section-box">
          <div class="home-section-header">
            <div>
              <h2 class="home-section-title">Frequently Asked Questions</h2>
              <span class="home-section-eyebrow">COMMON PC CONFIGURATION QUESTIONS</span>
            </div>
          </div>

          <div class="build-faq-accordion" id="build-faq-accordion">
            
            <div class="build-faq-item">
              <button class="build-faq-question">
                <span>How does LUMEN guarantee 100% hardware compatibility?</span>
                <span class="build-faq-icon">+</span>
              </button>
              <div class="build-faq-answer">
                <p>Our compatibility engine cross-references physical CPU sockets (e.g. AM5, LGA1851), memory generations (DDR5 vs DDR4), PSU transient headroom, PCIe lane bifurcation, and physical chassis clearances for GPU lengths and radiator thicknesses.</p>
              </div>
            </div>

            <div class="build-faq-item">
              <button class="build-faq-question">
                <span>Can LUMEN assemble and test the PC for me before shipping?</span>
                <span class="build-faq-icon">+</span>
              </button>
              <div class="build-faq-answer">
                <p>Yes! When checking out with a complete build, you can select our optional "White-Glove Assembly & Stress Test" service ($79), which includes cable management, latest BIOS flashing, memory EXPO profile validation, and a 24-hour thermal burn-in.</p>
              </div>
            </div>

            <div class="build-faq-item">
              <button class="build-faq-question">
                <span>Can I save my build and finish selecting parts later?</span>
                <span class="build-faq-icon">+</span>
              </button>
              <div class="build-faq-answer">
                <p>Absolutely. Clicking "Save Build Configuration" stores your selected parts in your browser and your customer account profile for instant retrieval on any device.</p>
              </div>
            </div>

            <div class="build-faq-item">
              <button class="build-faq-question">
                <span>What warranty coverage comes with custom PC components?</span>
                <span class="build-faq-icon">+</span>
              </button>
              <div class="build-faq-answer">
                <p>Every individual part includes full official manufacturer warranty coverage (typically 3 years for CPUs & GPUs, 5 years for SSDs, and 10 years for PSUs). Additionally, LUMEN provides a 30-day hassle-free return and replacement policy.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

  </main>




    );
};

export default BuildPC;