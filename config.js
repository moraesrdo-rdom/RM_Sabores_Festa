// config.js — Configurações gerais da RM Sabores & Festa
window.RM_CONFIG = {
  adminEmail: "moraesrdo@gmail.com",

  brand: {
    name: "RM Sabores & Festa",
    instagramHandle: "@rm.saboresefesta",
    instagramUrl: "https://www.instagram.com/rm.saboresefesta",
    whatsappNumber: "5511913536697", // DDI + DDD + número
    city: "Sorocaba - SP",
    bannerText: "Encomendas abertas em Sorocaba - SP! Peça com antecedência."
  },

  supabase: {
    url: "https://aylqqncyrryjkoeapqni.supabase.co",
    anonKey: "sb_publishable_ScpQODFKoe32iSwt4xfcJg_uZViRZjV",
    bucket: "rm-produtos",
    table: "rm_produtos",
    ordersTable: "rm_pedidos",
    bannersTable: "rm_banners"
  },

  analytics: {
    gaMeasurementId: "",
    clarityProjectId: ""
  }
};
