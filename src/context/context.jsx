import { createContext } from "react";

import p1img1 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/1.webp";
import p1img2 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/2.webp";
import p1img3 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/3.webp";
import p1img4 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/4.webp";
import p1img5 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/5.webp";
import p1img6 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/6.webp";
import p1img7 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/7.webp";
import p1img8 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/8.webp";
import p1img9 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/9.webp";
import p1img10 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/10.webp";
import p1img11 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/11.webp";
import p1img12 from "../assets/images/properties/F3 4EME ETAGE LES ROSIERS/12.webp";

import p2img1 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/1.webp";
import p2img2 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/2.webp";
import p2img3 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/3.webp";
import p2img4 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/4.webp";
import p2img5 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/5.webp";
import p2img6 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/6.webp";
import p2img7 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/7.webp";
import p2img8 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/8.webp";
import p2img9 from "../assets/images/properties/F3 RDC RESIDENCE LES ROSIER/9.webp";

import p3img1 from "../assets/images/properties/F4 AVEC PISICINE/1.webp";
import p3img2 from "../assets/images/properties/F4 AVEC PISICINE/2.webp";
import p3img3 from "../assets/images/properties/F4 AVEC PISICINE/3.webp";
import p3img4 from "../assets/images/properties/F4 AVEC PISICINE/4.webp";
import p3img5 from "../assets/images/properties/F4 AVEC PISICINE/5.webp";
import p3img6 from "../assets/images/properties/F4 AVEC PISICINE/6.webp";
import p3img7 from "../assets/images/properties/F4 AVEC PISICINE/7.webp";
import p3img8 from "../assets/images/properties/F4 AVEC PISICINE/8.webp";
import p3img9 from "../assets/images/properties/F4 AVEC PISICINE/9.webp";
import p3img10 from "../assets/images/properties/F4 AVEC PISICINE/10.webp";
import p3img11 from "../assets/images/properties/F4 AVEC PISICINE/11.webp";
import p3img12 from "../assets/images/properties/F4 AVEC PISICINE/12.webp";
import p3img13 from "../assets/images/properties/F4 AVEC PISICINE/13.webp";
import p3img14 from "../assets/images/properties/F4 AVEC PISICINE/14.webp";

import p4img1 from "../assets/images/properties/F4 LES ROSIERS/1.webp";
import p4img2 from "../assets/images/properties/F4 LES ROSIERS/2.webp";
import p4img3 from "../assets/images/properties/F4 LES ROSIERS/3.webp";
import p4img4 from "../assets/images/properties/F4 LES ROSIERS/4.webp";
import p4img5 from "../assets/images/properties/F4 LES ROSIERS/5.webp";
import p4img6 from "../assets/images/properties/F4 LES ROSIERS/6.webp";
import p4img7 from "../assets/images/properties/F4 LES ROSIERS/7.webp";
import p4img8 from "../assets/images/properties/F4 LES ROSIERS/8.webp";
import p4img9 from "../assets/images/properties/F4 LES ROSIERS/9.webp";
import p4img10 from "../assets/images/properties/F4 LES ROSIERS/10.webp";
import p4img11 from "../assets/images/properties/F4 LES ROSIERS/11.webp";
import p4img12 from "../assets/images/properties/F4 LES ROSIERS/12.webp";
import p4img13 from "../assets/images/properties/F4 LES ROSIERS/13.webp";
import p4img14 from "../assets/images/properties/F4 LES ROSIERS/14.webp";
import p4img15 from "../assets/images/properties/F4 LES ROSIERS/15.webp";
import p4img16 from "../assets/images/properties/F4 LES ROSIERS/16.webp";
import p4img17 from "../assets/images/properties/F4 LES ROSIERS/17.webp";
import p4img18 from "../assets/images/properties/F4 LES ROSIERS/18.webp";
import p4img19 from "../assets/images/properties/F4 LES ROSIERS/19.webp";
import p4img20 from "../assets/images/properties/F4 LES ROSIERS/20.webp";

import p5img1 from "../assets/images/properties/DUPLEX Alaa Perla/1.webp";
import p5img2 from "../assets/images/properties/DUPLEX Alaa Perla/2.webp";
import p5img3 from "../assets/images/properties/DUPLEX Alaa Perla/3.webp";
import p5img4 from "../assets/images/properties/DUPLEX Alaa Perla/4.webp";
import p5img5 from "../assets/images/properties/DUPLEX Alaa Perla/5.webp";
import p5img6 from "../assets/images/properties/DUPLEX Alaa Perla/6.webp";
import p5img7 from "../assets/images/properties/DUPLEX Alaa Perla/7.webp";
import p5img8 from "../assets/images/properties/DUPLEX Alaa Perla/8.webp";
import p5img9 from "../assets/images/properties/DUPLEX Alaa Perla/9.webp";
import p5img10 from "../assets/images/properties/DUPLEX Alaa Perla/10.webp";
import p5img11 from "../assets/images/properties/DUPLEX Alaa Perla/11.webp";
import p5img12 from "../assets/images/properties/DUPLEX Alaa Perla/12.webp";
import p5img13 from "../assets/images/properties/DUPLEX Alaa Perla/13.webp";
import p5img14 from "../assets/images/properties/DUPLEX Alaa Perla/14.webp";
import p5img15 from "../assets/images/properties/DUPLEX Alaa Perla/15.webp";
import p5img16 from "../assets/images/properties/DUPLEX Alaa Perla/16.webp";
import p5img17 from "../assets/images/properties/DUPLEX Alaa Perla/17.webp";

import p6img1 from "../assets/images/properties/DUPLEX Les Sources/1.webp";
import p6img2 from "../assets/images/properties/DUPLEX Les Sources/2.webp";
import p6img3 from "../assets/images/properties/DUPLEX Les Sources/3.webp";
import p6img4 from "../assets/images/properties/DUPLEX Les Sources/4.webp";
import p6img5 from "../assets/images/properties/DUPLEX Les Sources/5.webp";
import p6img6 from "../assets/images/properties/DUPLEX Les Sources/6.webp";
import p6img7 from "../assets/images/properties/DUPLEX Les Sources/7.webp";
import p6img8 from "../assets/images/properties/DUPLEX Les Sources/8.webp";
import p6img9 from "../assets/images/properties/DUPLEX Les Sources/9.webp";
import p6img10 from "../assets/images/properties/DUPLEX Les Sources/10.webp";
import p6img11 from "../assets/images/properties/DUPLEX Les Sources/11.webp";
import p6img12 from "../assets/images/properties/DUPLEX Les Sources/12.webp";

import p7img1 from "../assets/images/properties/VILLA OUED TERFA/1.webp";
import p7img2 from "../assets/images/properties/VILLA OUED TERFA/2.webp";
import p7img3 from "../assets/images/properties/VILLA OUED TERFA/3.webp";
import p7img4 from "../assets/images/properties/VILLA OUED TERFA/4.webp";
import p7img5 from "../assets/images/properties/VILLA OUED TERFA/5.webp";

import p8img1 from "../assets/images/properties/F4 ABDERAHMANE/1.webp";
import p8img2 from "../assets/images/properties/F4 ABDERAHMANE/2.webp";
import p8img3 from "../assets/images/properties/F4 ABDERAHMANE/3.webp";
import p8img4 from "../assets/images/properties/F4 ABDERAHMANE/4.webp";
import p8img5 from "../assets/images/properties/F4 ABDERAHMANE/5.webp";
import p8img6 from "../assets/images/properties/F4 ABDERAHMANE/6.webp";
import p8img7 from "../assets/images/properties/F4 ABDERAHMANE/7.webp";
import p8img8 from "../assets/images/properties/F4 ABDERAHMANE/8.webp";
import p8img9 from "../assets/images/properties/F4 ABDERAHMANE/9.webp";
import p8img10 from "../assets/images/properties/F4 ABDERAHMANE/10.webp";
import p8img11 from "../assets/images/properties/F4 ABDERAHMANE/11.webp";
import p8img12 from "../assets/images/properties/F4 ABDERAHMANE/12.webp";
import p8img13 from "../assets/images/properties/F4 ABDERAHMANE/13.webp";

import p9img1 from "../assets/images/properties/F4 OPERA DELY BRAHIM/1.webp";
import p9img2 from "../assets/images/properties/F4 OPERA DELY BRAHIM/2.webp";
import p9img3 from "../assets/images/properties/F4 OPERA DELY BRAHIM/3.webp";
import p9img4 from "../assets/images/properties/F4 OPERA DELY BRAHIM/4.webp";
import p9img5 from "../assets/images/properties/F4 OPERA DELY BRAHIM/5.webp";
import p9img6 from "../assets/images/properties/F4 OPERA DELY BRAHIM/6.webp";
import p9img7 from "../assets/images/properties/F4 OPERA DELY BRAHIM/7.webp";

import p10img1 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/1.webp";
import p10img2 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/2.webp";
import p10img3 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/3.webp";
import p10img4 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/4.webp";
import p10img5 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/5.webp";
import p10img6 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/6.webp";
import p10img7 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/7.webp";
import p10img8 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/8.webp";
import p10img9 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/9.webp";
import p10img10 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/10.webp";
import p10img11 from "../assets/images/properties/F4 A COTE DE LA MOSQUER EL ISLAH/11.webp";

import p11img1 from "../assets/images/properties/F2 BABAHSSEN/1.webp";
import p11img2 from "../assets/images/properties/F2 BABAHSSEN/2.webp";
import p11img3 from "../assets/images/properties/F2 BABAHSSEN/3.webp";
import p11img4 from "../assets/images/properties/F2 BABAHSSEN/4.webp";

import p12img1 from "../assets/images/properties/F2 RESIDENCE ABDERAHMANE/1.webp";
import p12img2 from "../assets/images/properties/F2 RESIDENCE ABDERAHMANE/2.webp";
import p12img3 from "../assets/images/properties/F2 RESIDENCE ABDERAHMANE/3.webp";
import p12img4 from "../assets/images/properties/F2 RESIDENCE ABDERAHMANE/4.webp";
import p12img5 from "../assets/images/properties/F2 RESIDENCE ABDERAHMANE/5.webp";

import p13img1 from "../assets/images/properties/F2 SAID HAMDINE/1.webp";
import p13img2 from "../assets/images/properties/F2 SAID HAMDINE/2.webp";
import p13img3 from "../assets/images/properties/F2 SAID HAMDINE/3.webp";
import p13img4 from "../assets/images/properties/F2 SAID HAMDINE/4.webp";
import p13img5 from "../assets/images/properties/F2 SAID HAMDINE/5.webp";
import p13img6 from "../assets/images/properties/F2 SAID HAMDINE/6.webp";
import p13img7 from "../assets/images/properties/F2 SAID HAMDINE/7.webp";

import r1img1 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/1.webp";
import r1img2 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/2.webp";
import r1img3 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/3.webp";
import r1img4 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/4.webp";
import r1img5 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/5.webp";
import r1img6 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/6.webp";
import r1img7 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/7.webp";
import r1img8 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/8.webp";
import r1img9 from "../assets/images/residences/1 RESIDENCE FATIME PROJET EN COURS/9.webp";

import r2img1 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/1.webp";
import r2img2 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/2.webp";
import r2img3 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/3.webp";
import r2img4 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/4.webp";
import r2img5 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/5.webp";
import r2img6 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/6.webp";
import r2img7 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/7.webp";
import r2img8 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/8.webp";
import r2img9 from "../assets/images/residences/2 RESIDENCE NADINE PROJET EN COURS DE FINITION/9.webp";

import r3img1 from "../assets/images/residences/3 RESIDENCE ALLA PERLA PROEJT EN COUR DE FINITION/1.webp";
import r3img2 from "../assets/images/residences/3 RESIDENCE ALLA PERLA PROEJT EN COUR DE FINITION/2.webp";
import r3img3 from "../assets/images/residences/3 RESIDENCE ALLA PERLA PROEJT EN COUR DE FINITION/3.webp";
import r3img4 from "../assets/images/residences/3 RESIDENCE ALLA PERLA PROEJT EN COUR DE FINITION/4.webp";

import r4img1 from "../assets/images/residences/4 RESIDENCE TANIA/1.webp";
import r4img2 from "../assets/images/residences/4 RESIDENCE TANIA/2.webp";
import r4img3 from "../assets/images/residences/4 RESIDENCE TANIA/3.webp";
import r4img4 from "../assets/images/residences/4 RESIDENCE TANIA/4.webp";
import r4img5 from "../assets/images/residences/4 RESIDENCE TANIA/5.webp";
import r4img6 from "../assets/images/residences/4 RESIDENCE TANIA/6.webp";
import r4img7 from "../assets/images/residences/4 RESIDENCE TANIA/7.webp";
import r4img8 from "../assets/images/residences/4 RESIDENCE TANIA/8.webp";
import r4img9 from "../assets/images/residences/4 RESIDENCE TANIA/9.webp";
import r4img10 from "../assets/images/residences/4 RESIDENCE TANIA/10.webp";

import r5img1 from "../assets/images/residences/5 RESIDENCE ABDERAHMANE/1.webp";
import r5img2 from "../assets/images/residences/5 RESIDENCE ABDERAHMANE/2.webp";
import r5img3 from "../assets/images/residences/5 RESIDENCE ABDERAHMANE/3.webp";
import r5img4 from "../assets/images/residences/5 RESIDENCE ABDERAHMANE/4.webp";
import r5img5 from "../assets/images/residences/5 RESIDENCE ABDERAHMANE/5.webp";

import r6img1 from "../assets/images/residences/6 RESIDENCE LES ROSIERS 1/1.webp";
import r6img2 from "../assets/images/residences/6 RESIDENCE LES ROSIERS 1/2.webp";
import r6img3 from "../assets/images/residences/6 RESIDENCE LES ROSIERS 1/3.webp";

import r7img1 from "../assets/images/residences/7 RESIDENCE ZIDOU FUTURE PROJET/1.webp";
import r7img2 from "../assets/images/residences/7 RESIDENCE ZIDOU FUTURE PROJET/2.webp";
import r7img3 from "../assets/images/residences/7 RESIDENCE ZIDOU FUTURE PROJET/3.webp";
import r7img4 from "../assets/images/residences/7 RESIDENCE ZIDOU FUTURE PROJET/4.webp";

import r8img1 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/1.webp";
import r8img2 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/2.webp";
import r8img3 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/3.webp";
import r8img4 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/4.webp";
import r8img5 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/5.webp";
import r8img6 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/6.webp";
import r8img7 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/7.webp";
import r8img8 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/8.webp";
import r8img9 from "../assets/images/residences/8 RESIDNECE LES ROSIER 2 PROJET EN COURS DE REALISATION/9.webp";

import r9img1 from "../assets/images/residences/9 RESIDENCE PRINCESSE YANEL PROJET FINI/1.webp";
import r9img2 from "../assets/images/residences/9 RESIDENCE PRINCESSE YANEL PROJET FINI/2.webp";

import r10img1 from "../assets/images/residences/10 RESIDENCE BOUCHBOUK/1.webp";
import r10img2 from "../assets/images/residences/10 RESIDENCE BOUCHBOUK/2.webp";
import r10img3 from "../assets/images/residences/10 RESIDENCE BOUCHBOUK/3.webp";

const properties = [
  {
    id: "appartement-f3-4eme-etage-les-rosiers",
    type: "Appartement",
    title: "F3 haut standing – Résidence Les Rosiers, El Achour",
    location: "Résidence Les Rosiers, El Achour",
    surface: "100 m²",
    rooms: "F3",
    description:
      "F3 de 100 m² avec chambres spacieuses et lumineuses, espaces de vie confortables et fonctionnels.",
    features: [
      "Cuisine moderne équipée",
      "Salle de bain de luxe avec finitions haut de gamme",
      "Climatisation installée",
      "Chauffage centralisé",
      "2 ascenseurs dans la résidence",
      "Box de stationnement privatif",
      "Résidence clôturée et sécurisée",
    ],
    images: [
      p1img1,
      p1img2,
      p1img3,
      p1img4,
      p1img5,
      p1img6,
      p1img7,
      p1img8,
      p1img9,
      p1img10,
      p1img11,
      p1img12,
    ],
    floor: "4ème",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f3-les-rosier-rez-de-chausser",
    type: "Appartement",
    title: "F3 moderne - Résidence Les Rosiers, El Achour",
    location: "Résidence Les Rosiers, El Achour",
    surface: "83 m²",
    rooms: "F3",
    description:
      "F3 de 83 m² situé en rez-de-chaussée, avec salon open space spacieux et lumineux, chambres confortables et bien éclairées.",
    features: [
      "Cuisine moderne entièrement équipée",
      "2 ascenseurs dans la résidence",
      "Box de stationnement privatif",
      "Résidence clôturée et sécurisée 24/7",
      "Architecture moderne et finitions de qualité",
    ],
    images: [
      p2img1,
      p2img2,
      p2img3,
      p2img4,
      p2img5,
      p2img6,
      p2img7,
      p2img8,
      p2img9,
    ],
    floor: "Rez-de-chaussée",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f4-avec-piscine",
    type: "Appartement",
    title: "Superbe F4 avec piscine & jardin - 200 m²",
    location: "Quartier résidentiel",
    surface: "200 m²",
    rooms: "F4",
    description:
      "F4 spacieux de 200 m² avec grand jardin privé et piscine pour des moments de détente et de loisirs.",
    features: [
      "Suite parentale avec dressing intégré",
      "2 box de stationnement sécurisés",
      "Climatisation dans chaque pièce",
      "Espaces lumineux et modernes",
      "Piscine privée",
      "Grand jardin",
    ],
    images: [
      p3img1,
      p3img2,
      p3img3,
      p3img4,
      p3img5,
      p3img6,
      p3img7,
      p3img8,
      p3img9,
      p3img10,
      p3img11,
      p3img12,
      p3img13,
      p3img14,
    ],
    floor: "RDC",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f4-les-rosier-4eme-etage",
    type: "Appartement",
    title: "F4 Les Rosiers 4ème étage",
    location: "Résidence Les Rosiers, El Achour",
    surface: "120 m²",
    rooms: "F4",
    description:
      "Appartement F4 spacieux avec finitions modernes dans la résidence Les Rosiers.",
    features: [
      "Cuisine équipée",
      "Salle de bains complète",
      "Balcon privé",
      "Ascenseur",
      "Sécurité 24/24",
    ],
    images: [
      p4img1,
      p4img2,
      p4img3,
      p4img4,
      p4img5,
      p4img6,
      p4img7,
      p4img8,
      p4img9,
      p4img10,
      p4img11,
      p4img12,
      p4img13,
      p4img14,
      p4img15,
      p4img16,
      p4img17,
      p4img18,
      p4img19,
      p4img20,
    ],
    floor: "4ème étage",
    price: "Prix sur demande",
  },
  {
    id: "duplex-alaa-perla",
    type: "Duplex",
    title: "Duplex Alaa Perla",
    location: "Alaa Perla, Alger",
    surface: "170 m²",
    rooms: "Duplex",
    description:
      "Magnifique duplex avec architecture moderne et finitions de qualité.",
    features: [
      "Double niveau",
      "Cuisine équipée",
      "Chauffage central",
      "Box de stationnement",
      "Ascenseur",
    ],
    images: [
      p5img1,
      p5img2,
      p5img3,
      p5img4,
      p5img5,
      p5img6,
      p5img7,
      p5img8,
      p5img9,
      p5img10,
      p5img11,
      p5img12,
      p5img13,
      p5img14,
      p5img15,
      p5img16,
      p5img17,
    ],
    floor: "RDC+1",
    price: "Prix sur demande",
  },
  {
    id: "duplex-les-sources",
    type: "Duplex",
    title: "Duplex Les Sources",
    location: "Les Sources, Alger",
    surface: "190 m²",
    rooms: "Duplex",
    description: "Duplex spacieux avec vue dégagée et finitions haut de gamme.",
    features: [
      "Double niveau",
      "Terrasse privée",
      "Cuisine équipée",
      "Chauffage central",
      "Box de stationnement",
      "Ascenseur",
    ],
    images: [
      p6img1,
      p6img2,
      p6img3,
      p6img4,
      p6img5,
      p6img6,
      p6img7,
      p6img8,
      p6img9,
      p6img10,
      p6img11,
      p6img12,
    ],
    floor: "RDC+1",
    price: "Prix sur demande",
  },
  {
    id: "villa-oued-terfa",
    type: "Villa",
    title: "Villa Oued Terfa",
    location: "Oued Terfa, Draria",
    surface: "300 m²",
    rooms: "Villa",
    description: "Villa spacieuse avec jardin, piscine et finitions de luxe.",
    features: [
      "Jardin privé",
      "Piscine",
      "Garage multiple",
      "Système de sécurité",
      "Chauffage central",
      "Cuisine équipée",
    ],
    images: [p7img1, p7img2, p7img3, p7img4, p7img5],
    floor: "RDC+1",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f4-residence-abderrahmane-draria",
    type: "Appartement",
    title: "F4 exceptionnel – Résidence Abderrahmane, Draria",
    location: "Résidence Abderrahmane, Draria",
    surface: "134 m²",
    rooms: "F4",
    description:
      "Appartement F4 spacieux et lumineux au design moderne, offrant un agencement fonctionnel et un excellent confort de vie au sein d’un environnement calme et sécurisé.",
    features: [
      "Design moderne et agencement fonctionnel",
      "Luminosité naturelle optimale",
      "Cuisine séparée du séjour",
      "Box de stationnement privatif",
      "Résidence sécurisée avec gardiennage",
      "Quartier résidentiel calme",
      "Proche des écoles, commerces et transports",
      "Architecture moderne et finitions soignées",
    ],
    images: [
      p8img1,
      p8img2,
      p8img3,
      p8img4,
      p8img5,
      p8img6,
      p8img7,
      p8img8,
      p8img9,
      p8img10,
      p8img11,
      p8img12,
      p8img13,
    ],
    floor: "Non spécifié",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f4-haut-standing-dely-brahim",
    type: "Appartement",
    title: "F4 haut standing - 125 m², Dely Brahim",
    location: "Dely Brahim, Alger",
    surface: "125 m²",
    rooms: "F4",
    description:
      "Appartement F4 neuf de haut standing situé au 4ème étage d’une résidence moderne et sécurisée, offrant des volumes généreux, une excellente luminosité et des finitions premium, idéal pour une famille ou un investissement.",
    features: [
      "Appartement neuf haut standing",
      "Salon spacieux et lumineux",
      "Cuisine haut de gamme entièrement équipée",
      "Finitions premium",
      "Distribution optimale des espaces",
      "Ventilation et luminosité naturelles",
      "Ascenseur moderne",
      "Box de stationnement privatif inclus",
      "Résidence sécurisée 24h/24 avec gardien",
      "Acte et livret foncier disponibles",
      "Quartier résidentiel calme",
      "Proche des commerces, écoles et transports",
    ],
    images: [p9img1, p9img2, p9img3, p9img4, p9img5, p9img6, p9img7],
    floor: "4ème étage",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f4-110m2-premier-etage-proche-mosquee",
    type: "Appartement",
    title: "F4 moderne – 110 m², proche de la Mosquée",
    location: "Quartier résidentiel, proche de la Mosquée",
    surface: "110 m²",
    rooms: "F4",
    description:
      "Appartement F4 moderne de 110 m² situé au premier étage, offrant des espaces lumineux et bien agencés, dans un quartier calme et recherché, idéal pour une vie familiale confortable ou un investissement sûr.",
    features: [
      "Superficie généreuse de 110 m²",
      "Chambre parentale avec dressing",
      "Cuisine open space moderne et équipée",
      "Salon spacieux et lumineux",
      "Ascenseur moderne",
      "Résidence avec gardiennage 24h/24",
      "Sécurité permanente",
      "Luminosité naturelle optimale",
      "Quartier calme et bien desservi",
      "Proche des commodités et de la Mosquée",
    ],
    images: [
      p10img1,
      p10img2,
      p10img3,
      p10img4,
      p10img5,
      p10img6,
      p10img7,
      p10img8,
      p10img9,
      p10img10,
      p10img11,
    ],
    floor: "1er étage",
    price: "Prix sur demande",
  },
  {
    id: "studio-42m2-rdc-baba-hassan",
    type: "Studio",
    title: "Studio fonctionnel – 42 m², Baba Hassan",
    location: "Baba Hassan, Alger",
    surface: "42 m²",
    rooms: "Studio",
    description:
      "Studio fonctionnel de 42 m² situé en rez-de-chaussée à Baba Hassan, offrant un espace optimisé et pratique, idéal pour une personne seule ou un investissement locatif, à proximité immédiate de toutes les commodités.",
    features: [
      "Superficie de 42 m²",
      "Espace bien agencé et fonctionnel",
      "Accès facile en rez-de-chaussée",
      "Résidence sécurisée avec digicode",
      "Proche des commerces, transports et écoles",
      "Quartier animé et bien desservi",
      "Idéal pour un premier achat ou un investissement",
    ],
    images: [p11img1, p11img2, p11img3, p11img4],
    floor: "Rez-de-chaussée",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f2-rdc-cuisine-moderne-douche-italienne",
    type: "Appartement",
    title: "F2 moderne – RDC avec cuisine open space",
    location: "Quartier résidentiel",
    surface: "Non spécifiée",
    rooms: "F2",
    description:
      "Appartement F2 moderne situé en rez-de-chaussée, offrant un agencement optimisé, une excellente luminosité naturelle et des finitions contemporaines, idéal pour un couple ou un professionnel.",
    features: [
      "Agencement optimisé et fonctionnel",
      "Cuisine moderne open space équipée",
      "Salon convivial et lumineux",
      "Chambre spacieuse avec deux fenêtres",
      "Excellente luminosité naturelle",
      "Salle de bain avec douche italienne",
      "Design moderne et finitions soignées",
      "Accès facile en rez-de-chaussée",
      "Environnement calme et sécurisé",
      "Proche des commodités",
    ],
    images: [p12img1, p12img2, p12img3, p12img4, p12img5],
    floor: "Rez-de-chaussée",
    price: "Prix sur demande",
  },
  {
    id: "appartement-f2-68m2-8eme-etage-draria",
    type: "Appartement",
    title: "F2 moderne – 68 m², 8ème étage, Draria",
    location: "Draria, Alger",
    surface: "68 m²",
    rooms: "F2",
    description:
      "Appartement F2 moderne et lumineux de 68 m² situé au 8ème étage, offrant une vue dégagée, un agencement optimisé et des équipements haut de gamme, idéal pour une personne seule ou un couple.",
    features: [
      "Superficie de 68 m²",
      "Salon open space spacieux",
      "Cuisine moderne entièrement équipée",
      "Chambre avec double dressing",
      "Accès balcon depuis la chambre",
      "Salle de bain avec douche italienne",
      "Toilettes jumelées",
      "Climatisation installée",
      "Box de stationnement privatif inclus",
      "Double ascenseur",
      "Résidence sécurisée avec gardiennage 24h/24",
      "Excellente luminosité naturelle",
    ],
    images: [p13img1, p13img2, p13img3, p13img4, p13img5, p13img6, p13img7],
    floor: "8ème étage",
    price: "Prix sur demande",
  },
];

const residences = [
  {
    id: "residence-fatime",
    name: "Résidence Fatime",
    location: "Draria, Boujemaa Temim",
    category: "Résidentiel de Luxe",
    year: "2024",
    status: "Disponible",
    description:
      "La Résidence Fatime vous offre une sélection d'appartements modernes et bien conçus, située dans un cadre paisible à Draria, Boujemaa Temim. Cet immeuble de standing, idéalement situé dans un quartier en plein développement, allie confort, fonctionnalité et design contemporain.",
    typologies: [
      { type: "F2", size: "79.95 m²" },
      { type: "F3", size: "84.75 m²" },
      { type: "F4", size: "112.95 m²" },
      { type: "F3", size: "74.12 m²" },
    ],
    features: [
      "Appartements modernes",
      "Espaces lumineux",
      "Finitions haut standing",
      "Chambres avec dressing",
      "Cuisine moderne",
    ],
    amenities: ["Commodités complètes à proximité", "Parking sécurisé"],
    security:
      "Environnement sécurisé pour les résidents avec surveillance renforcée",
    strategic_location:
      "Proximité immédiate des écoles, commerces et transports",
    images: [
      r1img1,
      r1img2,
      r1img3,
      r1img4,
      r1img5,
      r1img6,
      r1img7,
      r1img8,
      r1img9,
    ],
  },
  {
    id: "residence-nadine",
    name: "Résidence Nadine",
    location: "Bir Mourad Raïs, Alger",
    category: "Résidentiel",
    year: "2024",
    status: "Disponible",
    description:
      "Située à Bir Mourad Raïs, Alger, Résidence Nadine combine élégance, confort et accessibilité. L'emplacement stratégique offre un accès direct à l'autoroute et est proche des commodités urbaines.",
    typologies: [
      { type: "F4", size: "92,53 m² - 97,52 m² - 91,88 m²" },
      { type: "F3", size: "86,89 m² - 47,02 m²" },
    ],
    features: [
      "Deux façades élégantes avec excellente visibilité",
      "Appartements lumineux et spacieux",
      "Finitions haut standing alliant design et fonctionnalité",
      "Parking box sécurisé pour véhicules",
      "Locaux polyvalents pour divers usages",
    ],
    amenities: ["Commodités complètes pour un quotidien agréable"],
    security: "Sécurité renforcée pour garantir la tranquillité des résidents",
    strategic_location:
      "Accès rapide à l'autoroute, avec des commerces et des infrastructures à proximité",
    images: [
      r2img1,
      r2img2,
      r2img3,
      r2img4,
      r2img5,
      r2img6,
      r2img7,
      r2img8,
      r2img9,
    ],
  },
  {
    id: "residence-alaa-perla",
    name: "Résidence Alaa Perla",
    location: "El Achour, Alger",
    category: "Haut de gamme",
    year: "2024",
    status: "Disponible",
    description:
      "La Résidence Alaa Perla est un projet immobilier exclusif situé à El Achour. Elle offre un cadre de vie paisible avec une vue dégagée sur le parc Dounia et un accès rapide aux principales artères de la ville.",
    typologies: [
      { type: "F4", size: "95,40 m² - 104,19 m² - 104,59 m²" },
      { type: "F3", size: "76,32 m² - 94,18 m²" },
      { type: "Duplex", size: "188 m² - 230 m²" },
    ],
    features: [
      "Appartements lumineux et ensoleillés",
      "Design moderne et raffiné",
      "Cuisines entièrement équipées",
      "Systèmes de surveillance et de sécurité renforcés",
      "Espaces verts et entretien régulier",
    ],
    amenities: ["Parking sécurisé", "Espaces verts aménagés"],
    security:
      "Système de sécurité 24/7 pour assurer la protection des résidents",
    strategic_location:
      "Emplacement idéal avec proximité de l'autoroute et du parc Dounia, dans un secteur calme et sécurisé",
    images: [r3img1, r3img2, r3img3, r3img4],
  },
  {
    id: "residence-tania",
    name: "Résidence Tania",
    location: "Boujmaa Temim, Alger",
    category: "Luxe",
    year: "2024",
    status: "Disponible",
    description:
      "La Résidence Tania offre un cadre de vie moderne et raffiné, situé dans l'une des adresses les plus prestigieuses de Boujmaa Temim. Entourée de villas élégantes, elle est proche des principales commodités.",
    typologies: [
      { type: "F4", size: "128 m² - 138 m²" },
      { type: "F2", size: "65 m²" },
      { type: "Duplex", size: "190 m² - 238 m²" },
    ],
    features: [
      "Immeuble R+4 avec ascenseur",
      "Box de stationnement en sous-sol sécurisé",
      "Acte de propriété et livret foncier inclus",
      "Appartements spacieux et lumineux",
      "Design moderne et raffiné",
    ],
    amenities: [
      "Confort optimal avec matériaux de haute qualité",
      "Environnement paisible et sécurisé",
    ],
    security:
      "Résidence sécurisée avec surveillance pour garantir la tranquillité des résidents",
    strategic_location:
      "Quartier calme avec toutes les commodités essentielles à proximité, idéal pour les familles et les investisseurs",
    images: [
      r4img1,
      r4img2,
      r4img3,
      r4img4,
      r4img5,
      r4img6,
      r4img7,
      r4img8,
      r4img9,
      r4img10,
    ],
  },
  {
    id: "residence-abderrahmane",
    name: "Résidence Abderrahmane",
    location: "Draria, Alger",
    category: "Haut Standing",
    year: "2024",
    status: "Disponible",
    description:
      "Située dans un quartier résidentiel calme et sécurisé de Draria, la Résidence Abderrahmane offre un cadre de vie pratique et agréable, alliant confort, accessibilité et sécurité.",
    typologies: [
      { type: "F4", size: "94,89 m² - 134,74 m²" },
      { type: "F3", size: "94,89 m² - 134,74 m²" },
      { type: "F2", size: "51,52 m² - 79,89 m² - 157,33 m²" },
      { type: "F1", size: "23 m²" },
      { type: "Duplex", size: "170 m² - 200 m²" },
    ],
    features: [
      "Immeuble de 4 étages avec ascenseur",
      "Box de stationnement privatif",
      "Appartements modernes, lumineux et spacieux",
      "Cuisines équipées avec meubles",
      "Chauffage intégré dans chaque appartement",
      "Matériaux haut de gamme pour un confort optimal",
    ],
    amenities: [
      "Environnement paisible et sécurisé",
      "Quartier tranquille avec sécurité renforcée",
    ],
    security: "Systèmes de sécurité avancés avec surveillance 24/7",
    strategic_location:
      "Proximité immédiate des commerces, écoles et transports, idéal pour les familles et les investisseurs",
    images: [r5img1, r5img2, r5img3, r5img4, r5img5],
  },
  {
    id: "residence-les-rosiers-1",
    name: "Résidence Les Rosiers",
    location: "Oued El Roumane, El Achour",
    category: "Haut Standing",
    year: "2024",
    status: "Disponible",
    description:
      "Située à Oued El Roumane – El Achour, la Résidence Les Rosiers offre des appartements spacieux et modernes dans un quartier calme, sécurisé et proche de toutes commodités.",
    typologies: [
      { type: "F3", size: "110 m² - 125 m²" },
      { type: "F4", size: "130 m² - 150 m²" },
    ],
    features: [
      "Immeuble R+5 avec double ascenseur",
      "Appartements spacieux, modernes et lumineux",
      "Cuisine équipée avec finitions haut de gamme",
      "Climatisation installée",
      "Chauffage centralisé",
      "Box de stationnement privatif et sécurisé",
      "Résidence clôturée avec sécurité renforcée",
      "Matériaux nobles et finitions raffinées",
    ],
    amenities: [
      "Emplacement stratégique à El Achour",
      "Proximité des commerces, écoles, et transports",
    ],
    security: "Sécurité renforcée avec surveillance 24/7",
    strategic_location: "Au cœur d'El Achour, idéal pour vivre ou investir",
    images: [r6img1, r6img2, r6img3],
  },
  {
    id: "residence-zidou",
    name: "Résidence ZIDOU",
    location: "Sebala",
    category: "Haut Standing",
    year: "2025",
    status: "En construction",
    description:
      "La Résidence ZIDOU est un projet immobilier de prestige situé dans le quartier dynamique de Sebala, à proximité de la Mosquée El Islah, avec des finitions haut de gamme et des aménagements modernes.",
    typologies: [
      { type: "F4", size: "95 m² - 120 m²" },
      { type: "F3", size: "80 m² - 100 m²" },
      { type: "Attique", size: "150 m² - 200 m²" },
    ],
    features: [
      "Immeuble R+4 (Rez-de-chaussée + 4 étages)",
      "Double attique premium avec vue imprenable",
      "Architecture contemporaine et design moderne",
      "Finitions haut de gamme",
      "Systèmes de sécurité avancés et surveillance 24/7",
      "Espaces verts aménagés",
      "Parking privé et sécurisé",
    ],
    amenities: [
      "Proximité de la Mosquée El Islah",
      "Quartier en développement avec infrastructures modernes",
      "Accès rapide aux grands axes de la ville",
    ],
    security: "Sécurisation renforcée, surveillance 24/7",
    strategic_location:
      "Dans un secteur en plein essor avec un projet futur à proximité",
    images: [r7img1, r7img2, r7img3, r7img4],
  },
  {
    id: "residence-les-rosiers-2",
    name: "Résidence Les Rosiers 2",
    location: "El Achour",
    category: "Haut Standing",
    year: "2025",
    status: "Disponible",
    description:
      "La Résidence Les Rosiers 2 offre des appartements de luxe dans un quartier calme et sécurisé à El Achour. Idéale pour les familles et les investisseurs, elle combine confort moderne et proximité des commodités.",
    typologies: [
      { type: "F3", size: "100 m² - 120 m²" },
      { type: "F4", size: "130 m² - 150 m²" },
    ],
    features: [
      "Immeuble R+5 avec double ascenseurs",
      "Appartements spacieux, modernes et lumineux",
      "Cuisine équipée avec finitions haut de gamme",
      "Climatisation installée",
      "Chauffage centralisé",
      "Box de stationnement privatif et sécurisé",
      "Résidence clôturée avec sécurité renforcée",
      "Matériaux nobles et finitions raffinées",
    ],
    amenities: [
      "Proximité des commerces, écoles et transports",
      "Quartier calme et sécurisé",
    ],
    security: "Sécurisation renforcée avec surveillance 24/7",
    strategic_location: "Emplacement idéal au cœur d'El Achour",
    images: [
      r8img1,
      r8img2,
      r8img3,
      r8img4,
      r8img5,
      r8img6,
      r8img7,
      r8img8,
      r8img9,
    ],
  },
  {
    id: "residence-princesse-yanel",
    name: "Résidence Princesse Yanel",
    location: "Sebala",
    category: "Haut Standing",
    year: "2025",
    status: "Disponible",
    description:
      "Située à Sebala, la Résidence Princesse Yanel offre un cadre résidentiel moderne et sécurisé, avec un accès direct aux grands axes et à proximité des commodités essentielles. Un choix parfait pour vivre ou investir.",
    typologies: [
      { type: "F2", size: "53 m² (RDC et 1er étage)" },
      { type: "F3", size: "97 m² (3ème étage)" },
      { type: "F4", size: "120 m² (4ème étage)" },
      { type: "F4", size: "125 m² (Vue sur route principale, 4ème étage)" },
      { type: "F4", size: "197 m² (Attique)" },
      { type: "F2", size: "59 m² (Bloc B - entre-sol)" },
    ],
    features: [
      "Appartements spacieux, lumineux et fonctionnels",
      "Séjour moderne et confortable",
      "Cuisine équipée",
      "Chambres agréables avec rangements",
      "Salles de bain élégantes avec finitions modernes",
      "Balcons pour profiter de l’extérieur",
      "Climatisation et confort thermique",
      "Ascenseurs disponibles",
      "Résidence clôturée et sécurisée",
    ],
    amenities: ["Proximité des grands axes et des commodités essentielles"],
    security: "Résidence sécurisée avec accès contrôlé",
    strategic_location:
      "Emplacement privilégié à Sebala, avec accès facile aux grands axes",
    images: [r9img1, r9img2],
  },
  {
    id: "residence-bouchbok",
    name: "Résidence Bouchbok",
    location: "Non spécifié",
    category: "Confort Moderne",
    year: "2025",
    status: "Disponible",
    description:
      "Découvrez nos appartements F2 & F4 modernes, pensés pour allier design, confort et praticité. Idéaux pour ceux qui recherchent un cadre de vie moderne et fonctionnel.",
    typologies: [
      {
        type: "F4",
        size: "3 chambres, grand salon, cuisine moderne, salle de bain, boxe de stationnement",
      },
      {
        type: "F2",
        size: "Chambre spacieuse, cuisine équipée, chauffage central, boxe de stationnement",
      },
    ],
    features: [
      "Finitions haut de gamme",
      "Espaces lumineux et bien agencés",
      "Architecture contemporaine",
    ],
    amenities: ["Box de stationnement", "Chauffage central", "Cuisine équipée"],
    security: "Résidence sécurisée avec accès contrôlé",
    images: [r10img1, r10img2, r10img3],
  },
];

// eslint-disable-next-line react-refresh/only-export-components
export const appContext = createContext();

export default function ContextProvider({ children }) {
  return (
    <appContext.Provider value={{ properties, residences }}>
      {children}
    </appContext.Provider>
  );
}
