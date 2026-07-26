export interface Brand {
  id: string;
  name: string;
  origin: string;
  est: number;
  story: string;
}

export const BRANDS: Brand[] = [
  {
    id: 'gentle-monster',
    name: 'Gentle Monster',
    origin: 'Seoul, South Korea',
    est: 2011,
    story: 'Established in Seoul in 2011, Gentle Monster is a high-end luxury fashion eyewear brand famed for its radical, experimental shapes, avant-garde styling, and theatrical showroom experiences.'
  },
  {
    id: 'chanel',
    name: 'Chanel',
    origin: 'Paris, France',
    est: 1910,
    story: 'Undeniably feminine and classic. Chanel eyewear incorporates iconic brand details including quilted acetate, interwoven leather chains, CC logo medallions, and delicate glass pearls, handcrafted in northern Italy.'
  },
  {
    id: 'louis-vuitton',
    name: 'Louis Vuitton',
    origin: 'Paris, France',
    est: 1854,
    story: 'Rooted in the spirit of luxury travel, Louis Vuitton eyewear is characterized by modern architectural shapes, handcrafted bio-acetate, and delicate engravings of the legendary Monogram flowers and Damier canvas accents.'
  },
  {
    id: 're',
    name: 'Randolph Engineering',
    origin: 'Massachusetts, USA',
    est: 1972,
    story: 'Randolph Engineering produces battle-tested aviation sunglasses engineered for the U.S. military, featuring indestructible solder joints, bayonet temples, and precision optical clarity.'
  },
  {
    id: 'celine',
    name: 'Celine',
    origin: 'Paris, France',
    est: 1945,
    story: 'Representing French neo-bourgeois style, Celine eyewear is famous for its thick, premium hand-polished acetate, iconic chunky square profiles, and classic triple-dot rivets, radiating an effortless, casual glamour.'
  },
  {
    id: 'persol',
    name: 'Persol',
    origin: 'Turin, Italy',
    est: 1917,
    story: 'Established in Turin in 1917, Persol is a legendary brand known for the Meflecto flexible stem system, the iconic silver arrow hinge, and its association with timeless silver-screen cinematic icons.'
  },
  {
    id: 'cartier',
    name: 'Cartier',
    origin: 'Paris, France',
    est: 1847,
    story: 'Established in Paris in 1847, Cartier is regarded as one of the most prestigious luxury brands in the world. Its eyewear collection represents the pinnacle of jewelry-making craftsmanship, featuring signature details like the C de Cartier, Panthère motifs, and 24-karat gold-plated finishes.'
  },
  {
    id: 'versace',
    name: 'Versace',
    origin: 'Milan, Italy',
    est: 1978,
    story: 'Unapologetically opulent and glamorous. Versace eyewear is a celebration of high-contrast gold, featuring the iconic 3D Medusa Head medallion, baroque scrollwork, and thick, striking acetate temples.'
  },
  {
    id: 'carrera',
    name: 'Carrera',
    origin: 'Vienna, Austria',
    est: 1956,
    story: 'Born from racing heritage in 1956, Carrera eyewear represents daring lifestyle, sporty aesthetics, and innovative material technology like Optyl, designed for adventurers and racers.'
  },
  {
    id: 'dior',
    name: 'Dior',
    origin: 'Paris, France',
    est: 1946,
    story: 'A legendary name in haute couture. Dior eyewear blends structured metallic elegance with sophisticated vintage silhouettes, using premium materials like lightweight optyl and precious metal finishes.'
  },
  {
    id: 'burberry',
    name: 'Burberry',
    origin: 'London, UK',
    est: 1856,
    story: 'Blending traditional British tailoring with modern London street style. Burberry eyewear features classic structures highlighted by the world-famous Vintage House Check tartan printed on the inner temples.'
  },
  {
    id: 'gucci',
    name: 'Gucci',
    origin: 'Florence, Italy',
    est: 1921,
    story: 'Founded in Florence in 1921, Gucci is a global icon of eclectic, bold Italian high fashion. Its eyewear designs seamlessly merge historical codes—like the horsebit, interlocking G, and classic web stripes—with contemporary, oversized silhouettes.'
  },
  {
    id: 'porsche',
    name: 'Porsche',
    origin: 'Stuttgart, Germany',
    est: 1972,
    story: 'Porsche Design eyewear represents German engineering excellence. Renowned for titanium aviators, interchangeable lenses, and sleek industrial designs that focus on absolute utility and premium luxury.'
  },
  {
    id: 'maybach',
    name: 'Maybach Eyewear',
    origin: 'Stuttgart, Germany',
    est: 1909,
    story: 'The absolute pinnacle of automotive luxury translated into eyewear. Hand-sculpted in Germany using precious metals like 18k gold, platinum, fine wood inlays, and genuine water buffalo horn.'
  },
  {
    id: 'ecs',
    name: 'ECS',
    origin: 'Tokyo, Japan',
    est: 2018,
    story: 'ECS (Elite Craft Studio) is a Japanese minimalist brand emphasizing pure surgical stainless steel, screwless hinges, and ultra-high transition lenses engineered in Tokyo.'
  },
  {
    id: 'rayban',
    name: 'Ray-Ban',
    origin: 'Rochester, USA',
    est: 1937,
    story: 'The undisputed pioneer of pop-culture eyewear. Ray-Ban has defined classic shapes since 1937, with the legendary Wayfarer, Aviator, and Clubmaster styles gracing history.'
  },
  {
    id: 'fendi',
    name: 'Fendi',
    origin: 'Rome, Italy',
    est: 1925,
    story: 'A playful Roman jeweler of high fashion. Fendi eyewear showcases bold geometric shapes, micro-engraved FF logos, and eccentric lens prints that capture the brand’s vibrant, luxurious, and artistic essence.'
  },
  {
    id: 'polarized',
    name: 'Polarized',
    origin: 'Geneva, Switzerland',
    est: 2015,
    story: 'Polarized is a specialized Swiss performance brand dedicated to advanced anti-glare technology, ocean-grade anti-salt lens coatings, and robust composite frames for sailors and skiers.'
  },
  {
    id: 'rayban-p',
    name: 'Rayban-P',
    origin: 'Rochester, USA',
    est: 1940,
    story: 'Rayban-P (Premium Polarized) is the professional grade line from Ray-Ban, incorporating their signature G-15 glass polarized lenses, high-contrast tints, and heavy-duty frame reinforcement.'
  },
  {
    id: 'porsche-light',
    name: 'Porsche-light',
    origin: 'Stuttgart, Germany',
    est: 1995,
    story: 'The ultra-lightweight luxury racing division of Porsche Design. Each frame weighs less than 8 grams, crafted with beta-titanium wires and ultra-thin shock-absorbing lenses.'
  },
  {
    id: 'luoweite',
    name: 'Luoweite',
    origin: 'Madrid, Spain',
    est: 1982,
    story: 'Luoweite represents fine Iberian craftsmanship, bringing organic, hand-sculpted curves, high-density cellulose acetate, and rich warm tones reminiscent of the Mediterranean coastline.'
  },
  {
    id: 'balenciaga',
    name: 'Balenciaga',
    origin: 'Paris, France',
    est: 1919,
    story: 'Pioneering sculptural, subversive fashion since 1919. Balenciaga eyewear is defined by radical silhouettes, futuristic wraparound shields, exaggerated cat-eyes, and bold logo temple detailing.'
  },
  {
    id: 'chilli-beans',
    name: 'Chilli Beans',
    origin: 'São Paulo, Brazil',
    est: 1997,
    story: 'Founded in São Paulo in 1997, Chilli Beans is Latin America\'s premier fast-fashion eyewear powerhouse, known for its vibrant street style, eccentric shapes, and creative pop-culture collaborations.'
  },
  {
    id: 'diokiw',
    name: 'DioKiw',
    origin: 'Milan, Italy',
    est: 2016,
    story: 'DioKiw merges contemporary Italian streetwear aesthetic with ultra-durable composite optics, crafting lightweight oversized geometric frames tailored for dynamic urban lifestyles.'
  },
  {
    id: 'generic',
    name: 'Generic',
    origin: 'Global Atelier',
    est: 2010,
    story: 'Unbranded purity and timeless minimalist utility. Generic eyewear focuses on clean classic geometric shapes, high-grade universal UV protection, and lightweight comfortable everyday frames.'
  },
  {
    id: 'giovanni-bros',
    name: 'Giovanni Bros',
    origin: 'Florence, Italy',
    est: 1985,
    story: 'Crafted in Florence, Giovanni Bros specializes in traditional Italian optical tailoring, featuring hand-carved acetate frames, vintage keyhole bridges, and rich tortoiseshell finishes.'
  },
  {
    id: 'guess',
    name: 'Guess',
    origin: 'Los Angeles, USA',
    est: 1981,
    story: 'Established in Los Angeles in 1981, Guess eyewear embodies Hollywood glamour and youthful energy, featuring iconic triangle logos, glitzy crystal temples, and classic pilot silhouettes.'
  },
  {
    id: 'hermes-style',
    name: 'Hermès Style',
    origin: 'Paris, France',
    est: 1837,
    story: 'Inspired by equestrian luxury and Parisian leather craftsmanship. Hermès Style eyewear brings understated luxury, hand-stitched leather accents, warm saddle tones, and refined gold filigree hinges.'
  },
  {
    id: 'jean-paul-gaultier',
    name: 'Jean Paul Gaultier',
    origin: 'Paris, France',
    est: 1976,
    story: 'The legendary Enfant Terrible of fashion. Jean Paul Gaultier eyewear is famous for avant-garde steampunk wireframes, iconic spring-hinged temples, and vintage round collector silhouettes.'
  },
  {
    id: 'macv',
    name: 'MacV',
    origin: 'Edinburgh, UK',
    est: 2012,
    story: 'MacV is a modern British eyewear brand engineering high-contrast polarized lenses and rugged ergonomic frames designed for outdoor performance and urban commuting.'
  },
  {
    id: 'ralferty',
    name: 'Ralferty',
    origin: 'Munich, Germany',
    est: 2014,
    story: 'Precision German optical design meets modern magnetic interchangeable clip-on technology. Ralferty offers sleek TR90 ultralight frames built for seamless optical versatility.'
  },
  {
    id: 'rose-gold-round-metal-frame',
    name: 'Rose Gold Round Metal Frame',
    origin: 'London, UK',
    est: 2019,
    story: 'A curated specialized capsule dedicated exclusively to vintage-inspired rose gold round metal frames, featuring delicate filigree rims, silicone nose pads, and soft tinted UV lenses.'
  },
  {
    id: 'velars',
    name: 'Velars',
    origin: 'Zurich, Switzerland',
    est: 2017,
    story: 'Precision Swiss engineering crafted into minimalist titanium and rimless optical masterpieces. Velars represents lightweight luxury, anti-glare crystal optics, and sleek architectural lines.'
  }
];
