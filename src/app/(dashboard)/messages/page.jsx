"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  CornerUpLeft,
  LoaderCircle,
  MessageCircle,
  Pencil,
  Send,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  useConversationMessages,
  useConversations,
  useDeleteDirectMessage,
  useSendDirectMessage,
  useStartConversation,
  useUpdateDirectMessage,
} from "@/hooks/queries/community-queries";
import { useMyProfile } from "@/hooks/queries/profile-queries";

const panelClass = "rounded-2xl border border-[#393044] bg-[#171421]";

function Avatar({ member }) {
  return member.avatarUrl ? (
    <Image
      src={member.avatarUrl}
      alt=""
      width={42}
      height={42}
      unoptimized
      className="h-10 w-10 rounded-full object-cover"
    />
  ) : (
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-200">
      {member.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}

function MessagesContent() {
  const searchParams = useSearchParams();
  const requestedUserId = searchParams.get("userId");
  const profileQuery = useMyProfile();
  const conversationsQuery = useConversations();
  const startConversation = useStartConversation();
  const startConversationMutate = startConversation.mutate;
  const sendMessage = useSendDirectMessage();
  const updateMessage = useUpdateDirectMessage();
  const deleteMessage = useDeleteDirectMessage();
  const [selectedId, setSelectedId] = useState("");
  const [text, setText] = useState("");
  const [replyTarget, setReplyTarget] = useState(null);
  const [editingMessageId, setEditingMessageId] = useState("");
  const [editText, setEditText] = useState("");
  const startAttemptRef = useRef("");
  const currentUserId = profileQuery.data?.data?.user?.id;
  const conversations = conversationsQuery.data?.conversations || [];
  const activeConversationId =
    selectedId || (!requestedUserId ? conversations[0]?.id : "");
  const createdConversation = startConversation.data?.conversation;
  const activeConversation =
    conversations.find(
      (conversation) => conversation.id === activeConversationId
    ) ||
    (createdConversation?.id &&
    createdConversation.id === activeConversationId
      ? createdConversation
      : null);
  const selectedMember = activeConversation?.member || null;
  const messageQuery = useConversationMessages(activeConversationId);
  const messages = messageQuery.data?.messages || [];

  useEffect(() => {
    if (!requestedUserId || startAttemptRef.current === requestedUserId) return;
    startAttemptRef.current = requestedUserId;
    startConversationMutate(requestedUserId, {
      onSuccess: (result) => {
        const conversationId = result?.conversation?.id;
        if (!conversationId) {
          startAttemptRef.current = "";
          toast.error("Could not open this conversation.");
          return;
        }
        setSelectedId(conversationId);
        setReplyTarget(null);
        setEditingMessageId("");
        setEditText("");
      },
      onError: (error) => {
        startAttemptRef.current = "";
        toast.error(
          error.response?.data?.message || "Could not open this conversation."
        );
      },
    });
  }, [requestedUserId, startConversationMutate]);

  const submitMessage = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || !activeConversationId) return;
    sendMessage.mutate(
      {
        conversationId: activeConversationId,
        text: trimmed,
        replyToMessageId: replyTarget?.id,
      },
      {
        onSuccess: () => {
          setText("");
          setReplyTarget(null);
        },
        onError: (error) =>
          toast.error(
            error.response?.data?.message || "Could not send this message."
          ),
      }
    );
  };

  const saveMessageEdit = (event, messageId) => {
    event.preventDefault();
    const trimmed = editText.trim();
    if (!trimmed) return;
    updateMessage.mutate(
      { conversationId: activeConversationId, messageId, text: trimmed },
      {
        onSuccess: () => {
          setEditingMessageId("");
          setEditText("");
          toast.success("Message updated.");
        },
        onError: (error) =>
          toast.error(
            error.response?.data?.message || "Could not update this message."
          ),
      }
    );
  };

  const removeMessage = (messageId) => {
    if (!window.confirm("Delete this message?")) return;
    deleteMessage.mutate(
      { conversationId: activeConversationId, messageId },
      {
        onSuccess: () => {
          if (replyTarget?.id === messageId) setReplyTarget(null);
          if (editingMessageId === messageId) {
            setEditingMessageId("");
            setEditText("");
          }
          toast.success("Message deleted.");
        },
        onError: (error) =>
          toast.error(
            error.response?.data?.message || "Could not delete this message."
          ),
      }
    );
  };

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm font-medium uppercase tracking-wide text-violet-300">
          Your community
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-[#F8FAFC]">Messages</h1>
        <p className="mt-1 text-sm text-[#A1A1AA]">
          Connect directly with people on FreelanceHub.
        </p>
      </header>

      <div className="grid min-h-[65vh] gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <aside className={`${panelClass} overflow-hidden`}>
          <div className="border-b border-[#393044] p-4">
            <h2 className="font-semibold text-[#F8FAFC]">Conversations</h2>
          </div>
          {conversationsQuery.isLoading ? (
            <div className="p-4 text-sm text-[#A1A1AA]">
              Loading conversations...
            </div>
          ) : conversationsQuery.isError ? (
            <p className="p-4 text-sm text-red-300" role="alert">
              {conversationsQuery.error?.response?.data?.message ||
                "Could not load conversations."}
            </p>
          ) : conversations.length === 0 ? (
            <div className="p-6 text-center">
              <MessageCircle size={25} className="mx-auto text-violet-300" />
              <p className="mt-3 text-sm text-[#A1A1AA]">
                No conversations yet. Open a public member profile and choose Message.
              </p>
              <Link
                href="/community"
                className="mt-3 inline-block text-sm font-medium text-violet-300 hover:text-violet-200"
              >
                Explore community
              </Link>
            </div>
          ) : (
            <div className="max-h-[65vh] overflow-y-auto p-2">
              {conversations.map((conversation) => (
                <button
                  type="button"
                  key={conversation.id}
                  onClick={() => {
                    setSelectedId(conversation.id);
                    setReplyTarget(null);
                    setEditingMessageId("");
                    setEditText("");
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    activeConversationId === conversation.id
                      ? "bg-violet-500/15"
                      : "hover:bg-[#211D2C]"
                  }`}
                >
                  <Avatar member={conversation.member} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-[#F8FAFC]">
                      {conversation.member.name}
                    </span>
                    <span className="mt-1 block truncate text-xs text-[#A1A1AA]">
                      {conversation.lastMessage?.text || "Start a conversation"}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className={`${panelClass} flex min-h-[65vh] max-h-[80vh] min-w-0 flex-col`}>
          {selectedId && selectedMember ? (
            <>
              <header className="flex items-center gap-3 border-b border-[#393044] p-4">
                <Avatar member={selectedMember} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-[#F8FAFC]">
                    {selectedMember.name}
                  </p>
                  <p className="text-xs capitalize text-[#A1A1AA]">
                    {selectedMember.role}
                  </p>
                </div>
                <Link
                  href={`/community?author=${encodeURIComponent(selectedMember.id)}`}
                  className="text-xs font-medium text-violet-300 hover:text-violet-200"
                >
                  View profile
                </Link>
              </header>
              <div className="flex-1 space-y-3  overflow-y-auto p-4">
                {messageQuery.isLoading ? (
                  <p className="text-sm text-[#A1A1AA]">Loading messages...</p>
                ) : messageQuery.isError ? (
                  <p className="text-sm text-red-300" role="alert">
                    {messageQuery.error?.response?.data?.message ||
                      "Could not load messages."}
                  </p>
                ) : messages.length === 0 ? (
                  <div className="grid h-full min-h-48 place-content-center text-center">
                    <Users size={26} className="mx-auto text-violet-300" />
                    <p className="mt-3 text-sm text-[#A1A1AA]">
                      Say hello to {selectedMember.name}.
                    </p>
                  </div>
                ) : (
                  messages.map((message) => {
                    const mine = message.senderId === currentUserId;
                    const replyingToName =
                      message.replyTo?.senderId === currentUserId
                        ? "You"
                        : selectedMember?.name || "Member";
                    return (
                      <div
                        key={message.id}
                        className={`flex ${mine ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                            mine
                              ? "rounded-br-md bg-violet-600 text-white"
                              : "rounded-bl-md bg-[#282333] text-[#E4E4E7]"
                          }`}
                        >
                          {message.replyTo && (
                            <div className="mb-2 rounded-lg border-l-2 border-violet-300/70 bg-black/10 px-2.5 py-1.5">
                              <p className="text-[10px] font-medium opacity-80">
                                Replying to {replyingToName}
                              </p>
                              <p className="line-clamp-2 whitespace-pre-wrap break-words text-xs opacity-80">
                                {message.replyTo.deleted
                                  ? "This message was deleted."
                                  : message.replyTo.text}
                              </p>
                            </div>
                          )}
                          {editingMessageId === message.id ? (
                            <form
                              onSubmit={(event) =>
                                saveMessageEdit(event, message.id)
                              }
                              className="space-y-2"
                            >
                              <label
                                className="sr-only"
                                htmlFor={`edit-message-${message.id}`}
                              >
                                Edit message
                              </label>
                              <textarea
                                id={`edit-message-${message.id}`}
                                value={editText}
                                onChange={(event) =>
                                  setEditText(event.target.value)
                                }
                                maxLength={2000}
                                rows={3}
                                className="w-full resize-y rounded-lg border border-white/15 bg-black/15 p-2 text-sm text-white outline-none focus:border-violet-300"
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingMessageId("");
                                    setEditText("");
                                  }}
                                  className="rounded-lg p-2 opacity-80 hover:bg-black/10 hover:opacity-100"
                                  aria-label="Cancel edit"
                                >
                                  <X size={15} />
                                </button>
                                <button
                                  type="submit"
                                  disabled={
                                    !editText.trim() || updateMessage.isPending
                                  }
                                  className="rounded-lg p-2 opacity-90 hover:bg-black/10 hover:opacity-100 disabled:opacity-50"
                                  aria-label="Save edited message"
                                >
                                  {updateMessage.isPending ? (
                                    <LoaderCircle
                                      size={15}
                                      className="animate-spin"
                                    />
                                  ) : (
                                    <Check size={15} />
                                  )}
                                </button>
                              </div>
                            </form>
                          ) : (
                            <>
                              <p
                                className={`whitespace-pre-wrap break-words text-sm ${
                                  message.deleted ? "italic opacity-70" : ""
                                }`}
                              >
                                {message.deleted
                                  ? "This message was deleted."
                                  : message.text}
                              </p>
                              <div className="mt-1 flex items-center justify-between gap-4 text-[10px] opacity-70">
                                <time>
                                  {new Intl.DateTimeFormat("en", {
                                    hour: "numeric",
                                    minute: "2-digit",
                                  }).format(new Date(message.createdAt))}
                                  {message.editedAt ? " · edited" : ""}
                                </time>
                                {!message.deleted && (
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setReplyTarget(message)
                                      }
                                      className="inline-flex items-center gap-1 hover:opacity-100"
                                    >
                                      <CornerUpLeft size={13} />
                                      Reply
                                    </button>
                                    {mine && (
                                      <>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setEditingMessageId(message.id);
                                            setEditText(message.text);
                                          }}
                                          className="rounded p-1 hover:bg-black/10 hover:opacity-100"
                                          aria-label="Edit message"
                                        >
                                          <Pencil size={13} />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            removeMessage(message.id)
                                          }
                                          disabled={deleteMessage.isPending}
                                          className="rounded p-1 hover:bg-black/10 hover:opacity-100 disabled:opacity-50"
                                          aria-label="Delete message"
                                        >
                                          <Trash2 size={13} />
                                        </button>
                                      </>
                                    )}
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <form
                onSubmit={submitMessage}
                className="border-t border-[#393044] p-3 sm:p-4"
              >
                {replyTarget && (
                  <div className="mb-3 flex items-start justify-between gap-3 rounded-xl border-l-2 border-violet-400 bg-[#211D2C] px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-violet-200">
                        Replying to{" "}
                        {replyTarget.senderId === currentUserId
                          ? "your message"
                          : selectedMember.name}
                      </p>
                      <p className="mt-1 truncate text-xs text-[#A1A1AA]">
                        {replyTarget.deleted
                          ? "This message was deleted."
                          : replyTarget.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReplyTarget(null)}
                      className="rounded-lg p-1 text-[#A1A1AA] hover:bg-white/5 hover:text-white"
                      aria-label="Cancel message reply"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <label htmlFor="message-composer" className="sr-only">
                    Write a message
                  </label>
                  <input
                    id="message-composer"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    maxLength={2000}
                    placeholder="Write a message..."
                    className="min-w-0 flex-1 rounded-xl border border-[#393044] bg-[#100E17] px-4 py-3 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
                  />
                  <button
                    type="submit"
                    disabled={!text.trim() || sendMessage.isPending}
                    className="rounded-xl bg-violet-600 p-3 text-white hover:bg-violet-500 disabled:opacity-50"
                    aria-label="Send message"
                  >
                    {sendMessage.isPending ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : startConversation.isPending ? (
            <div className="grid flex-1 place-content-center text-center text-sm text-[#A1A1AA]">
              <LoaderCircle size={23} className="mx-auto animate-spin text-violet-300" />
              <p className="mt-3">Opening conversation...</p>
            </div>
          ) : (
            <div className="grid flex-1 place-content-center p-8 text-center">
              <MessageCircle size={30} className="mx-auto text-violet-300" />
              <p className="mt-3 font-medium text-[#F8FAFC]">
                Choose a conversation
              </p>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Your direct messages will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense
      fallback={
        <div className={`${panelClass} h-[60vh] animate-pulse`} />
      }
    >
      <MessagesContent />
    </Suspense>
  );
}
