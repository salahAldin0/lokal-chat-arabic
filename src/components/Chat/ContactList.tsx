import { User, Message } from "./ChatLayout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface ContactListProps {
  contacts: User[];
  selectedContact: User | null;
  onContactSelect: (contact: User) => void;
  getLastMessage: (contactId: string) => Message | undefined;
}

const formatTime = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return 'الآن';
  if (minutes < 60) return `${minutes} د`;
  if (hours < 24) return `${hours} س`;
  if (days < 7) return `${days} ي`;
  
  return date.toLocaleDateString('ar-EG', { 
    month: 'short', 
    day: 'numeric' 
  });
};

const getStatusText = (user: User) => {
  switch (user.status) {
    case 'online':
      return 'متصل';
    case 'typing':
      return 'يكتب...';
    case 'offline':
      if (user.lastSeen) {
        return `آخر ظهور ${formatTime(user.lastSeen)}`;
      }
      return 'غير متصل';
    default:
      return 'غير متصل';
  }
};

export const ContactList = ({ 
  contacts, 
  selectedContact, 
  onContactSelect, 
  getLastMessage 
}: ContactListProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">المحادثات</h2>
      </div>
      
      <ScrollArea className="flex-1 chat-scroll">
        <div className="space-y-1 p-2">
          {contacts.map((contact) => {
            const lastMessage = getLastMessage(contact.id);
            const isSelected = selectedContact?.id === contact.id;
            
            return (
              <div
                key={contact.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className={cn(
                  "flex items-center space-x-3 space-x-reverse p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected && "bg-muted"
                )}
                onClick={() => onContactSelect(contact)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onContactSelect(contact);
                  }
                }}
              >
                <div className="relative">
                  <Avatar className="h-12 w-12">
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
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-foreground truncate">
                      {contact.name}
                    </h3>
                    {lastMessage && (
                      <span className="text-xs text-muted-foreground">
                        {formatTime(lastMessage.timestamp)}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground truncate max-w-[180px]">
                      {contact.status === 'typing' ? (
                        <span className="text-status-typing font-medium flex items-center">
                          <span className="typing-indicator ml-1">
                            <span className="inline-block w-1 h-1 bg-current rounded-full"></span>
                            <span className="inline-block w-1 h-1 bg-current rounded-full mx-0.5"></span>
                            <span className="inline-block w-1 h-1 bg-current rounded-full"></span>
                          </span>
                          يكتب
                        </span>
                      ) : lastMessage ? (
                        lastMessage.content
                      ) : (
                        getStatusText(contact)
                      )}
                    </p>
                    
                    {lastMessage && lastMessage.senderId !== 'current-user' && lastMessage.status !== 'read' && (
                      <Badge variant="secondary" className="bg-primary text-primary-foreground h-5 w-5 p-0 text-xs rounded-full flex items-center justify-center">
                        1
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};