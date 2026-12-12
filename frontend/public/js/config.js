// Shared React hooks + helpers + image data (loaded once, used by all components)
const { useEffect, useMemo, useState } = React;

const LOGO = "/assets/logo.png";

const rupee = (v) => (v == null ? null : `₹${v}/-`);

// All images are served locally from /assets/products (downloaded, no hotlinks)
const P = "/assets/products";

const IMG = {
  hero: `${P}/hero.jpg`,
  dairyBanner: `${P}/banner-dairy.jpg`,
  veebaBanner: `${P}/banner-veeba.jpg`,
};

// A unique image for every product, keyed by its serial number (it.sr).
// Filenames match the product name (brand added where names repeat).
const PRODUCT_IMAGES = {
  1: `${P}/malai-panner.jpg`,
  2: `${P}/malai-mawa.jpg`,
  3: `${P}/green-peas.jpg`,
  4: `${P}/sweet-corn.jpg`,
  5: `${P}/curd-pouch.jpg`,
  6: `${P}/curd-varna.jpg`,
  7: `${P}/nutrilite-butter.jpg`,
  8: `${P}/butter.jpg`,
  9: `${P}/butter-plate.jpg`,
  10: `${P}/process-cheese-amul.jpg`,
  11: `${P}/process-cheese-sonai.jpg`,
  12: `${P}/mozzarella-cheese-amul.jpg`,
  13: `${P}/mozzarella-cheese-sonai.jpg`,
  14: `${P}/fresh-cream-amul.jpg`,
  15: `${P}/fresh-cream-madhusudan.jpg`,
  16: `${P}/ghee.jpg`,
  17: `${P}/white-cheese-dressing.jpg`,
  18: `${P}/pizza-pasta-herby-tomato.jpg`,
  19: `${P}/tandoori-mayo.jpg`,
  20: `${P}/chipotle.jpg`,
  21: `${P}/makhni-gravy.jpg`,
  22: `${P}/honey-mustard.jpg`,
  23: `${P}/cheesy-jalapeno.jpg`,
  24: `${P}/gouda-dressing.jpg`,
  25: `${P}/thousand-island.jpg`,
  26: `${P}/mexican-dressing-mayo.jpg`,
  27: `${P}/schezwan-dip.jpg`,
  28: `${P}/chili-garlic-spread.jpg`,
};

const EMOJI = [
  [/panner|paneer|mawa/i, "🧀"],
  [/pease|peas/i, "🫛"],
  [/corn/i, "🌽"],
  [/curd/i, "🥛"],
  [/cheese|mozrella|mozzarella/i, "🧀"],
  [/butter/i, "🧈"],
  [/cream/i, "🥛"],
  [/ghee/i, "🫙"],
];

const BANNERS = { DAIRY: IMG.dairyBanner, VEEBA: IMG.veebaBanner };

function pickImage(it) {
  return PRODUCT_IMAGES[it.sr] || IMG.hero;
}
function pickEmoji(name) {
  const hit = EMOJI.find(([re]) => re.test(name));
  return hit ? hit[1] : "🍽️";
}
