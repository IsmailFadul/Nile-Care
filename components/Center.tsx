import { ReactNode } from "react";

type CenterProps = {
  children: ReactNode;
};

export default function Center({ children }: CenterProps) {
  return (
    <div className="w-full max-w-[800] mx-auto px-5">
      {children}
    </div>
  );
}
