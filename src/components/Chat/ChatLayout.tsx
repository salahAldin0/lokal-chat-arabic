import { useState } from "react";
import { ContactList } from "./ContactList";
import { ChatWindow } from "./ChatWindow";
import { ChatHeader } from "./ChatHeader";

export interface User {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline' | 'typing';
  lastSeen?: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file';
  status: 'sent' | 'delivered' | 'read';
}

export const ChatLayout = () => {
  const [selectedContact, setSelectedContact] = useState<User | null>(null);
  const [currentUser] = useState<User>({
    id: 'current-user',
    name: 'أنت',
    status: 'online'
  });

  // Mock data - في التطبيق الحقيقي سيأتي من WebSocket
  const [contacts] = useState<User[]>([
    {
      id: '1',
      name: 'أحمد محمد',
      status: 'online',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: '2', 
      name: 'فاطمة أحمد',
      status: 'typing',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2e05c15?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: '3',
      name: 'محمد علي',
      status: 'offline',
      lastSeen: new Date(Date.now() - 1000 * 60 * 30),
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: '4',
      name: 'سارة خالد',
      status: 'online',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ]);

  const [messages] = useState<Message[]>([
    {
      id: '1',
      senderId: '1',
      receiverId: 'current-user',
      content: 'السلام عليكم، كيف حالك؟',
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      type: 'text',
      status: 'read'
    },
    {
      id: '2',
      senderId: 'current-user',
      receiverId: '1',
      content: 'وعليكم السلام، الحمد لله بخير، وأنت؟',
      timestamp: new Date(Date.now() - 1000 * 60 * 8),
      type: 'text',
      status: 'delivered'
    },
    {
      id: '3',
      senderId: '1',
      receiverId: 'current-user',
      content: 'الحمد لله تمام، هل يمكنك المساعدة في المشروع الجديد؟',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      type: 'text',
      status: 'read'
    }
  ]);

  const getContactMessages = (contactId: string) => {
    return messages.filter(
      msg => 
        (msg.senderId === contactId && msg.receiverId === currentUser.id) ||
        (msg.senderId === currentUser.id && msg.receiverId === contactId)
    );
  };

  return (
    <div className="flex h-screen bg-background" dir="rtl">
      {/* قائمة جهات الاتصال */}
      <div className="w-80 border-l border-border flex flex-col">
        <ChatHeader currentUser={currentUser} />
        <ContactList 
          contacts={contacts}
          selectedContact={selectedContact}
          onContactSelect={setSelectedContact}
          getLastMessage={(contactId) => {
            const contactMessages = getContactMessages(contactId);
            return contactMessages[contactMessages.length - 1];
          }}
        />
      </div>

      {/* نافذة المحادثة */}
      <div className="flex-1 flex flex-col">
        {selectedContact ? (
          <ChatWindow
            contact={selectedContact}
            messages={getContactMessages(selectedContact.id)}
            currentUser={currentUser}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-chat-bg">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground">مرحباً بك في WhatsIn</h3>
              <p className="text-muted-foreground">اختر محادثة لبدء الكتابة</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};