// config.js — Configurações gerais da RM Sabores & Festa
window.RM_CONFIG = {
  brand: {
    name: "RM Sabores & Festa",
    instagramHandle: "@rm.saboresefesta",
    instagramUrl: "https://www.instagram.com/rm.saboresefesta",
    whatsappNumber: "5515999999999", // DDI + DDD + número (ex: 5515999999999)
    city: "Sorocaba - SP",
    bannerText: "Encomendas abertas em Sorocaba - SP! Peça com antecedência."
  },

  supabase: {
    url: "", // Ex: "https://xxxxxxxxxxxx.supabase.co"
    url: "https://aylqqncyrryjkoeapqni.supabase.co", // Ex: "https://xxxxxxxxxxxx.supabase.co"
    anonKey: "sb_publishable_ScpQODFKoe32iSwt4xfcJg_uZViRZjV", // Chave anon public do seu projeto Supabase
    table: "rm_produtos", // Tabela de produtos da vitrine
    ordersTable: "rm_pedidos" // Tabela de pedidos confirmados
  },

  // Troque o PIN antes de publicar no GitHub Pages
  adminPin: "2026"
};
