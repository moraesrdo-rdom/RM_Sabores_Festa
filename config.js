// config.js — Configurações gerais da RM Sabores & Festa
window.RM_CONFIG = {
  brand: {
    name: "RM Sabores & Festa",
    instagramHandle: "@rm.saboresefesta",
    instagramUrl: "https://www.instagram.com/rm.saboresefesta",
    whatsappNumber: "5515999999999", // Coloque seu número com DDI + DDD (ex: 55159...)
    city: "Sorocaba - SP",
    bannerText: "Encomendas abertas para esta semana! Peça com antecedência."
  },

  // Integração com Supabase (Recomendado para upload direto de imagens)
  // Deixe vazio ('') enquanto estiver testando localmente via localStorage
  supabase: {
    url: "https://aylqqncyrryjkoeapqni.supabase.co", // Ex: "https://xxxxxxxxxxxx.supabase.co"
    anonKey: "sb_publishable_ScpQODFKoe32iSwt4xfcJg_uZViRZjV", // Chave anon public do seu projeto Supabase
    bucket: "rm-produtos", // Nome do bucket público no Supabase Storage
    table: "rm_produtos"   // Nome da tabela no PostgreSQL
  },

  // Senha simples de acesso ao painel (quando não estiver usando Supabase Auth)
  // Recomendo trocar antes de publicar no GitHub
  adminPin: "2026"
};
