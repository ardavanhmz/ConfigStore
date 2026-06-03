export interface Comment {
  id: string
  configId: number
  userName: string
  userAvatar?: string
  content: string
  rating: number
  createdAt: Date
  isVerified?: boolean
}

// Mock comments data
export const mockComments: Comment[] = [
  {
    id: "1",
    configId: 1,
    userName: "علی احمدی",
    content: "کانفیگ عالی و پرسرعت. بیش از یک ماه استفاده می‌کنم و هیچ مشکلی نداشتم. سرعت دانلود فوق‌العاده است.",
    rating: 5,
    createdAt: new Date("2024-01-15T10:30:00"),
    isVerified: true,
  },
  {
    id: "2",
    configId: 1,
    userName: "مریم رضایی",
    content: "خیلی راضی هستم. نصب آسان و سرعت بالا. پشتیبانی هم عالی بود.",
    rating: 5,
    createdAt: new Date("2024-01-14T15:45:00"),
    isVerified: true,
  },
  {
    id: "3",
    configId: 1,
    userName: "محمد کریمی",
    content: "قیمت مناسب و کیفیت خوب. برای استفاده روزانه کاملاً مناسب است.",
    rating: 4,
    createdAt: new Date("2024-01-13T09:20:00"),
  },
  {
    id: "4",
    configId: 1,
    userName: "فاطمه نوری",
    content: "سرعت خوبی داره ولی گاهی قطع میشه. در کل راضی هستم.",
    rating: 4,
    createdAt: new Date("2024-01-12T14:10:00"),
  },
  {
    id: "5",
    configId: 1,
    userName: "حسین موسوی",
    content: "بهترین کانفیگی که تا حالا خریدم. سرعت عالی و پایداری بالا.",
    rating: 5,
    createdAt: new Date("2024-01-11T11:30:00"),
    isVerified: true,
  },
  {
    id: "6",
    configId: 1,
    userName: "زهرا احمدی",
    content: "برای گیم کردن عالیه. پینگ پایین و سرعت بالا.",
    rating: 5,
    createdAt: new Date("2024-01-10T16:45:00"),
  },
  {
    id: "7",
    configId: 1,
    userName: "رضا کریمی",
    content: "قیمت کمی بالا ولی کیفیت خوبی داره. پیشنهاد می‌کنم.",
    rating: 4,
    createdAt: new Date("2024-01-09T13:20:00"),
  },
  {
    id: "8",
    configId: 1,
    userName: "سارا رضایی",
    content: "خیلی راحت نصب شد و سرعت فوق‌العاده‌ای داره.",
    rating: 5,
    createdAt: new Date("2024-01-08T10:15:00"),
  },
]

export function getCommentsByConfigId(
  configId: number,
  page = 1,
  limit = 10,
): {
  comments: Comment[]
  totalPages: number
  totalComments: number
} {
  const configComments = mockComments
    .filter((comment) => comment.configId === configId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedComments = configComments.slice(startIndex, endIndex)

  return {
    comments: paginatedComments,
    totalPages: Math.ceil(configComments.length / limit),
    totalComments: configComments.length,
  }
}

export function getRecentComments(configId: number, limit = 3): Comment[] {
  return mockComments
    .filter((comment) => comment.configId === configId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, limit)
}

export function addComment(comment: Omit<Comment, "id" | "createdAt">): Comment {
  const newComment: Comment = {
    ...comment,
    id: Date.now().toString(),
    createdAt: new Date(),
  }

  mockComments.unshift(newComment)
  return newComment
}
