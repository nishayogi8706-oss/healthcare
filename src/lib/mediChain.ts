// src/lib/mediChain.ts
import { ethers } from "ethers";

export const MEDICHAIN_ADDRESS =
  "0x70dc48f7C3DBbBE2E61e2cc0a6E192bDf6d629aa";

export const MEDICHAIN_ABI = [
  {
    inputs: [{ internalType: "string", name: "_hash", type: "string" }],
    name: "addMedicalRecord",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "uint256", name: "_recordId", type: "uint256" },
      { internalType: "address", name: "_doctor", type: "address" },
    ],
    name: "grantAccess",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "registerDoctor",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "registerPatient",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "uint256", name: "_recordId", type: "uint256" },
      { internalType: "address", name: "_doctor", type: "address" },
    ],
    name: "canDoctorAccess",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
];

/* ─────────────────────────────────────────────────────────
   MetaMask Detection
   ───────────────────────────────────────────────────────── */

/** Returns true if MetaMask (or another EVM wallet) is installed */
export const isMetaMaskInstalled = (): boolean => {
  return typeof (window as any).ethereum !== "undefined";
};

/** Returns the ethereum provider or throws a friendly error */
export const getEthereum = () => {
  const ethereum = (window as any).ethereum;
  if (!ethereum) {
    throw new Error("NO_METAMASK");
  }
  return ethereum;
};

export const getProvider = () => {
  return new ethers.BrowserProvider(getEthereum());
};

export const getSigner = async () => {
  const provider = getProvider();
  await provider.send("eth_requestAccounts", []);
  return provider.getSigner();
};

export const getMediChainContract = async () => {
  const signer = await getSigner();
  return new ethers.Contract(MEDICHAIN_ADDRESS, MEDICHAIN_ABI, signer);
};

/** Monad Testnet chain ID */
export const MONAD_CHAIN_ID = 10143n;

/** Check if the wallet is on the correct network */
export const checkNetwork = async (): Promise<boolean> => {
  const provider = getProvider();
  const network = await provider.getNetwork();
  return network.chainId === MONAD_CHAIN_ID;
};
