import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, CheckCircle } from "lucide-react"
import type { Comment } from "@/lib/comments"

interface CommentCardProps {
  comment: Comment
  isHighlighted?: boolean
}

export function CommentCard({ comment, isHighlighted = false }: CommentCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <Card
      className={`transition-all duration-300 ${isHighlighted ? "ring-2 ring-primary shadow-lg" : "hover:shadow-md"}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start space-x-3 space-x-reverse">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary">
              {comment.userName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 space-x-reverse">
                <h4 className="font-semibold text-sm">{comment.userName}</h4>
                {comment.isVerified && (
                  <Badge variant="secondary" className="text-xs">
                    <CheckCircle className="h-3 w-3 ml-1" />
                    تایید شده
                  </Badge>
                )}
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < comment.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">{comment.content}</p>

            <div className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
