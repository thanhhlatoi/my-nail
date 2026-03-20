import circle from "@/assets/images/06-1.png";
import sparkle from "@/assets/images/03-1.png";
import hand from "@/assets/images/hand.png";
import bg from "@/assets/images/Group-9.png";
import overlay from "@/assets/images/Mask-group.png";
import bg1 from"@/assets/images/Rectangle-48.png"

export default function HeroSection() {
  return (
    <section className="flex h-screen">

      {/* LEFT */}
      <div className="flex-1 bg-[#FCF8EF] flex items-center justify-center relative">

        <div className="relative w-[300px] h-[300px]">

          <img
            src={circle}
            className="absolute inset-0 w-full h-full object-contain z-0"
          />

          <img
            src={sparkle}
            className="absolute inset-0 w-full h-full object-contain z-10"
          />

          <img
            src={hand}
            className="absolute top-1/2 left-1/2 w-32 -translate-x-1/2 -translate-y-1/2 z-20"
          />
        </div>

      </div>

      {/* RIGHT */}
      <div className="flex-1 relative">

        <img
          src={bg}
          className="w-full h-full object-cover"
        />

        <img
          src={overlay}
          className="absolute bottom-1/4 -left-24 w-64 rounded-t-[120px]"
        />

      </div>
    </section>
  );
}