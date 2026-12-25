/*
 * @Author: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @Date: 2026-12-23 20:28:40
 * @LastEditors: shushiqi shushiqi@users.noreply.github.com
 * @LastEditTime: 2026-12-25 08:40:45
 * @FilePath: \personal-homepage\src\data\projects.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export interface Project {
  name: string
  description: string
  descriptionZh: string
  stack: string[]
  url?: string
  githubUrl: string
}

export const projects: Project[] = [
  {
    name: '盲棋象棋',
    description:
      'An online dark chess game with hidden information and AI-powered gameplay.',
    descriptionZh: '一个支持多种模式的盲棋游戏。',
    stack: ['JavaScript', 'Node.js', 'AI'],
    url: 'https://twistedchess-12jy.onrender.com',
    githubUrl: 'https://github.com/shushiqi/twisted-chess',
  },
  {
    name: '银行工单ai系统',
    description:
      'An AI-powered banking ticket analysis application built with LangChain.js, featuring conversational interaction and streaming responses.',
    descriptionZh:
      '基于 LangChain.js 构建的银行业务工单智能分析应用，支持多轮对话和流式响应。',
    stack: ['Vue', 'Node.js', 'LangChain.js', 'LLM', 'SSE'],
    url: 'https://bank-ticket-ai.onrender.com',
    githubUrl: 'https://github.com/shushiqi/bank-ticket-ai',
  },
  {
    name: '书签管理器',
    description:
      'A Chrome extension for managing bookmarks, featuring search, folder management and bookmark operations.',
    descriptionZh: '一个支持多种样式设置的 Chrome 书签管理扩展，支持书签搜索、文件夹管理及完整的书签操作。',
    stack: ['JavaScript', 'Chrome Extension', 'Manifest V3'],
    // url: 'https://github.com/shushiqi/bookmark-hub',
    githubUrl: 'https://github.com/shushiqi/bookmark-hub',
  },
]
