import React from "react";

interface AdBannerProps {
  slot: "top" | "bottom" | "sidebar";
}

export function AdBanner({ slot }: AdBannerProps) {
  // Config variables mapped to slot sizes
  const sizeClasses = {
    top: "w-full min-h-[90px] md:min-h-[120px] bg-red-50/40 border border-dashed border-red-200 rounded-lg flex flex-col items-center justify-center p-4 text-center my-6",
    bottom: "w-full min-h-[90px] md:min-h-[120px] bg-red-50/40 border border-dashed border-red-200 rounded-lg flex flex-col items-center justify-center p-4 text-center my-6",
    sidebar: "w-full min-h-[250px] bg-red-50/40 border border-dashed border-red-200 rounded-lg flex flex-col items-center justify-center p-6 text-center my-4 sticky top-4",
  };

  return (
    <div className={`adsense-container ${sizeClasses[slot]}`} id={`ad-banner-${slot}`}>
      <span className="text-[10px] font-mono tracking-widest text-red-400 font-bold uppercase mb-2">
        SPONSORED ADVERTISEMENT
      </span>
      {/* 
        Replace ca-pub-XXXXXXXXXX with your AdSense publisher ID 
        And update data-ad-slot with your specific zone code
      */}
      <ins
        className="adsbygoogle block w-full text-center"
        style={{ display: "block" }}
        data-ad-client="ca-pub-XXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
      <div className="text-xs text-gray-400 mt-2 italic">
        AdSense Slot: {slot.toUpperCase()}
      </div>
    </div>
  );
}
