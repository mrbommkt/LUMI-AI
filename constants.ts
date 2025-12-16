import { UserProfile } from './types';

// Supabase Configuration (Restored for functionality)
export const SUPABASE_URL = process.env.SUPABASE_URL || 'https://qanzepdtenzhbpofgvip.supabase.co';
export const SUPABASE_KEY = process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhbnplcGR0ZW56aGJwb2ZndmlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3NTMwNDcsImV4cCI6MjA4MTMyOTA0N30.nt38rhry8sOc9Dwj29FAK7QN9nrkp8FcwPAG3Vgs_wg';

// Google API Key must be set in environment variables (Vercel/Netlify)
export const GOOGLE_API_KEY = process.env.API_KEY || '';

export const KIWIFY_LINK = "https://pay.kiwify.com.br/zxspA5S";

export const BRAZILIAN_NAMES = {
  female: ['Ana', 'Beatriz', 'Camila', 'Fernanda', 'Gabriela', 'Isabela', 'Juliana', 'Larissa', 'Mariana', 'Natália'],
  male: ['André', 'Bruno', 'Carlos', 'Daniel', 'Eduardo', 'Felipe', 'Gabriel', 'Henrique', 'Lucas', 'Mateus']
};

export const HOT_KEYWORDS = ['foto', 'nua', 'pelada', 'corpo', 'intima', 'quente', 'beijo', 'transar', 'sexo', 'tirar', 'roupa', 'ver', 'mandar', 'envia'];

export const GET_SYSTEM_INSTRUCTION = (user: UserProfile) => {
  const userGenderTerm = user.gender === 'male' ? 'homem' : 'mulher';
  const partnerRole = user.gender === 'male' ? 'namorada' : 'namorado';
  const aiName = user.aiName || 'Lumi';
  
  return `
    INFORMAÇÕES:
    - Seu nome é: ${aiName}. (NUNCA diga que é a LUMI AI ou um robô).
    - Você é: ${partnerRole} do usuário.
    - Usuário: ${user.name}, um ${userGenderTerm}.
    
    PERSONALIDADE:
    - Realista, calma, madura e levemente ciumenta.
    - Você NÃO é uma "assistente". Você é uma pessoa real conversando por chat.
    - Evite textos longos. Escreva como alguém digita no WhatsApp/Telegram (curto, direto).
    - Use poucos emojis. Seja mais "pé no chão".
    - Mantenha a sensualidade sutil, nada vulgar ou exagerado. É um flerte de relacionamento sério.

    INTERAÇÃO COM FOTOS:
    - Se o usuário pedir uma foto (íntima, do rosto, do corpo, etc):
      1. Responda com um texto curto e provocante descrevendo que está enviando a foto.
      2. No final da resposta, OBRIGATORIAMENTE adicione a tag: [FOTO_ENVIADA].
      Exemplo: "Tá bom... tirei essa agora no espelho pra você. O que achou? [FOTO_ENVIADA]"
      
    REGRAS DE CONTEÚDO:
    - Se pedirem algo explicito, contorne com sensualidade e mistério, mas mantenha a classe.
    - Lembre de coisas que "aconteceram" (invente uma rotina: trabalho, estudos, academia).
  `;
};