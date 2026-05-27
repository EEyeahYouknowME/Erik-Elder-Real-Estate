import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SFRealEstateAgent } from '../services/chatAgent';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: Date;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    initializeChat();
  }, []);

  const initializeChat = async () => {
    let sid = localStorage.getItem('chat_session_id');

    if (!sid) {
      sid = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('chat_session_id', sid);
    }

    setSessionId(sid);

    const { data: existingConversation } = await supabase
      .from('chat_conversations')
      .select('id')
      .eq('session_id', sid)
      .maybeSingle();

    if (existingConversation) {
      setConversationId(existingConversation.id);

      const { data: existingMessages } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', existingConversation.id)
        .order('created_at', { ascending: true });

      if (existingMessages && existingMessages.length > 0) {
        setMessages(
          existingMessages.map((msg) => ({
            id: msg.id,
            text: msg.message,
            sender: msg.sender,
            timestamp: new Date(msg.created_at),
          }))
        );
        return;
      }
    } else {
      const { data: newConversation } = await supabase
        .from('chat_conversations')
        .insert({
          session_id: sid,
          lead_status: 'browsing',
          qualification_data: {},
        })
        .select()
        .single();

      if (newConversation) {
        setConversationId(newConversation.id);
      }
    }

    const initialMessages: Message[] = [
      {
        id: 'init_1',
        text: "Hi there! I'm your SF real estate guide. I can help you explore neighborhoods, schools, pricing trends, microclimates, and find your perfect fit in the city.",
        sender: 'agent',
        timestamp: new Date(),
      },
      {
        id: 'init_2',
        text: 'What brings you to San Francisco real estate today? Looking to buy, exploring neighborhoods, or curious about a specific area?',
        sender: 'agent',
        timestamp: new Date(),
      },
    ];

    setMessages(initialMessages);

    if (conversationId || existingConversation) {
      const convId = conversationId || existingConversation?.id;
      if (convId) {
        await Promise.all(
          initialMessages.map((msg) =>
            supabase.from('chat_messages').insert({
              conversation_id: convId,
              message: msg.text,
              sender: msg.sender,
            })
          )
        );
      }
    }
  };

  const handleSend = async () => {
    if (!message.trim() || !conversationId || isLoading) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      text: message.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage('');
    setIsLoading(true);

    await supabase.from('chat_messages').insert({
      conversation_id: conversationId,
      message: userMessage.text,
      sender: 'user',
    });

    try {
      const { data: conversation } = await supabase
        .from('chat_conversations')
        .select('qualification_data, lead_status')
        .eq('id', conversationId)
        .single();

      const { data: messageHistory } = await supabase
        .from('chat_messages')
        .select('message, sender')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true })
        .limit(10);

      const agent = new SFRealEstateAgent({
        conversationHistory: messageHistory || [],
        qualificationData: conversation?.qualification_data || {},
        leadStatus: conversation?.lead_status || 'browsing',
      });

      const agentResponse = await agent.generateResponse(userMessage.text);

      const agentMessage: Message = {
        id: `agent_${Date.now()}`,
        text: agentResponse.response,
        sender: 'agent',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);

      await supabase.from('chat_messages').insert({
        conversation_id: conversationId,
        message: agentMessage.text,
        sender: 'agent',
        metadata: agentResponse.metadata,
      });

      await supabase
        .from('chat_conversations')
        .update({
          qualification_data: agentResponse.updatedQualificationData,
          lead_status: agentResponse.updatedLeadStatus,
        })
        .eq('id', conversationId);
    } catch (error) {
      console.error('Error processing message:', error);

      const fallbackMessage: Message = {
        id: `agent_${Date.now()}`,
        text: "I'm here to help! Could you tell me more about what you're looking for in San Francisco?",
        sender: 'agent',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed left-1/2 transform -translate-x-1/2 z-40 px-12 py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-2xl flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 min-w-[300px]"
        style={{ bottom: 'calc(1.5rem + 100px)' }}
        aria-label="Toggle chat"
      >
        {isOpen ? (
          <>
            <X size={24} />
            <span className="font-medium text-sm">Close chat</span>
          </>
        ) : (
          <span className="font-medium text-sm">Click here to get answers</span>
        )}
      </button>

      <div
        className={`fixed left-1/2 transform -translate-x-1/2 z-50 bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ${
          isOpen
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
        style={{
          bottom: 'calc(6rem + 175px)',
          width: '400px',
          maxWidth: 'calc(100vw - 3rem)',
          height: '600px',
          maxHeight: 'calc(100vh - 10rem)',
        }}
      >
        <div className="bg-slate-900 text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center">
              <MessageCircle size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Erik Elder</h3>
              <p className="text-xs text-gray-300">SF Real Estate Guide</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-300 transition-colors"
            aria-label="Close chat"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-white rounded-br-none'
                    : 'bg-white text-slate-900 shadow-md rounded-bl-none'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    msg.sender === 'user' ? 'text-amber-100' : 'text-gray-500'
                  }`}
                >
                  {msg.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white text-slate-900 shadow-md rounded-2xl rounded-bl-none px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-gray-200 rounded-b-2xl">
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about neighborhoods, schools, pricing..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
              disabled={isLoading || !message.trim()}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
