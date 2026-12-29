// config.js — Configurações gerais da RM Sabores & Festa (V1.16)
window.RM_CONFIG = {
  adminEmail: "moraesrdo@gmail.com",

  brand: {
    name: "RM Sabores & Festa",
    siteUrl: "https://moraesrdo-rdom.github.io/RM_Sabores_Festa/",
    instagramHandle: "@rm.saboresefesta",
    instagramUrl: "https://www.instagram.com/rm.saboresefesta",
    whatsappNumber: "5511913536697", // DDI + DDD + número
    city: "Sorocaba - SP",
    bannerText: "Encomendas abertas em Sorocaba - SP! Peça com antecedência."
  },

  atendimento: {
    dias: [1, 2, 3, 4, 5, 6], // 0=Dom, 1=Seg ... 6=Sáb
    inicio: 8,  // 08:00
    fim: 19     // 19:00
  },

  supabase: {
    url: "https://aylqqncyrryjkoeapqni.supabase.co",
    anonKey: "sb_publishable_ScpQODFKoe32iSwt4xfcJg_uZViRZjV",
    bucket: "rm-produtos",
    table: "rm_produtos",
    ordersTable: "rm_pedidos",
    bannersTable: "rm_banners",
    marketingTable: "rm_marketing_posts",
    reviewsTable: "rm_avaliacoes",
    usersTable: "rm_usuarios_admin"
  },

  analytics: {
    gaMeasurementId: "",
    clarityProjectId: ""
  }
};
