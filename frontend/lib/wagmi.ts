import { createConfig, http } from "wagmi";
import { avalancheFuji } from "wagmi/chains";
import { injected } from "wagmi/connectors";

export const config = createConfig({
  chains: [avalancheFuji],
  connectors: [injected()],
  ssr: true,
  transports: {
    [avalancheFuji.id]: http(),
  },
});
