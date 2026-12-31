export type ProductCategory = 'all' | 'floral' | 'sculptural' | 'carousel';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Exclude<ProductCategory, 'all'>;
  image: string;
  note: string;
  story: string;
  shape: string;
  colour: string;
  detail: string;
}

export interface ReviewEntry {
  id: string;
  author: string;
  candleName?: string;
  text: string;
  createdAt: string;
}

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrALN2K2jJWTLswrOUBU-cA9EOQGfPoQORmiSXCyauqh5uI_azdNSRXedU_Ef5hYfa0ck4mCXwcZu9iUy7fhLB60vlD14RhtNdSGIXysQM4LfEPPn5YSSyvBVCiRwvZ3q34lrn3RLxVitR1D5cyj8XPONtkSR_JjJt0YwL8vNHiIkpdeZpYrznEI7wEsEfRnoO3IdZ7qLsQbbg2w0TXn0BC2YFLREG-BoHTpnBaXKMU',
  heroCandles:
    'https://lh3.googleusercontent.com/aida/ALJJyrACDp5-3YxGjvAJBBI2Coz2UsCCcvvKFiPt3n2bb0yILf1U6GgLE3MyQklN4oziXagQCZg0rYyIggDVHUcqS5k9mEPC1s0kKzGBAqglEKlhQyu8yGG9-sg7GcsH_MxvAh-7NpmwvxcJM1eU94Z1ZMJcNacjBJoC4oRP_RqwBx2wBGXEJtYaMu7MreyTT1YNU73HtbUBYaFIOlmsAbl_gCAGpMnKNXuKbltFTQGQFpPGTV-c6J8fOw',
  originAin:
    'https://lh3.googleusercontent.com/aida/ALJJyrC-BHzpMrGWPB0aPnW1DW69kXAo627zMm0n4wcFsTYeIA33B6-eEAZzyndHR6ukTAE7tkhW5IdcMFl7DZzGPlE6_zq8B0UyKVArdmrtH6OGYunoUkHfqevvhdo5BTnv8K8lI6yAhrR-04TtFMONV0oOkSBIEi_pbn-y1tw1NOJN0_cnR7uQlZE9ldGr9H-OQo_ucKhiqHlh_CPwqYHm8-NrGFXMZye4NrL1lREDlMBmFiTTf7s',
} as const;

export const WHATSAPP_DISPLAY = '+92 341 2111784';
export const WHATSAPP_NUMBER = '923412111784';

export const CATEGORY_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All candles' },
  { id: 'floral', label: 'Floral' },
  { id: 'sculptural', label: 'Sculptural' },
  { id: 'carousel', label: 'Carousel' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'crimson-peony',
    name: 'Crimson Peony',
    price: 2000,
    category: 'floral',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAu1csNEpfP06inCiEgly1ZIxunq9oeIqmExP5FhIvMTm2_XY0LF16yXpqHP8vy4NwGhZRSulwEhCtPpv4rO9vzhdjDoDq_epmeD3tPFAhC8MFda-HzvMbZiNgaZhirqxFOUwK04pU33xaaxSC2bOpCb221z977Qfx-MNNGDcuKV7IbdHrOuIVDjJW-FnTc1Nz5O3xmeflPRpFW6fO6nfitkmyDPezp3SeOjNaPizShLzsJBh3JKWoZ',
    note: 'Deep wine petals brushed with gold.',
    story:
      'Hand-poured in a full peony bloom, finished with subtle gold-dusted edges for evening tables.',
    shape: 'Blooming peony',
    colour: 'Deep crimson & gold',
    detail: '100% hand-brushed petals',
  },
  {
    id: 'blush-peony',
    name: 'Blush Peony',
    price: 2000,
    category: 'floral',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3vQ1tFcyTeH53oNegkaI2D9CQwwskXVnozMvVoYJOBX0hvKiE8NvsOjhqmal0m0Sze3jem4lDmkUyx_QEjXgxTmCwXZx0n8OcfUIzES_GqEhUGNGJ8uqBlAmZq9SbTz1wDnOrcSgiVHGoIJ46EJMYNUH43h2NlKbYLIKz83J3tfPYS6kPaVJKg50I-TFOruNKmV1aRjLIYCNPzEPnVDYDillCmFOCn90FTdiQyKX5qb3eMgs',
    note: 'Soft morning rosewood & gentle bloom.',
    story:
      'Delicate blush petals that open like a fresh garden peony, bringing quiet softness to bedside corners.',
    shape: 'Blooming peony',
    colour: 'Soft blush pink',
    detail: 'Layered petal mould',
  },
  {
    id: 'lavender-dusk',
    name: 'Lavender Dusk',
    price: 2000,
    category: 'floral',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDrWKAAeKvCDZ1KUvFcgFv-Fa7mKvyHLPi8l3tkqcK-QMG6g9YplYaRV3XitD4xYcmHm6Hyq9AZD5_rq5ZhmBL6JP15hAhOjB0CSVFdx5unKwMHgdiE-ehBMIPAbZnUcG2haY294VAEGmibR3MojO5VtliN8f-efLQjRvh83nHUrM_1R_IsVBHj5s0kSyzzUNSJYfCjNsQzAaDy3P4x9pgclr14uprvFQSBOjUf0fNkLr7qJs1VuS6R',
    note: 'Calm twilight lavender & warm vanilla.',
    story:
      'Inspired by late afternoon skies, this lilac bloom softens a room with a peaceful floral finish.',
    shape: 'Blooming peony',
    colour: 'Muted lilac',
    detail: 'Frosted tip finish',
  },
  {
    id: 'winter-sky-bear',
    name: 'Winter Sky Bear',
    price: 3500,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDUnuSHkNkX0JW20al6XhCROUZS8F6CmxZDyz9XF1rUy74hYPT4CoES6JutA2XV8vw6hqf9RWO_Nn5s01wKoduQCa-aLVgYpBIdMq15xtNSRHjTiQpm9m4IzmkuiQm0TpxsvdpJXTvKZf2CCsRIugxMWvcfLmMGh0hHrynXcVe6K0v_Qf1rg7FdvZ_L86OeypWX-IlzjbnIz-RawtyulG_mwudFGubfk13LLz0IloPTz-Fgio_QdJLheZw',
    note: 'Powdery sky blue with a cosy sweetness.',
    story:
      'A keepsake bear sculpted in cool winter-sky wax, loved as a thoughtful gift or nursery accent.',
    shape: 'Seated bear',
    colour: 'Powder sky blue',
    detail: 'Hand-finished ears & paws',
  },
  {
    id: 'rosy-cuddle-bear',
    name: 'Rosy Cuddle Bear',
    price: 3500,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAY25jWd0_aK9Xl6EM36vhlUshhqi5LAS2_AR6yFlOWjati68dp7cCoIhDUkb_OGGiJGsrl3jUYG1xgDpnbNl7CPJvTFZJZbZ6cDbzqb1CB_rNQIsQGHNkwBXkwnVAeAg8r07oNbqoGA5zMhS-0-g9GlmRvjuL3aP8h37JVNKsBkHFaDjBiQz4M42xnRdXN8fLvkGduumtsJ6EwiM2TNTaCvx6pjHN_Tm-Byn4hW9xIGQDcGX_b9esTAXtZ',
    note: 'Warm rosebud & comforting amber.',
    story:
      'Poured in soft rosy wax with delicate paw details, crafted to sit sweetly on shelves or gift trays.',
    shape: 'Seated bear',
    colour: 'Warm rose blush',
    detail: 'Two-tone ear tint',
  },
  {
    id: 'snowfall-cottage',
    name: 'Snowfall Cottage',
    price: 3000,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3pB4qrJkFAW7cLo7uqxna-LqOdCO_dBHvfMQmQuK17LYlOBEZCY-zpZ-yI9_ajUqeMiaTLkM31PRm08-Vg1O7akk_MStqdqoZ4tAX-NKG5t8edLjLJttJcRU0udG6KxGIN658YuhNNv3CdH1VX41eH-ugDZdyUvqUbeVmG1IQtIygGXc4e_uKhlfb2treH_9veneBssKvBJg_qbjW5xPSFEPUgUjxey1vEReII3jW57P57DqOM1XbDpc',
    note: 'Frosted pine & hearthside spice.',
    story:
      'A textured snowy vessel with a tiny crimson cottage and evergreen pines—made for cosy nights.',
    shape: 'Textured vessel',
    colour: 'Snow white & crimson',
    detail: 'Hand-painted cabin relief',
  },
  {
    id: 'twin-flame-arch',
    name: 'Twin Flame Arch',
    price: 2500,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBfKfey9_SZyabARn8vfvXGWUBY-WzkP2AmQe0akEMNMDtMQPxHy2Ah2oSVTk_YlR3ALjdGzwPzqCp98G8pVeR6WBy7P_6RLpt_L9Bf3yxuXYZTzx_ACvspnwcdrlzDIHggUt2IXkkitweGFPdl4nzHLKnmUAe9UqpSbX4WAJ5vJfLX_LWYkc7dtzAWoYuVFgtpHMUmuEOoklUyqB7RkwndRt_7fez9ZqfGeBZgPmCsJxqqwIyMMsA0qA',
    note: 'Soft sandalwood & clean cotton.',
    story:
      'A sculptural double-wicked arch that casts twin pools of warm light across dining or coffee tables.',
    shape: 'Architectural arch',
    colour: 'Warm ivory & blush',
    detail: 'Dual cotton wicks',
  },
  {
    id: 'lilac-cloud-cube',
    name: 'Lilac Cloud Cube',
    price: 2200,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCtwctsmC-im09QkUO2_nAS0Rv8XybHfmV3oFp-uOmHutWgq8_RDVFdKouhoxABVtC7LJy_tul8g-wVf-BdLn1vS2nCa6K_yZPGYFonxdjCyHrJK1EcUYjuZZdjkGKo86LfmIULJdv8eDZPPEiazGonmMHi3XYcJaztwz2I5KXU2k-Hg_t6EYIh1xuI6OIN06NFa8o1kChG42IVY7OCIAjzh951Pe9r7TBjuC16z2X3Vg0FZIOju8gCMdI',
    note: 'Whipped jasmine & soft musk.',
    story:
      'Playful cloud-bubble geometry in dreamy lilac, designed as a modern accent that scents gently.',
    shape: 'Bubble cube',
    colour: 'Dreamy lilac',
    detail: '27 sculpted spheres',
  },
  {
    id: 'plum-teddy',
    name: 'Plum Teddy',
    price: 2200,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDoZKvi0cw1vPNKzjJsc6WdGukqp63vVu6j2_51W_kC1F7TFtoUp1fZhToMLJEbkmHSLhZeTLifdqq99QhosiEQbMIzoeY-zdENYoB-g-SsU_RmYSZ7qFqF4U83WSC7AV3fvVxtNys6OY4dizE5-VcNbNpNFzL3swGu0mKHZXMBsky9iU02X3NdyGfMz2zIGBi8LrurZk8O5ajwbyI_Nkc4Oh9U-NmMoq5mM0pyrFj1cLf76-k',
    note: 'Velvet plum & sugared fig.',
    story:
      'A petite plum-tinted teddy with rosy ears, poured for gifting or adding charm to your desk.',
    shape: 'Petite bear',
    colour: 'Muted plum & rose',
    detail: 'Contrast blush ears',
  },
  {
    id: 'twilight-pillar',
    name: 'Twilight Pillar',
    price: 2500,
    category: 'sculptural',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAb9k3yrtCR2F2PqFD9SJlXxw0wqyLDO8DsNBvzKmYk5PTukBdS-xMalXKGBvyri_OwqGGnhBI45zsSXxGlhxSRhZYlXA35aMowLnP-5XeSytQOjfsvzmAqEdZKDqD64q9VKWcfRb4pdN7Q-H1Rnq9Xt95sq6-HflaFi9xy8-XAR6qHqRR_qrJhaams4PZCGpAPKfe4ka6oxCTJBzvoPUlyq7Xh5TLlUbLGBW7xAcIR3O3JL9HTsxB4cQ',
    note: 'Fluted cedarwood & evening iris.',
    story:
      'Tall architectural flutes catch the candlelight as it burns, creating a serene evening centrepiece.',
    shape: 'Fluted pillar',
    colour: 'Twilight violet',
    detail: 'Ribbed column mould',
  },
  {
    id: 'ruby-carousel',
    name: 'Ruby Carousel',
    price: 5000,
    category: 'carousel',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBzWZnJ3lSN5agzvUCzsF9gH4xQ714qrYJnSJiYezS98PmwFQh97ACFHa3r6eLyMTFfw6PW0VlJcEG9qP-JN_DeT8htL6k9Qye1LGeTMDcwYEf_-5qpw6aqRrhTU0YOOW8VLvKmk6sN0ybi4yF-_xuEYQ1UpLntWJcAnP8Lad0X_w_c4WrG8nyEDeLu8v7fuPoMMApAZLgEcJklicf2mqHCAq1HCkcerFGYtSUiE9FnILOoBvdX-omS',
    note: 'Spiced rose & warm amber resin.',
    story:
      'A collector keepsake jar adorned with ruby-toned carousel horses and a sculpted scalloped lid.',
    shape: 'Lidded carousel jar',
    colour: 'Porcelain & ruby',
    detail: 'Reusable keepsake vessel',
  },
  {
    id: 'golden-mint-carousel',
    name: 'Golden Mint Carousel',
    price: 5000,
    category: 'carousel',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAqVDQRiFfR_PIuJFfObLdKwzxiA6hP5Ng_OWJRX4VdWQrgOCSGrzWVTJSrxEzkRrSXmkRAZEq-1PuXOq7ULPuriOd2MPCwaNXrBg0KVGq7xiwo_0TY_GY4e_Gwyr6eeHLEXU8UvfNBV20BH0oO1DxldXnH_dVxuYbShpr2-R3uZstGECwQgjW6v30Nw1M2O-mCSRlKL-D-w_WpIUCSb9qeXnMVLnzi82gr49C5Q8fG6YEWXqZUyrr0R3lcNOWs',
    note: 'Crisp garden mint & honeyed tea.',
    story:
      'Hand-detailed mint carousel horses framed in soft gold trim—our signature heirloom gift piece.',
    shape: 'Lidded carousel jar',
    colour: 'Mint & antique gold',
    detail: 'Reusable keepsake vessel',
  },
];

export function formatPKR(amount: number): string {
  return `Rs ${Number(amount).toLocaleString('en-US')}`;
}

export type ShippingMethod = 'standard' | 'express';

export function getEstimatedDeliveryRange(method: ShippingMethod): string {
  const addBusinessDays = (start: Date, days: number): Date => {
    const result = new Date(start);
    let added = 0;
    while (added < days) {
      result.setDate(result.getDate() + 1);
      if (result.getDay() !== 0) {
        added += 1;
      }
    }
    return result;
  };

  const today = new Date();
  const minDays = method === 'express' ? 1 : 3;
  const maxDays = method === 'express' ? 2 : 5;
  const start = addBusinessDays(today, minDays);
  const end = addBusinessDays(today, maxDays);

  const fmt = new Intl.DateTimeFormat('en-PK', { month: 'short', day: 'numeric' });
  return `${fmt.format(start)} – ${fmt.format(end)}`;
}

export function getProductShareText(product: Product): string {
  return `${product.name} (${formatPKR(product.price)}) — ${product.note}\nFrom The Velvet Flame by ain`;
}

