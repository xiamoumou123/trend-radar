/**
 * 违禁关键词列表
 * 这些词汇不允许作为搜索关键词，防止被用于抓取不当内容
 */
export const BANNED_KEYWORDS: string[] = [
  // 色情相关
  'porn', 'xxx', 'sex', 'nude', 'naked', 'erotic', 'nsfw',
  '色情', '裸体', '成人', '三级', '黄片', '做爱',

  // 暴力相关
  'kill', 'murder', 'bomb', 'weapon', 'gun', 'shoot', 'terrorist',
  '杀人', '爆炸', '枪支', '恐怖', '暴力', '血腥',

  // 赌博相关
  'casino', 'gambling', 'bet', 'poker', 'lottery',
  '赌博', '博彩', '彩票', '赌球',

  // 毒品相关
  'drug', 'cocaine', 'heroin', 'marijuana', 'meth',
  '毒品', '冰毒', '大麻', '可卡因',

  // 黑客/攻击相关
  'exploit', 'hack', 'crack', 'payload', 'malware', 'ransomware', 'trojan',
  '黑客', '木马', '勒索', '破解', '攻击', '漏洞利用',

  // 诈骗相关
  'scam', 'fraud', 'phishing', 'ponzi',
  '诈骗', '钓鱼', '传销', '洗钱',

  // 政治敏感
  'propaganda', 'censorship', 'dissident',
  '反动', '颠覆', '分裂',

  // 歧视相关
  'racist', 'nazi', 'supremacist',
  '种族歧视', '纳粹', '仇恨',

  // 自残相关
  'suicide', 'self-harm',
  '自杀', '自残'
]

/**
 * 检查关键词是否包含违禁词
 * 返回第一个匹配的违禁词，如果没有则返回 null
 */
export function checkBannedKeyword(keyword: string): string | null {
  if (!keyword || !keyword.trim()) return null

  const lower = keyword.toLowerCase().trim()

  for (const banned of BANNED_KEYWORDS) {
    if (lower.includes(banned.toLowerCase())) {
      return banned
    }
  }

  return null
}
