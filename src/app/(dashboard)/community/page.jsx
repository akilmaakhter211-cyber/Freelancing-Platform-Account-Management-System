"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowUpRight,
  CornerUpLeft,
  Flag,
  Heart,
  ImagePlus,
  Images,
  LoaderCircle,
  MessageCircle,
  Pencil,
  Search,
  Send,
  Share2,
  Sparkles,
  Trash2,
  UserPlus,
  UserRoundCheck,
  Users,
  X,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useMyProfile,
  usePublicProfile,
} from "@/hooks/queries/profile-queries";
import {
  communityQueryKeys,
  usePortfolioProjects,
} from "@/hooks/queries/community-queries";
import MemberProfile, {
  MemberFriends,
} from "@/components/community/member-profile";
import PortfolioProjects from "@/components/community/portfolio-projects";
import FriendRequestsPanel from "@/components/community/friend-requests-panel";
import {
  useAddPostComment,
  useCreateSocialPost,
  useDeletePostComment,
  useDeleteSocialPost,
  usePostComments,
  useReportSocialPost,
  useSetPostLike,
  useSetCommentReaction,
  useSetUserFollow,
  useSocialFeed,
  useSocialSuggestions,
  useUpdateSocialPost,
} from "@/hooks/queries/social-queries";

const panelClass = "rounded-2xl border border-[#393044] bg-[#171421]";
const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";

function errorMessage(error, fallback) {
  return error?.response?.data?.message || error?.message || fallback;
}

function getInitials(name = "FreelanceHub member") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function isCloudinaryImage(url) {
  try {
    return new URL(url).hostname === "res.cloudinary.com";
  } catch {
    return false;
  }
}

function Avatar({ name, src = "", size = 40 }) {
  return (
    <div
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-500/15 font-semibold text-violet-200"
      style={{ width: size, height: size }}
      aria-label={name}
    >
      {src && isCloudinaryImage(src) ? (
        <Image
          src={src}
          alt=""
          width={size}
          height={size}
          unoptimized
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-xs">{getInitials(name)}</span>
      )}
    </div>
  );
}

function formatPostDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Recently";
  }
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function FollowButton({
  userId,
  name = userId,
  following = false,
  compact = false,
}) {
  const followMutation = useSetUserFollow();
  const label = followMutation.isPending
    ? "Saving..."
    : following
      ? "Following"
      : "Follow";

  return (
    <button
      type="button"
      onClick={() =>
        followMutation.mutate(
          { userId, following },
          {
            onError: (error) =>
              toast.error(errorMessage(error, "Could not update follow status.")),
          }
        )
      }
      disabled={followMutation.isPending}
      className={`${buttonClass} ${
        following
          ? "border border-[#393044] text-[#D4D4D8] hover:bg-[#211D2C]"
          : "bg-violet-600 text-white hover:bg-violet-500"
      } ${compact ? "px-2.5 py-1.5 text-xs" : ""}`}
      aria-label={`${following ? "Unfollow" : "Follow"} ${name}`}
    >
      {following ? (
        <UserRoundCheck size={15} aria-hidden="true" />
      ) : (
        <UserPlus size={15} aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}

function CommentItem({
  comment,
  replies,
  depth = 0,
  currentUserId,
  isPostOwner,
  replyingToId,
  replyText,
  onReplyTextChange,
  onStartReply,
  onSubmitReply,
  onCancelReply,
  onReact,
  onDelete,
  reactionPending,
  commentPending,
}) {
  const canDelete = comment.author.id === currentUserId || isPostOwner;

  return (
    <div
      className={`space-y-3 ${
        depth > 0 ? "ml-5 border-l border-[#393044] pl-3" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <Avatar
          name={comment.author.name}
          src={comment.author.avatarUrl}
          size={32}
        />
        <div className="min-w-0 flex-1 rounded-xl bg-[#211D2C] px-3 py-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#F8FAFC]">
                {comment.author.name}
              </p>
              <time className="text-xs text-[#A1A1AA]">
                {formatPostDate(comment.createdAt)}
              </time>
            </div>
            {canDelete && (
              <button
                type="button"
                aria-label="Delete comment"
                disabled={commentPending}
                onClick={() => onDelete(comment)}
                className="rounded-md p-1 text-[#A1A1AA] hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[#D4D4D8]">
            {comment.text}
          </p>
          <div className="mt-2 flex items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => onReact(comment)}
              disabled={reactionPending}
              aria-pressed={comment.reactedByMe}
              className={`inline-flex items-center gap-1.5 hover:text-rose-300 disabled:opacity-50 ${
                comment.reactedByMe ? "text-rose-300" : "text-[#A1A1AA]"
              }`}
            >
              <Heart
                size={14}
                fill={comment.reactedByMe ? "currentColor" : "none"}
                aria-hidden="true"
              />
              Like{comment.reactionCount ? ` · ${comment.reactionCount}` : ""}
            </button>
            {depth === 0 && (
              <button
                type="button"
                onClick={() => onStartReply(comment)}
                aria-label={`Reply to ${comment.author.name}`}
                className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-violet-200"
              >
                <CornerUpLeft size={14} aria-hidden="true" />
                Reply
              </button>
            )}
          </div>
        </div>
      </div>

      {replyingToId === comment.id && (
        <form onSubmit={onSubmitReply} className="ml-10 flex items-center gap-2">
          <label className="sr-only" htmlFor={`reply-comment-${comment.id}`}>
            Reply to {comment.author.name}
          </label>
          <input
            id={`reply-comment-${comment.id}`}
            value={replyText}
            onChange={(event) => onReplyTextChange(event.target.value)}
            maxLength={1500}
            placeholder={`Reply to ${comment.author.name}...`}
            className="min-w-0 flex-1 rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
          />
          <button
            type="submit"
            disabled={!replyText.trim() || commentPending}
            className="rounded-xl bg-violet-600 p-2.5 text-white hover:bg-violet-500 disabled:opacity-50"
            aria-label="Send reply"
          >
            {commentPending ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </button>
          <button
            type="button"
            onClick={onCancelReply}
            className="rounded-lg p-2 text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white"
            aria-label="Cancel reply"
          >
            <X size={16} />
          </button>
        </form>
      )}

      {replies.length > 0 && (
        <div className="space-y-3">
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              replies={[]}
              depth={depth + 1}
              currentUserId={currentUserId}
              isPostOwner={isPostOwner}
              replyingToId={replyingToId}
              replyText={replyText}
              onReplyTextChange={onReplyTextChange}
              onStartReply={onStartReply}
              onSubmitReply={onSubmitReply}
              onCancelReply={onCancelReply}
              onReact={onReact}
              onDelete={onDelete}
              reactionPending={reactionPending}
              commentPending={commentPending}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CommentThread({ post, currentUserId, open, onToggle }) {
  const [text, setText] = useState("");
  const [replyText, setReplyText] = useState("");
  const [replyingToId, setReplyingToId] = useState("");
  const commentsQuery = usePostComments(post.id, open);
  const addComment = useAddPostComment();
  const deleteComment = useDeletePostComment();
  const reactComment = useSetCommentReaction();
  const comments = commentsQuery.data?.comments || [];
  const repliesByParent = new Map();
  comments.forEach((comment) => {
    if (!comment.parentCommentId) return;
    const replies = repliesByParent.get(comment.parentCommentId) || [];
    replies.push(comment);
    repliesByParent.set(comment.parentCommentId, replies);
  });
  const topLevelComments = comments.filter((comment) => !comment.parentCommentId);

  const submitComment = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addComment.mutate(
      { postId: post.id, text: trimmed },
      {
        onSuccess: () => setText(""),
        onError: (error) =>
          toast.error(errorMessage(error, "Could not add your comment.")),
      }
    );
  };

  const submitReply = (event) => {
    event.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed || !replyingToId) return;
    addComment.mutate(
      {
        postId: post.id,
        parentCommentId: replyingToId,
        text: trimmed,
      },
      {
        onSuccess: () => {
          setReplyText("");
          setReplyingToId("");
        },
        onError: (error) =>
          toast.error(errorMessage(error, "Could not add your reply.")),
      }
    );
  };

  const handleReaction = (comment) =>
    reactComment.mutate(
      {
        postId: post.id,
        commentId: comment.id,
        reacted: !comment.reactedByMe,
      },
      {
        onError: (error) =>
          toast.error(errorMessage(error, "Could not react to this comment.")),
      }
    );

  const handleDelete = (comment) =>
    deleteComment.mutate(comment.id, {
      onSuccess: () => {
        if (replyingToId === comment.id) {
          setReplyingToId("");
          setReplyText("");
        }
        toast.success("Comment deleted.");
      },
      onError: (error) =>
        toast.error(errorMessage(error, "Could not delete comment.")),
    });

  return (
    <div className="border-t border-[#393044] pt-3">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-white"
        aria-expanded={open}
      >
        <MessageCircle size={16} aria-hidden="true" />
        {open ? "Hide comments" : `${post.commentCount} comments`}
      </button>

      {open && (
        <div className="mt-4 space-y-4">
          {commentsQuery.isLoading ? (
            <p className="text-sm text-[#A1A1AA]">Loading comments...</p>
          ) : commentsQuery.isError ? (
            <p className="text-sm text-red-300" role="alert">
              {errorMessage(commentsQuery.error, "Could not load comments.")}
            </p>
          ) : topLevelComments.length === 0 ? (
            <p className="text-sm text-[#A1A1AA]">Start the conversation.</p>
          ) : (
            topLevelComments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                replies={repliesByParent.get(comment.id) || []}
                currentUserId={currentUserId}
                isPostOwner={post.isMine}
                replyingToId={replyingToId}
                replyText={replyText}
                onReplyTextChange={setReplyText}
                onStartReply={(target) => {
                  setReplyingToId(target.id);
                  setReplyText("");
                }}
                onCancelReply={() => {
                  setReplyingToId("");
                  setReplyText("");
                }}
                onSubmitReply={submitReply}
                onReact={handleReaction}
                onDelete={handleDelete}
                reactionPending={reactComment.isPending}
                commentPending={addComment.isPending || deleteComment.isPending}
              />
            ))
          )}

          <form onSubmit={submitComment} className="flex items-center gap-2">
            <label className="sr-only" htmlFor={`comment-${post.id}`}>
              Write a comment
            </label>
            <input
              id={`comment-${post.id}`}
              value={text}
              onChange={(event) => setText(event.target.value)}
              maxLength={1500}
              placeholder="Write a comment..."
              className="min-w-0 flex-1 rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={!text.trim() || addComment.isPending}
              className="rounded-xl bg-violet-600 p-2.5 text-white hover:bg-violet-500 disabled:opacity-50"
              aria-label="Send comment"
            >
              {addComment.isPending ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Send size={17} />
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function PostCard({ post, currentUserId }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(post.text);
  const [editPortfolioUrl, setEditPortfolioUrl] = useState(post.portfolioUrl || "");
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const likeMutation = useSetPostLike();
  const updatePost = useUpdateSocialPost();
  const deletePost = useDeleteSocialPost();
  const reportPost = useReportSocialPost();
  const authorProfileHref = `/community?author=${encodeURIComponent(post.author.id)}`;

  const saveEdit = (event) => {
    event.preventDefault();
    updatePost.mutate(
      {
        postId: post.id,
        data: { text: editText, portfolioUrl: editPortfolioUrl },
      },
      {
        onSuccess: () => {
          setEditing(false);
          toast.success("Post updated.");
        },
        onError: (error) =>
          toast.error(errorMessage(error, "Could not update post.")),
      }
    );
  };

  const sharePost = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(
        `${window.location.origin}/community?post=${encodeURIComponent(post.id)}`
      );
      toast.success("Post link copied.");
    } catch (error) {
      toast.error(errorMessage(error, "Could not copy the post link."));
    }
  };

  const submitReport = (event) => {
    event.preventDefault();
    reportPost.mutate(
      { postId: post.id, reason: reportReason.trim() },
      {
        onSuccess: () => {
          setReportOpen(false);
          setReportReason("");
          toast.success("Report submitted.");
        },
        onError: (error) =>
          toast.error(errorMessage(error, "Could not report this post.")),
      }
    );
  };

  return (
    <article className={`${panelClass} overflow-hidden`}>
      <div className="p-4 sm:p-5">
        <header className="flex items-start gap-3">
          <Link href={authorProfileHref} aria-label={`View ${post.author.name}'s posts`}>
            <Avatar
              name={post.author.name}
              src={post.author.avatarUrl}
              size={44}
            />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Link
                href={authorProfileHref}
                className="truncate text-sm font-semibold text-[#F8FAFC] hover:text-violet-200"
              >
                {post.author.name}
              </Link>
              <span className="rounded-full bg-[#211D2C] px-2 py-0.5 text-[10px] capitalize text-[#A1A1AA]">
                {post.author.role}
              </span>
            </div>
            {post.author.title && (
              <p className="mt-1 truncate text-xs text-[#A1A1AA]">
                {post.author.title}
              </p>
            )}
            <time className="mt-1 block text-xs text-[#77717F]">
              {formatPostDate(post.createdAt)}
            </time>
          </div>
          {!post.isMine && (
            <FollowButton
              userId={post.author.id}
              name={post.author.name}
              following={post.isFollowingAuthor}
              compact
            />
          )}
          {post.isMine && (
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setEditing((value) => !value)}
                aria-label={editing ? "Cancel editing post" : "Edit post"}
                className="rounded-lg p-2 text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white"
              >
                {editing ? <X size={16} /> : <Pencil size={16} />}
              </button>
              <button
                type="button"
                onClick={() =>
                  deletePost.mutate(post.id, {
                    onSuccess: () => toast.success("Post deleted."),
                    onError: (error) =>
                      toast.error(errorMessage(error, "Could not delete post.")),
                  })
                }
                disabled={deletePost.isPending}
                aria-label="Delete post"
                className="rounded-lg p-2 text-[#A1A1AA] hover:bg-red-500/10 hover:text-red-300"
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </header>

        {editing ? (
          <form onSubmit={saveEdit} className="mt-4 space-y-3">
            <label className="sr-only" htmlFor={`edit-post-${post.id}`}>
              Edit post text
            </label>
            <textarea
              id={`edit-post-${post.id}`}
              value={editText}
              onChange={(event) => setEditText(event.target.value)}
              maxLength={3000}
              rows={4}
              className="w-full resize-y rounded-xl border border-[#393044] bg-[#100E17] p-3 text-sm text-white outline-none focus:border-violet-500"
            />
            <label
              className="block text-xs font-medium text-[#A1A1AA]"
              htmlFor={`edit-url-${post.id}`}
            >
              Portfolio link (optional)
            </label>
            <input
              id={`edit-url-${post.id}`}
              type="url"
              value={editPortfolioUrl}
              onChange={(event) => setEditPortfolioUrl(event.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={updatePost.isPending}
              className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-500`}
            >
              {updatePost.isPending ? "Saving..." : "Save changes"}
            </button>
          </form>
        ) : (
          <>
            {post.text && (
              <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-[#E4E4E7]">
                {post.text}
              </p>
            )}
            {post.imageUrl && (
              <div className="relative mt-4 max-h-[560px] overflow-hidden rounded-xl border border-[#393044] bg-[#100E17]">
                <Image
                  src={post.imageUrl}
                  alt={`Image shared by ${post.author.name}`}
                  width={1200}
                  height={900}
                  className="h-auto max-h-[560px] w-full object-contain"
                  sizes="(max-width: 768px) 100vw, 680px"
                />
              </div>
            )}
            {post.portfolioUrl && (
              <a
                href={post.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-violet-300 hover:text-violet-200"
              >
                View portfolio link
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-[#393044] pt-3 text-xs text-[#A1A1AA]">
          <span>
            {post.likeCount} {post.likeCount === 1 ? "like" : "likes"}
          </span>
          <span>{post.commentCount} comments</span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1 border-b border-[#393044] pb-3">
          <button
            type="button"
            onClick={() =>
              likeMutation.mutate(
                { postId: post.id, liked: !post.likedByMe },
                {
                  onError: (error) =>
                    toast.error(errorMessage(error, "Could not update like.")),
                }
              )
            }
            disabled={likeMutation.isPending}
            className={`${buttonClass} flex-1 text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white ${
              post.likedByMe ? "text-rose-300" : ""
            }`}
          >
            <Heart
              size={17}
              fill={post.likedByMe ? "currentColor" : "none"}
              aria-hidden="true"
            />
            {post.likedByMe ? "Liked" : "Like"}
          </button>
          <button
            type="button"
            onClick={() => setCommentsOpen((value) => !value)}
            aria-expanded={commentsOpen}
            className={`${buttonClass} flex-1 text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white`}
          >
            <MessageCircle size={17} aria-hidden="true" />
            Comment
          </button>
          <button
            type="button"
            onClick={sharePost}
            className={`${buttonClass} flex-1 text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white`}
          >
            <Share2 size={17} aria-hidden="true" />
            Share
          </button>
          {!post.isMine && (
            <button
              type="button"
              disabled={post.reportedByMe || reportPost.isPending}
              onClick={() => setReportOpen((value) => !value)}
              className={`${buttonClass} text-[#A1A1AA] hover:bg-[#211D2C] hover:text-amber-200`}
              aria-label="Report post"
            >
              <Flag size={16} aria-hidden="true" />
              <span className="hidden sm:inline">
                {post.reportedByMe ? "Reported" : "Report"}
              </span>
            </button>
          )}
        </div>

        <div className="pt-3">
          <CommentThread
            post={post}
            currentUserId={currentUserId}
            open={commentsOpen}
            onToggle={() => setCommentsOpen((value) => !value)}
          />
        </div>

        {reportOpen && (
          <form
            onSubmit={submitReport}
            className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3"
          >
            <label
              htmlFor={`report-${post.id}`}
              className="text-sm font-medium text-amber-100"
            >
              Why are you reporting this post?
            </label>
            <textarea
              id={`report-${post.id}`}
              value={reportReason}
              onChange={(event) => setReportReason(event.target.value)}
              minLength={10}
              maxLength={1000}
              rows={3}
              required
              placeholder="Describe the issue (at least 10 characters)"
              className="mt-2 w-full rounded-lg border border-[#393044] bg-[#100E17] p-3 text-sm text-white outline-none focus:border-amber-400"
            />
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className={`${buttonClass} text-[#A1A1AA] hover:bg-[#211D2C]`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={reportReason.trim().length < 10 || reportPost.isPending}
                className={`${buttonClass} bg-amber-500/15 text-amber-100 hover:bg-amber-500/25`}
              >
                {reportPost.isPending ? "Submitting..." : "Submit report"}
              </button>
            </div>
          </form>
        )}
      </div>
    </article>
  );
}

function MemberPhotos({
  posts,
  projects,
  hasMore,
  isLoadingMore,
  onLoadMore,
}) {
  const postImages = posts.filter((post) => post.imageUrl);
  const projectImages = projects.flatMap((project) =>
    (project.screenshots || []).map((imageUrl, index) => ({
      id: `${project.id}-${index}`,
      imageUrl,
      title: project.title,
      href: imageUrl,
    }))
  );
  const photos = [
    ...postImages.map((post) => ({
      id: post.id,
      imageUrl: post.imageUrl,
      title: post.text || "Community photo",
      href: `/community?post=${encodeURIComponent(post.id)}`,
      internal: true,
    })),
    ...projectImages,
  ];

  if (!photos.length) {
    return (
      <div className="space-y-4">
        <div className={`${panelClass} p-8 text-center`}>
          <Images size={28} className="mx-auto text-violet-300" />
          <p className="mt-3 text-sm text-[#A1A1AA]">
            {hasMore
              ? "No photos on this page. Load more to check older posts."
              : "No photos have been shared yet."}
          </p>
        </div>
        {hasMore && (
          <button
            type="button"
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className={`${buttonClass} w-full border border-[#393044] bg-[#171421] py-3 text-[#D4D4D8] hover:bg-[#211D2C]`}
          >
            {isLoadingMore ? "Loading photos..." : "Load more photos"}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo) => (
          <a
            key={photo.id}
            href={photo.href}
            target={photo.internal ? undefined : "_blank"}
            rel={photo.internal ? undefined : "noreferrer"}
            className="group relative aspect-square overflow-hidden rounded-xl border border-[#393044] bg-[#171421]"
          >
            <Image
              src={photo.imageUrl}
              alt={photo.title}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 line-clamp-2 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-xs text-white">
              {photo.title}
            </span>
          </a>
        ))}
      </section>
      {hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={isLoadingMore}
          className={`${buttonClass} w-full border border-[#393044] bg-[#171421] py-3 text-[#D4D4D8] hover:bg-[#211D2C]`}
        >
          {isLoadingMore && (
            <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
          )}
          {isLoadingMore ? "Loading photos..." : "Load more photos"}
        </button>
      )}
    </div>
  );
}

function MemberAbout({ profileData }) {
  const profile = profileData?.profile || {};
  const details = [
    ["Professional title", profile.professionalTitle],
    ["Location", profile.location],
    [
      "Experience",
      profile.experienceYears ? `${profile.experienceYears} years` : "",
    ],
    ["Availability", profile.availability],
    ["Languages", profile.languages?.join(", ")],
  ].filter(([, value]) => value);

  return (
    <section className={`${panelClass} p-5 sm:p-6`}>
      <h2 className="text-lg font-semibold text-[#F8FAFC]">About</h2>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#D4D4D8]">
        {profile.bio || "This member has not added a biography yet."}
      </p>
      {details.length > 0 && (
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-[#211D2C] p-3">
              <dt className="text-xs text-[#A1A1AA]">{label}</dt>
              <dd className="mt-1 text-sm text-[#E4E4E7]">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {(profile.skills || []).length > 0 && (
        <div className="mt-5">
          <h3 className="text-sm font-medium text-[#F8FAFC]">Skills</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function CommunityContent() {
  const searchParams = useSearchParams();
  const postId = searchParams.get("post") || "";
  const authorId = searchParams.get("author") || "";
  const { data: profileResponse } = useMyProfile();
  const currentUserId = profileResponse?.data?.user?.id || "";
  const isOwnerProfile = Boolean(authorId && authorId === currentUserId);
  const publicProfileQuery = usePublicProfile(
    authorId,
    Boolean(authorId && currentUserId && !isOwnerProfile)
  );
  const queryClient = useQueryClient();
  const [memberTab, setMemberTab] = useState("timeline");
  const [feedType, setFeedType] = useState("discover");
  const [searchDraft, setSearchDraft] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [postText, setPostText] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const profileData = profileResponse?.data;
  const memberProfileData = isOwnerProfile
    ? {
        id: profileData?.user?.id,
        fullName:
          profileData?.profile?.fullName ||
          [profileData?.user?.firstName, profileData?.user?.lastName]
            .filter(Boolean)
            .join(" "),
        role: profileData?.user?.role,
        profile: profileData?.profile,
      }
    : publicProfileQuery.data?.data;
  const currentUserName =
    profileData?.profile?.fullName ||
    [profileData?.user?.firstName, profileData?.user?.lastName]
      .filter(Boolean)
      .join(" ") ||
    "FreelanceHub member";
  const feedQuery = useSocialFeed({
    feed: feedType,
    authorId: authorId || undefined,
    postId: postId || undefined,
    q: searchTerm || undefined,
  });
  const portfolioQuery = usePortfolioProjects(
    authorId || undefined,
    Boolean(authorId && (isOwnerProfile || memberProfileData))
  );
  const suggestionsQuery = useSocialSuggestions();
  const createPost = useCreateSocialPost();
  const posts = feedQuery.data?.pages?.flatMap((page) => page?.posts || []) || [];
  const portfolioProjects = portfolioQuery.data?.projects || [];
  const suggestions = suggestionsQuery.data?.users || [];
  const trendingSkills = suggestionsQuery.data?.trendingSkills || [];

  const submitSearch = (event) => {
    event.preventDefault();
    setSearchTerm(searchDraft.trim());
  };

  const submitPost = (event) => {
    event.preventDefault();
    if (!postText.trim() && !imageFile) {
      toast.error("Write something or attach an image before publishing.");
      return;
    }
    if (imageFile && imageFile.size > 5 * 1024 * 1024) {
      toast.error("Images must be 5 MB or smaller.");
      return;
    }

    const formData = new FormData();
    formData.set("text", postText.trim());
    formData.set("portfolioUrl", portfolioUrl.trim());
    if (imageFile) formData.set("image", imageFile);
    createPost.mutate(formData, {
      onSuccess: () => {
        setPostText("");
        setPortfolioUrl("");
        setImageFile(null);
        const fileInput = document.getElementById("post-image");
        if (fileInput) fileInput.value = "";
        toast.success("Your post is live.");
      },
      onError: (error) =>
        toast.error(errorMessage(error, "Could not publish your post.")),
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (!file) {
      setImageFile(null);
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      event.target.value = "";
      setImageFile(null);
      toast.error("Choose a JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      event.target.value = "";
      setImageFile(null);
      toast.error("Images must be 5 MB or smaller.");
      return;
    }
    setImageFile(file);
  };

  const pageTitle = postId
    ? "Shared post"
    : authorId
      ? memberProfileData?.fullName || "Member profile"
      : "Community";

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-violet-300">
            FreelanceHub community
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Share your work, exchange ideas, and connect with freelancers and clients.
          </p>
        </div>
        {!postId && !authorId && (
          <Link
            href="/community/find-friends"
            className={`${buttonClass} border border-[#393044] bg-[#171421] text-[#E4E4E7] hover:bg-[#211D2C]`}
          >
            <Users size={16} aria-hidden="true" />
            Find friends
          </Link>
        )}
        {(postId || authorId) && (
          <Link
            href="/community"
            className="text-sm font-medium text-violet-300 hover:text-violet-200"
          >
            Back to community
          </Link>
        )}
      </header>

      {authorId && publicProfileQuery.isError && !isOwnerProfile && (
        <div
          className={`${panelClass} p-6 text-center text-sm text-red-200`}
          role="alert"
        >
          {publicProfileQuery.error?.response?.data?.message ||
            "This profile is private or unavailable."}
        </div>
      )}
      {authorId && memberProfileData && (
        <MemberProfile
          userId={authorId}
          profileData={memberProfileData}
          isOwner={isOwnerProfile}
          activeTab={memberTab}
          onTabChange={(tab) => {
            setMemberTab(tab);
            if (tab === "projects") {
              queryClient.invalidateQueries({
                queryKey: communityQueryKeys.portfolio(authorId),
              });
            }
          }}
        />
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <main className="min-w-0 space-y-4">
          {!postId &&
            (!authorId || (isOwnerProfile && memberTab === "timeline")) && (
            <>
              <section className={`${panelClass} p-4 sm:p-5`}>
                <form onSubmit={submitPost}>
                  <div className="flex items-start gap-3">
                    <Avatar
                      name={currentUserName}
                      src={profileData?.profile?.profilePictureUrl}
                      size={42}
                    />
                    <label className="sr-only" htmlFor="post-composer">
                      Write a community post
                    </label>
                    <textarea
                      id="post-composer"
                      value={postText}
                      onChange={(event) => setPostText(event.target.value)}
                      maxLength={3000}
                      rows={3}
                      placeholder="Share an update, project, or idea..."
                      className="min-h-24 flex-1 resize-y rounded-xl border border-[#393044] bg-[#100E17] p-3 text-sm leading-6 text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
                    />
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-[#A1A1AA] hover:border-violet-500/60">
                      <ImagePlus size={17} className="text-violet-300" />
                      <span className="truncate">
                        {imageFile ? imageFile.name : "Add an image (5 MB max)"}
                      </span>
                      <input
                        id="post-image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        className="sr-only"
                      />
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(event) => setPortfolioUrl(event.target.value)}
                      placeholder="Portfolio link (optional)"
                      aria-label="Portfolio link"
                      className="min-w-0 rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#77717F]">
                      {postText.length}/3000 characters
                    </p>
                    <button
                      type="submit"
                      disabled={
                        createPost.isPending ||
                        (!postText.trim() && !imageFile)
                      }
                      className={`${buttonClass} bg-violet-600 px-4 text-white hover:bg-violet-500`}
                    >
                      {createPost.isPending ? (
                        <LoaderCircle size={16} className="animate-spin" />
                      ) : (
                        <Send size={16} aria-hidden="true" />
                      )}
                      {createPost.isPending ? "Publishing..." : "Publish"}
                    </button>
                  </div>
                </form>
              </section>

              {!authorId && (
                <section className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex flex-1 rounded-xl border border-[#393044] bg-[#171421] p-1">
                    {[
                      { id: "discover", label: "Discover" },
                      { id: "following", label: "Following" },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFeedType(item.id)}
                        className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                          feedType === item.id
                            ? "bg-violet-600 text-white"
                            : "text-[#A1A1AA] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={submitSearch} className="relative flex-1">
                    <Search
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77717F]"
                      aria-hidden="true"
                    />
                    <label className="sr-only" htmlFor="community-search">
                      Search community posts
                    </label>
                    <input
                      id="community-search"
                      value={searchDraft}
                      onChange={(event) => setSearchDraft(event.target.value)}
                      placeholder="Search posts..."
                      className="w-full rounded-xl border border-[#393044] bg-[#171421] py-2.5 pl-10 pr-20 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchDraft("");
                          setSearchTerm("");
                        }}
                        className="absolute right-16 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white"
                        aria-label="Clear search"
                      >
                        <X size={16} />
                      </button>
                    )}
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#282333] px-2.5 py-1.5 text-xs font-medium text-[#E4E4E7] hover:bg-[#393044]"
                    >
                      Search
                    </button>
                  </form>
                </section>
              )}
            </>
          )}

          {authorId && memberTab === "projects" ? (
            <PortfolioProjects
              projects={portfolioProjects}
              isLoading={portfolioQuery.isLoading}
              isError={portfolioQuery.isError}
              error={portfolioQuery.error}
              ownerId={authorId}
              isOwner={isOwnerProfile}
            />
          ) : authorId && memberTab === "photos" ? (
            feedQuery.isLoading || portfolioQuery.isLoading ? (
              <div className={`${panelClass} h-56 animate-pulse`} />
            ) : (
              <MemberPhotos
                posts={posts}
                projects={portfolioProjects}
                hasMore={feedQuery.hasNextPage}
                isLoadingMore={feedQuery.isFetchingNextPage}
                onLoadMore={() => feedQuery.fetchNextPage()}
              />
            )
          ) : authorId && memberTab === "about" ? (
            <MemberAbout profileData={memberProfileData} />
          ) : authorId && memberTab === "friends" ? (
            <MemberFriends userId={authorId} />
          ) : feedQuery.isLoading ? (
            <div className={`${panelClass} space-y-4 p-5`} aria-label="Loading social feed">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-36 animate-pulse rounded-xl bg-[#211D2C]"
                />
              ))}
            </div>
          ) : feedQuery.isError ? (
            <div className={`${panelClass} p-6 text-center`} role="alert">
              <p className="text-sm text-red-200">
                {errorMessage(feedQuery.error, "Could not load the community feed.")}
              </p>
              <button
                type="button"
                onClick={() => feedQuery.refetch()}
                className="mt-3 text-sm font-medium text-violet-300 hover:text-violet-200"
              >
                Try again
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className={`${panelClass} px-6 py-12 text-center`}>
              <Users size={30} className="mx-auto text-violet-300" />
              <h2 className="mt-4 font-semibold text-[#F8FAFC]">
                {authorId
                  ? "No public posts from this member yet"
                  : postId
                    ? "This post is unavailable"
                    : searchTerm
                      ? "No posts match your search"
                      : feedType === "following"
                        ? "Your following feed is quiet"
                        : "Be the first to share"}
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#A1A1AA]">
                {authorId || postId
                  ? "The post may have been removed or this profile is private."
                  : feedType === "following"
                    ? "Follow people in the community to see their updates here."
                    : "Post a project update, portfolio link, or useful idea to get the conversation started."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUserId={currentUserId}
                />
              ))}
              {feedQuery.hasNextPage && (
                <button
                  type="button"
                  onClick={() => feedQuery.fetchNextPage()}
                  disabled={feedQuery.isFetchingNextPage}
                  className={`${buttonClass} w-full border border-[#393044] bg-[#171421] py-3 text-[#D4D4D8] hover:bg-[#211D2C]`}
                >
                  {feedQuery.isFetchingNextPage && (
                    <LoaderCircle size={16} className="animate-spin" />
                  )}
                  {feedQuery.isFetchingNextPage ? "Loading..." : "Load more posts"}
                </button>
              )}
            </div>
          )}
        </main>

        <aside className="space-y-4 xl:sticky xl:top-6">
          {profileData?.user && !authorId && (
            <section className={`${panelClass} p-4`}>
              <Link
                href={`/community?author=${encodeURIComponent(currentUserId)}`}
                className="flex items-center gap-3"
              >
                <Avatar
                  name={currentUserName}
                  src={profileData.profile?.profilePictureUrl}
                  size={44}
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-[#F8FAFC]">
                    {currentUserName}
                  </span>
                  <span className="mt-1 block text-xs text-violet-300">
                    View your profile
                  </span>
                </span>
              </Link>
            </section>
          )}
          <FriendRequestsPanel />
          <section className={`${panelClass} p-4`}>
            <div className="flex items-center gap-2">
              <Users size={18} className="text-violet-300" aria-hidden="true" />
              <h2 className="font-semibold text-[#F8FAFC]">People to follow</h2>
            </div>
            {suggestionsQuery.isLoading ? (
              <div className="mt-4 space-y-3">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="h-12 animate-pulse rounded-lg bg-[#211D2C]" />
                ))}
              </div>
            ) : suggestionsQuery.isError ? (
              <p className="mt-4 text-sm text-red-300" role="alert">
                {errorMessage(suggestionsQuery.error, "Could not load suggestions.")}
              </p>
            ) : suggestions.length === 0 ? (
              <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
                No new public profiles to suggest right now.
              </p>
            ) : (
              <div className="mt-4 space-y-4">
                {suggestions.map((person) => (
                  <div key={person.id} className="flex items-center gap-2.5">
                    <Link href={`/community?author=${encodeURIComponent(person.id)}`}>
                      <Avatar
                        name={person.name}
                        src={person.avatarUrl}
                        size={38}
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/community?author=${encodeURIComponent(person.id)}`}
                        className="block truncate text-sm font-medium text-[#F8FAFC] hover:text-violet-200"
                      >
                        {person.name}
                      </Link>
                      <p className="truncate text-xs capitalize text-[#A1A1AA]">
                        {person.title || person.role}
                      </p>
                    </div>
                    <FollowButton
                      userId={person.id}
                      name={person.name}
                      compact
                    />
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className={`${panelClass} p-4`}>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-amber-200" aria-hidden="true" />
              <h2 className="font-semibold text-[#F8FAFC]">Trending skills</h2>
            </div>
            {trendingSkills.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {trendingSkills.map((skill) => (
                  <button
                    type="button"
                    key={skill.name}
                    onClick={() => {
                      setSearchDraft(skill.name);
                      setSearchTerm(skill.name);
                    }}
                    className="rounded-full border border-violet-400/15 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-200 hover:bg-violet-500/20"
                  >
                    {skill.name}
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-[#A1A1AA]">
                Skills from public profiles will appear here.
              </p>
            )}
          </section>

          <p className="px-1 text-xs leading-5 text-[#77717F]">
            Reports are recorded for a future moderation workflow. Keep posts professional and avoid sharing private information.
          </p>
        </aside>
      </div>
    </div>
  );
}

export default function CommunityPage() {
  return (
    <Suspense
      fallback={
        <div className={`${panelClass} h-56 animate-pulse`} aria-label="Loading community" />
      }
    >
      <CommunityContent />
    </Suspense>
  );
}
