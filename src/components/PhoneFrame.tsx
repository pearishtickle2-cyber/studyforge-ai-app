import { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
}

export const PhoneFrame = ({ children }: PhoneFrameProps) => {
  return (
    <div className="relative mx-auto" style={{ width: 390, height: 844 }}>
      {/* Outer device shadow + bezel via box-shadow token */}
      <div
        className="relative w-full h-full rounded-[55px] overflow-hidden bg-background"
        style={{ boxShadow: "var(--shadow-phone)" }}
      >
        {/* Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[110px] h-[34px] rounded-full bg-black z-50" />

        {/* Status bar */}
        <div className="absolute top-0 left-0 right-0 h-12 z-40 flex items-center justify-between px-8 pt-3 text-[13px] font-semibold text-foreground pointer-events-none">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            {/* signal */}
            <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.5"/><rect x="4.5" y="5" width="3" height="6" rx="0.5"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.5"/><rect x="13.5" y="0" width="3" height="11" rx="0.5"/></svg>
            {/* wifi */}
            <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 0C4.7 0 2.1 1 .2 2.6c-.3.2-.3.7 0 1l1.1 1.1c.2.2.6.2.8 0 1.5-1.3 3.4-2 5.4-2s4 .7 5.4 2c.2.2.6.2.8 0l1.1-1.1c.3-.3.3-.7 0-1C12.9 1 10.3 0 7.5 0Z"/><path d="M7.5 4.5c-1.8 0-3.4.6-4.7 1.7-.3.2-.3.7 0 1l1.1 1c.2.2.6.2.8 0 .8-.7 1.8-1.1 2.8-1.1s2 .4 2.8 1.1c.2.2.6.2.8 0l1.1-1c.3-.3.3-.8 0-1-1.3-1.1-2.9-1.7-4.7-1.7Z"/><circle cx="7.5" cy="10" r="1.3"/></svg>
            {/* battery */}
            <svg width="26" height="11" viewBox="0 0 26 11" fill="none"><rect x="0.5" y="0.5" width="22" height="10" rx="2.5" stroke="currentColor" opacity="0.5"/><rect x="2" y="2" width="19" height="7" rx="1" fill="currentColor"/><rect x="23.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor" opacity="0.5"/></svg>
          </div>
        </div>

        {/* App canvas */}
        <div className="absolute inset-0 overflow-hidden">{children}</div>

        {/* Home indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-[5px] rounded-full bg-foreground/80 z-50" />
      </div>
    </div>
  );
};
