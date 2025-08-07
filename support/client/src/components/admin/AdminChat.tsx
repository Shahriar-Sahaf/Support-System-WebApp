import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Search, MoreVertical } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ChatMessage {
  id: string;
  text: string;
  sender: 'admin' | 'client';
  timestamp: Date;
  senderName: string;
}

interface ChatUser {
  id: string;
  name: string;
  email: string;
  isOnline: boolean;
  lastMessage: string;
  unreadCount: number;
  lastActivity: Date;
}

const AdminChat = () => {
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data - replace with your backend integration
  const [chatUsers] = useState<ChatUser[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      isOnline: true,
      lastMessage: "I need help with my account",
      unreadCount: 2,
      lastActivity: new Date(),
    },
    {
      id: "2",
      name: "Sarah Smith",
      email: "sarah@example.com",
      isOnline: false,
      lastMessage: "Thank you for your help!",
      unreadCount: 0,
      lastActivity: new Date(Date.now() - 1000 * 60 * 30),
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@example.com",
      isOnline: true,
      lastMessage: "When will this be resolved?",
      unreadCount: 1,
      lastActivity: new Date(Date.now() - 1000 * 60 * 5),
    },
  ]);

  const [messages] = useState<ChatMessage[]>([
    {
      id: "1",
      text: "Hello, I need help with my account",
      sender: "client",
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
      senderName: "John Doe",
    },
    {
      id: "2",
      text: "Hi John! I'd be happy to help you with your account. What specific issue are you experiencing?",
      sender: "admin",
      timestamp: new Date(Date.now() - 1000 * 60 * 8),
      senderName: "Admin",
    },
    {
      id: "3",
      text: "I can't access my dashboard and keep getting an error message",
      sender: "client",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      senderName: "John Doe",
    },
  ]);

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedUser) return;
    
    // Here you would integrate with your backend to send the message
    console.log("Sending message:", messageInput, "to user:", selectedUser);
    
    setMessageInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredUsers = chatUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedUserData = chatUsers.find(user => user.id === selectedUser);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Live Chat</h1>
        <Badge variant="secondary" className="px-3 py-1">
          {chatUsers.filter(u => u.isOnline).length} Online
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Chat Users List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Active Conversations</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-320px)]">
              <div className="space-y-1 p-3">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => setSelectedUser(user.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-accent ${
                      selectedUser === user.id ? "bg-accent" : ""
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback>
                            {user.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        {user.isOnline && (
                          <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium truncate">{user.name}</p>
                          {user.unreadCount > 0 && (
                            <Badge variant="destructive" className="text-xs px-2 py-0">
                              {user.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {user.lastMessage}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user.lastActivity.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Messages Area */}
        <Card className="lg:col-span-2">
          {selectedUser ? (
            <>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>
                        {selectedUserData?.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{selectedUserData?.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedUserData?.isOnline ? "Online" : "Offline"}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100vh-400px)] p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === "admin" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-lg ${
                            message.sender === "admin"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <p className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                
                <div className="border-t p-4">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Type your message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="icon">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-muted-foreground">
                  Select a conversation
                </h3>
                <p className="text-sm text-muted-foreground">
                  Choose a conversation from the left to start chatting
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default AdminChat;