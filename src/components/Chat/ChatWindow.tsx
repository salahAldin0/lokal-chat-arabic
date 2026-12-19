import { useState } from "react";
import { User, Message } from "./ChatLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { 
  Send, 
  Paperclip, 
  Smile, 
  Phone, 
  Video, 
  MoreVertical,
  Check,
  CheckCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
  contact: User;
  messages: Message[];
  currentUser: User;
}

const formatMessageTime = (date: Date) => {
  return date.toLocaleTimeString('ar-EG', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
};

const MessageStatus = ({ status }: { status: Message['status'] }) => {
  switch (status) {
    case 'sent':
      return <Check className="h-3 w-3 text-muted-foreground" />;
    case 'delivered':
      return <CheckCheck className="h-3 w-3 text-muted-foreground" />;
    case 'read':
      return <CheckCheck className="h-3 w-3 text-primary" />;
    default:
      return null;
  }
};

const getStatusText = (user: User) => {
  switch (user.status) {
    case 'online':
      return 'متصل';
    case 'typing':
      return 'يكتب...';
    case 'offline':
      if (user.lastSeen) {
        const now = new Date();
        const diff = now.getTime() - user.lastSeen.getTime();
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        
        if (minutes < 60) return `آخر ظهور منذ ${minutes} دقيقة`;
        if (hours < 24) return `آخر ظهور منذ ${hours} ساعة`;
        return `آخر ظهور ${user.lastSeen.toLocaleDateString('ar-EG')}`;
      }
      return 'غير متصل';
    default:
      return 'غير متصل';
  }
};

export const ChatWindow = ({ contact, messages, currentUser }: ChatWindowProps) => {
  const [messageText, setMessageText] = useState("");

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // في التطبيق الحقيقي سيتم إرسال الرسالة عبر WebSocket
      console.log('إرسال رسالة:', messageText);
      setMessageText("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-chat-bg">
      {/* رأس المحادثة */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarImage src={contact.avatar} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {contact.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div 
              className={cn(
                "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background",
                contact.status === 'online' && "bg-status-online",
                contact.status === 'offline' && "bg-status-offline",
                contact.status === 'typing' && "bg-status-typing"
              )}
            />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{contact.name}</h3>
            <p className="text-xs text-muted-foreground">
              {contact.status === 'typing' ? (
                <span className="text-status-typing font-medium flex items-center">
                  <span className="typing-indicator ml-1">
                    <span className="inline-block w-1 h-1 bg-current rounded-full"></span>
                    <span className="inline-block w-1 h-1 bg-current rounded-full mx-0.5"></span>
                    <span className="inline-block w-1 h-1 bg-current rounded-full"></span>
                  </span>
                  يكتب
                </span>
              ) : (
                getStatusText(contact)
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 space-x-reverse">
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="مكالمة صوتية">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="مكالمة فيديو">
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="المزيد من الخيارات">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* منطقة الرسائل */}
      <ScrollArea className="flex-1 p-4 chat-scroll">
        <div className="space-y-4">
          {messages.map((message) => {
            const isOwn = message.senderId === currentUser.id;
            
            return (
              <div
                key={message.id}
                className={cn(
                  "flex",
                  isOwn ? "justify-start" : "justify-end"
                )}
              >
                <div
                  className={cn(
                    "max-w-[70%] rounded-lg p-3 message-animate",
                    isOwn 
                      ? "bg-chat-bubble-sent text-primary-foreground" 
                      : "bg-chat-bubble-received text-foreground"
                  )}
                >
                  <p className="text-sm whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                  <div className={cn(
                    "flex items-center justify-end space-x-1 space-x-reverse mt-1",
                    isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}>
                    <span className="text-xs">
                      {formatMessageTime(message.timestamp)}
                    </span>
                    {isOwn && <MessageStatus status={message.status} />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* منطقة كتابة الرسائل */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-end space-x-2 space-x-reverse">
          <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0" aria-label="إرفاق ملف">
            <Paperclip className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="اكتب رسالة..."
              className="bg-chat-input-bg border-border pl-12 resize-none min-h-[40px] max-h-[120px]"
              dir="rtl"
            />
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute left-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
              aria-label="إضافة رمز تعبيري"
            >
              <Smile className="h-4 w-4" />
            </Button>
          </div>

          <Button
            onClick={handleSendMessage}
            disabled={!messageText.trim()}
            className="h-10 w-10 shrink-0 bg-primary hover:bg-primary-hover"
            size="icon"
            aria-label="إرسال الرسالة"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};