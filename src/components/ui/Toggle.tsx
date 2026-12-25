import { useState } from "react";
import SquishSwitch from "../SquishSwitch";

import { LuSunMedium } from "react-icons/lu";
import { LuMoon } from "react-icons/lu";

export default function Toggle() {
  const [airplane, setAirplane] = useState(false);
  return (
    <div className="relative">
      <div className="absolute -right-1 flex items-center gap-3 p-2 md:p-6">
        <span>
          <LuSunMedium className="size-4" />
        </span>
        <SquishSwitch
          checked={airplane}
          onChange={setAirplane}
          label=""
          trackColor="#252528"
          trackOnColor="#f5f5f5"
          width={49}
          height={20}
          radius={19}
          speed={50}
          stretch={36}
          hoverScale={1.035}
          colorDuration={320}
          disabled={false}
          thumbColor="#acacaf"
          thumbOnColor="#252528"
        />
        <span>
          <LuMoon className="size-4" />
        </span>
      </div>
    </div>
  );
}
