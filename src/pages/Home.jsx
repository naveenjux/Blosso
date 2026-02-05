import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="max-w-[1280px] mx-auto px-6 pb-20">
      <section className="py-10">
        <div className="relative h-[520px] rounded-xl overflow-hidden group">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            data-alt="Luxurious wedding stage with white flowers and gold accents"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA9YnIeBTKJPEXiOVggDRTWJlo8dPO6CNZdwuX-PuC05akYpwQZvktvOLlxCoP2KoNDu0VGedes6qeK79Sb-Wzvl0zen0OrDsafKUX2ztClZJ9NNkpS9KyC9f0JsuWZj6NNY5bmNu0pXhHSswuhcGL5J84LtGo-6xsALRGWKlW5hTb9LIWv7GuuZMahPFbtl3zH0wu2_Y2AaKBSOOGwu23DJ2zhRMxkYE3GGdPiDEjhV9yiqrVosjyqHrUxRZ5q5FuHf0xavOeJdD9X")`,
            }}
          ></div>
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
          >
            <h2
              className="text-white text-5xl md:text-6xl font-black mb-4 tracking-tight drop-shadow-lg"
            >
              Everything for your Special Day,<br />Delivered Locally
            </h2>
            <p
              className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl font-medium"
            >
              Discover premium daily blooms and world-class wedding artisans in
              your neighborhood.
            </p>
            <div
              className="w-full max-w-3xl bg-white dark:bg-background-dark p-2 rounded-xl shadow-2xl flex flex-col md:flex-row gap-2"
            >
              <div
                className="flex-1 flex items-center px-4 border-r border-[#e7e3cf] dark:border-[#3d3a2a]"
              >
                <span className="material-symbols-outlined text-primary mr-2"
                  >search</span
                >
                <input
                  className="w-full border-none focus:ring-0 bg-transparent text-sm md:text-base"
                  placeholder="What are you looking for?"
                  type="text"
                />
              </div>
              <div className="flex-1 flex items-center px-4">
                <span className="material-symbols-outlined text-primary mr-2"
                  >location_on</span
                >
                <input
                  className="w-full border-none focus:ring-0 bg-transparent text-sm md:text-base"
                  placeholder="Enter your location"
                  type="text"
                />
              </div>
              <button
                className="bg-primary text-background-dark px-8 py-3 rounded-lg font-bold hover:brightness-105 transition-all whitespace-nowrap"
              >
                Explore Now
              </button>
            </div>
            <div className="mt-6 flex gap-8 text-white/80 text-sm font-semibold">
              <span className="flex items-center gap-1"
                ><span className="material-symbols-outlined text-primary text-lg"
                  >verified</span
                >
                Verified Professionals</span
              >
              <span className="flex items-center gap-1"
                ><span className="material-symbols-outlined text-primary text-lg"
                  >local_shipping</span
                >
                2-Hour Delivery</span
              >
              <span className="flex items-center gap-1"
                ><span className="material-symbols-outlined text-primary text-lg"
                  >payments</span
                >
                Secure Booking</span
              >
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Daily Flower Delivery --> */}
      <section className="py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight mb-2">
              Daily Flower Delivery
            </h3>
            <p className="text-[#9a8d4c] font-medium">
              Fresh hand-picked bouquets for any occasion
            </p>
          </div>
          <div
            className="flex gap-4 border-b border-[#e7e3cf] dark:border-[#3d3a2a]"
          >
            <button className="pb-2 border-b-2 border-primary font-bold text-sm">
              All Flowers
            </button>
            <button
              className="pb-2 border-b-2 border-transparent text-[#9a8d4c] font-bold text-sm hover:text-primary transition-colors"
            >
              Bouquets
            </button>
            <button
              className="pb-2 border-b-2 border-transparent text-[#9a8d4c] font-bold text-sm hover:text-primary transition-colors"
            >
              Exotic
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* <!-- Product Card 1 --> */}
          <div
            className="group bg-white dark:bg-background-dark/50 rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] hover:shadow-xl transition-all"
          >
            <div className="relative aspect-square overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                data-alt="Bouquet of fresh red roses in paper wrap"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDvwkOlkrqf9ahhKQwDNjef1iNAZfIKl-MNcWBAQL4R2MNYpQpV9jCl6DbZW2Zt4eCPL6UzOxuOP2QBE2-sTpALQAAyeHnlBwLvThHGtpseprcolEreLxkw97st4rB_RkzGUg5cntPOu8ZjSMStYYnlhXhznCHuyd0b3oz81uWXTztaTU9WYeYWVJxLjKvH_KrqS9rnaVxzfzWPuGE8l4OXOSm3RMg34hPBimbWme2cdI3tpnewlOGd36cXl6Ea0q1HefEEUol0fzzn")` }}
              ></div>
              <button
                className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-sm">favorite</span>
              </button>
            </div>
            <div className="p-4">
              <h4
                className="font-bold text-lg mb-1 group-hover:text-primary transition-colors"
              >
                Red Velvet Roses
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-[#9a8d4c]">4.8</span>
                <div className="flex text-primary text-xs">
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs"
                    >star_half</span
                  >
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black">$45.00</span>
                <button
                  className="bg-[#f3f1e7] dark:bg-[#3d3a2a] p-2 rounded-lg hover:bg-primary hover:text-background-dark transition-colors"
                >
                  <span className="material-symbols-outlined"
                    >add_shopping_cart</span
                  >
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Product Card 2 --> */}
          <div
            className="group bg-white dark:bg-background-dark/50 rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] hover:shadow-xl transition-all"
          >
            <div className="relative aspect-square overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                data-alt="Modern arrangement of white lilies and green foliage"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBqFoN0Q4dIZyVcowJ77QYwTbxAbvsFCLTgk8ROQw9143-wg3NqbYUNUws38TOyj_KOM2J0rZwXtA95368wXggLbllW574HCSk4m0x9wAyIts_U2mCqJhIrnf7120MxIroJNzf0c3YDKfy9BSMt59t13WYU3yIlCvuYzdKMweHlKW3EHCdEAtbmdp0TYB8PcsKuhS-T5CLo8c1LvmW3CH-J6aBuOYC5MAFNScnGIgX-8sDb0TEzuTySax9tYFmwcQQr_oMrF_t2O7a_")` }}
              ></div>
              <button
                className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-sm">favorite</span>
              </button>
            </div>
            <div className="p-4">
              <h4
                className="font-bold text-lg mb-1 group-hover:text-primary transition-colors"
              >
                Serene White Lilies
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-[#9a8d4c]">4.9</span>
                <div className="flex text-primary text-xs">
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs) font-bold"
                    >star</span
                  >
                  <span className="material-symbols-outlined !text-xs) font-bold"
                    >star</span
                  >
                  <span className="material-symbols-outlined !text-xs) font-bold"
                    >star</span
                  >
                  <span className="material-symbols-outlined !text-xs) font-bold"
                    >star</span
                  >
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black">$38.00</span>
                <button
                  className="bg-[#f3f1e7] dark:bg-[#3d3a2a] p-2 rounded-lg hover:bg-primary hover:text-background-dark transition-colors"
                >
                  <span className="material-symbols-outlined"
                    >add_shopping_cart</span
                  >
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Product Card 3 --> */}
          <div
            className="group bg-white dark:bg-background-dark/50 rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] hover:shadow-xl transition-all"
          >
            <div className="relative aspect-square overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                data-alt="Vibrant multi-colored tulip arrangement"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAAxdumpMUmqZg03AEiXpb1iFBDasumBEyokQikrcIBeXTnuoCnWu0SpFZqDKJ44KoVG4IXdsx3-MQpnyfJjnDIlizgm72KrvVsfrZFnirtIQYH-6Hbw-4AzxUCCXoQvQRAwmwxRJPzDZWCZBeovoEIfdVKyp3Jp5gr2jcWMjTYyvC-S6e2fvN7GCdya2OX0hEhY_bSO8kxnAq9OkatR_mUnn2GFiw8a-cCBAjHYUpThuM1w6Gx532QraLZlEzCoQ9coGuWCKR8s3ro")` }}
              ></div>
              <button
                className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-sm">favorite</span>
              </button>
            </div>
            <div className="p-4">
              <h4
                className="font-bold text-lg mb-1 group-hover:text-primary transition-colors"
              >
                Sunset Tulips Mix
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-[#9a8d4c]">4.7</span>
                <div className="flex text-primary text-xs">
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs"
                    >star_outline</span
                  >
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black">$29.00</span>
                <button
                  className="bg-[#f3f1e7] dark:bg-[#3d3a2a] p-2 rounded-lg hover:bg-primary hover:text-background-dark transition-colors"
                >
                  <span className="material-symbols-outlined"
                    >add_shopping_cart</span
                  >
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Product Card 4 --> */}
          <div
            className="group bg-white dark:bg-background-dark/50 rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] hover:shadow-xl transition-all"
          >
            <div className="relative aspect-square overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                data-alt="Premium box of preserved blue hydrangeas"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDlkOcuvaCEnUjLOtaZVa07aXctYQTrus_gE6jIyrt0aYEgnIXKgobb9bR7fgEpzeiT-YCPl_VU5qSsfgnqOhdTkTNpn9QAEIQLWR0l-7haT8SXTs9OF1kpZ39RcedIl6se46zl5lF-p6A-SYdFinceUV_BvzoZuDcaPTVPkIObGP5NcCF9BZCny07j462WhdgS_TJB2GmxhhG8xxkqFjsjuJqdyIb49MiKdb0u-aD0anhj9EmPm6UHbpW1g3pw886Dh3_GZnAcVYgq")` }}
              ></div>
              <button
                className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="material-symbols-outlined text-sm">favorite</span>
              </button>
            </div>
            <div className="p-4">
              <h4
                className="font-bold text-lg mb-1 group-hover:text-primary transition-colors"
              >
                Ocean Hydrangeas
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold text-[#9a8d4c]">5.0</span>
                <div className="flex text-primary text-xs">
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                  <span className="material-symbols-outlined !text-xs">star</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black">$62.00</span>
                <button
                  className="bg-[#f3f1e7] dark:bg-[#3d3a2a] p-2 rounded-lg hover:bg-primary hover:text-background-dark transition-colors"
                >
                  <span className="material-symbols-outlined"
                    >add_shopping_cart</span
                  >
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Wedding Garland Artisans --> */}
      <section className="py-12 bg-primary/5 rounded-2xl p-8 mb-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight mb-2">
              Wedding Garland Artisans
            </h3>
            <p className="text-[#9a8d4c] font-medium">
              Traditional craftsmanship for your sacred ceremonies
            </p>
          </div>
          <button
            className="flex items-center gap-2 text-sm font-bold border-b-2 border-primary pb-1"
            onClick={() => { window.location.href = '/products'; }}
          >
            View All Artisans
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* <!-- Artisan Card 1 --> */}
          <div
            className="bg-white dark:bg-background-dark p-4 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-4 border border-[#e7e3cf] dark:border-[#3d3a2a]"
          >
            <div
              className="size-24 rounded-lg bg-cover bg-center shrink-0"
              data-alt="Traditional Indian floral garland with marigolds"
              style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuA-5FKBnOzYkM43volrxnIB3CjIfUqGrKIKqur7XwApRmFsmLDdgl7ivwOtgzeiQA5zFI191vl8PF0_YHaOsoICrj3dhzQlpxnQ64ZDdW7_hj3CLuoDXwP-erWxsczMEUFE_p9MSmeLaycPc9NrY-5vEWxAxDyLX6qZe1OMSVRqEewrNlxsrkeZNK3qEPEmHOjOqaYDifiIEaecy4CrQyysI0tX3m_j9PYueGaibEdISo433FF09UIoGhKCdfYl5FSNC8ZH6qY1zE5s")` }}
            ></div>
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg">Sri Vasavi Florals</h4>
                  <span
                    className="flex items-center gap-1 text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded"
                    >Verified</span
                  >
                </div>
                <p className="text-sm text-[#9a8d4c] line-clamp-1">
                  Expert in South Indian Wedding Garlands
                </p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-bold"
                  >Starts at <span className="text-primary">$120</span></span
                >
                <button
                  className="text-xs font-bold bg-primary px-3 py-1.5 rounded-lg text-background-dark"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Artisan Card 2 --> */}
          <div
            className="bg-white dark:bg-background-dark p-4 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-4 border border-[#e7e3cf] dark:border-[#3d3a2a]"
          >
            <div
              className="size-24 rounded-lg bg-cover bg-center shrink-0"
              data-alt="Fragrant jasmine garland woven with roses"
              style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCYob_nwG45qwKxbgjG5aQ2CJMOcKT55l_lWvcqG5DhQsSXHeEA41-PpO9gzx2w6qt10aeJIU6IchmsOTZ0V5VcIJMYnP6ueH1ZWVaoVqCo2cckY6F1tmx7ryLvRA10exZtrCLQItAt8EpbE8lNRkR_AcCdzeffnaHk4AaC1s6AOTsftgeaewe1jeoGxNSh21eNtTLKlfKoK8V5akCBZj544ShjaxBMUHylrotcv-qcBdiMGagZAc6T_lF38Hof4_NFgzaofbOIPvf9")` }}
            ></div>
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg">Royal Jasmine Crafts</h4>
                  <span
                    className="flex items-center gap-1 text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded"
                    >Verified</span
                  >
                </div>
                <p className="text-sm text-[#9a8d4c] line-clamp-1">
                  Traditional Thai-style Phuang Malai
                </p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-bold"
                  >Starts at <span className="text-primary">$85</span></span
                >
                <button
                  className="text-xs font-bold bg-primary px-3 py-1.5 rounded-lg text-background-dark"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Artisan Card 3 --> */}
          <div
            className="bg-white dark:bg-background-dark p-4 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-4 border border-[#e7e3cf] dark:border-[#3d3a2a]"
          >
            <div
              className="size-24 rounded-lg bg-cover bg-center shrink-0"
              data-alt="Bohemian flower crown with wildflowers"
              style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1qICqM-Pj4N7xxxUNbfhJ5PRtdAg4Lgzias5Lj0TZIol1YOUfOZ3Ks-fRMvjH5JMQSLCSZi3LRO-IFWHxO3VliZvf2usDB2C3d3RjEYgZ68BfuPBkvuN5y2lhRZfaexFyugo20Zo7jgjUb55jmN_37Mk-f4Kr9S6-spGnD0zYheMrRP6-E47xrepwVJjpVj067YFolRLK598tyyD5l5u9k9VEcizdq6O2zpSByxInojdSZPE3b0FBSN23v7C1v9hf9NWEoIrOBeSp")` }}
            ></div>
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-lg">Bloom &amp; Crown</h4>
                  <span
                    className="flex items-center gap-1 text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded"
                    >Verified</span
                  >
                </div>
                <p className="text-sm text-[#9a8d4c] line-clamp-1">
                  Custom Wedding Crowns &amp; Leis
                </p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-bold"
                  >Starts at <span className="text-primary">$45</span></span
                >
                <button
                  className="text-xs font-bold bg-primary px-3 py-1.5 rounded-lg text-background-dark"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- Professional Event Services --> */}
      <section className="py-12">
        <h3 className="text-3xl font-extrabold tracking-tight mb-8">
          Professional Event Services
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* <!-- Service Card: Photography --> */}
          <div
            className="bg-white dark:bg-background-dark rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] group"
          >
            <div className="h-64 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                data-alt="Professional photographer capturing a wedding couple"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuECgVf7oTi6W5qG2yVPdaiURHldt4o1JCqiwhZHmQDJdEZcVR-VTwhGZV4AOC4-5aruXFdIohbbwtMFbH8LqzIH7wWkngG9Plq6201Cty2dG4JqaqIyusvbxc6HQiGPpjLEflGPmPXjVnZl-qmc6y2Wug8_n9OT874gr3P_CiwU6KPsWr1cC7ZB9m5f2U2GCi6Zf2uo4UhcMOBCMgZJDVm8ljk9suQEKAkPe3U0PXpWJGWbljngGWjPaZYVpUl9kRuEJaxSSn7T-p")` }}
              ></div>
              <div
                className="absolute top-4 left-4 bg-primary text-background-dark px-3 py-1 rounded text-xs font-bold"
              >
                Photography
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xl font-bold">Lumina Portrait Studios</h4>
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined !text-sm">star</span>
                  <span className="text-sm font-bold">4.9</span>
                </div>
              </div>
              <p className="text-sm text-[#9a8d4c] mb-6">
                Cinematic wedding coverage and pre-wedding shoots with a team of
                4 expert photographers.
              </p>
              <div
                className="flex items-center justify-between border-t border-[#e7e3cf] dark:border-[#3d3a2a] pt-4"
              >
                <div>
                  <p className="text-xs text-[#9a8d4c]">Starting Price</p>
                  <p className="text-lg font-black">
                    $1,200 <span className="text-sm font-normal">/ day</span>
                  </p>
                </div>
                <button
                  className="bg-primary text-background-dark px-6 py-2 rounded-lg font-bold hover:brightness-105 transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Service Card: Decorators --> */}
          <div
            className="bg-white dark:bg-background-dark rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] group"
          >
            <div className="h-64 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                data-alt="Elegant floral stage decoration for wedding"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCjDK3r4I4dzl9ntdP-jb6cJxrZKAaQ7RL0ggNQcanq5qxg1rgd0i1CiDC0qvQJd8HwqY_4w8DsutUQPcnt581pZ6ZoGHqT_AMcmu0jpk8qQPBEK5VJgfD2K55guocsN-BtmHG1mlgrPjJ7K8jZQytNUTBSF2uufUWDOe8ejyr3wd6r2h7ay5k5O6y7hh-UAbkKDMUYNiow45IZPsZXwQHAYxOXdTW3y5QKD90MylyKPmuJeEhmk_lHp7Gv8pEAac4mkm869yy75uCt")` }}
              ></div>
              <div
                className="absolute top-4 left-4 bg-primary text-background-dark px-3 py-1 rounded text-xs font-bold"
              >
                Stage Decor
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xl font-bold">Aura Events &amp; Decor</h4>
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined !text-sm">star</span>
                  <span className="text-sm font-bold">4.8</span>
                </div>
              </div>
              <p className="text-sm text-[#9a8d4c] mb-6">
                Bespoke floral setups, mood lighting, and themed stage
                environments for luxury weddings.
              </p>
              <div
                className="flex items-center justify-between border-t border-[#e7e3cf] dark:border-[#3d3a2a] pt-4"
              >
                <div>
                  <p className="text-xs text-[#9a8d4c]">Starting Price</p>
                  <p className="text-lg font-black">
                    $2,500 <span className="text-sm font-normal">/ event</span>
                  </p>
                </div>
                <button
                  className="bg-primary text-background-dark px-6 py-2 rounded-lg font-bold hover:brightness-105 transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
          {/* <!-- Service Card: Planners --> */}
          <div
            className="bg-white dark:bg-background-dark rounded-xl overflow-hidden border border-[#e7e3cf] dark:border-[#3d3a2a] group"
          >
            <div className="h-64 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                data-alt="Wedding planner reviewing schedule on a clipboard"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-zDqJfWD5Y9LKK49gXMOyXrwT9ufZry_2RG9X09e3ddJ-o0sZ8n-BABuAKSQ_fvD4Y79j6CmLgzNzoZ9v6p8Mq7QvkYk8z4aXhqEbBDJC9rNEV6qVLfxMClPLPKqKanGwJcxnzXs8agoIMgxd2_snTTgGo05Ch11YJNW8EPAya4SbOMubVbbOLChiLQ8pAY-7LPHsW8l-YA_vG2ZmiGNFB3fOikK9YuYrTvE8bOku-khz2I2Ft19fWUmsJeudOnmx8DicW7hlreHZ")` }}
              ></div>
              <div
                className="absolute top-4 left-4 bg-primary text-background-dark px-3 py-1 rounded text-xs font-bold"
              >
                Organizers
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xl font-bold">Golden Knot Planners</h4>
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined !text-sm">star</span>
                  <span className="text-sm font-bold">5.0</span>
                </div>
              </div>
              <p className="text-sm text-[#9a8d4c] mb-6">
                Full-service wedding planning from venue selection to guest
                coordination and catering.
              </p>
              <div
                className="flex items-center justify-between border-t border-[#e7e3cf] dark:border-[#3d3a2a] pt-4"
              >
                <div>
                  <p className="text-xs text-[#9a8d4c]">Starting Price</p>
                  <p className="text-lg font-black">
                    $5,000 <span className="text-sm font-normal">/ pkg</span>
                  </p>
                </div>
                <button
                  className="bg-primary text-background-dark px-6 py-2 rounded-lg font-bold hover:brightness-105 transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
  </main>
  );
}