import heroTransfer from '../assets/hero-transfer.jpg';

const BASE = `${import.meta.env.BASE_URL}assets/experiences/`;

/**
 * Complete local image registry mapped from visually inspected files inside
 * public/assets/experiences/ (original filenames & formats preserved intact).
 */
export const IMAGES = {
  // User-supplied authentic Egypt photography
  luxorBalloon: `${BASE}1.jpeg`,
  vipYacht: `${BASE}1PjnI159DBZJ0XBDpbafXgz5jWnFu2ykXOZbg_zauZ8T9A6e_4wkScIw4pVdK2BOE0a8PFCO8O7YLNfwZMpjG-naD4TUf5Oy3ptF5LU2esfFe7igJydDTJZ_bBDpDO35EfKvK6JTJkB_4vTc3diU2PwUoZpTvnHuUbeSE6O7UpRbtzsQQX0h0TrhyW0L9LHT.jpeg`,
  seaScopeBoat: `${BASE}687F4Dh7tsbsbQ9BHGMTPRecBK9Ry_dKcYvycspGDUrx7fLpt-t5ypgwGmhGq2-brrf8Onj0Bw2hta9KXhmAd430cqxAx76E4MsoEx0ClSwGRMa5MHrvJcga42KSY04FZKcQDmVhpaxHhG83BPLiEZZg0poNB7VpwmsE5FXcrNGP0qCh01ZsHH6QsYYG_w2e.jpeg`,
  orangeBay: `${BASE}6caPgs4Bjlll2BKJIKm-bXjgmA_uyB4QYN12lsHmju81qfmdf3EvfoJbcOxPssE-g7xy5oo2Skg8csF1gYY68axShNwVvh6AnK1sLvhj6kh1xlAChrb0BPKr0w08DkxL0FkY7_9C_P5M9N1FhL28IrpI6oFmPLEGsZ_lZvtRbzRl9WXJvr2jGpq4MmhnjXLH.jpeg`,
  jeepSafari: `${BASE}6EURr1pSMbQHkvNdlePCOkWaZkCqlcTJOQaU6ep6Z0MT4Dehh8kaDTgjn9uoD_gdJeFFqcLEmDYatnoo25wL8SYiM0z5BoPtjyneBv-zyqYTdKyRiPkL3dDJczNSHZXF4IOpFW8lBjirVrIXQ60dr7hV4ly_RfWNv0Cvaywd058.jpeg`,
  desertSunsetJeeps: `${BASE}8l531zX7srNfp5xFs90LzKzDkS6ZPfFmTh2XbOwtGwVv8cU41Yz4nu1JcT1qStKajUuNXmfd8lzaAjh37mtMxwFiEce-2EReYa_0i_2zgCPgMkzeIIoitcCBsUpGlQic-b3S0-B3EA-cCs8Gz_mrTdjRPxUD3a6KIPu1bqANH1Kh2jb2ueG0e7qBvQwolHWV.jpeg`,
  karnakWarm: `${BASE}ATd13VQB-fB7EwmmTxVcxpZ7WdchaNHE8TIbBbwV9NZ3S0m1gSfsd6RGu2049v741D3WN4KS7zhe1yPIiBRmWurWIBHnCfovb8p32TjSsUgKZ4yMaRoPeHjLqs6JnYq8Cvxo4r0XqFOrdidFguPQ2QZr2LBj9SUEWCNF8foNMH4vqcJ9IMyKhVdoDk2jB0Zr.jpeg`,
  bedouinDinner: `${BASE}aUHTShPSE5UupmwU03B7XaHGxOO2E8HEDoS4EkNCq9p2fP1VRfD1VRq61P1AswzbmY0PBHOSo9I-VDzGoV87-_48ePFz_xuz0Afk6HLUJ027-G-YDFk1O_dGMSCUYKaGhujdFa8nW9U3K2mJpGimzMcJp1x3Ds7s-oEMCLsRTCkP1b-OXTP6KhfbZIwv-Zq4.jpeg`,
  luxuryYachtSunset: `${BASE}GLDUmxBHwydjKuB2Wz895_VPef8nf7psiGGZIH6kKtqsZumPDhtJOETSY2kRtO5Iv93VZa15v6T92SwnDc1eGlM1BuCZdhk-h_u9VtGDDhtfhxQkTVJ7VjCWOIFvWZHtIXJVpUsQi7GiaM05Axgwt6LLkU_HX37wkfO9Lmek6EoXsHwFnADWVHM3Kgfaa9s_.jpeg`,
  bedouinCamels: `${BASE}ihRKRp_A0MjbIhMVO52bntrn-MJ5KPaYZMXOOQiWIIPVEgH4XmMAX0Ke1MlcOF6K0-qkqrlisb_1d_eI23JvrzI51r8wB63BuN-CQCqbSFlor_-b1zadMhEsRQnmRpErzfzqC0KQRqu3bCB-TJ7Kxh8AyE4vdfXhL791VbNFKsCuXOJa1VQQYVfNGwteCG7K.jpeg`,
  gizaPyramids: `${BASE}iYuLdUHr4IYYOVc3i9U5uP_SDYDRHdT81S73lWeQywZU4iv3Yc-hMk4BGgyDKHqrcPUB0qkacqV8mp-9dzuv79X9vxXUb2pFQOcefyIyQ5SG7U4mjGb1nOxw3Bkw1Z2Gqyw46eaCV5P5sA-QJGpXgWWIAn8ctq9liIQ2fVPzeEZPTIf-jSTiBYqIMKKfgWUb.jpeg`,
  scubaRedCoral: `${BASE}I_FrpBbk3noqyaJrAjBI3eTNH2b4j_Wr0y_PiEktYGbE741JDJbzc6m5ydWklxs5IpPeFjnuV_eDccX6YgrgfNBD4ZOiqaEZo_Xn-tJV_l9fCTUlFmVXLR2ymA9JrbUtaRFhRr4DL_1l6PJbTH1zp6x8LDF5M0xI8GvUsUbpH-qSQytbFhrVwh_sn_wo8EIK.jpeg`,
  egyptianMuseum: `${BASE}JaM_nWPslszPuiLl8Wmdlnzx7tElUgEKpQ-m4xclzwwdIgXE2mKI0mjJcdFwHQyozsiYH3QfemBeZvMbvLjBewwqOyG8RkdK6zqW3bhMF9SS-PJa6docBUtb1zuDfnM1BHo9asVo3sJsIGssQHM29_EHChq7B8JasGLWGQY2qdBzRHaSM8c1KS1j5MaAxOJa.jpeg`,
  aquariumFamily: `${BASE}m9apBs688M6HYkXcdatbVnpF_ItXWCJa8zcSZKIA8l3-CCRo5zhylWsR9spu1ha4G7hdrsuiIEpdmPo1pQXZXHNOmosdEGMR74OW-rx3pj9cIj9kkTmJCOWGdTnkuZPE_ulOxMOtxKGQCSxQ7H63ORzUPxe49yNKL710a-JuXal1ck5la_14_g3zjNo0Aglo.jpeg`,
  camelSunset: `${BASE}Owj7_BkSZqvQibm27tvKJ5reD-7Ds7OKIH4_z1DtYvR8wq5Pd0Bx5pIOc1rBxSlKmvJf19FOOBexQMyTEiaZV3iuKWDpR6irNUH0qbDennDZ3Cxwh-h5mNiJuF6QdIa7JdyAKWFzqmkNGYQnqQTtL5Tnam6jCng_AenlqlUmvL3o1pUvDG4kM5G5Xq0zNA4u.jpeg`,
  goldenMasks: `${BASE}Qm_3elIRHxr56uRPO-f1NzxS2LdzLKsl3bAzdLJVWXvcIF_Dq3wQarQ6hcKkidunoHpV8-TwDBIe-W2EB-zmF7oEm0PpuNME6W2RM9TJhNNmLnbTDmSBYnwNAN0CIbSvyeXfoPMhV2XWZNZfqK80ZAiigM1VWDjPUH--AEz5FdTqa9cOuDWLHKuIX-f23EWi.jpeg`,
  aquariumTunnel: `${BASE}TUT9rIAdEGNpylfBMcIs-eqkIttzCPDGyZ-1Bkw3KxeWdaSCwD2vjR7ueOuWF4EQXdMbiTI6KMpeK0BItqIF--D8F36ml6ej177FL4dH_Brb5OvpIdI7N-e-K2ELf7w56UZIe3TFYizUoI1T-0wT9UwnF_GsjhyGE47mZiVSD1ZUVdFshLWqD6gC7Doah7Y1.jpeg`,
  hulaHula: `${BASE}UWMFEqsAnC8XHd5zON6sC73ZeFA2zAB-oCF4127mS5gJBbYdT2jobxlVwqnxOixbCrnz7amyyY9I3hN_KSvNVD9szNbDYdF4ZA1kWErF6TU6KoI0MYzsHO_jc4YCMTpEGLO1oznpM6Uk9rdTYdTGeJ0Nhlm7OmkpxRUy-cNHwJGrEF2OjrJVdaNOHMNzQNvV.jpeg`,
  scubaGroup: `${BASE}WkU-RiusWwY0LuV2ByLXqe1oy8LepSnjkwMKvZWegLASlwc5UUSAqkeIt8by8F39OkT2OJNbpz47MdGcIfbPSAOf_8bXLFuaw9PEdnJtt_nyLDqF1CdAKLok21rzD-ccybOSR8tItIPc5_ME28v7Di_9hSVoqV57moLomDvBl4Igcei6RCRM7G6x6Q8Mmqn9.jpeg`,
  luxorColumns: `${BASE}XlMN5dczQtZMcmR9VK2ZaXFuP4rSO4lYpW8LuD_nRJKhH85U-liZ2CPzdvhHnRw639vgqngRU1Gg_wLFTlJyX8naWesiXKs9u2S9kh-ZYnfoIfP7bXI3WfvdGk45CDy-WJYxbnRsMdgyCwDHWhiYmStaeGeEw2qmzwlcZ0dSX6WTaTJS7eykVjG5nMQnaEHL.jpeg`,
  localMarket: `${BASE}XsjeUI67mlOP8iZy0mNsYZighXJsgmaf7nU80FEFVuhblZCt3StPCi_8NarhiI5Wd6zAhUxL3_GFR_pISjNlOS4CDyLkZwu3RzAioY_ANZHXlA1vGaMM2Uk0Bw2HNcRXUU51Ef1CitJNQvlrN3x8FTcM47XsYbBmIG8N1L5MDxikjtYCuvRzHsvib1LNL5Hr.jpeg`,

  // Existing curated local activity photos
  boatAdventures: `${BASE}boat-adventures.jpg`,
  dolphin: `${BASE}dolphin-experiences.jpg`,
  islandTrips: `${BASE}island-trips.jpg`,
  parasailing: `${BASE}parasailing.jpg`,
  safariQuads: `${BASE}safari-adventures.jpg`,
  scubaUnderwater: `${BASE}scuba-diving.jpg`,
  seaTripsAerial: `${BASE}sea-trips.jpg`,
  snorkeling: `${BASE}snorkeling.jpg`,

  // Supplemental local free-license category photos
  elGounaMarina: `${BASE}el-gouna-marina.jpg`,
  horseRiding: `${BASE}horse-riding.jpg`,
  spaWellness: `${BASE}spa-wellness.jpg`,
  waterParks: `${BASE}water-parks.jpg`,

  // Executive transfer hero photo
  transferSedan: heroTransfer,
};
