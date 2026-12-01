import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  UserRound,
  Share2,
  CalendarDays,
  MessageCircle,
  Send,
  Trash2,
} from "lucide-react";

const categories = [
  "Lifestyle",
  "Technology",
  "Travel",
  "Business",
  "Education",
  "Creativity",
];

export default function BlogDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);

  const [comments, setComments] = useState([]);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentError, setCommentError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // FETCH BLOG DETAILS
  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const postResponse = await axios.get(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      const postData = postResponse.data;

      if (!postData.id) {
        throw new Error("Article not found.");
      }

      const authorResponse = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${postData.userId}`
      );

      setPost(postData);
      setAuthor(authorResponse.data);
    } catch (error) {
      setError(
        error.response?.status === 404
          ? "Article not found."
          : error.message || "Unable to load article details."
      );
    } finally {
      setLoading(false);
    }
  };

  // FETCH COMMENTS
  const fetchComments = async () => {
    try {
      setCommentLoading(true);
      setCommentError("");

      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`
      );

      setComments(response.data);
    } catch (error) {
      setCommentError("Unable to load comments. Please try again.");
    } finally {
      setCommentLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
    fetchComments();
  }, [id]);

  // ADD COMMENT
  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!commentName.trim() || !commentText.trim()) {
      alert("Please enter your name and comment.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/comments",
        {
          postId: Number(id),
          name: commentName.trim(),
          email: "reader@example.com",
          body: commentText.trim(),
        }
      );

      const newComment = {
        ...response.data,
        id: Date.now(),
      };

      setComments((prev) => [newComment, ...prev]);

      setCommentName("");
      setCommentText("");
    } catch (error) {
      alert("Unable to submit your comment.");
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE COMMENT
  const handleDeleteComment = (commentId) => {
    setComments((prev) =>
      prev.filter((comment) => comment.id !== commentId)
    );
  };

  // SHARE ARTICLE
  const handleShare = async () => {
    const shareData = {
      title: post?.title || "The Daily Journal",
      text: post?.body || "",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Article link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share this article.");
      }
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#EEE9FC] border-t-[#7654D6]" />

        <p className="mt-5 text-gray-500">
          Loading article...
        </p>
      </div>
    );
  }

  // ERROR
  if (error || !post) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl font-bold text-[#211B35]">
          Article not found
        </h2>

        <p className="mt-4 text-gray-500">
          {error || "The article you are looking for does not exist."}
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#7654D6] px-6 py-3 font-semibold text-white hover:bg-[#6040BE]"
        >
          <ArrowLeft size={18} />
          Back to Homepage
        </Link>
      </div>
    );
  }

  const category = categories[(post.id - 1) % categories.length];

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-10 md:py-20">

      {/* BACK BUTTON */}
      <Link
        to="/#blog"
        className="inline-flex items-center gap-2 font-semibold text-[#7654D6] hover:gap-4"
      >
        <ArrowLeft size={18} />
        Back to Articles
      </Link>

      {/* ARTICLE HEADER */}
      <div className="mt-10">
        <span className="rounded-full bg-[#EEE9FC] px-4 py-2 text-sm font-bold text-[#7654D6]">
          {category}
        </span>

        <h1 className="mt-6 text-3xl font-extrabold leading-tight text-[#211B35] md:text-5xl">
          {post.title}
        </h1>

        <div className="mt-7 flex flex-wrap items-center gap-6 text-sm text-gray-500">

          <div className="flex items-center gap-2">
            <UserRound size={18} className="text-[#7654D6]" />
            {author?.name}
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={18} className="text-[#7654D6]" />
            The Daily Journal
          </div>

          <div className="flex items-center gap-2">
            <Clock size={18} className="text-[#7654D6]" />
            5 min read
          </div>

        </div>
      </div>

      {/* ARTICLE IMAGE */}
      <div className="mt-10 overflow-hidden rounded-3xl">
        <img
          src={`https://picsum.photos/seed/dailyjournal${post.id}/1200/700`}
          alt={post.title}
          className="h-[280px] w-full object-cover md:h-[500px]"
        />
      </div>

      {/* AUTHOR AND SHARE */}
      <div className="mt-8 flex items-center justify-between rounded-2xl border border-[#EEE9FC] bg-white p-5">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEE9FC] text-[#7654D6]">
            <UserRound size={24} />
          </div>

          <div>
            <p className="font-bold text-[#211B35]">
              {author?.name}
            </p>

            <p className="text-sm text-gray-500">
              Article Author
            </p>
          </div>
        </div>

        <button
          onClick={handleShare}
          className="flex items-center gap-2 rounded-full bg-[#EEE9FC] px-4 py-3 text-sm font-semibold text-[#7654D6] transition hover:bg-[#7654D6] hover:text-white"
        >
          <Share2 size={17} />
          Share
        </button>

      </div>

      {/* ARTICLE CONTENT */}
      <div className="mx-auto mt-12 max-w-3xl">

        <p className="text-lg leading-9 text-gray-600">
          {post.body}
        </p>

        <p className="mt-7 text-lg leading-9 text-gray-600">
          Every story gives us a chance to discover something new.
          Taking time to explore different ideas helps us understand
          the world around us and find inspiration in everyday life.
        </p>

        <p className="mt-7 text-lg leading-9 text-gray-600">
          Keep learning, stay curious and continue exploring new
          perspectives. Great ideas often begin with a simple thought
          and grow through the stories we share.
        </p>

        {/* ABOUT AUTHOR */}
        <div className="mt-12 rounded-3xl bg-[#EEE9FC] p-8">

          <h3 className="text-xl font-bold text-[#211B35]">
            About the Author
          </h3>

          <p className="mt-3 text-gray-600">
            {author?.name}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            {author?.email}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            {author?.company?.name}
          </p>

          <p className="mt-2 text-sm text-gray-500">
            {author?.website}
          </p>

        </div>
      </div>

      {/* COMMENTS SECTION */}
      <section className="mx-auto mt-16 max-w-3xl">

        {/* COMMENTS HEADING */}
        <div className="mb-8 flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EEE9FC] text-[#7654D6]">
            <MessageCircle size={24} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#211B35]">
              Comments
            </h2>

            <p className="text-sm text-gray-500">
              {comments.length} comments on this article
            </p>
          </div>

        </div>

        {/* COMMENT FORM */}
        <form
          onSubmit={handleAddComment}
          className="rounded-3xl border border-[#EEE9FC] bg-white p-6 shadow-sm"
        >

          <h3 className="mb-5 text-lg font-bold text-[#211B35]">
            Leave a Comment
          </h3>

          <input
            type="text"
            placeholder="Your name"
            value={commentName}
            onChange={(e) => setCommentName(e.target.value)}
            className="mb-4 w-full rounded-xl border border-[#EEE9FC] bg-[#F8F6FF] px-5 py-4 outline-none transition focus:border-[#7654D6]"
          />

          <textarea
            rows="4"
            placeholder="Write your comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="w-full resize-none rounded-xl border border-[#EEE9FC] bg-[#F8F6FF] px-5 py-4 outline-none transition focus:border-[#7654D6]"
          />

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#7654D6] px-7 py-3 font-semibold text-white transition hover:bg-[#6040BE] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? "Posting..." : "Post Comment"}
            <Send size={17} />
          </button>

        </form>

        {/* COMMENTS LIST */}
        <div className="mt-10 space-y-5">

          {commentLoading ? (
            <p className="py-8 text-center text-gray-500">
              Loading comments...
            </p>
          ) : commentError ? (
            <div className="rounded-2xl bg-white p-6 text-center">
              <p className="text-red-500">{commentError}</p>

              <button
                onClick={fetchComments}
                className="mt-4 font-semibold text-[#7654D6]"
              >
                Try Again
              </button>
            </div>
          ) : comments.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 text-center text-gray-500">
              No comments yet. Be the first to comment!
            </p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-2xl border border-[#EEE9FC] bg-white p-6"
              >

                <div className="flex items-start justify-between gap-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EEE9FC] font-bold text-[#7654D6]">
                      {comment.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h4 className="font-bold text-[#211B35]">
                        {comment.name}
                      </h4>

                      <p className="text-xs text-gray-400">
                        {comment.email}
                      </p>
                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteComment(comment.id)}
                    className="text-gray-400 transition hover:text-red-500"
                    title="Delete comment"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

                <p className="mt-5 leading-7 text-gray-600">
                  {comment.body}
                </p>

              </div>
            ))
          )}

        </div>

      </section>

      {/* EXPLORE MORE */}
      <div className="mt-16 border-t border-[#E7E0F7] pt-10 text-center">

        <h2 className="text-3xl font-bold text-[#211B35]">
          Keep exploring more stories
        </h2>

        <p className="mt-3 text-gray-500">
          Discover more ideas and inspiration from The Daily Journal.
        </p>

        <Link
          to="/#blog"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#7654D6] px-7 py-4 font-semibold text-white transition hover:bg-[#6040BE]"
        >
          Explore Articles
          <ArrowUpRight size={18} />
        </Link>

      </div>

    </article>
  );
}