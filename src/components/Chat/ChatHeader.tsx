import { User } from "./ChatLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MoreVertical, Search, Users } from "lucide-react";

interface ChatHeaderProps {
  currentUser: User;
}

const getStatusLabel = (status: User["status"]) => {
  switch (status) {
    case "online":
      return "متصل";
    case "typing":
      return "يكتب...";
    default:
      return "غير متصل";
  }
};

export const ChatHeader = ({ currentUser }: ChatHeaderProps) => {
  return (
    <div className="p-4 border-b border-border bg-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 space-x-reverse">
          <Avatar className="h-10 w-10">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {currentUser.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">{currentUser.name}</h2>
            <div className="flex items-center space-x-1 space-x-reverse">
              <div
                className={cn(
                  "w-2 h-2 rounded-full",
                  currentUser.status === "online" && "bg-status-online",
                  currentUser.status === "typing" && "bg-status-typing",
                  currentUser.status === "offline" && "bg-status-offline"
                )}
              ></div>
              <span className="text-xs text-muted-foreground">
                {getStatusLabel(currentUser.status)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 space-x-reverse">
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="جهات الاتصال">
            <Users className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="بحث">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="المزيد من الخيارات">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};