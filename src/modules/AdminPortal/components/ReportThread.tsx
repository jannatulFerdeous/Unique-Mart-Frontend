"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { MessageSquare } from "lucide-react";
import { apiErrorMessage } from "@/redux/api/errors";
import {
  REPORT_MESSAGE_MAX,
  useGetReportMessagesQuery,
  useSendReportMessageMutation,
  type Report,
  type ReportMessage,
} from "@/redux/features/report/reportApi";
import { formatDateTime } from "@/shared/libs/admin/format";
import { cn } from "@/shared/utils/cn";
import { Button } from "./Button";
import { Textarea } from "./Field";

type Side = "staff" | "customer";

// How often an open conversation looks for new messages.
const THREAD_POLL_MS = 10_000;

// The conversation on one support request, opened from its row. `side` is who
// is looking: their own messages sit on the right.
export function ReportThread({ report, side }: { report: Report; side: Side }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const count = report.messageCount ?? 0;

  return (
    <div className="mt-3">
      <Button size="sm" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <MessageSquare aria-hidden className="size-3.5" />
        {open ? "Hide messages" : count > 0 ? `Messages (${count})` : side === "staff" ? "Write to customer" : "Add a message"}
      </Button>
      <div id={id} hidden={!open}>
        {open && <Conversation report={report} side={side} />}
      </div>
    </div>
  );
}

function Conversation({ report, side }: { report: Report; side: Side }) {
  const { data: messages, isError, error, refetch } = useGetReportMessagesQuery(report._id, {
    pollingInterval: THREAD_POLL_MS,
    skipPollingIfUnfocused: true,
    refetchOnMountOrArgChange: true,
  });
  const list = useRef<HTMLUListElement>(null);
  const count = messages?.length ?? 0;

  // Keep the newest message in view.
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [count]);

  return (
    <div className="mt-3 rounded-card border border-line bg-surface-muted p-3">
      {!messages ? (
        isError ? (
          <div role="alert" className="flex flex-wrap items-center gap-2 text-sm text-danger">
            {apiErrorMessage(error)}
            <Button size="sm" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        ) : (
          <p className="text-sm text-ink-muted">Loading messages…</p>
        )
      ) : count === 0 ? (
        <p className="text-sm text-ink-muted">No messages yet.</p>
      ) : (
        <ul ref={list} aria-live="polite" tabIndex={0} aria-label="Messages" className="flex max-h-80 flex-col gap-2 overflow-y-auto">
          {messages.map((message) => (
            <Bubble key={message._id} message={message} side={side} />
          ))}
        </ul>
      )}

      {side === "customer" && report.status === "closed" ? (
        <p className="mt-3 text-sm text-ink-muted">This request is closed. Send a new one if you still need help.</p>
      ) : (
        <ReplyForm reportId={report._id} />
      )}
    </div>
  );
}

function Bubble({ message, side }: { message: ReportMessage; side: Side }) {
  const mine = message.fromStaff === (side === "staff");
  const author = message.fromStaff
    ? side === "staff"
      ? (message.authorName ?? "Support")
      : "Unique Mart support"
    : side === "staff"
      ? (message.authorName ?? "Customer")
      : "You";

  return (
    <li
      className={cn(
        "max-w-[85%] rounded-card border border-line bg-surface px-3 py-2",
        mine ? "self-end border-line-strong" : "self-start",
      )}
    >
      <p className="text-xs text-ink-subtle">
        {author} · <time dateTime={message.createdAt}>{formatDateTime(message.createdAt)}</time>
      </p>
      <p className="mt-1 text-sm break-words whitespace-pre-line text-ink">{message.text}</p>
    </li>
  );
}

function ReplyForm({ reportId }: { reportId: string }) {
  const [send, { isLoading: sending }] = useSendReportMessageMutation();
  const [text, setText] = useState("");
  const [problem, setProblem] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim() || sending) return;
    setProblem("");
    try {
      await send({ id: reportId, text: text.trim() }).unwrap();
      setText("");
    } catch (error) {
      setProblem(apiErrorMessage(error));
    }
  };

  return (
    <form onSubmit={submit} className="mt-3">
      <Textarea
        aria-label="Your message"
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={REPORT_MESSAGE_MAX}
        disabled={sending}
        placeholder="Write a message…"
        className="min-h-20"
      />
      <div className="mt-2 flex items-center justify-end gap-3">
        {problem && (
          <p role="alert" className="text-sm font-medium text-danger">
            {problem}
          </p>
        )}
        <Button type="submit" size="sm" variant="primary" disabled={sending || !text.trim()}>
          {sending ? "Sending…" : "Send"}
        </Button>
      </div>
    </form>
  );
}
