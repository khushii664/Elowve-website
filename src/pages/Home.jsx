import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";


function Home() {
  return (
    <MainLayout>
      <main className="relative">

        {/* HERO */}
        <section className="sticky top-0 h-screen z-0">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20" />

         <div className="relative z-10 h-full flex flex-col items-center justify-center text-white">

  <h1
    className="
      font-heading
      text-[58px]
      md:text-[90px]
      font-light
      tracking-[0.22em]
      leading-none
    "
  >
    ELOWVÉ
  </h1>

  <p
    className="
      mt-8
      text-[11px]
      md:text-xs
      uppercase
      tracking-[0.35em]
      font-light
    "
  >
    Timeless Linen · Crafted In Marwar
  </p>

</div>
</section>



{/* ELOWVÉ PHILOSOPHY + SIGNATURE PIECES */}

<section className="relative bg-[#F8F5F0] py-24 md:py-36">

  <div className="max-w-6xl mx-auto px-6">

    {/* PHILOSOPHY */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="border-b border-black/10 pb-12 mb-16"
    >

      <Link
        to="/about"
        className="
          flex
          items-center
          justify-between
          w-full
          text-[#2A241F]
          hover:opacity-70
          transition
        "
      >
        <h2 className="font-heading text-[28px] md:text-[52px] leading-none tracking-[0.02em]">
          ELOWVÉ Philosophy
        </h2>

        <span className="text-xl md:text-2xl text-[#8A8178]">
          +
        </span>
      </Link>

      <p className="mt-8 text-[15px] md:text-base leading-loose text-[#6D635A] max-w-md">

        Rooted in Pali, Marwar.

        <br />
        <br />

        We create timeless linen pieces designed for modern celebrations and everyday elegance.

      </p>

    </motion.div>

    {/* SIGNATURE PIECES */}

    <motion.h3
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="
        uppercase
        tracking-[0.35em]
        text-[11px]
        text-[#8A8178]
        mb-10
      "
    >
      Signature Pieces
    </motion.h3>

    {/* PRODUCT CAROUSEL */}

    <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6">

      {[1, 2, 3, 4].map((item, index) => (

        <motion.div
          key={item}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.15
          }}
          viewport={{ once: true }}
          className="min-w-[220px] md:min-w-[300px] snap-start"
        >

          <div className="overflow-hidden">

            <img
              src={`https://images.unsplash.com/photo-15${item}2436991641-6745cdb1723f`}
              alt=""
              className="
                w-full
                h-[280px]
                md:h-[420px]
                object-cover
                transition-all
                duration-700
                hover:scale-[1.03]
              "
            />

          </div>

          <div className="mt-5">

            <h4 className="text-[14px] tracking-[0.08em] text-[#2A241F]">
              Signature Piece {item}
            </h4>

            <p className="mt-2 text-sm text-[#8A8178]">
              ₹6,999
            </p>

          </div>

        </motion.div>

      ))}

    </div>

    {/* VIEW ALL */}

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="mt-12"
    >

      <Link
        to="/women"
        className="
          inline-block
          text-[11px]
          uppercase
          tracking-[0.35em]
          border-b
          border-[#2A241F]
          pb-2
          text-[#2A241F]
          transition-all
          duration-300
          hover:opacity-60
        "
      >
        VIEW ALL PIECES
      </Link>

    </motion.div>

  </div>

</section>



{/* CURATED LOOKS */}

<section className="relative bg-white z-20 py-28 md:py-40 overflow-hidden">

  <div className="max-w-6xl mx-auto px-6">

    {/* COLLAGE */}

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="grid grid-cols-2 gap-3 mb-16"
    >

      {[

        "https://images.unsplash.com/photo-1496747611176-843222e1e57c",

        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",

        "https://images.unsplash.com/photo-1483985988355-763728e1935b",

        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"

      ].map((image, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: index * 0.15
          }}
          viewport={{ once: true }}
          className="overflow-hidden"
        >

          <img
            src={image}
            alt=""
            className="
              w-full
              h-[140px]
              md:h-[260px]
              object-cover
              transition-all
              duration-700
              hover:scale-[1.03]
            "
          />

        </motion.div>

      ))}

    </motion.div>

    {/* CONTENT */}

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      viewport={{ once: true }}
      className="flex flex-col md:flex-row md:items-end md:justify-between gap-10"
    >

      <div>

        <p className="uppercase tracking-[0.35em] text-[11px] text-[#8A8178] mb-5">

          Curated Looks

        </p>

        <h2 className="font-heading text-[42px] md:text-[68px] leading-none text-[#2A241F] mb-8 max-w-3xl">

          Personal Styling,
          Thoughtfully Curated.

        </h2>

        <p className="text-[15px] md:text-base leading-loose text-[#6D635A] max-w-md">

          Explore complete looks designed to help you style ELOWVÉ pieces effortlessly.

        </p>

      </div>

<Link to="/lookbook">
  <button
    className="
      group
      px-10
      py-4
      border
      border-[#2A241F]
      bg-[#F8F5F0]
      text-[#2A241F]
      text-[11px]
      tracking-[0.35em]
      uppercase
      duration-500
      ease-in-out
      hover:bg-[#2A241F]
      hover:text-white
      cursor-pointer
    "
  >
    EXPLORE LOOKBOOK
  </button>
</Link>

    </motion.div>

  </div>

</section>



{/* WORN BY ROYALS */}

<section className="relative bg-[#F8F5F0] z-30 py-24 md:py-32">

  <motion.div
   initial={{ opacity: 0, y: 100 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 2 }}
    viewport={{ once: true, amount: 0.2 }}
    className="max-w-6xl mx-auto px-6"
  >

    {/* Header */}

    <div className="mb-14 text-center">

      <p className="uppercase tracking-[0.35em] text-[11px] text-[#8A8178] mb-5">
        Worn By Royals
      </p>

      <h2 className="font-heading text-4xl md:text-6xl text-[#2A241F] leading-none">
        Heritage Worn With Grace
      </h2>

    </div>

    {/* Grid */}

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">

      <img
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
        alt=""
        className="w-full h-[180px] md:h-[300px] object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1517841905240-472988babdf9"
        alt=""
        className="w-full h-[180px] md:h-[300px] object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
        alt=""
        className="w-full h-[180px] md:h-[300px] object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
        alt=""
        className="w-full h-[180px] md:h-[300px] object-cover"
      />

    </div>

    {/* Text */}

    <div className="max-w-2xl mx-auto text-center">

      <p className="text-[15px] md:text-base leading-loose text-[#6D635A]">
        Inspired by heritage and crafted with intention,
        ELOWVÉ pieces are designed for celebrations,
        traditions and moments that endure through generations.
      </p>

      {/* Button */}

      <a
        href="/men"
        className="
          inline-block
          mt-10
          border
          border-[#2A241F]
          px-8
          py-4
          text-[11px]
          uppercase
          tracking-[0.3em]
          hover:bg-[#2A241F]
          hover:text-white
          transition-all
          duration-500
        "
      >
        Explore Collection
      </a>

    </div>

  </motion.div>

</section>



{/* LOOKBOOK PREVIEW */}

<section className="relative min-h-screen bg-white z-40">

  <div className="max-w-7xl mx-auto px-8 py-24">

    <p className="uppercase tracking-[0.3em] text-sm mb-8">
      Lookbook
    </p>

    <h2 className="text-4xl md:text-6xl font-light max-w-3xl mb-20">
      Moments, textures, and silhouettes
      that define the world of ELOWVE.
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

      <img
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
        alt=""
        className="w-full h-[700px] object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b"
        alt=""
        className="w-full h-[700px] object-cover mt-20"
      />

      <img
        src="https://images.unsplash.com/photo-1496747611176-843222e1e57c"
        alt=""
        className="w-full h-[700px] object-cover"
      />

      <img
        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
        alt=""
        className="w-full h-[700px] object-cover mt-20"
      />

    </div>

    <div className="mt-20">

      <button className="border border-black px-8 py-4 uppercase tracking-wider text-sm hover:bg-black hover:text-white transition">
        Explore Lookbook
      </button>

    </div>

  </div>

</section>



{/* FOOTER */}

<footer className="relative bg-black text-white z-50">

  <div className="max-w-7xl mx-auto px-8 py-20">

    <div className="flex flex-col md:flex-row justify-between gap-12">

      {/* Links */}

      <div className="space-y-3 text-xs uppercase tracking-[0.15em] text-gray-400">

        <p>Women</p>
        <p>Men</p>
        <p>Curate A Look</p>
        <p>Lookbook</p>
        <p>About</p>
        <p>Contact</p>

      </div>

      {/* Contact */}

      <div className="space-y-3 text-xs uppercase tracking-[0.15em] text-gray-400">

        <p>Instagram</p>
        <p>WhatsApp</p>
        <p>Email</p>
        <p>Jodhpur, Rajasthan</p>

      </div>

    </div>

    {/* Brand Name */}

    <div className="mt-24">

      <h2 className="text-[18vw] leading-none font-light tracking-[0.15em]">
       ELOWVÉ
      </h2>

    </div>

    {/* Bottom Bar */}

    <div className="mt-8 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between text-[10px] uppercase tracking-[0.15em] text-gray-500">

      <p>
        © 2026 ELOWVÉ
      </p>

      <p>
        All Rights Reserved
      </p>

    </div>

  </div>

</footer>


      </main>
    </MainLayout>
  );
}

export default Home;