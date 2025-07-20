import { User } from "./ChatLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreVertical, Search, Users } from "lucide-react";

interface ChatHeaderProps {
  currentUser: User;
}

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
              <div className="w-2 h-2 bg-status-online rounded-full"></div>
              <span className="text-xs text-muted-foreground">متصل</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 space-x-reverse">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Users className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};