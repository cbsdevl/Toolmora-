import React, { useEffect } from 'react';

interface AdUnitProps {
  slotId?: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
}

export const AdUnit: React.FC<AdUnitProps> = ({
  slotId = "5572357094876666",
  format = "auto",
  className = ""
}) => {
  useEffect(() => {
    try {
      // Safely initialize AdSense if available in the window context
      if (typeof window !== 'undefined') {
        const adsbygoogle = (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || [];
        adsbygoogle.push({});
      }
    } catch (e) {
      // Handle instances where script or adblocker intercepts
    }
  }, []);

  return (
    <div className={`w-full text-center my-4 overflow-hidden ${className}`}>
      <span className="text-[10px] uppercase font-semibold text-gray-400 dark:text-gray-500 tracking-wider block mb-1">
        Advertisement
      </span>
      <div className="min-h-[90px] w-full flex items-center justify-center bg-gray-50/50 dark:bg-gray-900/30 rounded-xl border border-gray-100 dark:border-gray-800/80 p-2">
        <ins
          className="adsbygoogle"
          style={{ display: "block", width: "100%", minHeight: "90px" }}
          data-ad-client="ca-pub-5572357094876666"
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
};
