// config.js — Configurações gerais da RM Sabores & Festa
window.RM_CONFIG = {
  brand: {
    name: "RM Sabores & Festa",
    instagramHandle: "@rm.saboresefesta",
    instagramUrl: "https://www.instagram.com/rm.saboresefesta",
    whatsappNumber: "5515999999999", // DDI + DDD + número
    city: "Sorocaba - SP",
    bannerText: "Encomendas abertas em Sorocaba - SP! Peça com antecedência."
  },

  supabase: {
    url: "https://aylqqncyrryjkoeapqni.supabase.co", // Ex: "https://xxxxxxxxxxxx.supabase.co"
    anonKey: "sb_publishable_ScpQODFKoe32iSwt4xfcJg_uZViRZjV", // Chave anon public do projeto Supabase
    bucket: "rm-produtos", // Bucket público no Supabase Storage
    table: "rm_produtos", // Tabela da vitrine
    ordersTable: "rm_pedidos", // Tabela de pedidos confirmados
    bannersTable: "rm_banners" // Tabela dos 5 banners sazonais
  },

  // Ative preenchendo os IDs quando for usar telemetria
  analytics: {
    gaMeasurementId: "", // Ex: "G-XXXXXXXXXX"
    clarityProjectId: "" // Ex: "xxxxxxxxxx"
  },

  // Troque o PIN antes de publicar o admin
  adminPin: "2026"
};
