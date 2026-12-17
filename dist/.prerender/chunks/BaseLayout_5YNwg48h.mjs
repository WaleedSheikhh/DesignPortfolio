import { n as createComponent, t as createAstro } from "./compiler_fzsE1Kku.mjs";
import { g as createRenderInstruction, h as renderHead, m as maybeRenderHead, o as renderComponent, p as renderTemplate, u as renderSlot, x as unescapeHTML, y as addAttribute } from "./server_DtJ-imGr.mjs";
import { createClient } from "@sanity/client";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/astro/components/ClientRouter.astro
createAstro("https://muhammadwaleed.design");
var $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ClientRouter;
	const { fallback = "animate" } = Astro.props;
	return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "C:/Users/User/Documents/GitHub/DesignPortfolio/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/node_modules/astro/components/ClientRouter.astro", void 0);
var site_default = {
	name: "Muhammad Waleed",
	initials: "MW",
	title: "Muhammad Waleed — Independent Product, UI/UX & Brand Designer",
	description: "Independent designer crafting sharp UI/UX systems, digital products, brand identities, and social graphics for startups and growing teams.",
	email: "waleedamir.sh@gmail.com",
	city: "Lahore, Pakistan",
	timezone: "Asia/Karachi",
	availability: {
		"open": true,
		"label": "Available for Jan 2027 projects"
	},
	version: "Portfolio v1.0",
	year: 2026,
	canvasMeta: "1440 × 900",
	replyTime: "Usually replies within 24 hours.",
	stats: {
		"projectsShipped": 42,
		"clients": 19,
		"aiProducts": 4,
		"sinceYear": 2021,
		"experienceYears": 2
	},
	socials: {
		"dribbble": "https://dribbble.com",
		"behance": "https://www.behance.net",
		"instagram": "https://www.instagram.com",
		"linkedin": "https://www.linkedin.com/in/muhammad-waleed-sh/"
	},
	formEndpoint: "https://formspree.io/f/TODO_REPLACE_FORM_ID",
	portrait: "/media/about/portrait.webp",
	cityThumb: "/media/about/city-badge.webp",
	bannerImage: "/media/banner-bg.jpg",
	heroFrames: [
		"/media/hero/frame-01.webp",
		"/media/hero/frame-02.webp",
		"/media/hero/frame-03.webp",
		"/media/hero/frame-04.webp",
		"/media/hero/frame-05.webp",
		"/media/hero/frame-06.webp",
		"/media/hero/frame-07.webp",
		"/media/hero/frame-08.webp",
		"/media/hero/frame-09.webp",
		"/media/hero/frame-10.webp",
		"/media/hero/frame-11.webp",
		"/media/hero/frame-12.webp",
		"/media/hero/frame-13.webp",
		"/media/hero/frame-14.webp",
		"/media/hero/frame-15.webp"
	],
	contactFrames: [
		"/media/hero/frame-02.webp",
		"/media/hero/frame-05.webp",
		"/media/hero/frame-08.webp",
		"/media/hero/frame-11.webp",
		"/media/hero/frame-14.webp"
	],
	toolkit: [
		"Figma",
		"Framer",
		"Illustrator",
		"Photoshop",
		"After Effects",
		"Webflow",
		"Rive",
		"Notion",
		"Linear",
		"Lottie"
	],
	aboutPhotos: [
		{
			"src": "/media/about/studio-01.webp",
			"alt": "Minimalist desk setup with calibrated display and wireframe notebook",
			"frame": "Workspace / Desk 01",
			"speed": -8
		},
		{
			"src": "/media/about/studio-02.webp",
			"alt": "Print identity color swatches and typography proof sheets",
			"frame": "Print / Swatches 02",
			"speed": -18
		},
		{
			"src": "/media/about/studio-03.webp",
			"alt": "Mobile prototype testing across iOS devices on studio table",
			"frame": "Testing / Hardware 03",
			"speed": -6
		},
		{
			"src": "/media/about/studio-04.webp",
			"alt": "Component grid documentation and layout sketches",
			"frame": "Systems / Grid 04",
			"speed": -15
		},
		{
			"src": "/media/about/studio-05.webp",
			"alt": "Packaging mockups and embossed stationery proofs",
			"frame": "Brand / Proofs 05",
			"speed": -11
		},
		{
			"src": "/media/about/studio-06.webp",
			"alt": "Afternoon studio window and design reference library",
			"frame": "Studio / Daylight 06",
			"speed": -20
		},
		{
			"src": "/media/about/studio-07.webp",
			"alt": "Dark-mode financial product screen review in progress",
			"frame": "Review / Screen 07",
			"speed": -9
		}
	]
};
// src/data/projects.json
var projects_default = /*#__PURE__*/ JSON.parse("[{\"slug\":\"kairo-pay\",\"title\":\"Kairo mobile banking\",\"client\":\"Kairo\",\"logo\":\"/brand/clients/kairo.svg\",\"year\":2026,\"role\":\"Lead product designer\",\"services\":[\"UI/UX Design\",\"Product Design\"],\"tools\":[\"Figma\",\"Framer\",\"Rive\"],\"summary\":\"Reimagining multi-currency onboarding and instant transfers for fast-moving founders.\",\"challenge\":\"Kairo's legacy onboarding asked founders for fourteen form screens before showing a live account preview, causing 46% drop-off before KYC verification.\",\"solution\":\"We compressed identity verification into a progressive three-step drawer with instant IBAN previews, clear micro-feedback, and unified Figma component tokens across iOS and Android.\",\"stats\":[{\"value\":38,\"prefix\":\"+\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Sign-up conversion\"},{\"value\":4.8,\"prefix\":\"\",\"suffix\":\"★\",\"decimals\":1,\"label\":\"App Store rating\"},{\"value\":11,\"prefix\":\"\",\"suffix\":\" wk\",\"decimals\":0,\"label\":\"Ship to launch\"}],\"cover\":{\"type\":\"image\",\"src\":\"/media/projects/kairo-pay/cover.webp\",\"poster\":\"/media/projects/kairo-pay/cover.webp\",\"frame\":\"Kairo / Cover\"},\"gallery\":[{\"src\":\"/media/projects/kairo-pay/gallery-01.webp\",\"alt\":\"Kairo mobile account overview and card controls\",\"layout\":\"full\",\"frame\":\"Home Canvas 01\"},{\"src\":\"/media/projects/kairo-pay/gallery-02.webp\",\"alt\":\"Progressive three-step KYC onboarding flow\",\"layout\":\"half\",\"frame\":\"Onboarding 02\"},{\"src\":\"/media/projects/kairo-pay/gallery-03.webp\",\"alt\":\"Multi-currency FX quote and instant transfer receipt\",\"layout\":\"half\",\"frame\":\"FX Transfer 03\"},{\"src\":\"/media/projects/kairo-pay/gallery-04.webp\",\"alt\":\"Component token library and spacing specifications\",\"layout\":\"full\",\"frame\":\"Design System 04\"}],\"liveUrl\":\"https://kairo.example.com\",\"featured\":true,\"order\":1},{\"slug\":\"veltro-workspace\",\"title\":\"Veltro workspace OS\",\"client\":\"Veltro\",\"logo\":\"/brand/clients/veltro.svg\",\"year\":2026,\"role\":\"Senior product designer\",\"services\":[\"Product Design\",\"UI/UX Design\"],\"tools\":[\"Figma\",\"Webflow\",\"Linear\"],\"summary\":\"A modular design system and collaborative planning surface for distributed engineering teams.\",\"challenge\":\"Rapid feature shipping left Veltro with four competing table implementations, inconsistent keyboard shortcuts, and slow designer-to-engineer handoff.\",\"solution\":\"We audited 140 product screens, unified semantic elevation and density tokens, and built a command-first sprint board with crisp visual hierarchy.\",\"stats\":[{\"value\":44,\"prefix\":\"-\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Handoff cycle time\"},{\"value\":96,\"prefix\":\"\",\"suffix\":\"\",\"decimals\":0,\"label\":\"Core UI components\"},{\"value\":4.9,\"prefix\":\"\",\"suffix\":\"★\",\"decimals\":1,\"label\":\"Team NPS score\"}],\"cover\":{\"type\":\"video\",\"src\":\"/media/projects/veltro-workspace/cover.mp4\",\"poster\":\"/media/projects/veltro-workspace/cover.webp\",\"frame\":\"Veltro / Prototype\"},\"gallery\":[{\"src\":\"/media/projects/veltro-workspace/gallery-01.webp\",\"alt\":\"Veltro workspace sprint board and command bar\",\"layout\":\"full\",\"frame\":\"Workspace 01\"},{\"src\":\"/media/projects/veltro-workspace/gallery-02.webp\",\"alt\":\"Semantic token matrix and spacing rules\",\"layout\":\"half\",\"frame\":\"Tokens 02\"},{\"src\":\"/media/projects/veltro-workspace/gallery-03.webp\",\"alt\":\"Keyboard-first issue triage and inspector pane\",\"layout\":\"half\",\"frame\":\"Inspector 03\"}],\"liveUrl\":\"https://veltro.example.com\",\"featured\":true,\"order\":2},{\"slug\":\"nori-wellness\",\"title\":\"Nori habit & sleep app\",\"client\":\"Nori\",\"logo\":\"/brand/clients/nori.svg\",\"year\":2025,\"role\":\"Product & brand designer\",\"services\":[\"UI/UX Design\",\"Branding\"],\"tools\":[\"Figma\",\"After Effects\",\"Lottie\"],\"summary\":\"Calm daily check-ins, tactile sleep rituals, and a warm visual identity built for retention.\",\"challenge\":\"Users loved Nori's audio library but abandoned daily tracking within two weeks because dense charts felt clinical before bedtime.\",\"solution\":\"Replaced complex dashboards with gesture-driven wind-down cards, tactile typographic pacing, and a minimal organic brand system.\",\"stats\":[{\"value\":62,\"prefix\":\"+\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Day-30 retention\"},{\"value\":180,\"prefix\":\"\",\"suffix\":\"k\",\"decimals\":0,\"label\":\"Active installs\"},{\"value\":9,\"prefix\":\"\",\"suffix\":\"\",\"decimals\":0,\"label\":\"Core mobile flows\"}],\"cover\":{\"type\":\"reel\",\"src\":\"/media/projects/nori-wellness/cover.webp\",\"poster\":\"/media/projects/nori-wellness/cover.webp\",\"frame\":\"Nori / Mobile Reel\",\"reel\":{\"aspect\":\"9/16\",\"items\":[\"/media/projects/nori-wellness/reel-01.webp\",\"/media/projects/nori-wellness/reel-02.webp\",\"/media/projects/nori-wellness/reel-03.webp\",\"/media/projects/nori-wellness/reel-04.webp\",\"/media/projects/nori-wellness/reel-05.webp\",\"/media/projects/nori-wellness/reel-06.webp\",\"/media/projects/nori-wellness/reel-07.webp\",\"/media/projects/nori-wellness/reel-08.webp\",\"/media/projects/nori-wellness/reel-09.webp\"]}},\"gallery\":[{\"src\":\"/media/projects/nori-wellness/gallery-01.webp\",\"alt\":\"Nori daily ritual mobile screen suite\",\"layout\":\"full\",\"frame\":\"Mobile Suite 01\"},{\"src\":\"/media/projects/nori-wellness/gallery-02.webp\",\"alt\":\"Nori typographic mark and warm palette system\",\"layout\":\"half\",\"frame\":\"Identity 02\"},{\"src\":\"/media/projects/nori-wellness/gallery-03.webp\",\"alt\":\"Evening wind-down player interaction states\",\"layout\":\"half\",\"frame\":\"Audio Player 03\"}],\"liveUrl\":\"\",\"featured\":true,\"order\":3},{\"slug\":\"sora-identity\",\"title\":\"Sora visual identity\",\"client\":\"Sora Studio\",\"logo\":\"/brand/clients/sora.svg\",\"year\":2025,\"role\":\"Brand & packaging designer\",\"services\":[\"Branding\",\"Social Graphics\"],\"tools\":[\"Illustrator\",\"Photoshop\",\"Figma\"],\"summary\":\"Geometric wordmark, tactile packaging system, and launch graphics for a modern ceramics label.\",\"challenge\":\"Sora Studio needed a cohesive brand foundation capable of scaling from embossed ceramic boxes to sharp editorial Instagram campaigns.\",\"solution\":\"Crafted an architectural monogram, strict grid-driven label templates, and a 40-page brand guideline covering print, web, and social output.\",\"stats\":[{\"value\":54,\"prefix\":\"+\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Launch sell-through\"},{\"value\":12,\"prefix\":\"\",\"suffix\":\" wk\",\"decimals\":0,\"label\":\"Brand launch\"},{\"value\":3.2,\"prefix\":\"\",\"suffix\":\"×\",\"decimals\":1,\"label\":\"Social recall\"}],\"cover\":{\"type\":\"image\",\"src\":\"/media/projects/sora-identity/cover.webp\",\"poster\":\"/media/projects/sora-identity/cover.webp\",\"frame\":\"Sora / Brand Board\"},\"gallery\":[{\"src\":\"/media/projects/sora-identity/gallery-01.webp\",\"alt\":\"Sora geometric wordmark construction and grid\",\"layout\":\"full\",\"frame\":\"Logotype Grid 01\"},{\"src\":\"/media/projects/sora-identity/gallery-02.webp\",\"alt\":\"Minimalist embossed packaging boxes and hang tags\",\"layout\":\"half\",\"frame\":\"Packaging 02\"},{\"src\":\"/media/projects/sora-identity/gallery-03.webp\",\"alt\":\"Editorial launch posters and social cards\",\"layout\":\"half\",\"frame\":\"Launch Kit 03\"}],\"liveUrl\":\"https://sorastudio.example.com\",\"featured\":true,\"order\":4},{\"slug\":\"melo-campaign\",\"title\":\"Melo product launch suite\",\"client\":\"Melo\",\"logo\":\"/brand/clients/melo.svg\",\"year\":2025,\"role\":\"Brand & social designer\",\"services\":[\"Social Graphics\",\"Branding\"],\"tools\":[\"Photoshop\",\"After Effects\",\"Figma\"],\"summary\":\"Modular launch templates and kinetic social campaigns built for a hardware audio startup.\",\"challenge\":\"Melo's marketing team needed dozens of localized launch assets weekly without sacrificing tight typographic craft.\",\"solution\":\"Built an interlocking component kit of 36 social layouts, carousel storyboards, and motion presets tailored to Instagram, LinkedIn, and X.\",\"stats\":[{\"value\":2.4,\"prefix\":\"\",\"suffix\":\"M\",\"decimals\":1,\"label\":\"Organic impressions\"},{\"value\":41,\"prefix\":\"+\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Campaign CTR lift\"},{\"value\":36,\"prefix\":\"\",\"suffix\":\"\",\"decimals\":0,\"label\":\"Modular templates\"}],\"cover\":{\"type\":\"reel\",\"src\":\"/media/projects/melo-campaign/cover.webp\",\"poster\":\"/media/projects/melo-campaign/cover.webp\",\"frame\":\"Melo / Social Reel\",\"reel\":{\"aspect\":\"4/5\",\"items\":[\"/media/projects/melo-campaign/reel-01.webp\",\"/media/projects/melo-campaign/reel-02.webp\",\"/media/projects/melo-campaign/reel-03.webp\",\"/media/projects/melo-campaign/reel-04.webp\",\"/media/projects/melo-campaign/reel-05.webp\",\"/media/projects/melo-campaign/reel-06.webp\",\"/media/projects/melo-campaign/reel-07.webp\",\"/media/projects/melo-campaign/reel-08.webp\",\"/media/projects/melo-campaign/reel-09.webp\"]}},\"gallery\":[{\"src\":\"/media/projects/melo-campaign/gallery-01.webp\",\"alt\":\"Melo hardware launch carousel and social system\",\"layout\":\"full\",\"frame\":\"Campaign System 01\"},{\"src\":\"/media/projects/melo-campaign/gallery-02.webp\",\"alt\":\"Typography lockups for Instagram 4:5 posts\",\"layout\":\"half\",\"frame\":\"Social Kit 02\"},{\"src\":\"/media/projects/melo-campaign/gallery-03.webp\",\"alt\":\"Animated story frames and product spec overlays\",\"layout\":\"half\",\"frame\":\"Motion Cards 03\"}],\"liveUrl\":\"\",\"featured\":true,\"order\":5},{\"slug\":\"onyx-health\",\"title\":\"Onyx patient portal\",\"client\":\"Onyx Health\",\"logo\":\"/brand/clients/onyx.svg\",\"year\":2024,\"role\":\"Lead UI/UX designer\",\"services\":[\"UI/UX Design\",\"Product Design\"],\"tools\":[\"Figma\",\"Framer\",\"Notion\"],\"summary\":\"Accessible lab scheduling and prescription tracking designed for clarity under stress.\",\"challenge\":\"Patients struggled with dense medical terminology and multi-page appointment pickers, resulting in high support call volume.\",\"solution\":\"Redesigned scheduling around plain-language summaries, AA-verified contrast scales, and single-screen time-slot confirmation.\",\"stats\":[{\"value\":51,\"prefix\":\"-\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Booking drop-off\"},{\"value\":99,\"prefix\":\"\",\"suffix\":\"\",\"decimals\":0,\"label\":\"Accessibility score\"},{\"value\":14,\"prefix\":\"\",\"suffix\":\" wk\",\"decimals\":0,\"label\":\"Discovery to MVP\"}],\"cover\":{\"type\":\"video\",\"src\":\"/media/projects/onyx-health/cover.mp4\",\"poster\":\"/media/projects/onyx-health/cover.webp\",\"frame\":\"Onyx / Portal Loop\"},\"gallery\":[{\"src\":\"/media/projects/onyx-health/gallery-01.webp\",\"alt\":\"Onyx Health patient dashboard and appointment calendar\",\"layout\":\"full\",\"frame\":\"Portal Overview 01\"},{\"src\":\"/media/projects/onyx-health/gallery-02.webp\",\"alt\":\"Plain-language lab report summary cards\",\"layout\":\"half\",\"frame\":\"Lab Results 02\"},{\"src\":\"/media/projects/onyx-health/gallery-03.webp\",\"alt\":\"High-contrast mobile booking confirmation sheet\",\"layout\":\"half\",\"frame\":\"Mobile Booking 03\"}],\"liveUrl\":\"https://onyxhealth.example.com\",\"featured\":true,\"order\":6},{\"slug\":\"brik-commerce\",\"title\":\"Brik developer storefront\",\"client\":\"Brik\",\"logo\":\"/brand/clients/brik.svg\",\"year\":2024,\"role\":\"Product designer\",\"services\":[\"Product Design\",\"UI/UX Design\"],\"tools\":[\"Figma\",\"Framer\"],\"summary\":\"Streamlined checkout and hardware configurator for modular workstation accessories.\",\"challenge\":\"Technical buyers bounced when compatibility specifications were buried inside PDF manuals away from the product page.\",\"solution\":\"Embedded live spec badges, keyboard-friendly variant switching, and a persistent compatibility drawer right inside checkout.\",\"stats\":[{\"value\":29,\"prefix\":\"+\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Cart completion\"},{\"value\":18,\"prefix\":\"-\",\"suffix\":\"%\",\"decimals\":0,\"label\":\"Return inquiries\"}],\"cover\":{\"type\":\"image\",\"src\":\"/media/projects/brik-commerce/cover.webp\",\"poster\":\"/media/projects/brik-commerce/cover.webp\",\"frame\":\"Brik / Storefront\"},\"gallery\":[{\"src\":\"/media/projects/brik-commerce/gallery-01.webp\",\"alt\":\"Brik interactive hardware configurator canvas\",\"layout\":\"full\",\"frame\":\"Configurator 01\"},{\"src\":\"/media/projects/brik-commerce/gallery-02.webp\",\"alt\":\"Modular cart drawer and compatibility matrix\",\"layout\":\"half\",\"frame\":\"Cart Drawer 02\"}],\"liveUrl\":\"\",\"featured\":false,\"order\":7},{\"slug\":\"fablex-social\",\"title\":\"Fablex editorial social kit\",\"client\":\"Fablex\",\"logo\":\"/brand/clients/fablex.svg\",\"year\":2024,\"role\":\"Brand & social designer\",\"services\":[\"Social Graphics\",\"Branding\"],\"tools\":[\"Figma\",\"Illustrator\",\"Photoshop\"],\"summary\":\"A bold typographic publishing system for weekly founder essays and LinkedIn carousels.\",\"challenge\":\"Fablex's editorial team wanted their visual essays to feel unmistakably theirs across crowded feeds in seconds.\",\"solution\":\"Created an asymmetric grid system, crisp data-card templates, and high-contrast cover treatments ready for one-click Figma export.\",\"stats\":[{\"value\":3.5,\"prefix\":\"\",\"suffix\":\"×\",\"decimals\":1,\"label\":\"Follower growth\"},{\"value\":48,\"prefix\":\"\",\"suffix\":\"\",\"decimals\":0,\"label\":\"Slide components\"}],\"cover\":{\"type\":\"image\",\"src\":\"/media/projects/fablex-social/cover.webp\",\"poster\":\"/media/projects/fablex-social/cover.webp\",\"frame\":\"Fablex / Editorial\"},\"gallery\":[{\"src\":\"/media/projects/fablex-social/gallery-01.webp\",\"alt\":\"Fablex multi-slide LinkedIn carousel system\",\"layout\":\"full\",\"frame\":\"Carousel Grid 01\"},{\"src\":\"/media/projects/fablex-social/gallery-02.webp\",\"alt\":\"Headline lockups and quote card variations\",\"layout\":\"half\",\"frame\":\"Quote Cards 02\"}],\"liveUrl\":\"\",\"featured\":false,\"order\":8}]");
// src/data/posts.json
var posts_default = [
	{
		"id": "post-01",
		"client": "Melo",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-01.webp",
		"alt": "Melo Series One speaker launch hero poster"
	},
	{
		"id": "post-02",
		"client": "Kairo",
		"platform": "LinkedIn",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-02.webp",
		"alt": "Kairo zero-fee FX breakdown carousel cover"
	},
	{
		"id": "post-03",
		"client": "Nori",
		"platform": "TikTok",
		"aspect": "9/16",
		"type": "video",
		"src": "/media/social/post-03.mp4",
		"poster": "/media/social/post-03.webp",
		"alt": "Nori evening ritual app walkthrough motion clip"
	},
	{
		"id": "post-04",
		"client": "Sora Studio",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-04.webp",
		"alt": "Sora Autumn stoneware collection lookbook tile"
	},
	{
		"id": "post-05",
		"client": "Veltro",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-05.webp",
		"alt": "Veltro v2.4 release feature highlight card"
	},
	{
		"id": "post-06",
		"client": "Fablex",
		"platform": "LinkedIn",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-06.webp",
		"alt": "Fablex typography essay editorial slide"
	},
	{
		"id": "post-07",
		"client": "Melo",
		"platform": "TikTok",
		"aspect": "9/16",
		"type": "video",
		"src": "/media/social/post-07.mp4",
		"poster": "/media/social/post-07.webp",
		"alt": "Melo tactile dial reveal motion graphic"
	},
	{
		"id": "post-08",
		"client": "Brik",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-08.webp",
		"alt": "Brik anodized desk rail spec graphic"
	},
	{
		"id": "post-09",
		"client": "Kairo",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-09.webp",
		"alt": "Kairo instant virtual card announcement"
	},
	{
		"id": "post-10",
		"client": "Sora Studio",
		"platform": "LinkedIn",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-10.webp",
		"alt": "Sora sustainable packaging process post"
	},
	{
		"id": "post-11",
		"client": "Nori",
		"platform": "Instagram",
		"aspect": "9/16",
		"type": "image",
		"src": "/media/social/post-11.webp",
		"alt": "Nori morning breathwork reminder story"
	},
	{
		"id": "post-12",
		"client": "Veltro",
		"platform": "LinkedIn",
		"aspect": "4/5",
		"type": "video",
		"src": "/media/social/post-12.mp4",
		"poster": "/media/social/post-12.webp",
		"alt": "Veltro command palette keyboard shortcut reel"
	},
	{
		"id": "post-13",
		"client": "Fablex",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-13.webp",
		"alt": "Fablex founder metric chart graphic"
	},
	{
		"id": "post-14",
		"client": "Melo",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-14.webp",
		"alt": "Melo studio acoustic engineering quote post"
	},
	{
		"id": "post-15",
		"client": "Brik",
		"platform": "LinkedIn",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-15.webp",
		"alt": "Brik modular dock compatibility chart"
	},
	{
		"id": "post-16",
		"client": "Kairo",
		"platform": "TikTok",
		"aspect": "9/16",
		"type": "video",
		"src": "/media/social/post-16.mp4",
		"poster": "/media/social/post-16.webp",
		"alt": "Kairo onboarding speed comparison clip"
	},
	{
		"id": "post-17",
		"client": "Sora Studio",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-17.webp",
		"alt": "Sora embossed monogram stationery detail"
	},
	{
		"id": "post-18",
		"client": "Veltro",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-18.webp",
		"alt": "Veltro dark mode elevation token study"
	},
	{
		"id": "post-19",
		"client": "Nori",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-19.webp",
		"alt": "Nori sleep science infographic slide"
	},
	{
		"id": "post-20",
		"client": "Fablex",
		"platform": "LinkedIn",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-20.webp",
		"alt": "Fablex annual design retrospective cover"
	},
	{
		"id": "post-21",
		"client": "Melo",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-21.webp",
		"alt": "Melo pre-order countdown announcement card"
	},
	{
		"id": "post-22",
		"client": "Kairo",
		"platform": "LinkedIn",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-22.webp",
		"alt": "Kairo Series A milestone metrics post"
	},
	{
		"id": "post-23",
		"client": "Brik",
		"platform": "Instagram",
		"aspect": "9/16",
		"type": "image",
		"src": "/media/social/post-23.webp",
		"alt": "Brik machined aluminum texture close-up story"
	},
	{
		"id": "post-24",
		"client": "Sora Studio",
		"platform": "TikTok",
		"aspect": "9/16",
		"type": "video",
		"src": "/media/social/post-24.mp4",
		"poster": "/media/social/post-24.webp",
		"alt": "Sora unboxing reveal kinetic typography clip"
	},
	{
		"id": "post-25",
		"client": "Veltro",
		"platform": "LinkedIn",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-25.webp",
		"alt": "Veltro design system audit stats card"
	},
	{
		"id": "post-26",
		"client": "Nori",
		"platform": "X",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-26.webp",
		"alt": "Nori community milestone appreciation graphic"
	},
	{
		"id": "post-27",
		"client": "Fablex",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-27.webp",
		"alt": "Fablex serif-sans pairing specimen card"
	},
	{
		"id": "post-28",
		"client": "Melo",
		"platform": "LinkedIn",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-28.webp",
		"alt": "Melo retail packaging launch announcement"
	},
	{
		"id": "post-29",
		"client": "Kairo",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-29.webp",
		"alt": "Kairo multi-currency wallet tip card"
	},
	{
		"id": "post-30",
		"client": "Brik",
		"platform": "Instagram",
		"aspect": "4/5",
		"type": "image",
		"src": "/media/social/post-30.webp",
		"alt": "Brik desk setup inspiration feature post"
	},
	{
		"id": "post-31",
		"client": "Sora Studio",
		"platform": "X",
		"aspect": "1/1",
		"type": "image",
		"src": "/media/social/post-31.webp",
		"alt": "Sora minimalist glaze palette chart"
	},
	{
		"id": "post-32",
		"client": "Veltro",
		"platform": "Instagram",
		"aspect": "9/16",
		"type": "image",
		"src": "/media/social/post-32.webp",
		"alt": "Veltro conference booth vertical teaser"
	}
];
// src/data/services.json
var services_default = [
	{
		"id": "01",
		"name": "UI/UX Design",
		"before": "UI/UX",
		"after": "design",
		"media": {
			"type": "video",
			"src": ["/media/services/uiux.mp4"],
			"poster": "/media/services/uiux-poster.webp",
			"alt": "Interactive UI flow and prototype navigation recording"
		},
		"description": "Research-backed user flows, clean information architecture, and high-craft interfaces built to convert and delight.",
		"deliverables": [
			"Research",
			"Wireframes",
			"Prototypes",
			"Usability testing"
		]
	},
	{
		"id": "02",
		"name": "Product Design",
		"before": "Product",
		"after": "design",
		"media": {
			"type": "video",
			"src": ["/media/services/product.mp4"],
			"poster": "/media/services/product-poster.webp",
			"alt": "Scalable component tokens and web application mockup loop"
		},
		"description": "End-to-end digital product architecture from zero-to-one MVPs to scalable multi-platform design systems.",
		"deliverables": [
			"Design systems",
			"MVP design",
			"Interaction design",
			"Dev handoff"
		]
	},
	{
		"id": "03",
		"name": "Branding",
		"before": "Branding",
		"after": "",
		"media": {
			"type": "flip",
			"src": [
				"/media/services/brand-01.webp",
				"/media/services/brand-02.webp",
				"/media/services/brand-03.webp",
				"/media/services/brand-04.webp"
			],
			"alt": "Brand identity marks, typography grids, and packaging specimens"
		},
		"description": "Distinctive visual systems, geometric wordmarks, and cohesive brand rules engineered to stand out across every touchpoint.",
		"deliverables": [
			"Logo",
			"Visual identity",
			"Guidelines",
			"Packaging"
		]
	},
	{
		"id": "04",
		"name": "Social Graphics",
		"before": "Social",
		"after": "graphics",
		"media": {
			"type": "flip",
			"src": [
				"/media/services/social-01.webp",
				"/media/services/social-02.webp",
				"/media/services/social-03.webp",
				"/media/services/social-04.webp"
			],
			"alt": "Campaign launch carousels, social templates, and motion graphics"
		},
		"description": "Scroll-stopping launch visuals, modular social kits, and crisp editorial carousels designed for high-growth teams.",
		"deliverables": [
			"Post templates",
			"Campaign graphics",
			"Carousels",
			"Motion posts"
		]
	}
];
// src/data/clients.json
var clients_default = [
	{
		"name": "OmniStop",
		"slug": "omnistop",
		"logo": "/brand/clients/omnistop.png",
		"width": 78,
		"height": 28
	},
	{
		"name": "DeedNote",
		"slug": "deednote",
		"logo": "/brand/clients/deednote.png",
		"width": 127,
		"height": 26
	},
	{
		"name": "Toys Hutch",
		"slug": "toys-hutch",
		"logo": "/brand/clients/toys-hutch.png",
		"width": 66,
		"height": 34
	},
	{
		"name": "timemizwo",
		"slug": "timemizwo",
		"logo": "/brand/clients/timemizwo.png",
		"width": 119,
		"height": 28
	},
	{
		"name": "Tryovix",
		"slug": "tryovix",
		"logo": "/brand/clients/tryovix.png",
		"width": 85,
		"height": 28
	},
	{
		"name": "Fashion Studio",
		"slug": "fashion-studio",
		"logo": "/brand/clients/fashion-studio.png",
		"width": 113,
		"height": 28
	},
	{
		"name": "Meissasoft",
		"slug": "meissasoft",
		"logo": "/brand/clients/meissasoft.png",
		"width": 119,
		"height": 28
	},
	{
		"name": "MeiChat",
		"slug": "meichat",
		"logo": "/brand/clients/meichat.png",
		"width": 114,
		"height": 26
	}
];
// src/data/testimonials.json
var testimonials_default = [
	{
		"quote": "Waleed turned a fourteen-step maze into a three-minute flow people actually enjoy.",
		"name": "Tariq Mansoor",
		"role": "Head of Product",
		"company": "Kairo",
		"avatar": "/media/about/avatar-01.webp",
		"logo": "/brand/clients/kairo.svg",
		"thumb": "/media/projects/kairo-pay/reel-thumb.webp",
		"projectSlug": "kairo-pay"
	},
	{
		"quote": "Our engineers finally trust the Figma files. Every state, token, and edge case is crystal clear.",
		"name": "Elena Rostova",
		"role": "VP of Engineering",
		"company": "Veltro",
		"avatar": "/media/about/avatar-02.webp",
		"logo": "/brand/clients/veltro.svg",
		"thumb": "/media/projects/veltro-workspace/reel-thumb.webp",
		"projectSlug": "veltro-workspace"
	},
	{
		"quote": "Retention jumped within weeks of launch. The mobile cadence feels effortless and calm.",
		"name": "Hannah Kim",
		"role": "Co-Founder",
		"company": "Nori",
		"avatar": "/media/about/avatar-03.webp",
		"logo": "/brand/clients/nori.svg",
		"thumb": "/media/projects/nori-wellness/reel-01.webp",
		"projectSlug": "nori-wellness"
	},
	{
		"quote": "He built a visual identity that works just as sharply on stoneware boxes as on social.",
		"name": "Sana Alvi",
		"role": "Creative Director",
		"company": "Sora Studio",
		"avatar": "/media/about/avatar-04.webp",
		"logo": "/brand/clients/sora.svg",
		"thumb": "/media/projects/sora-identity/reel-thumb.webp",
		"projectSlug": "sora-identity"
	},
	{
		"quote": "Thirty-six modular templates gave our team weeks of launch momentum from day one.",
		"name": "Marcus Vance",
		"role": "Growth Lead",
		"company": "Melo",
		"avatar": "/media/about/avatar-05.webp",
		"logo": "/brand/clients/melo.svg",
		"thumb": "/media/projects/melo-campaign/reel-01.webp",
		"projectSlug": "melo-campaign"
	},
	{
		"quote": "Accessible, calm, and zero hand-holding required. Our booking drop-off was cut in half.",
		"name": "Dr. Nadia Okafor",
		"role": "Director of Digital Care",
		"company": "Onyx Health",
		"avatar": "/media/about/avatar-06.webp",
		"logo": "/brand/clients/onyx.svg",
		"thumb": "/media/projects/onyx-health/reel-thumb.webp",
		"projectSlug": "onyx-health"
	}
];
// src/data/experience.json
var experience_default = [
	{
		"role": "Visual & Brand Designer",
		"company": "Northline Digital",
		"start": 2021,
		"end": 2022,
		"frame": "Role / 01"
	},
	{
		"role": "UI/UX Designer",
		"company": "Kiteform Studio",
		"start": 2022,
		"end": 2023.5,
		"frame": "Role / 02"
	},
	{
		"role": "Senior Product Designer",
		"company": "Veltro Systems",
		"start": 2023.5,
		"end": 2025,
		"frame": "Role / 03"
	},
	{
		"role": "Independent Product & Brand Designer",
		"company": "Muhammad Waleed Studio",
		"start": 2025,
		"end": 2026,
		"frame": "Role / 04"
	}
];
// src/data/frames.json
var frames_default = [
	{
		"client": "Kairo",
		"name": "Onboarding 02",
		"thumb": "/media/frames/frame-01.webp",
		"w": 390,
		"h": 844,
		"alt": "Kairo mobile onboarding artboard"
	},
	{
		"client": "Veltro",
		"name": "Sprint Board",
		"thumb": "/media/frames/frame-02.webp",
		"w": 1440,
		"h": 900,
		"alt": "Veltro desktop sprint board frame"
	},
	{
		"client": "Sora",
		"name": "Wordmark Spec",
		"thumb": "/media/frames/frame-03.webp",
		"w": 1200,
		"h": 800,
		"alt": "Sora Studio brand spacing sheet"
	},
	{
		"client": "Melo",
		"name": "Launch Slide 04",
		"thumb": "/media/frames/frame-04.webp",
		"w": 1080,
		"h": 1350,
		"alt": "Melo vertical campaign poster"
	},
	{
		"client": "Nori",
		"name": "Sleep Card",
		"thumb": "/media/frames/frame-05.webp",
		"w": 390,
		"h": 844,
		"alt": "Nori mobile wind-down screen"
	},
	{
		"client": "Onyx",
		"name": "Lab Summary",
		"thumb": "/media/frames/frame-06.webp",
		"w": 1280,
		"h": 800,
		"alt": "Onyx Health lab report interface"
	},
	{
		"client": "Fablex",
		"name": "Issue Cover",
		"thumb": "/media/frames/frame-07.webp",
		"w": 1080,
		"h": 1080,
		"alt": "Fablex square editorial cover"
	},
	{
		"client": "Brik",
		"name": "Spec Drawer",
		"thumb": "/media/frames/frame-08.webp",
		"w": 1440,
		"h": 900,
		"alt": "Brik hardware configurator frame"
	},
	{
		"client": "Kairo",
		"name": "Card Controls",
		"thumb": "/media/frames/frame-09.webp",
		"w": 390,
		"h": 844,
		"alt": "Kairo virtual card management screen"
	},
	{
		"client": "Tidewell",
		"name": "Brand Grid",
		"thumb": "/media/frames/frame-10.webp",
		"w": 1200,
		"h": 800,
		"alt": "Tidewell packaging system layout"
	},
	{
		"client": "Melo",
		"name": "Story Frame",
		"thumb": "/media/frames/frame-11.webp",
		"w": 1080,
		"h": 1920,
		"alt": "Melo social story motion card"
	},
	{
		"client": "Veltro",
		"name": "Token Matrix",
		"thumb": "/media/frames/frame-12.webp",
		"w": 1440,
		"h": 900,
		"alt": "Veltro design token reference sheet"
	},
	{
		"client": "Kiteform",
		"name": "Hero Exploration",
		"thumb": "/media/frames/frame-13.webp",
		"w": 1440,
		"h": 900,
		"alt": "Kiteform landing page hero grid"
	},
	{
		"client": "Sora",
		"name": "Color Swatches",
		"thumb": "/media/frames/frame-14.webp",
		"w": 1080,
		"h": 1080,
		"alt": "Sora Studio identity swatch card"
	},
	{
		"client": "Nori",
		"name": "Breath Timer",
		"thumb": "/media/frames/frame-15.webp",
		"w": 390,
		"h": 844,
		"alt": "Nori breathing cue mobile screen"
	},
	{
		"client": "Zeno",
		"name": "Feed Template",
		"thumb": "/media/frames/frame-16.webp",
		"w": 1080,
		"h": 1350,
		"alt": "Zeno Grid social announcement post"
	}
];
// src/data/content.ts
var lastName = site_default.name.split(" ").slice(-1)[0];
var fallback = {
	site: {
		...site_default,
		copy: {
			heroLine1: "I design",
			heroLine2: "products",
			heroLine3: "love to use",
			heroTagline: "Independent designer helping startups and brands look sharp and work beautifully.",
			selectedWorkTitle: "Selected work",
			selectedWorkDescription: "Product flows, design systems, and brand launches crafted for clarity and measurable growth.",
			servicesTitle: "Services and capabilities",
			aboutHeadline: `Hi, I'm ${site_default.name} — a designer who turns ideas into products.`,
			aboutDescription: `About ${site_default.name} — independent product, UI/UX, and brand designer turning complex workflows into intuitive digital products.`,
			aboutLine1: `Hi, I'm ${lastName} —`,
			aboutLine2: "a designer who turns",
			aboutLine3: "ideas into products",
			aboutParagraph1: "I'm a product designer focused on turning complex workflows into intuitive, high-craft digital products — from early information architecture and rapid prototyping to scalable design systems built for clean engineering handoff.",
			aboutParagraph2: "Whether shaping a zero-to-one AI product, untangling core user flows, or defining reusable UI foundations across web and mobile, every screen is grounded in usability, visual hierarchy, and measurable product outcomes.",
			workHeadline: "Work",
			workDescription: "Product flows, component systems, brand identities, and launch assets shipped for startups and product teams.",
			socialHeadline: "Social content",
			socialDescription: "Modular post systems, launch campaigns, editorial carousels, and short-form motion pieces.",
			contactHeadline: "Let's make something great",
			contactDescription: "Start a product design, UI/UX, brand identity, or social graphics project."
		},
		formOptions: {
			needs: [
				"UI/UX Design",
				"Product Design",
				"Branding",
				"Social Graphics",
				"Not sure yet"
			],
			budgets: [
				"<$1k",
				"$1–2k",
				"$2–5k",
				"$5–10k",
				"$10k+"
			],
			timelines: [
				"ASAP",
				"1–3 months",
				"Flexible"
			]
		}
	},
	projects: projects_default,
	posts: posts_default,
	services: services_default,
	clients: clients_default,
	testimonials: testimonials_default,
	experience: experience_default,
	frames: frames_default
};
var client = createClient({
	projectId: "your-sanity-project-id",
	dataset: "production",
	apiVersion: "2026-12-17",
	useCdn: false
});
var cache = /* @__PURE__ */ new Map();
var queries = {
	site: `*[_type == "siteSettings" && _id == "siteSettings"][0]{
    ...,
    "portraitImageUrl": portraitImage.asset->url,
    "cityThumbImageUrl": cityThumbImage.asset->url,
    "bannerImageAssetUrl": bannerImageAsset.asset->url,
    "heroFrameImageUrls": heroFrameImages[].asset->url,
    "contactFrameImageUrls": contactFrameImages[].asset->url,
    aboutPhotos[]{..., "imageUrl": image.asset->url}
  }`,
	projects: `*[_type == "project"] | order(order asc){
    ...,
    "logoImageUrl": logoImage.asset->url,
    cover{..., "imageUrl": image.asset->url, "videoUrl": video.asset->url, "posterImageUrl": posterImage.asset->url,
      reel{..., items[]{..., "imageUrl": image.asset->url}}},
    gallery[]{..., "imageUrl": image.asset->url}
  }`,
	posts: `*[_type == "socialPost"] | order(order asc){
    ...,
    "imageUrl": image.asset->url,
    "videoUrl": video.asset->url,
    "posterImageUrl": posterImage.asset->url
  }`,
	services: `*[_type == "service"] | order(order asc){
    ...,
    media{..., "posterImageUrl": posterImage.asset->url, "itemUrls": items[]{
      "imageUrl": asset->url, "videoUrl": asset->url
    }}
  }`,
	clients: `*[_type == "client"] | order(order asc){..., "logoImageUrl": logoImage.asset->url}`,
	testimonials: `*[_type == "testimonial"] | order(order asc){
    ...,
    "avatarImageUrl": avatarImage.asset->url,
    "logoImageUrl": logoImage.asset->url,
    "thumbImageUrl": thumbImage.asset->url
  }`,
	experience: `*[_type == "experience"] | order(order asc){...}`,
	frames: `*[_type == "frame"] | order(order asc){..., "thumbImageUrl": thumbImage.asset->url}`
};
function urlOr(value, uploaded) {
	return uploaded || value;
}
function mergeImageUrls(existing, uploaded) {
	if (!uploaded?.some(Boolean)) return existing || [];
	return Array.from({ length: Math.max(existing?.length || 0, uploaded.length) }, (_, index) => uploaded[index] || existing?.[index]).filter((url) => Boolean(url));
}
function normalize(key, result) {
	if (key === "site") {
		if (!result) return fallback.site;
		return {
			...fallback.site,
			...result,
			availability: {
				...fallback.site.availability,
				...result.availability
			},
			stats: {
				...fallback.site.stats,
				...result.stats
			},
			socials: {
				...fallback.site.socials,
				...result.socials
			},
			copy: {
				...fallback.site.copy,
				...result.copy
			},
			formOptions: {
				...fallback.site.formOptions,
				...result.formOptions
			},
			portrait: urlOr(result.portrait, result.portraitImageUrl),
			cityThumb: urlOr(result.cityThumb, result.cityThumbImageUrl),
			bannerImage: urlOr(result.bannerImage, result.bannerImageAssetUrl),
			heroFrames: mergeImageUrls(result.heroFrames, result.heroFrameImageUrls).length ? mergeImageUrls(result.heroFrames, result.heroFrameImageUrls) : fallback.site.heroFrames,
			contactFrames: mergeImageUrls(result.contactFrames, result.contactFrameImageUrls).length ? mergeImageUrls(result.contactFrames, result.contactFrameImageUrls) : fallback.site.contactFrames,
			aboutPhotos: result.aboutPhotos?.map((photo) => ({
				...photo,
				src: urlOr(photo.src, photo.imageUrl)
			})) || fallback.site.aboutPhotos
		};
	}
	if (!Array.isArray(result) || result.length === 0) return fallback[key];
	if (key === "projects") return result.map((project) => ({
		...project,
		logo: urlOr(project.logo, project.logoImageUrl),
		cover: {
			...project.cover,
			src: urlOr(project.cover?.src, project.cover?.videoUrl || project.cover?.imageUrl),
			poster: urlOr(project.cover?.poster, project.cover?.posterImageUrl || project.cover?.imageUrl),
			reel: project.cover?.reel && {
				...project.cover.reel,
				items: project.cover.reel.items?.map((item) => urlOr(item.src, item.imageUrl)).filter(Boolean)
			}
		},
		gallery: project.gallery?.map((item) => ({
			...item,
			src: urlOr(item.src, item.imageUrl)
		}))
	}));
	if (key === "posts") return result.map((post) => ({
		...post,
		src: urlOr(post.src, post.type === "video" ? post.videoUrl : post.imageUrl),
		poster: urlOr(post.poster, post.posterImageUrl)
	}));
	if (key === "services") return result.map((service) => ({
		...service,
		media: {
			...service.media,
			poster: urlOr(service.media?.poster, service.media?.posterImageUrl),
			src: service.media?.itemUrls?.length ? service.media.itemUrls.map((item) => item?.imageUrl || item?.videoUrl).filter(Boolean) : service.media?.src
		}
	}));
	if (key === "clients") return result.map((item) => ({
		...item,
		logo: urlOr(item.logo, item.logoImageUrl)
	}));
	if (key === "testimonials") return result.map((item) => ({
		...item,
		avatar: urlOr(item.avatar, item.avatarImageUrl),
		logo: urlOr(item.logo, item.logoImageUrl),
		thumb: urlOr(item.thumb, item.thumbImageUrl)
	}));
	if (key === "frames") return result.map((item) => ({
		...item,
		thumb: urlOr(item.thumb, item.thumbImageUrl)
	}));
	return result;
}
function getContent(key) {
	if (!client) return Promise.resolve(fallback[key]);
	let content = cache.get(key);
	if (!content) {
		content = client.fetch(queries[key]).then((result) => normalize(key, result));
		cache.set(key, content);
	}
	return content;
}
// src/components/Preloader.astro
var $$Preloader = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="preloader" data-preloader aria-hidden="true"><div class="preloader__stage"><div class="preloader__arc" data-preloader-arc><!-- 1. Cyan square card --><div class="preloader__sticker preloader__sticker--1" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><rect x="4" y="4" width="102" height="102" rx="8" fill="#7CE0F9" stroke="#0B0B0B" stroke-width="3"></rect><text x="55" y="34" text-anchor="middle" fill="#0B0B0B" font-family="var(--font-display)" font-weight="700" font-size="18" letter-spacing="-0.5">PIXEL</text><circle cx="55" cy="60" r="16" fill="#0B0B0B"></circle><circle cx="50" cy="57" r="3" fill="#7CE0F9"></circle><circle cx="60" cy="57" r="3" fill="#7CE0F9"></circle><path d="M47 65c3 4 13 4 16 0" stroke="#7CE0F9" stroke-width="3" stroke-linecap="round"></path><text x="55" y="94" text-anchor="middle" fill="#0B0B0B" font-family="var(--font-sans)" font-weight="600" font-size="11">CRAFT</text></svg></div><!-- 2. Acid lime oval badge --><div class="preloader__sticker preloader__sticker--2" data-preloader-sticker><svg viewBox="0 0 96 116" fill="none"><ellipse cx="48" cy="58" rx="42" ry="52" fill="#B8F23B" stroke="#0B0B0B" stroke-width="3"></ellipse><ellipse cx="37" cy="48" rx="10" ry="14" transform="rotate(-14 37 48)" fill="#0B0B0B"></ellipse><ellipse cx="59" cy="48" rx="10" ry="14" transform="rotate(14 59 48)" fill="#0B0B0B"></ellipse><ellipse cx="35" cy="45" rx="3.5" ry="5" fill="#B8F23B"></ellipse><ellipse cx="57" cy="45" rx="3.5" ry="5" fill="#B8F23B"></ellipse><path d="M36 78c6 6 18 6 24 0" stroke="#0B0B0B" stroke-width="3.5" stroke-linecap="round"></path></svg></div><!-- 3. Bright yellow jagged starburst --><div class="preloader__sticker preloader__sticker--3" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><path d="M55 6l12 20 23-8-4 23 20 12-20 12 4 23-23-8-12 20-12-20-23 8 4-23L4 55l20-12-4-23 23 8L55 6z" fill="#FFDF33" stroke="#0B0B0B" stroke-width="3" stroke-linejoin="round"></path><circle cx="55" cy="55" r="14" fill="#0B0B0B"></circle><circle cx="55" cy="55" r="6" fill="#FFDF33"></circle></svg></div><!-- 4. Cobalt blue isometric brick --><div class="preloader__sticker preloader__sticker--4" data-preloader-sticker><svg viewBox="0 0 110 100" fill="none"><polygon points="55,10 100,32 55,54 10,32" fill="#3B82F6" stroke="#0B0B0B" stroke-width="3" stroke-linejoin="round"></polygon><polygon points="10,32 55,54 55,90 10,68" fill="#1D4ED8" stroke="#0B0B0B" stroke-width="3" stroke-linejoin="round"></polygon><polygon points="100,32 55,54 55,90 100,68" fill="#2563EB" stroke="#0B0B0B" stroke-width="3" stroke-linejoin="round"></polygon><ellipse cx="42" cy="28" rx="9" ry="5" fill="#60A5FA" stroke="#0B0B0B" stroke-width="2.5"></ellipse><ellipse cx="68" cy="28" rx="9" ry="5" fill="#60A5FA" stroke="#0B0B0B" stroke-width="2.5"></ellipse></svg></div><!-- 5. Orange-red radial sun --><div class="preloader__sticker preloader__sticker--5" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><g stroke="#F2481D" stroke-width="5" stroke-linecap="round"><line x1="55" y1="6" x2="55" y2="20"></line><line x1="55" y1="90" x2="55" y2="104"></line><line x1="6" y1="55" x2="20" y2="55"></line><line x1="90" y1="55" x2="104" y2="55"></line><line x1="20" y1="20" x2="30" y2="30"></line><line x1="80" y1="80" x2="90" y2="90"></line><line x1="90" y1="20" x2="80" y2="30"></line><line x1="30" y1="80" x2="20" y2="90"></line><line x1="34" y1="10" x2="39" y2="23"></line><line x1="71" y1="87" x2="76" y2="100"></line><line x1="10" y1="34" x2="23" y2="39"></line><line x1="87" y1="71" x2="100" y2="76"></line><line x1="76" y1="10" x2="71" y2="23"></line><line x1="39" y1="87" x2="34" y2="100"></line><line x1="100" y1="34" x2="87" y2="39"></line><line x1="23" y1="71" x2="10" y2="76"></line></g><circle cx="55" cy="55" r="28" fill="#0B0B0B" stroke="#F2481D" stroke-width="4"></circle><text x="55" y="61" text-anchor="middle" fill="#FAF9F6" font-family="var(--font-display)" font-weight="700" font-size="18">MW</text></svg></div><!-- 6. Warm cream scalloped seal --><div class="preloader__sticker preloader__sticker--6" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><circle cx="55" cy="55" r="46" fill="#F3E7B3" stroke="#0B0B0B" stroke-width="3" stroke-dasharray="10 5"></circle><circle cx="55" cy="55" r="36" fill="#F3E7B3" stroke="#0B0B0B" stroke-width="2.5"></circle><path d="M36 52c5-12 33-12 38 0" stroke="#0B0B0B" stroke-width="3" stroke-linecap="round"></path><circle cx="44" cy="60" r="3.5" fill="#0B0B0B"></circle><circle cx="66" cy="60" r="3.5" fill="#0B0B0B"></circle><path d="M45 71h20" stroke="#0B0B0B" stroke-width="3" stroke-linecap="round"></path></svg></div><!-- 7. Crimson circular badge --><div class="preloader__sticker preloader__sticker--7" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><circle cx="55" cy="55" r="48" fill="#E1302A" stroke="#0B0B0B" stroke-width="3"></circle><circle cx="55" cy="55" r="24" fill="#0B0B0B"></circle><path d="M43 55l8 8 16-16" stroke="#FAF9F6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="55" cy="18" r="3.5" fill="#0B0B0B"></circle><circle cx="55" cy="92" r="3.5" fill="#0B0B0B"></circle><circle cx="18" cy="55" r="3.5" fill="#0B0B0B"></circle><circle cx="92" cy="55" r="3.5" fill="#0B0B0B"></circle></svg></div><!-- 8. Mint green spark sticker --><div class="preloader__sticker preloader__sticker--8" data-preloader-sticker><svg viewBox="0 0 100 100" fill="none"><path d="M50 8c18 0 38 14 38 42s-20 42-38 42S12 78 12 50 32 8 50 8z" fill="#2CE36A" stroke="#0B0B0B" stroke-width="3"></path><path d="M54 24L34 54h16l-4 22 20-30H50l4-22z" fill="#0B0B0B"></path></svg></div><!-- 9. Bubblegum pink sparkle smiley --><div class="preloader__sticker preloader__sticker--9" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><circle cx="55" cy="55" r="46" fill="#FF7EE2" stroke="#0B0B0B" stroke-width="3"></circle><ellipse cx="42" cy="46" rx="4.5" ry="9" fill="#0B0B0B"></ellipse><ellipse cx="68" cy="46" rx="4.5" ry="9" fill="#0B0B0B"></ellipse><path d="M35 64c5 13 35 13 40 0" stroke="#0B0B0B" stroke-width="4" stroke-linecap="round"></path><path d="M22 24l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8z" fill="#FAF9F6" stroke="#0B0B0B" stroke-width="2" stroke-linejoin="round"></path><path d="M84 74l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z" fill="#FAF9F6" stroke="#0B0B0B" stroke-width="2" stroke-linejoin="round"></path></svg></div><!-- 10. Violet 6-petal flower --><div class="preloader__sticker preloader__sticker--10" data-preloader-sticker><svg viewBox="0 0 110 110" fill="none"><g fill="#6E6599" stroke="#0B0B0B" stroke-width="2.5"><ellipse cx="55" cy="24" rx="14" ry="20"></ellipse><ellipse cx="55" cy="86" rx="14" ry="20"></ellipse><ellipse cx="28" cy="40" rx="14" ry="20" transform="rotate(-60 28 40)"></ellipse><ellipse cx="82" cy="70" rx="14" ry="20" transform="rotate(-60 82 70)"></ellipse><ellipse cx="82" cy="40" rx="14" ry="20" transform="rotate(60 82 40)"></ellipse><ellipse cx="28" cy="70" rx="14" ry="20" transform="rotate(60 28 70)"></ellipse></g><circle cx="55" cy="55" r="14" fill="#FFDF33" stroke="#0B0B0B" stroke-width="2.5"></circle></svg></div><!-- 11. Oversized acid-lime twin eyes --><div class="preloader__sticker preloader__sticker--11" data-preloader-sticker><svg viewBox="0 0 130 96" fill="none"><ellipse cx="38" cy="48" rx="32" ry="40" transform="rotate(-8 38 48)" fill="#B8F23B" stroke="#0B0B0B" stroke-width="3"></ellipse><ellipse cx="92" cy="48" rx="32" ry="40" transform="rotate(8 92 48)" fill="#B8F23B" stroke="#0B0B0B" stroke-width="3"></ellipse><ellipse cx="44" cy="52" rx="11" ry="17" fill="#0B0B0B"></ellipse><ellipse cx="86" cy="52" rx="11" ry="17" fill="#0B0B0B"></ellipse><circle cx="40" cy="46" r="4" fill="#FAF9F6"></circle><circle cx="82" cy="46" r="4" fill="#FAF9F6"></circle></svg></div></div><div class="preloader__counter" data-preloader-counter>00</div></div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Preloader.astro", void 0);
// src/components/ButtonRoll.astro
createAstro("https://muhammadwaleed.design");
var $$ButtonRoll = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ButtonRoll;
	const { label, href, variant = "grey", icon = "+", type = "button", target, rel, class: className = "", id } = Astro.props;
	const classes = [
		"btn-roll",
		`btn-roll--${variant}`,
		className
	].filter(Boolean).join(" ");
	const resolvedRel = target === "_blank" && !rel ? "noopener noreferrer" : rel;
	return renderTemplate`${href ? renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(id, "id")}${addAttribute(href, "href")}${addAttribute(classes, "class")}${addAttribute(target, "target")}${addAttribute(resolvedRel, "rel")}><span class="btn-roll__track"><span class="btn-roll__copy btn-roll__copy--primary">${label}</span><span class="btn-roll__copy btn-roll__copy--clone" aria-hidden="true">${label}</span></span>${icon && renderTemplate`<span class="btn-roll__plus" aria-hidden="true">${icon}</span>`}</a>` : renderTemplate`<button${addAttribute(id, "id")}${addAttribute(type, "type")}${addAttribute(classes, "class")}><span class="btn-roll__track"><span class="btn-roll__copy btn-roll__copy--primary">${label}</span><span class="btn-roll__copy btn-roll__copy--clone" aria-hidden="true">${label}</span></span>${icon && renderTemplate`<span class="btn-roll__plus" aria-hidden="true">${icon}</span>`}</button>`}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/ButtonRoll.astro", void 0);
// src/components/Header.astro
createAstro("https://muhammadwaleed.design");
var $$Header = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const site = await getContent("site");
	const pathname = Astro.url.pathname.replace(/\/+$/, "") || "/";
	const navItems = [
		{
			label: "Work",
			href: "/work",
			active: pathname === "/work" || pathname.startsWith("/work/")
		},
		{
			label: "Social Content",
			href: "/social-content",
			active: pathname === "/social-content"
		},
		{
			label: "About Me",
			href: "/about",
			active: pathname === "/about"
		},
		{
			label: "Contact",
			href: "/contact",
			active: pathname === "/contact"
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<header class="site-header" data-site-header><a href="/" class="site-header__brand"${addAttribute(`${site.name} — Home`, "aria-label")}><span class="site-header__name">${site.name}</span></a><nav class="site-header__nav" aria-label="Primary navigation">${navItems.map((item) => renderTemplate`<a${addAttribute(item.href, "href")} class="site-header__link"${addAttribute(item.active ? "page" : void 0, "aria-current")}>${item.label}</a>`)}</nav><div class="site-header__actions">${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "Let's talk",
		"href": "/contact",
		"variant": "grey"
	})}</div><button type="button" class="site-header__menu-btn" aria-expanded="false" aria-controls="mobile-menu-overlay" data-menu-toggle>Menu</button></header>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Header.astro", void 0);
// src/components/Count.astro
createAstro("https://muhammadwaleed.design");
var $$Count = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Count;
	const { value, pad = 2, class: className = "" } = Astro.props;
	const num = typeof value === "number" ? String(value).padStart(pad, "0") : value;
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(["count-sup", className].filter(Boolean).join(" "), "class")}>(${num})</span>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Count.astro", void 0);
// src/components/Clock.astro
createAstro("https://muhammadwaleed.design");
var $$Clock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Clock;
	const { timezone, variant = "inline", class: className = "" } = Astro.props;
	function getClockParts(tz) {
		const now = /* @__PURE__ */ new Date();
		const timeParts = new Intl.DateTimeFormat("en-US", {
			timeZone: tz,
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: true
		}).formatToParts(now);
		const get = (type) => timeParts.find((p) => p.type === type)?.value || "";
		const hhmmss = `${get("hour")}:${get("minute")}:${get("second")}`;
		const hhmm = `${get("hour")}:${get("minute")}`;
		const dayPeriod = get("dayPeriod");
		const dateShort = new Intl.DateTimeFormat("en-US", {
			timeZone: tz,
			weekday: "short",
			month: "short",
			day: "numeric"
		}).format(now);
		const dateLong = new Intl.DateTimeFormat("en-US", {
			timeZone: tz,
			weekday: "long",
			month: "short",
			day: "numeric"
		}).format(now);
		const tzPart = new Intl.DateTimeFormat("en-US", {
			timeZone: tz,
			timeZoneName: "shortOffset"
		}).formatToParts(now).find((p) => p.type === "timeZoneName")?.value || "GMT+00";
		const offset = tzPart === "GMT" || tzPart === "UTC" ? "GMT+00" : tzPart.replace(/GMT([+-])(\d)(?!\d)/, "GMT$10$2");
		return {
			hhmmss,
			dayPeriod,
			dateShort,
			offset,
			inlineText: `${hhmm} ${dayPeriod} ${dateLong} (${offset})`
		};
	}
	const initial = getClockParts(timezone);
	return renderTemplate`${variant === "widget" ? renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["clock-widget", className].filter(Boolean).join(" "), "class")} data-clock-widget${addAttribute(timezone, "data-clock-tz")}><div class="clock-widget__top"><span class="clock-widget__label"><span class="clock-widget__dot" aria-hidden="true"></span>Local time</span><span class="clock-widget__tz" data-clock-tz-label>${initial.offset}</span></div><time class="clock-widget__time" data-clock-time><span data-clock-hms>${initial.hhmmss}</span><span class="clock-widget__period" data-clock-period>${initial.dayPeriod}</span></time><div class="clock-widget__date" data-clock-date>${initial.dateShort}</div></div>` : renderTemplate`<time${addAttribute(["live-clock", className].filter(Boolean).join(" "), "class")} data-clock${addAttribute(timezone, "data-clock-tz")}>${initial.inlineText}</time>`}`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Clock.astro", void 0);
// src/components/Availability.astro
createAstro("https://muhammadwaleed.design");
var $$Availability = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Availability;
	const { open, label, class: className = "" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(["availability", className].filter(Boolean).join(" "), "class")}><span${addAttribute(["availability__dot", open ? "availability__dot--open" : "availability__dot--closed"].join(" "), "class")} aria-hidden="true"></span><span>${label}</span></span>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Availability.astro", void 0);
// src/components/MenuOverlay.astro
createAstro("https://muhammadwaleed.design");
var $$MenuOverlay = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MenuOverlay;
	const site = await getContent("site");
	const pathname = Astro.url.pathname.replace(/\/+$/, "") || "/";
	const navItems = [
		{
			label: "Work",
			count: "01",
			href: "/work",
			active: pathname === "/work" || pathname.startsWith("/work/")
		},
		{
			label: "Social Content",
			count: "02",
			href: "/social-content",
			active: pathname === "/social-content"
		},
		{
			label: "About Me",
			count: "03",
			href: "/about",
			active: pathname === "/about"
		},
		{
			label: "Contact",
			count: "04",
			href: "/contact",
			active: pathname === "/contact"
		}
	];
	const socials = [
		{
			label: "Dribbble",
			href: site.socials.dribbble
		},
		{
			label: "Behance",
			href: site.socials.behance
		},
		{
			label: "Instagram",
			href: site.socials.instagram
		},
		{
			label: "LinkedIn",
			href: site.socials.linkedin
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<div id="mobile-menu-overlay" class="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true" data-menu-overlay><nav class="menu-overlay__nav" aria-label="Mobile navigation">${navItems.map((item, idx) => renderTemplate`<div class="menu-overlay__item"><a${addAttribute(item.href, "href")} class="menu-overlay__link"${addAttribute(`transition-delay: ${idx * 60}ms`, "style")}${addAttribute(item.active ? "page" : void 0, "aria-current")} data-menu-link><span>${item.label}</span>${renderComponent($$result, "Count", $$Count, { "value": item.count })}</a></div>`)}</nav><div class="menu-overlay__footer"><div class="menu-overlay__cta">${renderComponent($$result, "ButtonRoll", $$ButtonRoll, {
		"label": "Let's talk",
		"href": "/contact",
		"variant": "dark"
	})}</div><div class="menu-overlay__socials">${socials.map((s) => renderTemplate`<a${addAttribute(s.href, "href")} target="_blank" rel="noopener noreferrer">${s.label}</a>`)}</div><div class="menu-overlay__meta">${renderComponent($$result, "Clock", $$Clock, { "timezone": site.timezone })}${renderComponent($$result, "Availability", $$Availability, {
		"open": site.availability.open,
		"label": site.availability.label
	})}</div></div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/MenuOverlay.astro", void 0);
// src/components/Wordmark.astro
var $$Wordmark = createComponent(async ($$result, $$props, $$slots) => {
	const site = await getContent("site");
	return renderTemplate`${maybeRenderHead($$result)}<div class="wordmark-mask" data-wordmark-wrap><div class="wordmark" data-wordmark${addAttribute(site.name, "aria-label")}><svg class="wordmark__svg" viewBox="0 0 1245 156" fill="none" role="img"${addAttribute(site.name, "aria-label")} data-wordmark-svg><text x="0" y="124" fill="currentColor" font-family="var(--font-display)" font-weight="600" font-size="146" letter-spacing="-7.5" data-wordmark-text>${site.name}</text></svg><span class="wordmark__reg" aria-hidden="true">®</span></div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Wordmark.astro", void 0);
// src/components/FooterCTA.astro
createAstro("https://muhammadwaleed.design");
var $$FooterCTA = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FooterCTA;
	const { showCta = true } = Astro.props;
	const site = await getContent("site");
	const navLinks = [
		{
			label: "Home",
			href: "/"
		},
		{
			label: "Work",
			href: "/work"
		},
		{
			label: "Social Content",
			href: "/social-content"
		},
		{
			label: "About Me",
			href: "/about"
		},
		{
			label: "Contact",
			href: "/contact"
		}
	];
	const socials = [
		{
			label: "Dribbble",
			href: site.socials.dribbble
		},
		{
			label: "Behance",
			href: site.socials.behance
		},
		{
			label: "Instagram",
			href: site.socials.instagram
		},
		{
			label: "LinkedIn",
			href: site.socials.linkedin
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<footer class="site-footer" data-site-footer><div class="site-footer__top">${showCta ? renderTemplate`<div class="site-footer__cta"><h2 class="site-footer__heading" data-footer-cta-heading>Let's design<br>something people love</h2><div class="site-footer__email-block"><span class="site-footer__email-label">Prefer email instead?</span><a${addAttribute(`mailto:${site.email}`, "href")} class="site-footer__email-link">${site.email}</a></div></div>` : renderTemplate`<div class="site-footer__cta"><div class="site-footer__email-block" style="margin-top: 0;"><span class="site-footer__email-label">Direct email</span><a${addAttribute(`mailto:${site.email}`, "href")} class="site-footer__email-link">${site.email}</a></div></div>`}<div class="site-footer__columns"><div><h3 class="site-footer__col-title">Navigation</h3><ul class="site-footer__list">${navLinks.map((item) => renderTemplate`<li><a${addAttribute(item.href, "href")}>${item.label}</a></li>`)}</ul></div><div><h3 class="site-footer__col-title">Socials</h3><ul class="site-footer__list">${socials.map((item) => renderTemplate`<li><a${addAttribute(item.href, "href")} target="_blank" rel="noopener noreferrer">${item.label}</a></li>`)}</ul></div></div></div>${renderComponent($$result, "Wordmark", $$Wordmark, {})}</footer>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/FooterCTA.astro", void 0);
// src/components/Lightbox.astro
var $$Lightbox = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="lightbox" role="dialog" aria-modal="true" aria-label="Media preview" aria-hidden="true" data-lightbox><div class="lightbox__top"><span class="lightbox__caption" data-lightbox-caption></span><div class="lightbox__controls"><button type="button" class="lightbox__btn" aria-label="Previous media" data-lightbox-prev>←</button><button type="button" class="lightbox__btn" aria-label="Next media" data-lightbox-next>→</button><button type="button" class="lightbox__btn" aria-label="Close preview" data-lightbox-close>Close ✕</button></div></div><div class="lightbox__stage" data-lightbox-stage><div class="lightbox__media-wrap" data-lightbox-wrap><img class="lightbox__img" data-lightbox-img alt="" hidden><video class="lightbox__video" data-lightbox-video muted playsinline loop controls preload="none" hidden></video></div></div><div class="lightbox__bottom"><span data-lightbox-counter>1 / 1</span><span>Use ← → keys or swipe · Esc to close</span></div></div>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/components/Lightbox.astro", void 0);
// src/layouts/BaseLayout.astro
createAstro("https://muhammadwaleed.design");
var $$BaseLayout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const site = await getContent("site");
	const { title = site.title, description = site.description, ogImage = "/og/home.webp", showFooterCta = true, structuredData = null } = Astro.props;
	const canonicalUrl = new URL(Astro.url.pathname, Astro.site || "https://muhammadwaleed.design").toString();
	const ogUrl = new URL(ogImage, Astro.site || "https://muhammadwaleed.design").toString();
	const personSchema = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: site.name,
		jobTitle: "Independent Product, UI/UX & Brand Designer",
		url: (Astro.site || "https://muhammadwaleed.design").toString(),
		email: `mailto:${site.email}`,
		address: {
			"@type": "PostalAddress",
			addressLocality: site.city
		},
		sameAs: Object.values(site.socials).filter(Boolean)
	};
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonicalUrl, "href")}><!-- Preload primary display face --><link rel="preload" href="/fonts/InterTight-SemiBold.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/Inter-Regular.woff2" as="font" type="font/woff2" crossorigin><!-- Open Graph / Twitter --><meta property="og:type" content="website"><meta property="og:site_name"${addAttribute(site.name, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(canonicalUrl, "content")}><meta property="og:image"${addAttribute(ogUrl, "content")}><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogUrl, "content")}><script type="application/ld+json">${unescapeHTML(JSON.stringify(personSchema))}<\/script>${structuredData && renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(structuredData))}<\/script>`}<script>
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          document.documentElement.classList.add('has-seen-preloader');
        }
      } catch {}
    <\/script>${renderComponent($$result, "ClientRouter", $$ClientRouter, {})}${renderHead($$result)}</head><body><a href="#main-content" class="skip-link">Skip to content</a>${renderComponent($$result, "Preloader", $$Preloader, {})}${renderComponent($$result, "Header", $$Header, {})}${renderComponent($$result, "MenuOverlay", $$MenuOverlay, {})}<main id="main-content" class="site-main" tabindex="-1">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "FooterCTA", $$FooterCTA, { "showCta": showFooterCta })}${renderComponent($$result, "Lightbox", $$Lightbox, {})}<div data-astro-transition-persist="page-wipe" class="page-wipe" data-page-wipe aria-hidden="true"></div>${renderScript($$result, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "C:/Users/User/Documents/GitHub/DesignPortfolio/src/layouts/BaseLayout.astro", "self");
export { getContent as a, $$ButtonRoll as i, $$Clock as n, $$Count as r, $$BaseLayout as t };
