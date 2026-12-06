
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { io } from "socket.io-client";

function Messages() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestId = searchParams.get("requestId");

  // Inbox states
  const [conversations, setConversations] = useState([]);
  const [inboxLoading, setInboxLoading] = useState(true);
  const [inboxError, setInboxError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Chat states
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");
  const [chatRequest, setChatRequest] = useState(null);

  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  const token = localStorage.getItem("token");

  let currentUser = {};

  try {
    currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    currentUser = {};
  }

  const currentUserId = currentUser?._id || currentUser?.id;

  // Fetch all conversations
  const fetchConversations = async () => {
    try {
      setInboxLoading(true);
      setInboxError("");

      const response = await axios.get(
        "http://localhost:5000/api/purchase-requests/conversations",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setConversations(response.data.conversations || []);
    } catch (error) {
      console.error(
        "Inbox Error:",
        error.response?.data || error.message
      );

      setInboxError(
        error.response?.data?.message ||
        "Unable to load conversations. Please try again."
      );
    } finally {
      setInboxLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchConversations();
    } else {
      setInboxLoading(false);
      setInboxError("Please login to view your messages.");
    }
  }, [token]);

  // Initialize selected chat only when requestId exists
  useEffect(() => {
    if (!requestId) {
      setLoading(false);
      setError("");
      setJoined(false);
      setChatRequest(null);
      setMessages([]);
      setMessage("");
      return;
    }

    if (!token) {
      setError("Please login first.");
      setLoading(false);
      return;
    }

    let cancelled = false;
    let socket;

    const initializeChat = async () => {
      try {
        setLoading(true);
        setError("");
        setJoined(false);
        setMessages([]);
        setChatRequest(null);

        const response = await axios.get(
          `http://localhost:5000/api/chat/${requestId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (cancelled) return;

        setChatRequest(response.data.request || null);
        setMessages(response.data.messages || []);

        socket = io("http://localhost:5000", {
          auth: { token },
        });

        socketRef.current = socket;

        socket.on("connect", () => {
          socket.emit("joinRoom", requestId);
        });

        socket.on("roomJoined", () => {
          if (cancelled) return;

          setJoined(true);
          setError("");
        });

        socket.on("receiveMessage", (newMessage) => {
          if (cancelled) return;

          setMessages((prev) => {
            const alreadyExists = prev.some(
              (msg) => msg._id === newMessage._id
            );

            if (alreadyExists) return prev;

            return [...prev, newMessage];
          });
        });

        socket.on("chatError", (errorMessage) => {
          if (cancelled) return;

          setError(errorMessage);
          setJoined(false);
        });

        socket.on("connect_error", (socketError) => {
          if (cancelled) return;

          setError(
            socketError.message || "Unable to connect to chat."
          );
        });
      } catch (error) {
        if (!cancelled) {
          setError(
            error.response?.data?.message ||
            "Unable to load chat messages."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    initializeChat();

    return () => {
      cancelled = true;

      if (socket) {
        socket.removeAllListeners();
        socket.disconnect();
      }

      socketRef.current = null;
      setJoined(false);
    };
  }, [requestId, token]);

  // Auto scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Send message
  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim() || !joined || !socketRef.current) {
      return;
    }

    socketRef.current.emit("sendMessage", {
      requestId,
      message: message.trim(),
    });

    setMessage("");
  };

  // Other participant details
  const otherUser = chatRequest
    ? String(chatRequest.buyer?._id) === String(currentUserId)
      ? chatRequest.seller
      : chatRequest.buyer
    : null;

  const otherUserName = otherUser?.fullName || "Conversation";

  // Format time
  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Search conversations
  const filteredConversations = conversations.filter((conversation) => {
    const personName =
      conversation.otherUser?.fullName || "";

    const materialName =
      conversation.material?.materialName || "";

    return (
      personName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      materialName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // ==========================================
  // INBOX PAGE - /messages
  // ==========================================

  if (!requestId) {
    return (
      <div className="min-h-screen bg-[#080D0B] text-white">
        {/* Navbar */}
        <header className="h-[76px] border-b border-white/[0.07] bg-[#0D1410] flex items-center justify-between px-5 md:px-10">
          <Link
            to="/dashboard"
            className="text-2xl font-extrabold tracking-tight"
          >
            Eco<span className="text-[#B7F36B]">Track</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-sm text-gray-400 hover:text-[#B7F36B] transition"
          >
            ← Dashboard
          </Link>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          {/* Heading */}
          <div className="mb-8">
            <p className="text-[11px] font-bold tracking-[3px] text-[#B7F36B] uppercase">
              EcoTrack / Direct Messages
            </p>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-3">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">
                  Your Inbox<span className="text-[#B7F36B]">.</span>
                </h1>

                <p className="text-gray-500 text-sm mt-2">
                  All your buyer and seller conversations in one place.
                </p>
              </div>

              <div className="bg-[#141F18] border border-white/10 rounded-xl px-4 py-3">
                <p className="text-xs text-gray-500">
                  Total Conversations
                </p>
                <p className="text-2xl font-bold text-[#B7F36B] mt-1">
                  {conversations.length}
                </p>
              </div>
            </div>
          </div>

          {/* Inbox Container */}
          <div className="bg-[#101713] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl">
            {/* Search */}
            <div className="p-5 md:p-6 border-b border-white/[0.07]">
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-500 text-lg">
                  ⌕
                </span>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search people or materials..."
                  className="w-full bg-[#090F0B] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-gray-500 outline-none focus:border-[#16A36A] transition"
                />
              </div>
            </div>

            {/* Inbox Header */}
            <div className="px-6 py-4 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[2px] text-gray-500">
                All Conversations
              </p>

              <button
                onClick={fetchConversations}
                disabled={inboxLoading}
                className="text-xs text-[#B7F36B] hover:text-white transition disabled:opacity-50"
              >
                ↻ Refresh
              </button>
            </div>

            {/* Loading */}
            {inboxLoading && (
              <div className="py-20 text-center">
                <div className="animate-spin w-8 h-8 border-2 border-[#B7F36B] border-t-transparent rounded-full mx-auto" />

                <p className="text-sm text-gray-500 mt-4">
                  Loading your conversations...
                </p>
              </div>
            )}

            {/* Error */}
            {!inboxLoading && inboxError && (
              <div className="p-6 text-center">
                <p className="text-red-400 text-sm">
                  {inboxError}
                </p>

                <button
                  onClick={fetchConversations}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-[#1B2A20] text-[#B7F36B] text-sm"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!inboxLoading &&
              !inboxError &&
              filteredConversations.length === 0 && (
                <div className="py-20 px-5 text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#1B2A20] border border-[#B7F36B]/20 flex items-center justify-center text-4xl">
                    💬
                  </div>

                  <h2 className="text-xl font-bold mt-6">
                    {searchTerm
                      ? "No matching conversations"
                      : "No conversations yet"}
                  </h2>

                  <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
                    {searchTerm
                      ? "Try searching with another name or material."
                      : "Once you start chatting with a buyer or seller, your conversations will appear here."}
                  </p>

                  {!searchTerm && (
                    <button
                      onClick={() => navigate("/marketplace")}
                      className="mt-6 bg-[#B7F36B] text-[#0B0F0E] px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#A5E45B] transition"
                    >
                      Explore Marketplace →
                    </button>
                  )}
                </div>
              )}

            {/* Conversation List */}
            {!inboxLoading &&
              !inboxError &&
              filteredConversations.length > 0 && (
                <div className="divide-y divide-white/[0.06]">
                  {filteredConversations.map((conversation) => {
                    const personName =
                      conversation.otherUser?.fullName ||
                      "Unknown User";

                    const materialName =
                      conversation.material?.materialName ||
                      "Purchase Request";

                    return (
                      <button
                        key={conversation.requestId}
                        onClick={() =>
                          navigate(
                            `/messages?requestId=${conversation.requestId}`
                          )
                        }
                        className="w-full flex items-center gap-4 p-5 md:px-6 text-left hover:bg-[#18241C] transition group"
                      >
                        {/* Avatar */}
                        <div className="w-14 h-14 shrink-0 rounded-full bg-gradient-to-br from-[#B7F36B] to-[#16A36A] flex items-center justify-center text-[#102017] font-bold text-xl shadow-lg">
                          {personName.charAt(0).toUpperCase()}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="font-semibold text-white truncate group-hover:text-[#B7F36B] transition">
                              {personName}
                            </h3>

                            <span className="text-[10px] text-gray-500 shrink-0">
                              {formatTime(conversation.lastMessageTime)}
                            </span>
                          </div>

                          <p className="text-xs text-[#B7F36B] mt-1">
                            ♻️ {materialName}
                          </p>

                          <p className="text-sm text-gray-400 truncate mt-1.5">
                            {conversation.lastMessage ||
                              "Start a conversation"}
                          </p>
                        </div>

                        {/* Arrow */}
                        <div className="text-gray-500 text-2xl group-hover:text-[#B7F36B] group-hover:translate-x-1 transition">
                          ›
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
          </div>

          {/* Footer */}
          <p className="text-center text-gray-600 text-xs mt-6">
            Building connections for a circular economy ♻️
          </p>
        </main>
      </div>
    );
  }

  // ==========================================
  // INDIVIDUAL CHAT PAGE - /messages?requestId=
  // ==========================================

  return (
    <div className="min-h-screen bg-[#080D0B] text-white">
      {/* Top Navigation */}
      <header className="h-[76px] border-b border-white/[0.07] bg-[#0D1410] flex items-center justify-between px-5 md:px-10">
        <Link
          to="/dashboard"
          className="text-2xl font-extrabold tracking-tight"
        >
          Eco<span className="text-[#B7F36B]">Track</span>
        </Link>

        <button
          onClick={() => navigate("/messages")}
          className="text-sm text-gray-400 hover:text-[#B7F36B] transition"
        >
          ← Back to Inbox
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-5 md:py-9">
        {/* Heading */}
        <div className="mb-6">
          <p className="text-[11px] font-bold tracking-[3px] text-[#B7F36B] uppercase">
            EcoTrack / Direct Messages
          </p>

          <h1 className="text-2xl md:text-3xl font-bold mt-2">
            Your Messages
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Connect, communicate and make sustainable deals.
          </p>
        </div>

        {/* Chat Window */}
        <div className="grid lg:grid-cols-[300px_1fr] border border-white/[0.08] rounded-2xl overflow-hidden bg-[#101713] shadow-2xl min-h-[680px]">
          {/* Left Panel */}
          <aside className="hidden lg:flex flex-col border-r border-white/[0.08] bg-[#111A15]">
            <div className="p-6 border-b border-white/[0.07]">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Messages</h2>
                <span className="text-[#B7F36B] text-xl">✧</span>
              </div>

              <button
                onClick={() => navigate("/messages")}
                className="mt-5 w-full text-left bg-[#0A100C] border border-white/[0.07] rounded-xl py-3 px-4 text-xs text-gray-400 hover:border-[#16A36A] hover:text-[#B7F36B] transition"
              >
                ← View all conversations
              </button>
            </div>

            <div className="p-4">
              <p className="text-[10px] uppercase tracking-[2px] text-gray-500 font-bold px-2 mb-4">
                Active Conversation
              </p>

              <div className="p-4 rounded-2xl bg-[#1B2A20] border border-[#B7F36B]/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B7F36B] to-[#16A36A] flex items-center justify-center text-[#102017] font-bold text-lg">
                    {otherUserName.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-sm truncate">
                      {otherUserName}
                    </p>

                    <p className="text-[11px] text-[#B7F36B] mt-1">
                      Purchase Request Chat
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      joined ? "bg-green-400" : "bg-yellow-400"
                    }`}
                  />

                  <span className="text-gray-400">
                    {joined ? "Connected" : "Connecting..."}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto p-5 border-t border-white/[0.07]">
              <div className="rounded-xl bg-[#0B120D] border border-white/[0.06] p-4">
                <p className="text-[#B7F36B] text-xs font-semibold">
                  ♻️ Sustainable Connections
                </p>

                <p className="text-gray-500 text-xs leading-relaxed mt-2">
                  Every conversation can create a new opportunity for material reuse.
                </p>
              </div>
            </div>
          </aside>

          {/* Right Chat Area */}
          <section className="flex flex-col min-w-0 min-h-[680px]">
            {/* Chat Header */}
            <div className="min-h-[82px] px-4 md:px-7 py-3 flex items-center justify-between border-b border-white/[0.07] bg-[#131D17]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#B7F36B] to-[#16A36A] flex items-center justify-center text-[#102017] font-bold text-lg shrink-0">
                  {otherUserName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h2 className="font-semibold text-sm md:text-base truncate">
                    {otherUserName}
                  </h2>

                  <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        joined ? "bg-green-400" : "bg-yellow-400"
                      }`}
                    />

                    {joined
                      ? "Connected to chat"
                      : "Connecting..."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-400">
                <span title="Real-time messaging" className="text-xl">
                  ◉
                </span>

                <span title="Secure conversation" className="text-xl">
                  ♧
                </span>
              </div>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 min-h-[470px] max-h-[590px] overflow-y-auto px-4 md:px-8 py-7 space-y-6">
              <div className="text-center mb-7">
                <span className="text-[10px] tracking-[2px] text-gray-500 bg-[#1A241E] border border-white/[0.05] rounded-full px-4 py-2">
                  ECOTRACK DIRECT MESSAGES
                </span>
              </div>

              {loading && (
                <div className="text-center py-10">
                  <div className="animate-spin w-7 h-7 border-2 border-[#B7F36B] border-t-transparent rounded-full mx-auto" />

                  <p className="text-gray-500 text-xs mt-4">
                    Loading your conversation...
                  </p>
                </div>
              )}

              {error && (
                <div className="max-w-md mx-auto bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm text-center">
                  {error}
                </div>
              )}

              {!loading && !error && messages.length === 0 && (
                <div className="h-[350px] flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full bg-[#1A2B20] border border-[#B7F36B]/20 flex items-center justify-center text-4xl mb-5">
                    💬
                  </div>

                  <h3 className="text-xl font-bold">
                    Start a Conversation
                  </h3>

                  <p className="text-gray-500 text-sm mt-3 max-w-sm leading-relaxed">
                    Say hello! Discuss material quality, quantity,
                    pricing and delivery with your buyer or seller.
                  </p>
                </div>
              )}

              {messages.map((msg) => {
                const senderId =
                  typeof msg.sender === "object"
                    ? msg.sender?._id
                    : msg.sender;

                const isMine =
                  currentUserId &&
                  String(senderId) === String(currentUserId);

                return (
                  <div
                    key={msg._id}
                    className={`flex items-end gap-2.5 ${
                      isMine ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isMine && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#B7F36B] to-[#16A36A] flex items-center justify-center text-[#102017] font-bold text-xs shrink-0">
                        {(
                          msg.sender?.fullName || "U"
                        ).charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] md:max-w-[65%] flex flex-col ${
                        isMine ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`px-4 py-3.5 text-sm leading-relaxed break-words shadow-lg ${
                          isMine
                            ? "bg-gradient-to-br from-[#1B9D62] to-[#137A4C] text-white rounded-2xl rounded-br-md"
                            : "bg-[#202B24] text-gray-100 border border-white/[0.05] rounded-2xl rounded-bl-md"
                        }`}
                      >
                        {msg.message}
                      </div>

                      <div className="flex items-center gap-2 mt-1.5 px-1">
                        <span className="text-[10px] text-gray-500">
                          {formatTime(msg.createdAt)}
                        </span>

                        {isMine && (
                          <span className="text-[11px] text-[#B7F36B]">
                            ✓
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              <div ref={bottomRef} />
            </div>

            {/* Message Composer */}
            <div className="border-t border-white/[0.07] bg-[#121A15] p-4 md:px-7 md:py-5">
              <form
                onSubmit={sendMessage}
                className="flex items-center gap-3 bg-[#0A100C] border border-white/[0.09] focus-within:border-[#16A36A]/60 rounded-full px-3 py-2 transition"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message..."
                  disabled={!joined}
                  className="flex-1 min-w-0 bg-transparent px-2 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none disabled:opacity-50"
                />

                <button
                  type="submit"
                  disabled={!joined || !message.trim()}
                  className="w-11 h-11 shrink-0 rounded-full bg-[#16A36A] hover:bg-[#128653] text-white flex items-center justify-center text-xl transition disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  ↗
                </button>
              </form>

              <div className="flex items-center justify-between mt-3 px-2">
                <p className="text-[10px] text-gray-500">
                  Messages are saved in your conversation history.
                </p>

                <p className="text-[10px] text-[#B7F36B]/70">
                  EcoTrack • Direct Chat
                </p>
              </div>
            </div>
          </section>
        </div>

        <p className="text-center text-gray-600 text-xs mt-5">
          Building connections for a circular economy ♻️
        </p>
      </main>
    </div>
  );
}

export default Messages;
