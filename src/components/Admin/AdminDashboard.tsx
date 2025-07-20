import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  MessageSquare, 
  Search, 
  Download, 
  LogOut,
  User,
  Clock,
  Filter
} from "lucide-react";

interface AdminDashboardProps {
  onLogout: () => void;
}

interface ConversationLog {
  id: string;
  participants: string[];
  messageCount: number;
  lastActivity: Date;
  messages: {
    id: string;
    sender: string;
    content: string;
    timestamp: Date;
  }[];
}

// بيانات تجريبية للمحادثات
const mockConversations: ConversationLog[] = [
  {
    id: '1',
    participants: ['أحمد محمد', 'فاطمة أحمد'],
    messageCount: 15,
    lastActivity: new Date(Date.now() - 1000 * 60 * 30),
    messages: [
      {
        id: '1',
        sender: 'أحمد محمد',
        content: 'السلام عليكم، كيف حالك؟',
        timestamp: new Date(Date.now() - 1000 * 60 * 45)
      },
      {
        id: '2',
        sender: 'فاطمة أحمد',
        content: 'وعليكم السلام، الحمد لله بخير',
        timestamp: new Date(Date.now() - 1000 * 60 * 40)
      }
    ]
  },
  {
    id: '2',
    participants: ['محمد علي', 'سارة خالد'],
    messageCount: 8,
    lastActivity: new Date(Date.now() - 1000 * 60 * 60),
    messages: [
      {
        id: '1',
        sender: 'محمد علي',
        content: 'هل انتهيت من المشروع؟',
        timestamp: new Date(Date.now() - 1000 * 60 * 70)
      },
      {
        id: '2',
        sender: 'سارة خالد',
        content: 'نعم، سأرسله اليوم',
        timestamp: new Date(Date.now() - 1000 * 60 * 60)
      }
    ]
  }
];

const mockUsers = [
  { name: 'أحمد محمد', status: 'online', messagesCount: 45 },
  { name: 'فاطمة أحمد', status: 'offline', messagesCount: 32 },
  { name: 'محمد علي', status: 'online', messagesCount: 28 },
  { name: 'سارة خالد', status: 'typing', messagesCount: 19 }
];

const formatDateTime = (date: Date) => {
  return date.toLocaleString('ar-EG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const AdminDashboard = ({ onLogout }: AdminDashboardProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedConversation, setSelectedConversation] = useState<ConversationLog | null>(null);

  const filteredConversations = mockConversations.filter(conv =>
    conv.participants.some(p => p.includes(searchTerm))
  );

  const handleExportConversation = (conversation: ConversationLog) => {
    // محاكاة تصدير المحادثة
    const jsonData = JSON.stringify(conversation, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `محادثة-${conversation.participants.join('-')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* شريط التنقل العلوي */}
      <header className="border-b border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">لوحة إدارة WhatsIn</h1>
              <p className="text-sm text-muted-foreground">مراقبة ومتابعة المحادثات</p>
            </div>
          </div>
          
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="w-4 h-4 ml-2" />
            تسجيل الخروج
          </Button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* الشريط الجانبي */}
        <div className="w-80 border-l border-border bg-card">
          <Tabs defaultValue="conversations" className="h-full">
            <TabsList className="grid w-full grid-cols-2 m-4">
              <TabsTrigger value="conversations">المحادثات</TabsTrigger>
              <TabsTrigger value="users">المستخدمين</TabsTrigger>
            </TabsList>
            
            <TabsContent value="conversations" className="px-4 pb-4 h-[calc(100%-80px)]">
              <div className="space-y-4 h-full">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="البحث في المحادثات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pr-10"
                    dir="rtl"
                  />
                </div>
                
                <ScrollArea className="h-[calc(100%-60px)]">
                  <div className="space-y-2">
                    {filteredConversations.map((conversation) => (
                      <Card 
                        key={conversation.id}
                        className={`cursor-pointer transition-colors hover:bg-muted/50 ${
                          selectedConversation?.id === conversation.id ? 'ring-2 ring-primary' : ''
                        }`}
                        onClick={() => setSelectedConversation(conversation)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium text-sm">
                              {conversation.participants.join(' ↔ ')}
                            </h3>
                            <Badge variant="secondary" className="text-xs">
                              {conversation.messageCount} رسالة
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2 space-x-reverse text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{formatDateTime(conversation.lastActivity)}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>
            
            <TabsContent value="users" className="px-4 pb-4 h-[calc(100%-80px)]">
              <ScrollArea className="h-full">
                <div className="space-y-2">
                  {mockUsers.map((user, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3 space-x-reverse">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-primary-foreground" />
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">{user.name}</h3>
                              <div className="flex items-center space-x-1 space-x-reverse">
                                <div className={`w-2 h-2 rounded-full ${
                                  user.status === 'online' ? 'bg-status-online' :
                                  user.status === 'typing' ? 'bg-status-typing' : 'bg-status-offline'
                                }`} />
                                <span className="text-xs text-muted-foreground">
                                  {user.status === 'online' ? 'متصل' :
                                   user.status === 'typing' ? 'يكتب' : 'غير متصل'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {user.messagesCount} رسالة
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        {/* منطقة عرض المحادثة */}
        <div className="flex-1 bg-background">
          {selectedConversation ? (
            <div className="h-full flex flex-col">
              <div className="border-b border-border p-4 bg-card">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">
                      محادثة: {selectedConversation.participants.join(' ↔ ')}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {selectedConversation.messageCount} رسالة • آخر نشاط: {formatDateTime(selectedConversation.lastActivity)}
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleExportConversation(selectedConversation)}
                  >
                    <Download className="w-4 h-4 ml-2" />
                    تصدير
                  </Button>
                </div>
              </div>
              
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div key={message.id} className="border rounded-lg p-4 bg-card">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            <User className="w-3 h-3 text-primary-foreground" />
                          </div>
                          <span className="font-medium text-sm">{message.sender}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatDateTime(message.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm bg-muted p-3 rounded">{message.content}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">اختر محادثة لعرضها</h3>
                  <p className="text-muted-foreground">اختر محادثة من القائمة لعرض تفاصيلها</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};