import { http, WagmiProvider, createConfig } from "wagmi";
import { sepolia } from 'wagmi/chains';
import { metaMask } from 'wagmi/connectors';
const sepoliaAddress = import.meta.env.VITE_SEPOLIA_URL;
export const config = createConfig({
  ssr: false, // Make sure to enable this for server-side rendering (SSR) applications.
  chains: [sepolia],
  connectors: [metaMask()],
 transports: {
		[sepolia.id]: http(sepoliaAddress),
	},
});