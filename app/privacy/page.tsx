/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  PRIVACY PAGE
  Presents the site's privacy information.
*/
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const sections = [
  { title: "1. Who Operates RGLM", body: <>Regalium Tokens (RGLM) is an early-stage gaming ecosystem operated by its team. As RGLM develops, its organisational structure and operations may evolve. This Privacy Policy explains how information may be collected, used and handled when you visit the Regalium website, interact with its wallet and dashboard features, or access its official community channels.</> },
  { title: "2. Information that may be processed", body: <><ul className="list-disc space-y-2 pl-5"><li><strong className="text-slate-300">Wallet and blockchain information:</strong> if you connect a wallet or interact with a contract, the public wallet address, transaction details, signatures used for requested verification, and public blockchain activity may be processed. Public-chain records are visible to anyone and cannot generally be edited or deleted by the RGLM.</li><li><strong className="text-slate-300">Technical information:</strong> website hosting and security systems may process standard request information such as IP address, browser/device details, timestamps, and diagnostic or security logs.</li><li><strong className="text-slate-300">Messages:</strong> if you contact the team through the given social media handles, the information you choose to send and the platform account details visible to the team may be processed to respond.</li></ul></> },
  { title: "3. Why information is used", body: <>Information may be used to operate and secure the website, connect to blockchain services, display public token or transaction information, verify an authorised dashboard request, respond to messages, troubleshoot errors, prevent abuse, and meet applicable legal obligations. The RGLM does not request wallet seed phrases or private keys.</> },
  { title: "4. Wallet connection and signed verification", body: <>Wallet connection is handled through the wallet connection interface provided by Reown AppKit and the wallet you choose. A wallet signature may be requested for a specific action, such as proving control of the authorised dashboard wallet. A signature request should be reviewed carefully; it is not a request for your seed phrase or private key. Do not sign a message you do not understand.</> },
  { title: "5. Blockchain explorers and service providers", body: <>The website may request public blockchain transaction information from blockchain infrastructure and explorer APIs, including Etherscan’s API for Polygon Amoy data. The website is hosted through a third-party hosting provider. These providers may process technical information under their own terms and privacy policies. Social media platforms are independent services; when you visit or interact with Regalium’s profiles on those platforms, their respective privacy terms apply.</> },
  { title: "6. Cookies, local storage, and similar technologies", body: <>The website may use technologies required for core site operation, wallet connection, security, or remembering temporary interface state. The exact technologies may depend on your browser, wallet, and the third-party services you use. You can review your browser settings to manage site data. Blocking certain technologies may affect website or wallet functionality.</> },
  { title: "7. Sharing and disclosure", body: <>Information may be processed by service providers that help operate, host, secure, or connect the website to blockchain services. Information may also be disclosed where required by law, to protect users or the RGLM from fraud or security threats, or in connection with a legal claim. The RGLM does not sell personal information.</> },
  { title: "8. Retention", body: <>Messages may be retained for as long as reasonably needed to respond to you and maintain relevant RGLM records. Technical logs are subject to the hosting and security providers’ retention practices. Public blockchain records remain on the relevant network independently of the RGLM. The RGLM does not promise that it can remove information held by third-party services or recorded on a public blockchain.</> },
  { title: "9. Security", body: <>Reasonable steps are taken to limit access to RGLM systems and protect information, but no website, wallet, network, or transmission method can be guaranteed completely secure. You are responsible for protecting your devices and wallet credentials. Never share your recovery phrase or private key with anyone claiming to represent the RGLM.</> },
  { title: "10. Your choices and requests", body: <>You may choose not to connect a wallet and may stop using the website at any time. You can contact the team through any of the official Regalium Tokens social media channels listed below to ask about personal information you have directly provided. Rights and responses may depend on applicable law, the type of information, and whether it can be identified or changed. Public blockchain data and records held independently by third parties may not be removable by the RGLM.</> },
  { title: "11. Children", body: <>The website and token-related features are not designed to collect personal information from children. If you believe a child has sent personal information through a RGLM contact channel, contact the team through one of the official social media channels listed below so the matter can be reviewed.</> },
  { title: "12. Changes to this policy", body: <>This policy may be updated as the website, RGLM features, or service providers change. The latest version and revision date will be published on this page.</> },
  { title: "13. Contact", body: <>For privacy questions or requests, contact the team through any of the official Regalium Tokens social media channels: <a className="text-amber-300 underline underline-offset-4 hover:text-amber-200" href="https://x.com/rglmofficial" target="_blank" rel="noreferrer">X</a>, <a className="text-amber-300 underline underline-offset-4 hover:text-amber-200" href="https://t.me/RGLMOfficial" target="_blank" rel="noreferrer">Telegram</a>, or <a className="text-amber-300 underline underline-offset-4 hover:text-amber-200" href="https://discord.gg/5cP6xxtzX" target="_blank" rel="noreferrer">Discord</a>. Choose whichever channel is most convenient. Do not send passwords, wallet recovery phrases, private keys, or other sensitive credentials.</> },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B131E] px-5 pb-24 pt-36 text-slate-300 sm:px-8 lg:px-12">
        <article className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-amber-300">Regalium Tokens · RGLM</p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-slate-500">Last updated: December 22, 2026</p>
          <p className="mt-8 max-w-3xl text-base leading-8 text-slate-300">This policy describes the information that may be processed when you use the Regalium Tokens website and related features. It does not publish the RGLM operator’s identity or geographical details.</p>
          <div className="mt-12 space-y-9">
            {sections.map((section) => <section key={section.title}><h2 className="font-display text-xl font-semibold text-white">{section.title}</h2><div className="mt-3 text-sm leading-7 text-slate-400">{section.body}</div></section>)}
          </div>
          <a href="/terms" className="mt-8 inline-flex text-sm text-amber-300 underline underline-offset-4">Read the Terms of Service</a>
        </article>
      </main>
      <Footer />
    </>
  );
}
