const wishlist = {
  electronics: [
    {
      section: "FPV & Drones",
      name: "DJI O4 Air Unit Pro",
      retailer: "B&H Photo",
      price: "$229.00",
      note: "Lowest verified new price · in stock",
      description: "DJI's pro FPV camera and transmission system with 4K/120 recording and dual antennas.",
      image: "assets/images/01-dji-o4-pro.jpg",
      url: "https://www.bhphotovideo.com/c/product/1870780-REG/dji_cp_fp_00000233_01_o4_air_unit_pro.html",
      featured: true,
    },
    {
      name: "DJI Avata 2 Fly More Combo",
      retailer: "DJI USA",
      price: "$1,019.00",
      note: "Goggles 3 · RC Motion 3 · three batteries",
      description: "DJI's immersive Avata 2 FPV bundle with the charging hub, sling bag, and three-flight-battery setup.",
      image: "assets/images/02-dji-avata-2.jpg",
      url: "https://www.djiusa.com/products/dji-avata-2-fly-more-combo-three-batteries",
      featured: true,
    },
    {
      name: "DJI Avata / O3 Camera Chip",
      retailer: "Amazon",
      price: "$25.64",
      note: "Resolved from Amazon short link",
      description: "A Jakoly replacement gimbal camera chip for the original DJI Avata and O3 Air Unit.",
      image: "assets/images/18-avata-camera-chip.jpg",
      url: "https://www.amazon.com/dp/B0FMF556F1",
    },
    {
      id: "gopro-hero12-black",
      update: "New",
      name: "GoPro HERO12 Black",
      retailer: "GoPro",
      price: "Check price",
      verified: false,
      note: "5.3K60 video · HyperSmooth 6.0",
      description: "A waterproof action camera with HDR video and an included Enduro battery.",
      image: "assets/images/38-gopro-hero12.jpg",
      url: "https://gopro.com/en/us/shop/cameras/hero12-black/CHDHX-121-master.html",
    },
    {
      name: "F405 Wing Mini Flight Controller",
      retailer: "Amazon",
      price: "$125.99",
      note: "Resolved from Amazon short link",
      description: "A fixed-wing controller supporting INAV, ArduPilot, and VTOL RC aircraft builds.",
      image: "assets/images/19-f405-controller.jpg",
      url: "https://www.amazon.com/dp/B0FL1NJ9CC",
    },
    {
      name: "Gemini XR3 Dual-Band ELRS Receiver",
      retailer: "Amazon",
      price: "$35.99",
      note: "Resolved from Amazon short link",
      description: "A 915MHz / 2.4GHz diversity receiver for long-range FPV and RC applications.",
      image: "assets/images/20-gemini-receiver.jpg",
      url: "https://www.amazon.com/dp/B0HGDDB8BR",
    },
    {
      id: "flyfishrc-tool-kit",
      update: "New",
      name: "FlyFishRC 9-Piece Tool Kit",
      retailer: "FlyFishRC",
      price: "$23.99",
      note: "9-piece FPV tool kit · zip case",
      description: "A portable kit with hex drivers and a prop wrench for FPV repairs.",
      image: "assets/images/36-flyfish-tool-kit.jpg",
      url: "https://www.flyfishrc.com/en/product/FlyFishRC-Tool-Kit-9PCS",
    },
    {
      id: "ethix-heated-lipo-bag",
      update: "New",
      name: "ETHIX Heated Deluxe LiPo Bag V2",
      retailer: "Team BlackSheep",
      price: "$64.95",
      note: "Insulated battery bag · built-in heater",
      description: "A zippered FPV battery bag with a voltage display and a USB charging output.",
      image: "assets/images/37-ethix-bag.jpg",
      url: "https://www.team-blacksheep.com/products/prod:ethix_deluxe_bag",
    },
    {
      section: "Smart Home & LED Lighting",
      name: "Tapo S505D Matter Dimmer",
      retailer: "Amazon",
      price: "$12.99",
      note: "Single pole · neutral required",
      description: "A Matter-compatible smart dimmer with app, voice, timer, and schedule control.",
      image: "assets/images/12-tapo-dimmer.jpg",
      url: "https://www.amazon.com/dp/B0C2B8SP3W?th=1",
    },
    {
      name: "Tapo S505 Matter Light Switch",
      retailer: "Amazon",
      price: "$9.99",
      note: "Single pole · neutral required",
      description: "The non-dimming Matter switch for dependable smart control across major platforms.",
      image: "assets/images/13-tapo-switch.jpg",
      url: "https://www.amazon.com/dp/B0C2B6RSDX?th=1",
    },
    {
      name: "Tapo P125M Matter Smart Plug",
      retailer: "Amazon",
      price: "$7.99",
      note: "15A · 1,800W",
      description: "A compact Matter smart plug that works with Apple Home, Alexa, and Google Home.",
      image: "assets/images/14-tapo-plug.jpg",
      url: "https://www.amazon.com/dp/B0BNWGZ545?th=1",
    },
    {
      name: "Cable Matters Outlet Switches",
      retailer: "Amazon",
      price: "$8.49",
      note: "3-pack · grounded · ETL listed",
      description: "Simple illuminated on/off switches for controlling hard-to-reach plugs and lights.",
      image: "assets/images/10-outlet-switch.jpg",
      url: "https://www.amazon.com/dp/B07QKPBZX1",
    },
    {
      name: "GLEDOPTO ESP32 WLED Controller",
      retailer: "Amazon",
      price: "$24.99",
      note: "Wi-Fi · microphone · UART",
      description: "A WLED-ready controller for animated effects, app control, and music-reactive lighting.",
      image: "assets/images/09-wled-controller.jpg",
      url: "https://www.amazon.com/dp/B0D4Z4YG4H",
    },
    {
      name: "BTF-LIGHTING SK6812 RGBW Strip",
      retailer: "Amazon",
      price: "$43.34 ea.",
      note: "$173.36 for four 16.4-ft reels",
      description: "Individually addressable 12V RGB + natural-white LEDs for the full lighting run.",
      image: "assets/images/07-led-strip.jpg",
      url: "https://www.amazon.com/dp/B0DMS5RDQW?th=1",
      quantity: "65 ft · 4 reels",
    },
    {
      name: "300W Waterproof LED Driver",
      retailer: "Amazon",
      price: "$43.00",
      note: "12V · 25A · ETL listed",
      description: "An IP65 constant-voltage power supply sized for the addressable LED project.",
      image: "assets/images/08-led-driver.jpg",
      url: "https://www.amazon.com/dp/B0CSC62CRV?th=1",
    },
    {
      name: "Muzata Spotless LED Channels",
      retailer: "Amazon",
      price: "$49.99 ea.",
      note: "$99.98 for two 10-packs",
      description: "Aluminum channels with milky diffusers for a clean, continuous line of light.",
      image: "assets/images/11-muzata-channel.jpg",
      url: "https://www.amazon.com/dp/B08NFPWT6J?th=1",
      quantity: "2 × 10-pack",
    },
    {
      section: "Fanttik Tools",
      name: "Fanttik F2 PRO Rotary Tool",
      retailer: "Amazon",
      price: "$59.99",
      note: "5-speed cordless kit",
      description: "A detail-focused rotary tool for sanding and finishing 3D prints and small projects.",
      image: "assets/images/15-fanttik-f2.jpg",
      url: "https://www.amazon.com/dp/B0DRXRH9DQ?th=1",
    },
    {
      name: "Fanttik K2 Nano Mini Drill",
      retailer: "Amazon",
      price: "$55.99",
      note: "Precision cordless rotary kit",
      description: "A pocket-size electric drill and rotary tool for delicate, controlled maker work.",
      image: "assets/images/16-fanttik-k2.jpg",
      url: "https://www.amazon.com/dp/B0FB35L9XG",
    },
    {
      name: "Fanttik S1 APEX Electric Screwdriver",
      retailer: "Amazon",
      price: "$75.99",
      note: "Black Friday deal · 20 S2 bits",
      description: "A pivot-handle cordless screwdriver with eight torque settings, two speeds, and a live screen display.",
      image: "assets/images/17-fanttik-s1-apex.jpg",
      url: "https://www.amazon.com/dp/B0D476QHKM",
    },
    {
      name: "Fanttik Pix 3 Master Detail Sander",
      retailer: "Amazon",
      price: "$79.99",
      note: "3 speeds · up to 6,000 strokes per minute",
      description: "A cordless pen-style detail sander for finishing 3D prints and working into tight corners on models.",
      image: "assets/images/31-fanttik-pix-3.jpg",
      url: "https://www.amazon.com/dp/B0H6K8SSF1?smid=A30MIYRTO6RN4I&psc=1",
    },
    {
      name: "Fanttik H3 Master Cordless Heat Gun",
      retailer: "Amazon",
      price: "$69.99",
      note: "70 W max · 5 heat levels · 3 airflow settings",
      description: "A compact cordless heat gun with an LED display for heat-shrink tubing, 3D prints, and small crafts.",
      image: "assets/images/32-fanttik-h3.jpg",
      url: "https://www.amazon.com/dp/B0H8XY1M5B?smid=A30MIYRTO6RN4I&psc=1",
    },
    {
      id: "fanttik-v8-apex",
      update: "New",
      name: "Fanttik Slim V8 APEX Cordless Vacuum",
      retailer: "Amazon",
      price: "$75.99",
      note: "Black · 19 kPa · USB-C charging",
      description: "A compact cordless vacuum and air duster for cars, desks, and keyboards.",
      image: "assets/images/33-fanttik-v8.jpg",
      url: "https://www.amazon.com/dp/B0CQYTNNW7?th=1",
    },
    {
      id: "fanttik-a10-pro",
      update: "New",
      name: "Fanttik A10 Pro Laser Tape Measure",
      retailer: "Amazon",
      price: "$89.99",
      note: "165 ft laser range · 9.8 ft tape",
      description: "A rechargeable laser distance meter and digital tape measure in one tool.",
      image: "assets/images/34-fanttik-a10.jpg",
      url: "https://www.amazon.com/dp/B0F8VQVS28",
    },
    {
      id: "fanttik-c11-ultra",
      update: "New",
      name: "Fanttik C11 Ultra Electric Cardboard Cutter",
      retailer: "Amazon",
      price: "$99.99",
      note: "BowGuide 2.0 · rotary blade",
      description: "A cordless rotary cutter for breaking down boxes and cutting cardboard for crafts.",
      image: "assets/images/35-fanttik-c11.jpg",
      url: "https://www.amazon.com/dp/B0HF84BGW1",
    },
    {
      section: "3D Printing & Workshop",
      name: "Bambu Lab X2D",
      retailer: "Bambu Lab",
      price: "$589.00",
      note: "Black Friday sale · normally $649",
      description: "A dual-nozzle enclosed 3D printer with active chamber heating, AI monitoring, and a 256 × 256 × 260mm build volume.",
      image: "assets/images/30-bambu-x2d.jpg",
      url: "https://us.store.bambulab.com/products/x2d?id=720069852747550724",
      featured: true,
    },
    {
      name: "RF4-H2 1000W Hot-Air Rework Station",
      retailer: "AliExpress",
      price: "Check price",
      note: "Requested listing · price varies",
      description: "A digital-display 1000W hot-air station for fast desoldering, BGA rework, and PCB chip repair.",
      image: "assets/images/24-hot-air-rf4-h2.jpg",
      url: "https://www.aliexpress.us/item/3256808694029610.html",
      verified: false,
    },
    {
      name: "Smart Soldering Preheat Plate",
      retailer: "VXB",
      price: "$88.88",
      note: "100 × 100mm · 110V · 350W",
      description: "A compact digital hot plate for PCB preheating, SMD work, and careful electronics repair.",
      image: "assets/images/05-hot-plate.jpg",
      url: "https://vxb.com/products/smart-preheat-soldering-hot-plate-with-digital-led?variant=48170904486123",
    },
    {
      name: "Soldering Tip Storage Box",
      retailer: "Amazon",
      price: "$13.39",
      note: "16-hole compact organizer",
      description: "A neat aluminum holder for soldering tips and the tiny tools that otherwise disappear.",
      image: "assets/images/03-tip-holder.jpg",
      url: "https://www.amazon.com/dp/B0FBSCG1B3",
    },
    {
      name: "AWithZ 11,500W Spot Welder",
      retailer: "Amazon",
      price: "$41.59",
      note: "Amazon Overall Pick",
      description: "A 100-level adjustable battery spot welder with foot control and dual-pulse output.",
      image: "assets/images/06-spot-welder.jpg",
      url: "https://www.amazon.com/dp/B0FGP1C7RG",
    },
    {
      section: "PC & Desk Setup",
      id: "nzxt-n7-b550",
      name: "NZXT N7 B550 · Matte White",
      retailer: "Memory4Less",
      price: "$400.67",
      note: "Refurbished · N7-B55XT-W1",
      description: "The white AM4 ATX motherboard requested for an AMD Ryzen build, with B550, DDR4, Wi-Fi 6E, and its full metal cover.",
      image: "assets/images/25-nzxt-n7-b550.jpg",
      url: "https://www.memory4less.com/nzxt-computer-system-board-n7-b55xt-w1",
    },
    {
      name: "Corsair FRAME 4000D WOOD RS",
      retailer: "Corsair",
      price: "$99.99",
      note: "White/Oak · sale price",
      description: "A modular airflow-focused mid-tower with a real oak front panel, tempered glass, and four RS120 PWM fans.",
      image: "assets/images/26-corsair-frame-4000d.png",
      url: "https://www.corsair.com/us/en/p/pc-cases/cc-9011341-ww/frame-4000d-wood-rs-modular-mid-tower-pc-case-white-oak-cc-9011341-ww",
    },
    {
      name: "BenQ ScreenBar Halo 2",
      retailer: "Amazon",
      price: "$169.15",
      note: "Black Friday deal · wireless controller",
      description: "A glare-free front and back monitor light with motion sensing, auto-dimming, and adjustable color temperature.",
      image: "assets/images/27-benq-screenbar-halo-2.jpg",
      url: "https://www.amazon.com/dp/B0DK59YKRS",
    },
    {
      name: "JSJT Black & White XDA Keycaps",
      retailer: "Amazon",
      price: "$37.99",
      note: "126-key PBT dye-sub set",
      description: "A minimalist black-and-white XDA-profile keycap set for US/ISO layouts and Cherry MX-style switches.",
      image: "assets/images/28-jsjt-keycaps.jpg",
      url: "https://www.amazon.com/dp/B0BJ2FN41R?th=1",
    },
    {
      section: "Gaming & Home Theater",
      name: "Xbox Series X · 1TB",
      retailer: "Xbox",
      price: "$799.99",
      note: "Disc drive · Carbon Black",
      description: "The flagship Series console with a 1TB SSD, true 4K gaming, a UHD Blu-ray drive, and performance up to 120 FPS.",
      image: "assets/images/18-xbox-series-x.png",
      url: "https://www.xbox.com/en-US/consoles/xbox-series-x",
    },
    {
      name: "Call of Duty: Modern Warfare 4",
      retailer: "Steam",
      price: "$59.49",
      note: "15% off · Standard Edition for PC",
      description: "The newest Call of Duty release on Steam, with Campaign, Multiplayer, online co-op, and DMZ.",
      image: "assets/images/29-cod-mw4.jpg",
      url: "https://store.steampowered.com/app/4435490/Call_of_Duty_Modern_Warfare_4/",
    },
    {
      name: "LG 48-inch B6 OLED TV",
      retailer: "Best Buy",
      price: "$599.99",
      note: "Holiday deal · save $600",
      description: "A 2026 OLED with perfect blacks, Dolby Vision, and gaming support up to 165Hz.",
      image: "assets/images/21-lg-oled.webp",
      url: "https://www.bestbuy.com/product/lg-48-class-b6-oled-ai-4k-smart-webos-tv-with-perfect-black-vivid-color-and-magic-remote-2026/JJ8VPZZCTJ/sku/6679051",
    },
    {
      name: "Apple TV 4K · 4th generation",
      retailer: "Apple",
      price: "$299.00",
      note: "Latest 2026 model",
      description: "Apple's newest 4K streaming box with Siri AI, hands-free control, and smart-home integration.",
      image: "assets/images/22-apple-tv.png",
      url: "https://www.apple.com/apple-tv-4k/",
    },
  ],
  clothes: [
    {
      name: "StarlineWorld White-Blue Long Sleeve",
      retailer: "StarlineWorld",
      price: "$44.98",
      note: "White/Blue · size M",
      description: "The blue-print riding shirt from the birthday list in the requested medium size.",
      image: "assets/images/clothes-01-starline.jpg",
      url: "https://starlineworld.co/products/white-short-sleeve-blue-print-copy",
      featured: true,
    },
    {
      name: "JNCO Twin Cannon 26-inch Jeans · Antique",
      retailer: "JNCO",
      price: "$105.00",
      note: "Blue antique · 32W × 34L",
      description: "Classic ultra-wide Twin Cannon denim in the antique blue wash and requested measurements.",
      image: "assets/images/clothes-02-jnco-antique.jpg",
      url: "https://jnco.com/products/101-twin-cannon-26-antique?variant=42324519485623",
      featured: true,
    },
    {
      name: "JNCO Twin Cannon 26-inch Jeans · Natural",
      retailer: "JNCO",
      price: "$105.00",
      note: "Natural white · 32W × 34L",
      description: "The same oversized Twin Cannon silhouette in the clean natural-white denim colorway.",
      image: "assets/images/clothes-03-jnco-natural.jpg",
      url: "https://jnco.com/products/101-twin-cannon-26-natural?variant=43270094094519",
    },
    {
      name: "Bareline Stone Wash Denim V2",
      retailer: "Bareline",
      price: "$56.99",
      note: "Black stone wash · size 32",
      description: "Wide black stone-wash denim with the relaxed, vintage-inspired shape from the birthday list.",
      image: "assets/images/clothes-04-bareline-stone.webp",
      url: "https://bareline.com/products/stone-wash-denim-v2",
    },
    {
      name: "AC × GLOE Grey Wide-Leg Jeans V3",
      retailer: "Gloe Product",
      price: "$90.00",
      note: "Grey · size M · last indexed price",
      description: "Limited-edition grey wide-leg denim with oversized patch pockets, contrast stitching, and embroidered graphics.",
      image: "assets/images/clothes-05-gloe-grey.png",
      url: "https://gloeproduct.com/products/ac-x-gloe-grey-wide-leg-jeans-v3",
      verified: false,
      status: "Listing unavailable",
    },
    {
      name: "Bareline Woodland Camo Denim",
      retailer: "Bareline",
      price: "$56.99",
      note: "Woodland camo · size 32",
      description: "Baggy woodland-camouflage denim with the bold streetwear proportions requested in the document.",
      image: "assets/images/clothes-06-bareline-camo.webp",
      url: "https://bareline.com/products/woodland-camo-denim",
    },
    {
      name: "Berlinc Raw Japanese Denim Jeans",
      retailer: "Berlinc",
      price: "Check price",
      note: "Raw denim · size 32",
      description: "A dark raw Japanese-denim pair selected for its structured finish and clean wide-leg look.",
      image: "assets/images/clothes-07-berlinc.png",
      url: "https://berlinc.co/products/raw-japanese-denim-jeans",
      verified: false,
    },
    {
      name: "Lucid Blanks 600 GSM Zip-Up Hoodie",
      retailer: "Lucid Blanks",
      price: "$56.00",
      note: "Black · size M",
      description: "An extra-heavy 600 GSM black zip-up hoodie with a clean blank finish and substantial structure.",
      image: "assets/images/clothes-08-lucid-zip.png",
      url: "https://lucidblanks.com/products/600-gsm-black-zip-up-hoodie",
    },
    {
      name: "Hollister Boxy Hoodie",
      retailer: "Hollister",
      price: "$44.95",
      note: "Black · size M",
      description: "A soft fleece hoodie with a relaxed boxy fit, pouch pocket, and the requested black colorway.",
      image: "assets/images/clothes-09-hollister.jpg",
      url: "https://www.hollisterco.com/shop/us/p/boxy-hoodie-57373823?seq=65",
    },
    {
      name: "Lucid Blanks 600 GSM Core Hoodie",
      retailer: "Lucid Blanks",
      price: "$56.00",
      note: "Heather Grey · size M",
      description: "A heavyweight heather-grey pullover hoodie built from Lucid Blanks' structured 600 GSM fleece.",
      image: "assets/images/clothes-10-lucid-grey.png",
      url: "https://lucidblanks.com/products/600-gsm-heather-grey-core-hoodie",
    },
    {
      name: "Lucid Blanks 600 GSM Quarter Zip",
      retailer: "Lucid Blanks",
      price: "$49.00",
      note: "Heather Grey · size M",
      description: "The heather-grey version of Lucid's heavyweight quarter-zip sweatshirt in the requested medium.",
      image: "assets/images/clothes-11-lucid-grey-quarter.png",
      url: "https://lucidblanks.com/products/600-gsm-black-quarter-zip-sweatshirt-copy",
    },
    {
      name: "Lucid Blanks 600 GSM Quarter Zip",
      retailer: "Lucid Blanks",
      price: "$49.00",
      note: "Black · size M",
      description: "The black version of the structured 600 GSM quarter-zip sweatshirt in the requested medium.",
      image: "assets/images/clothes-12-lucid-black-quarter.png",
      url: "https://lucidblanks.com/products/600-gsm-black-quarter-zip-sweatshirt",
    },
    {
      name: "Quince Organic Cotton Ribbed Quarter Zip",
      retailer: "Quince",
      price: "$62.00",
      note: "Navy · size M",
      description: "A navy ribbed quarter-zip sweater made from 100% organic cotton for a softer, more refined layer.",
      image: "assets/images/clothes-13-quince.webp",
      url: "https://www.quince.com/men/mens-100-organic-cotton-ribbed-stitch-quarter-zip-sweater?color=navy&size=m",
    },
  ],
  soccer: [
    {
      name: "SELECT Club Soccer Ball Team Pack",
      retailer: "Amazon",
      price: "$285.00",
      note: "8 size-5 balls · duffle bag · hand pump",
      description: "Eight white-and-blue V26 SELECT Club training balls with a matching team duffle and hand pump.",
      image: "assets/images/soccer-01-select-team-pack.jpg",
      url: "https://www.amazon.com/dp/B0H1696KZK?th=1",
      featured: true,
    },
    {
      name: "Mizuno Morelia Neo IV Beta Elite AG",
      retailer: "Mizuno USA",
      price: "$200.00",
      note: "White/Black (0090) · red heel · artificial grass",
      description: "The exact white-and-black K-leather pair with the red heel, built for a flexible barefoot feel and grip on artificial grass.",
      image: "assets/images/soccer-02-mizuno-morelia-white-black.webp",
      url: "https://usa.mizuno.com/soccer-morelia-neo-iv-beta-elite-ag",
      featured: true,
    },
    {
      id: "strikesphere-soccerbot",
      name: "StrikeSphere SoccerBot 2.0",
      retailer: "DICK’S Sporting Goods",
      price: "$59.99",
      note: "LED ball · 3 speeds · multiplayer mode",
      description: "An indoor soccer trainer that tracks the ball and tries to tackle it while you practice dribbling.",
      image: "assets/images/soccer-10-soccerbot.webp",
      url: "https://www.dickssportinggoods.com/p/strikesphere-soccerbot-2-0-26strusoccs8mwhfytrpi/26strusoccs8mwhfytrpi",
      status: "Price at Public Lands",
    },
    {
      name: "adidas UEFA Champions League Competition Ball",
      retailer: "Amazon",
      price: "$74.98",
      note: "2026/27 design · size 5",
      description: "The thermally bonded Competition-level UEFA Champions League ball in the official white multicolor design.",
      image: "assets/images/soccer-03-ucl-ball.jpg",
      url: "https://www.amazon.com/dp/B0FY7BLP92",
    },
    {
      name: "MediCaptain MiniGuards",
      retailer: "Amazon",
      price: "$12.10",
      note: "Black Friday deal · white · 3.9 × 2.4in",
      description: "Ultra-light miniature shin guards designed for a low-profile fit and unrestricted movement on the pitch.",
      image: "assets/images/soccer-04-miniguards.jpg",
      url: "https://www.amazon.com/dp/B0CNY1YPTG",
    },
    {
      name: "adidas Trionda Finals Pro Official Match Ball",
      retailer: "adidas",
      price: "$119.00",
      note: "2026 Finals edition · FIFA Quality Pro · was $170",
      description: "The black-and-gold ball created for the decisive 2026 World Cup matches, with a thermally bonded seamless shell and match-grade textured surface.",
      image: "assets/images/soccer-05-trionda-finals-pro.png",
      url: "https://www.adidas.com/us/fifa-world-cup-26-trionda-finals-pro-ball/JY8928.html",
      featured: true,
      status: "Currently sold out",
    },
    {
      name: "adidas Al Rihla Pro Match Ball",
      retailer: "VAULUXE via Shop",
      price: "$66.99",
      note: "Qatar 2022 · size 5 · seller-listed Pro model",
      description: "The requested 2022 World Cup Al Rihla Pro listing, with the thermally bonded shell and distinctive multicolor SpeedShell design.",
      image: "assets/images/soccer-06-al-rihla-shop.jpg",
      url: "https://shop.com/products/16029243736433?variantId=67588420075889",
    },
    {
      name: "adidas Trionda Pro Official Match Ball",
      retailer: "DICK'S Sporting Goods",
      price: "$85.00",
      note: "FIFA World Cup 2026 · size 5 · was $170",
      description: "The regular tournament Trionda Pro match ball, with a thermally bonded seamless build, match-grade texture, and FIFA Quality Pro certification.",
      image: "assets/images/soccer-07-trionda-pro.jpg",
      url: "https://www.dickssportinggoods.com/p/adidas-fifa-world-cup-2026-trionda-pro-official-match-ball-25adiusoccwc26prxxfca/25adiusoccwc26prxxfca?sku=26969006",
      featured: true,
    },
    {
      name: "TRUSOX 3.0 Thin Crew Socks · White",
      retailer: "Soccer.com",
      price: "$54.99",
      note: "Medium · White/Black · check stock",
      description: "Thin crew grip socks with a white base and black grip accents.",
      image: "assets/images/soccer-08-trusox-white.jpg",
      url: "https://www.soccer.com/shop/details/trusox-3-0-thin-crew-socks_A1051299?sku=8123517",
    },
    {
      name: "TRUSOX 3.0 Thin Crew Socks · Black",
      retailer: "Soccer.com",
      price: "$54.99",
      note: "Medium · Black/White · check stock",
      description: "Thin crew grip socks with a black base and white grip accents.",
      image: "assets/images/soccer-09-trusox-black.jpg",
      url: "https://www.soccer.com/shop/details/trusox-3-0-thin-crew-socks_A1051299",
    },
  ],
  misc: [
    {
      name: "Boys’ PSD Smile Boxer Briefs · 3-Pack",
      retailer: "SCHEELS",
      price: "$28.50",
      note: "Youth Large · Smile Squad",
      description: "Three pairs of youth boxer briefs in the Smile Squad print assortment.",
      image: "assets/images/misc-01-psd-smile.jpg",
      url: "https://www.scheels.com/p/19654741610",
      status: "Check Large availability",
    },
    {
      name: "Boys’ PSD Skate Kings Boxer Briefs · 3-Pack",
      retailer: "SCHEELS",
      price: "$28.50",
      note: "Youth Large · Skate Kings",
      description: "Three pairs of youth boxer briefs in the Skate Kings print assortment.",
      image: "assets/images/misc-02-psd-skate.jpg",
      url: "https://www.scheels.com/p/19654749170",
    },
    {
      name: "Nike Everyday Elevated Crew Socks · 6 Pairs",
      retailer: "Nike",
      price: "$30.00",
      note: "Large · White · men’s 9.5–12 / women’s 11–13.5",
      description: "Six pairs of white crew socks with arch support and cushioning at the heel and forefoot.",
      image: "assets/images/misc-03-nike-crew.png",
      url: "https://www.nike.com/t/everyday-elevated-crew-socks-6-pairs-EwxlDaS9/HQ8021-901",
    },
  ],
};

const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const tabs = [...document.querySelectorAll(".tab")];
const panel = document.querySelector("#panel");
const summary = document.querySelector("#category-summary");
const updatesList = document.querySelector("#wishlist-updates");
const updatesDialog = document.querySelector("#updates-dialog");
const dialogUpdatesList = document.querySelector("#updates-dialog-list");
const openUpdatesLink = document.querySelector("#open-updates");
const linkedProducts = Object.entries(wishlist).flatMap(([category, products]) =>
  products.filter(({ id }) => id).map((product) => ({ category, product }))
);
const updates = linkedProducts.filter(({ product }) => product.update);
const updatesStorageKey = "christmas-wishlist:seen-updates";
const updatesVersion = JSON.stringify(updates);

function productCard(product, index, headingTag) {
  const anchor = product.id ? ` id="${product.id}" tabindex="-1"` : "";
  const featuredClass = product.featured ? " featured" : "";
  const priceStatus = product.status || (product.verified === false ? "Price unverified" : "Price verified");
  const verificationClass = product.verified === false ? "verified unverified" : "verified";
  const quantity = product.quantity
    ? `<span class="quantity-badge">${product.quantity}</span>`
    : "";

  return `
    <article${anchor} class="product-card${featuredClass}" style="transition-delay: ${Math.min(index * 35, 280)}ms">
      <div class="product-media">
        <span class="rank">${String(index + 1).padStart(2, "0")}</span>
        ${quantity}
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async" />
      </div>
      <div class="product-body">
        <div class="product-kicker">
          <span>${product.retailer}</span>
          <span class="${verificationClass}">${priceStatus}</span>
        </div>
        <${headingTag}>${product.name}</${headingTag}>
        <p class="product-description">${product.description}</p>
        <div class="card-footer">
          <div>
            <span class="price">${product.price}</span>
            <span class="price-note">${product.note}</span>
          </div>
          <a class="shop-link" href="${product.url}" target="_blank" rel="noopener noreferrer" aria-label="Shop ${product.name} at ${product.retailer}">Shop</a>
        </div>
      </div>
    </article>`;
}

function renderCategory(category) {
  const products = wishlist[category];
  const label = category[0].toUpperCase() + category.slice(1);
  const activeTab = tabs.find((tab) => tab.dataset.category === category);

  tabs.forEach((tab) => {
    const isActive = tab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  panel.setAttribute("aria-labelledby", activeTab.id);
  summary.textContent = products.length
    ? `${products.length} ${label.toLowerCase()} selected`
    : `${label} is ready for future entries`;

  const headingTag = category === "electronics" ? "h4" : "h3";
  productGrid.innerHTML = products.map((product, index) => {
    const sectionHeading = product.section
      ? `<h3 class="product-section-title">${product.section}</h3>`
      : "";
    return sectionHeading + productCard(product, index, headingTag);
  }).join("");
  productGrid.hidden = products.length === 0;
  emptyState.hidden = products.length !== 0;

  requestAnimationFrame(() => {
    document.querySelectorAll(".product-card").forEach((card) => card.classList.add("is-visible"));
  });
}

tabs.forEach((tab, tabIndex) => {
  tab.addEventListener("click", () => renderCategory(tab.dataset.category));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = tabIndex;
    if (event.key === "ArrowRight") nextIndex = (tabIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (tabIndex - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    tabs[nextIndex].focus();
    renderCategory(tabs[nextIndex].dataset.category);
  });
});

function openUpdatedProduct(hash) {
  const update = linkedProducts.find(({ product }) => hash === `#${product.id}`);
  if (!update) return;

  const { category, product } = update;
  if (panel.getAttribute("aria-labelledby") !== `tab-${category}`) {
    renderCategory(category);
  }
  const card = document.getElementById(product.id);
  card.focus({ preventScroll: true });
  card.scrollIntoView({ block: "start" });
}

const updatesMarkup = updates.map(({ product }) => `
  <li>
    <span class="update-label">${product.update}</span>
    <a href="#${product.id}">${product.name}</a>
  </li>`).join("");
updatesList.innerHTML = updatesMarkup;
dialogUpdatesList.innerHTML = updatesMarkup;

updatesList.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link?.hash === window.location.hash) openUpdatedProduct(link.hash);
});

dialogUpdatesList.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  updatesDialog.close();
  if (link.hash === window.location.hash) {
    event.preventDefault();
    openUpdatedProduct(link.hash);
  }
});

openUpdatesLink.addEventListener("click", (event) => {
  if (!updates.length || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  updatesDialog.showModal();
});

updatesDialog.addEventListener("close", () => {
  try {
    localStorage.setItem(updatesStorageKey, updatesVersion);
  } catch {
    // The popup still works when browser storage is unavailable.
  }
});

window.addEventListener("hashchange", () => openUpdatedProduct(window.location.hash));
renderCategory("electronics");
openUpdatedProduct(window.location.hash);

let hasSeenUpdates = false;
try {
  hasSeenUpdates = localStorage.getItem(updatesStorageKey) === updatesVersion;
} catch {
  // Visitors can dismiss the popup for the current page view.
}

if (updates.length && !hasSeenUpdates) updatesDialog.showModal();
